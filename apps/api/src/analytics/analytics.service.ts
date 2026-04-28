import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AnalyticsService {
  constructor(private readonly prisma: PrismaService) {}

  async overview() {
    const prisma = this.prisma as any;
    const [
      totalOrders,
      totalUsers,
      upcomingAppointments,
      liveProducts,
      notifications,
    ] = await Promise.all([
      prisma.order.count(),
      prisma.user.count(),
      prisma.appointment.count({
        where: {
          status: { in: ['PENDING', 'CONFIRMED'] },
          date: { gte: new Date() },
        },
      }),
      prisma.product.count({ where: { status: 'LIVE', isDeleted: false } }),
      prisma.notification.count(),
    ]);

    const revenueAggregate = await prisma.order.aggregate({
      _sum: {
        totalAmount: true,
      },
    });

    return {
      totalRevenue: Number(revenueAggregate._sum.totalAmount ?? 0),
      totalOrders,
      totalUsers,
      upcomingAppointments,
      liveProducts,
      notifications,
    };
  }
}
