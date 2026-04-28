import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

type SendNotificationBody = {
  title: string;
  body: string;
  type?: 'GENERAL' | 'DISCOUNT_CAMPAIGN';
  imageUrl?: string;
  ctaUrl?: string;
  targetType: 'ALL' | 'USER' | 'SEGMENT';
  targetUserId?: string;
  campaignId?: string;
  segmentFilter?: Record<string, string>;
  scheduledAt?: string;
};

@Injectable()
export class NotificationsService {
  constructor(private readonly prisma: PrismaService) {}

  async send(payload: SendNotificationBody) {
    const prisma = this.prisma as any;
    const recipients = await this.resolveRecipients(payload);

    const notification = await prisma.notification.create({
      data: {
        title: payload.title,
        body: payload.body,
        type: payload.type || 'GENERAL',
        imageUrl: payload.imageUrl,
        ctaUrl: payload.ctaUrl,
        targetType: payload.targetType,
        targetUserId: payload.targetUserId,
        campaignId: payload.campaignId,
        segmentFilter: payload.segmentFilter,
        scheduledAt: payload.scheduledAt ? new Date(payload.scheduledAt) : null,
        sentAt: payload.scheduledAt ? null : new Date(),
      },
    });

    if (recipients.length > 0) {
      await prisma.userNotification.createMany({
        data: recipients.map((recipient: { id: string }) => ({
          userId: recipient.id,
          notificationId: notification.id,
        })),
        skipDuplicates: true,
      });
    }

    return {
      success: true,
      notification,
      recipientCount: recipients.length,
    };
  }

  async history() {
    const prisma = this.prisma as any;
    return prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
      include: {
        recipients: true,
      },
    });
  }

  async inbox(userId: string) {
    const prisma = this.prisma as any;
    const rows = await prisma.userNotification.findMany({
      where: { userId },
      orderBy: { deliveredAt: 'desc' },
      include: {
        notification: true,
      },
    });

    return rows.map((row: any) => ({
      id: row.notificationId,
      userNotificationId: row.id,
      title: row.notification.title,
      body: row.notification.body,
      message: row.notification.body,
      type: row.notification.type,
      campaignId: row.notification.campaignId,
      imageUrl: row.notification.imageUrl,
      ctaUrl: row.notification.ctaUrl,
      isRead: Boolean(row.readAt),
      createdAt: row.notification.createdAt,
      deliveredAt: row.deliveredAt,
      readAt: row.readAt,
    }));
  }

  async markRead(userId: string, id: string) {
    const prisma = this.prisma as any;
    const existing = await prisma.userNotification.findFirst({
      where: { userId, notificationId: id },
    });

    if (!existing) {
      throw new NotFoundException('Notification not found');
    }

    return prisma.userNotification.update({
      where: { id: existing.id },
      data: { readAt: new Date() },
      include: { notification: true },
    });
  }

  async markAllRead(userId: string) {
    const prisma = this.prisma as any;
    const result = await prisma.userNotification.updateMany({
      where: {
        userId,
        readAt: null,
      },
      data: {
        readAt: new Date(),
      },
    });

    return {
      success: true,
      updatedCount: result.count,
    };
  }

  private async resolveRecipients(payload: SendNotificationBody) {
    const prisma = this.prisma as any;
    if (payload.targetType === 'USER' && payload.targetUserId) {
      const user = await prisma.user.findFirst({
        where: { id: payload.targetUserId, isActive: true },
      });
      return user ? [user] : [];
    }

    const where =
      payload.targetType === 'SEGMENT' && payload.segmentFilter?.email
        ? {
            isActive: true,
            email: {
              contains: payload.segmentFilter.email,
              mode: 'insensitive' as const,
            },
          }
        : { isActive: true };

    return prisma.user.findMany({ where });
  }
}
