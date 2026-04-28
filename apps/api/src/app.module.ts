import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { AppointmentsModule } from './appointments/appointments.module';
import { ContactModule } from './contact/contact.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { AlgoliaModule } from './algolia/algolia.module';
import { StoresModule } from './stores/stores.module';
import { NotificationsModule } from './notifications/notifications.module';
import { AnalyticsModule } from './analytics/analytics.module';
import { DiscountCampaignsModule } from './discount-campaigns/discount-campaigns.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    ProductsModule,
    AppointmentsModule,
    ContactModule,
    AuthModule,
    UsersModule,
    CloudinaryModule,
    AlgoliaModule,
    StoresModule,
    NotificationsModule,
    AnalyticsModule,
    DiscountCampaignsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
