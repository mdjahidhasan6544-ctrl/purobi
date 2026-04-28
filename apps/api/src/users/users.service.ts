import { Injectable } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findOrCreateUser(profile: {
    email: string;
    name: string;
    avatar?: string;
    googleId?: string;
  }) {
    const desiredRole = await this.resolveRoleForEmail(profile.email);

    let user = await this.prisma.user.findUnique({
      where: { email: profile.email },
    });

    if (!user) {
      user = await this.prisma.user.create({
        data: {
          email: profile.email,
          name: profile.name,
          avatar: profile.avatar,
          googleId: profile.googleId,
          role: desiredRole,
        },
      });
    } else {
      user = await this.prisma.user.update({
        where: { id: user.id },
        data: {
          name: profile.name,
          avatar: profile.avatar ?? user.avatar,
          googleId: profile.googleId ?? user.googleId,
          role: desiredRole === Role.ADMIN ? Role.ADMIN : user.role,
        },
      });
    }

    return user;
  }

  private async resolveRoleForEmail(email: string) {
    const adminEmails = (process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((value) => value.trim().toLowerCase())
      .filter(Boolean);

    if (adminEmails.includes(email.toLowerCase())) {
      return Role.ADMIN;
    }

    const adminCount = await this.prisma.user.count({
      where: { role: Role.ADMIN },
    });

    if (adminCount === 0) {
      return Role.ADMIN;
    }

    return Role.CUSTOMER;
  }

  async findById(id: string) {
    return this.prisma.user.findUnique({
      where: { id },
      include: {
        appointments: true,
        wishlist: true,
      },
    });
  }

  async findAll() {
    return this.prisma.user.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }
}
