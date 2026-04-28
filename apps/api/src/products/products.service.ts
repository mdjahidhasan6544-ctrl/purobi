import { Injectable, NotFoundException } from '@nestjs/common';
import { CampaignStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { AlgoliaService } from '../algolia/algolia.service';

@Injectable()
export class ProductsService {
  constructor(
    private prisma: PrismaService,
    private algoliaService: AlgoliaService,
  ) {}

  private get productDelegate() {
    return this.prisma.product as any;
  }

  async findAll({
    category,
    material,
    search,
    sortBy,
    order,
    status,
    minPrice,
    maxPrice,
    page,
    limit,
  }: {
    category?: string;
    material?: string;
    search?: string;
    sortBy?: string;
    order?: string;
    status?: string;
    minPrice?: number;
    maxPrice?: number;
    page: number;
    limit: number;
  }) {
    const where: Record<string, any> = {
      isDeleted: false,
    };

    if (category) {
      where.category = category.toUpperCase() as any;
    }
    if (material) {
      where.material = material.toUpperCase() as any;
    }
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { tags: { has: search.toLowerCase() } },
      ];
    }
    if (status?.toLowerCase() === 'upcoming') {
      where.status = 'SCHEDULED';
      where.scheduledAt = { gt: new Date() };
    } else if (status) {
      where.status = status.toUpperCase() as any;
    }
    if (minPrice !== undefined || maxPrice !== undefined) {
      where.price = {
        gte: minPrice,
        lte: maxPrice,
      };
    }

    const orderBy = this.resolveOrderBy(sortBy, order);

    const total = await this.productDelegate.count({ where });
    const start = (page - 1) * limit;

    const data = await this.productDelegate.findMany({
      where,
      orderBy,
      skip: start,
      take: limit,
      include: this.productIncludeWithCampaignDiscounts(),
    });

    return {
      data: data.map((product: any) =>
        this.withActiveCampaignDiscount(product),
      ),
      meta: { total, page, limit, pages: Math.ceil(total / limit) },
    };
  }

  async getFeatured() {
    return this.productDelegate
      .findMany({
        where: {
          status: 'LIVE',
          isDeleted: false,
        },
        orderBy: [
          { featured: 'desc' },
          { rating: 'desc' },
          { createdAt: 'desc' },
        ],
        take: 8,
        include: this.productIncludeWithCampaignDiscounts(),
      })
      .then((products: any[]) =>
        products.map((product) => this.withActiveCampaignDiscount(product)),
      );
  }

  async getUpcoming() {
    return this.productDelegate.findMany({
      where: {
        status: 'SCHEDULED',
        isDeleted: false,
        scheduledAt: {
          gt: new Date(),
        },
      },
      include: {
        media: true,
      },
      orderBy: {
        scheduledAt: 'asc',
      },
    });
  }

  async findBySlug(slug: string) {
    const product = await this.productDelegate.findFirst({
      where: {
        isDeleted: false,
        OR: [{ slug }, { id: slug }],
      },
      include: {
        ...this.productIncludeWithCampaignDiscounts(),
      },
    });

    if (!product) {
      throw new NotFoundException('Product not found');
    }
    return this.withActiveCampaignDiscount(product);
  }

  async create(createProductDto: CreateProductDto) {
    const { media, ...productData } = createProductDto;
    const slug =
      productData.slug ||
      productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');

    const newProduct = await this.productDelegate.create({
      data: {
        ...productData,
        slug,
        ...(media &&
          media.length > 0 && {
            media: {
              create: media.map((m) => ({
                url: m.url,
                type: m.type as any,
                alt: m.alt,
                caption: m.caption,
              })),
            },
          }),
      },
      include: {
        media: true,
      },
    });

    await this.algoliaService.saveProduct(newProduct);
    return newProduct;
  }

  async update(id: string, updateProductDto: UpdateProductDto) {
    const { media, ...productData } = updateProductDto;
    let slug = productData.slug;
    if (!slug && productData.name) {
      slug = productData.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)+/g, '');
    }

    const updatedProduct = await this.productDelegate.update({
      where: { id },
      data: {
        ...productData,
        ...(slug ? { slug } : {}),
        ...(media && {
          media: {
            deleteMany: {}, // Clean up old media
            create: media.map((m) => ({
              url: m.url,
              type: m.type as any,
              alt: m.alt,
              caption: m.caption,
            })),
          },
        }),
      },
      include: {
        media: true,
      },
    });

    await this.algoliaService.saveProduct(updatedProduct);
    return updatedProduct;
  }

  async remove(id: string) {
    const deletedProduct = await this.productDelegate.update({
      where: { id },
      data: {
        isDeleted: true,
        status: 'EXPIRED',
      },
    });
    await this.algoliaService.deleteProduct(id);
    return deletedProduct;
  }

  async notifyMe(productId: string, userId: string) {
    const prisma = this.prisma as any;
    const product = await this.productDelegate.findUnique({
      where: { id: productId },
    });
    if (!product) {
      throw new NotFoundException('Product not found');
    }

    await prisma.productLaunchSubscription.upsert({
      where: {
        userId_productId: {
          userId,
          productId,
        },
      },
      update: {},
      create: {
        userId,
        productId,
      },
    });

    return {
      success: true,
      message: 'You will be notified when this product launches.',
    };
  }

  private resolveOrderBy(
    sortBy?: string,
    order?: string,
  ): Array<Record<string, string>> {
    const sortOrder = order?.toLowerCase() === 'asc' ? 'asc' : 'desc';

    if (sortBy === 'price') {
      return [{ price: sortOrder }];
    }

    if (sortBy === 'rating') {
      return [{ rating: sortOrder }];
    }

    if (sortBy === 'popular') {
      return [{ reviewCount: 'desc' }, { rating: 'desc' }];
    }

    return [{ createdAt: 'desc' }];
  }

  private productIncludeWithCampaignDiscounts() {
    const now = new Date();

    return {
      media: true,
      campaignProducts: {
        where: {
          campaign: {
            status: CampaignStatus.ACTIVE,
            startDate: { lte: now },
            endDate: { gte: now },
          },
        },
        include: {
          campaign: true,
        },
        orderBy: [{ discountedPrice: 'asc' }, { campaign: { endDate: 'asc' } }],
      },
    };
  }

  private withActiveCampaignDiscount(product: any) {
    const campaignProducts = product.campaignProducts ?? [];
    const campaignProduct = campaignProducts[0];
    const campaignDiscountPrice = campaignProduct
      ? Number(campaignProduct.discountedPrice)
      : undefined;
    const catalogDiscountPrice =
      product.discountPrice === null || product.discountPrice === undefined
        ? undefined
        : Number(product.discountPrice);
    const price = Number(product.price);
    const discountCandidates = [catalogDiscountPrice, campaignDiscountPrice]
      .filter((value): value is number => value !== undefined && value < price)
      .sort((a, b) => a - b);
    const discountPrice = discountCandidates[0];
    const activeCampaign =
      campaignProduct && discountPrice === campaignDiscountPrice
        ? {
            id: campaignProduct.campaign.id,
            title: campaignProduct.campaign.title,
            description: campaignProduct.campaign.description,
            discountType: campaignProduct.campaign.discountType,
            discountValue: Number(campaignProduct.campaign.discountValue),
            endsAt: campaignProduct.campaign.endDate,
          }
        : null;

    const rest = { ...product };
    delete rest.campaignProducts;

    return {
      ...rest,
      price,
      discountPrice,
      activeCampaign,
    };
  }
}
