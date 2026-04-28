import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { UsersService } from './users.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  async findAll() {
    return this.usersService.findAll();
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
    const user = await this.usersService.findOrCreateUser(profile);
    return user;
  }
}
