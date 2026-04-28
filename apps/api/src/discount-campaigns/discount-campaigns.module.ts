import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { DiscountCampaignsController } from './discount-campaigns.controller';
import { DiscountCampaignsService } from './discount-campaigns.service';

@Module({
  imports: [PrismaModule],
  controllers: [DiscountCampaignsController],
  providers: [DiscountCampaignsService],
  exports: [DiscountCampaignsService],
})
export class DiscountCampaignsModule {}
