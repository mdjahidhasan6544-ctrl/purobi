import { Controller, Get, Query } from '@nestjs/common';
import { StoresService } from './stores.service';

@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: StoresService) {}

  @Get()
  findAll() {
    return this.storesService.findAll();
  }

  @Get('nearest')
  findNearest(@Query('lat') lat?: string, @Query('lng') lng?: string) {
    const parsedLat = lat ? Number(lat) : NaN;
    const parsedLng = lng ? Number(lng) : NaN;

    if (Number.isNaN(parsedLat) || Number.isNaN(parsedLng)) {
      return null;
    }

    return this.storesService.findNearest(parsedLat, parsedLng);
  }
}
