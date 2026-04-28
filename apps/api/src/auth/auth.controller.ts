import {
  Controller,
  Get,
  Req,
  Res,
  UseGuards,
  Post,
  Body,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { AuthService } from './auth.service';
import type { Request, Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get('google')
  @UseGuards(AuthGuard('google'))
  async googleAuth() {
    // initiates the Google OAuth flow
  }

  @Get('google/callback')
  @UseGuards(AuthGuard('google'))
  async googleAuthRedirect(@Req() req: Request, @Res() res: Response) {
    const result = await this.authService.googleLogin(req);
    res.json(result);
  }

  @Post('google')
  async googleTokenLogin(
    @Body()
    profile: {
      email: string;
      name: string;
      avatar?: string;
      googleId?: string;
    },
  ) {
    return this.authService.loginWithGoogleProfile(profile);
  }

  @Post('sync')
  async syncUser(
    @Body()
    profile: {
      email: string;
      name: string;
      avatar?: string;
      googleId?: string;
    },
  ) {
    if (!profile.email) {
      return { error: 'Email is required' };
    }
    return await this.authService.syncUser(profile);
  }

  @Post('refresh')
  refresh(@Body() body: { refreshToken: string }) {
    return this.authService.refresh(body.refreshToken);
  }

  @Post('logout')
  logout(@Body() body: { refreshToken: string }) {
    return this.authService.logout(body.refreshToken);
  }

  @Get('me')
  @UseGuards(AuthGuard('jwt'))
  me(@Req() req: Request & { user: { id: string } }) {
    return this.authService.me(req.user.id);
  }
}
