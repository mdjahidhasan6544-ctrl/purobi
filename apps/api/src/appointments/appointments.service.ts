import { Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppointmentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    const prisma = this.prisma as any;
    const user = await this.prisma.user.upsert({
      where: { email: dto.email },
      update: {
        name: dto.name,
        phone: dto.phone,
      },
      create: {
        email: dto.email,
        name: dto.name,
        phone: dto.phone,
      },
    });

    const appointment = await prisma.appointment.create({
      data: {
        userId: user.id,
        date: new Date(dto.date),
        timeSlot: dto.time,
        store: dto.store,
        service: dto.service,
        notes: dto.notes,
        status: 'PENDING',
      },
    });

    return {
      success: true,
      message:
        'Appointment booked successfully. You will receive a confirmation shortly.',
      appointmentId: appointment.id,
    };
  }

  async getSlots(date: string) {
    const requestedDate = new Date(date);
    const allSlots = [
      '10:30 AM',
      '11:30 AM',
      '12:30 PM',
      '2:00 PM',
      '3:00 PM',
      '4:00 PM',
      '5:00 PM',
      '6:00 PM',
    ];

    const bookings = await this.prisma.appointment.findMany({
      where: {
        date: requestedDate,
        status: {
          not: 'CANCELLED',
        },
      },
      select: {
        timeSlot: true,
      },
    });

    const unavailable = new Set(bookings.map((booking) => booking.timeSlot));
    return allSlots.filter((slot) => !unavailable.has(slot));
  }

  async mine(userId: string) {
    return this.prisma.appointment.findMany({
      where: { userId },
      orderBy: { date: 'asc' },
    });
  }

  async cancel(userId: string, id: string) {
    return this.prisma.appointment.updateMany({
      where: { id, userId },
      data: { status: 'CANCELLED' },
    });
  }

  async all() {
    return this.prisma.appointment.findMany({
      include: { user: true },
      orderBy: { date: 'asc' },
    });
  }
}
