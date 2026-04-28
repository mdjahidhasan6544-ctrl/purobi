import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Role } from '@prisma/client';
import { Roles } from '../auth/roles.decorator';
import { RolesGuard } from '../auth/roles.guard';
import { CreateDiscountCampaignDto } from './dto/create-discount-campaign.dto';
import { NotifyCampaignUsersDto } from './dto/notify-campaign-users.dto';
import { QueryDiscountCampaignsDto } from './dto/query-discount-campaigns.dto';
import { UpdateDiscountCampaignDto } from './dto/update-discount-campaign.dto';
import { DiscountCampaignsService } from './discount-campaigns.service';

@Controller('admin/discount-campaigns')
@UseGuards(AuthGuard('jwt'), RolesGuard)
@Roles(Role.ADMIN)
export class DiscountCampaignsController {
  constructor(
    private readonly discountCampaignsService: DiscountCampaignsService,
  ) {}

  @Post()
  create(
    @Body() dto: CreateDiscountCampaignDto,
    @Req() req: { user: { id: string } },
  ) {
    return this.discountCampaignsService.create(req.user.id, dto);
  }

  @Get()
  findAll(@Query() query: QueryDiscountCampaignsDto) {
    return this.discountCampaignsService.findAll(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.discountCampaignsService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateDiscountCampaignDto) {
    return this.discountCampaignsService.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.discountCampaignsService.remove(id);
  }

  @Patch(':id/activate')
  activate(@Param('id') id: string) {
    return this.discountCampaignsService.activate(id);
  }

  @Post(':id/notify-users')
  notifyUsers(@Param('id') id: string, @Body() dto: NotifyCampaignUsersDto) {
    return this.discountCampaignsService.notifyUsers(id, dto);
  }
}
