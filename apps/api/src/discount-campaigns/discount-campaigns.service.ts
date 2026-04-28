import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  CampaignStatus,
  DiscountCampaign,
  DiscountType,
  NotificationType,
  Prisma,
  TargetType,
} from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDiscountCampaignDto } from './dto/create-discount-campaign.dto';
import { NotifyCampaignUsersDto } from './dto/notify-campaign-users.dto';
import { QueryDiscountCampaignsDto } from './dto/query-discount-campaigns.dto';
import { UpdateDiscountCampaignDto } from './dto/update-discount-campaign.dto';

@Injectable()
export class DiscountCampaignsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(adminId: string, dto: CreateDiscountCampaignDto) {
    const startDate = new Date(dto.startDate);
    const endDate = new Date(dto.endDate);
    this.validateDateRange(startDate, endDate);

    const products = await this.getProductsOrThrow(dto.productIds);
    const campaign = await this.prisma.$transaction(async (tx) => {
      return tx.discountCampaign.create({
        data: {
          title: dto.title,
          description: dto.description,
          discountType: dto.discountType,
          discountValue: new Prisma.Decimal(dto.discountValue),
          startDate,
          endDate,
          createdByAdminId: adminId,
          products: {
            create: products.map((product) => ({
              productId: product.id,
              originalPrice: product.price,
              discountedPrice: this.calculateDiscountedPrice(
                Number(product.price),
                dto.discountType,
                dto.discountValue,
              ),
            })),
          },
        },
        include: this.campaignInclude,
      });
    });

