import { Module } from '@nestjs/common';
import { ProductsController } from './products.controller';
import { ProductsService } from './products.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AlgoliaModule } from '../algolia/algolia.module';
import { AdminProductsController } from './admin-products.controller';

@Module({
  imports: [PrismaModule, AlgoliaModule],
  controllers: [ProductsController, AdminProductsController],
  providers: [ProductsService],
  exports: [ProductsService],
})
export class ProductsModule {}
