import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { randomBytes } from 'crypto';

@Injectable()
export class AuthService {
  constructor(
    private jwtService: JwtService,
    private prisma: PrismaService,
    private usersService: UsersService,
  ) {}

  async googleLogin(req: any) {
    if (!req.user) {
      throw new UnauthorizedException('No user from Google');
    }

    return this.issueTokens(req.user.user);
  }

  async syncUser(profile: {
    email: string;
    name: string;
    avatar?: string;
    googleId?: string;
  }) {
    const user = await this.usersService.findOrCreateUser(profile);
    return this.issueTokens(user);
  }

  async loginWithGoogleProfile(profile: {
    email: string;
    name: string;
    avatar?: string;
    googleId?: string;
  }) {
    const user = await this.usersService.findOrCreateUser(profile);
    return this.issueTokens(user);
  }

  async refresh(refreshToken: string) {
    const prisma = this.prisma as any;
    const existingToken = await prisma.refreshToken.findUnique({
      where: { token: refreshToken },
      include: { user: true },
    });

    if (
      !existingToken ||
      existingToken.revokedAt ||
      existingToken.expiresAt.getTime() < Date.now()
    ) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    await prisma.refreshToken.update({
      where: { id: existingToken.id },
      data: { revokedAt: new Date() },
    });

    return this.issueTokens(existingToken.user);
  }

  async logout(refreshToken: string) {
    const prisma = this.prisma as any;
    await prisma.refreshToken.updateMany({
      where: { token: refreshToken, revokedAt: null },
      data: { revokedAt: new Date() },
    });

    return { success: true };
  }

  async me(userId: string) {
    return this.usersService.findById(userId);
  }

  private async issueTokens(user: { id: string; email: string; role: string }) {
    const prisma = this.prisma as any;
    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const access_token = this.jwtService.sign(payload, { expiresIn: '15m' });
    const refresh_token = randomBytes(48).toString('hex');

    await prisma.refreshToken.create({
      data: {
        token: refresh_token,
        userId: user.id,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return {
      access_token,
      refresh_token,
      user,
    };
  }
}