    return campaign;
  }

  async findAll(query: QueryDiscountCampaignsDto) {
    await this.syncExpiredCampaigns();

    const page = Number(query.page || 1);
    const limit = Number(query.limit || 10);
    const skip = (page - 1) * limit;
    const where: Prisma.DiscountCampaignWhereInput = {};

    if (query.status) {
      where.status = query.status;
    }

    if (query.search) {
      where.OR = [
        { title: { contains: query.search, mode: 'insensitive' } },
        { description: { contains: query.search, mode: 'insensitive' } },
      ];
    }

    const [total, data] = await this.prisma.$transaction([
      this.prisma.discountCampaign.count({ where }),
      this.prisma.discountCampaign.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: this.campaignInclude,
      }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    await this.syncExpiredCampaigns();
    const campaign = await this.prisma.discountCampaign.findUnique({
      where: { id },
      include: this.campaignInclude,
    });

    if (!campaign) {
      throw new NotFoundException('Discount campaign not found');
    }

    return campaign;
  }

  async update(id: string, dto: UpdateDiscountCampaignDto) {
    await this.syncExpiredCampaigns();
    const existing = await this.prisma.discountCampaign.findUnique({
      where: { id },
      include: {
        products: {
          include: {
            product: true,
          },
        },
      },
    });

    if (!existing) {
      throw new NotFoundException('Discount campaign not found');
    }

    if (dto.status === CampaignStatus.ACTIVE) {
      throw new BadRequestException(
        'Use the activate endpoint to activate a campaign',
      );
    }

    const startDate = dto.startDate
      ? new Date(dto.startDate)
      : existing.startDate;
    const endDate = dto.endDate ? new Date(dto.endDate) : existing.endDate;
    this.validateDateRange(startDate, endDate);

    const discountType = dto.discountType ?? existing.discountType;
    const discountValue = dto.discountValue ?? Number(existing.discountValue);

    const products = dto.productIds
      ? await this.getProductsOrThrow(dto.productIds)
      : existing.products.map((item) => item.product);

    return this.prisma.$transaction(async (tx) => {
      const updated = await tx.discountCampaign.update({
        where: { id },
        data: {
          title: dto.title,
          description: dto.description,
          discountType,
          discountValue: new Prisma.Decimal(discountValue),
          startDate,
          endDate,
          status: dto.status,
          ...(dto.productIds
            ? {
                products: {
                  deleteMany: {},
                  create: products.map((product) => ({
                    productId: product.id,
                    originalPrice: product.price,
                    discountedPrice: this.calculateDiscountedPrice(
                      Number(product.price),
                      discountType,
                      discountValue,
                    ),
                  })),
                },
              }
            : {}),
        },
        include: this.campaignInclude,
      });

      if (
        !dto.productIds &&
        (dto.discountType !== undefined || dto.discountValue !== undefined)
      ) {
        await Promise.all(
          existing.products.map((item) =>
            tx.campaignProduct.update({
              where: { id: item.id },
              data: {
                discountedPrice: this.calculateDiscountedPrice(
                  Number(item.originalPrice),
                  discountType,
                  discountValue,
                ),
              },
            }),
          ),
        );
      }

      return updated;
    });
  }

  async remove(id: string) {
    await this.findOne(id);

    await this.prisma.$transaction(async (tx) => {
      await tx.userNotification.deleteMany({
        where: {
          notification: {
            campaignId: id,
          },
        },
      });
      await tx.notification.deleteMany({ where: { campaignId: id } });
      await tx.campaignProduct.deleteMany({ where: { campaignId: id } });
      await tx.discountCampaign.delete({ where: { id } });
    });

    return {
      success: true,
      message: 'Discount campaign deleted successfully',
    };
  }

  async activate(id: string) {
    await this.syncExpiredCampaigns();
    const campaign = await this.findOne(id);
    this.ensureActivatable(campaign);

    return this.prisma.discountCampaign.update({
      where: { id },
      data: { status: CampaignStatus.ACTIVE },
      include: this.campaignInclude,
    });
  }

  async notifyUsers(id: string, dto: NotifyCampaignUsersDto) {
    await this.syncExpiredCampaigns();
    const campaign = await this.findOne(id);

    if (campaign.status !== CampaignStatus.ACTIVE) {
      throw new BadRequestException('Only active campaigns can notify users');
    }

    const users = await this.prisma.user.findMany({
      where: { isActive: true },
      select: { id: true },
    });

    if (users.length === 0) {
      return {
        success: true,
        recipientCount: 0,
        notificationId: null,
      };
    }

    const defaultTitle = dto.title || `Discount Campaign: ${campaign.title}`;
    const defaultMessage =
      dto.message ||
      `${campaign.title} is now live: ${this.formatCampaignDiscount(
        campaign.discountType,
        Number(campaign.discountValue),
      )} off ${campaign.products.length} product(s). Offer ends on ${campaign.endDate.toLocaleDateString(
        'en-CA',
      )}.`;
    const campaignImageUrl = campaign.products[0]?.product.media[0]?.url;

    const result = await this.prisma.$transaction(async (tx) => {
      let notification = await tx.notification.findFirst({
        where: {
          campaignId: campaign.id,
          type: NotificationType.DISCOUNT_CAMPAIGN,
        },
      });

      if (!notification) {
        notification = await tx.notification.create({
          data: {
            title: defaultTitle,
            body: defaultMessage,
            type: NotificationType.DISCOUNT_CAMPAIGN,
            campaignId: campaign.id,
            imageUrl: campaignImageUrl,
            ctaUrl: '/collections',
            targetType: TargetType.ALL,
            sentAt: new Date(),
          },
        });
      } else {
        notification = await tx.notification.update({
          where: { id: notification.id },
          data: {
            title: defaultTitle,
            body: defaultMessage,
            imageUrl: campaignImageUrl,
            ctaUrl: '/collections',
            sentAt: new Date(),
          },
        });
      }

      const inserted = await tx.userNotification.createMany({
        data: users.map((user) => ({
          userId: user.id,
          notificationId: notification.id,
        })),
        skipDuplicates: true,
      });

      return {
        notification,
        insertedCount: inserted.count,
      };
    });

    return {
      success: true,
      notificationId: result.notification.id,
      recipientCount: users.length,
      newRecipientCount: result.insertedCount,
    };
  }

  private async syncExpiredCampaigns() {
    await this.prisma.discountCampaign.updateMany({
      where: {
        status: {
          in: [CampaignStatus.DRAFT, CampaignStatus.ACTIVE],
        },
        endDate: {
          lt: new Date(),
        },
      },
      data: {
        status: CampaignStatus.EXPIRED,
      },
    });
  }

  private async getProductsOrThrow(productIds: string[]) {
    const products = await this.prisma.product.findMany({
      where: {
        id: { in: productIds },
        isDeleted: false,
      },
    });

    if (products.length !== productIds.length) {
      const foundIds = new Set(products.map((product) => product.id));
      const missingIds = productIds.filter((id) => !foundIds.has(id));
      throw new NotFoundException(
        `Products not found: ${missingIds.join(', ')}`,
      );
    }

    return products;
  }

  private calculateDiscountedPrice(
    originalPrice: number,
    discountType: DiscountType,
    discountValue: number,
  ) {
    const discounted =
      discountType === DiscountType.PERCENTAGE
        ? originalPrice - originalPrice * (discountValue / 100)
        : originalPrice - discountValue;

    return new Prisma.Decimal(Math.max(discounted, 0).toFixed(2));
  }

  private formatCampaignDiscount(
    discountType: DiscountType,
    discountValue: number,
  ) {
    if (discountType === DiscountType.PERCENTAGE) {
      return `${discountValue}%`;
    }

    return `BDT ${discountValue.toLocaleString('en-BD')}`;
  }

  private validateDateRange(startDate: Date, endDate: Date) {
    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      throw new BadRequestException('Invalid campaign dates provided');
    }

    if (startDate >= endDate) {
      throw new BadRequestException('endDate must be later than startDate');
    }
  }

  private ensureActivatable(
    campaign: DiscountCampaign & { products?: unknown[] },
  ) {
    const now = new Date();

    if (campaign.startDate > now) {
      throw new BadRequestException(
        'Campaign cannot be activated before startDate',
      );
    }

    if (campaign.endDate < now) {
      throw new BadRequestException(
        'Campaign cannot be activated after endDate',
      );
    }

    if (campaign.status === CampaignStatus.CANCELLED) {
      throw new BadRequestException('Cancelled campaigns cannot be activated');
    }

    if (campaign.status === CampaignStatus.EXPIRED) {
      throw new BadRequestException('Expired campaigns cannot be activated');
    }
  }

  private get campaignInclude() {
    return {
      createdByAdmin: {
        select: {
          id: true,
          name: true,
          email: true,
        },
      },
      products: {
        include: {
          product: {
            include: {
              media: true,
            },
          },
        },
      },
    } satisfies Prisma.DiscountCampaignInclude;
  }
}
