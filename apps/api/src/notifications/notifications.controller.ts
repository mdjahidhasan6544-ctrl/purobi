import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { NotificationsService } from './notifications.service';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';

@Controller()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Post('admin/notifications/send')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  send(
    @Body()
    body: {
      title: string;
      body: string;
      imageUrl?: string;
      ctaUrl?: string;
      targetType: 'ALL' | 'USER' | 'SEGMENT';
      targetUserId?: string;
      segmentFilter?: Record<string, string>;
      scheduledAt?: string;
    },
  ) {
    return this.notificationsService.send(body);
  }

  @Get('admin/notifications/history')
  @UseGuards(AuthGuard('jwt'), RolesGuard)
  @Roles('ADMIN')
  history() {
    return this.notificationsService.history();
  }

  @Get('notifications/me')
  @UseGuards(AuthGuard('jwt'))
  me(@Req() req: { user: { id: string } }) {
    return this.notificationsService.inbox(req.user.id);
  }

  @Get('notifications')
  @UseGuards(AuthGuard('jwt'))
  list(@Req() req: { user: { id: string } }) {
    return this.notificationsService.inbox(req.user.id);
  }

  @Put('notifications/:id/read')
  @UseGuards(AuthGuard('jwt'))
  read(@Param('id') id: string, @Req() req: { user: { id: string } }) {
    return this.notificationsService.markRead(req.user.id, id);
  }

  @Patch('notifications/:id/read')
  @UseGuards(AuthGuard('jwt'))
  patchRead(@Param('id') id: string, @Req() req: { user: { id: string } }) {
    return this.notificationsService.markRead(req.user.id, id);
  }

  @Patch('notifications/read-all')
  @UseGuards(AuthGuard('jwt'))
  readAll(@Req() req: { user: { id: string } }) {
    return this.notificationsService.markAllRead(req.user.id);
  }
}
