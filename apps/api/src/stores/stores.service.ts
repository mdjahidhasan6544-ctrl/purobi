import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

const DEFAULT_STORES = [
  {
    name: 'Purobi Jewellers Inc. (Canada)',
    address: '115 Lebovic Ave, Unit B5, Scarborough, Ontario M1L 0J2',
    city: 'Scarborough, Ontario',
    country: 'Canada',
    phones: ['436-580-6199'],
    whatsapp: null,
    hours: '11:00 AM – 7:30 PM',
    closedOn: null,
    lat: 43.7154,
    lng: -79.2967,
    googleMapsUrl:
      'https://maps.google.com/?q=115+Lebovic+Ave+Scarborough+Ontario',
  },
  {
    name: 'Banani Branch',
    address:
      'Rupsha Center (2nd Floor), House #72, Road #11, Block #D, Banani, Dhaka-1213',
    city: 'Dhaka',
    country: 'Bangladesh',
    phones: ['222289111', '222261844', '9889963', '+8801970787624'],
    whatsapp: '+8801970787624',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Sunday',
    lat: 23.7937,
    lng: 90.4066,
    googleMapsUrl: 'https://maps.google.com/?q=Rupsha+Center+Banani+Dhaka',
  },
  {
    name: 'Chandni Chawk-1 Branch',
    address:
      'Building #3, Shop #7, Ground Floor, Chandi Chawk Market, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    phones: ['58614687', '58611584', '+8801841787624'],
    whatsapp: '+8801841787624',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
    lat: 23.7234,
    lng: 90.4086,
    googleMapsUrl: 'https://maps.google.com/?q=Chandi+Chawk+Market+Dhaka',
  },
  {
    name: 'Chandni Chawk-2 Branch',
    address:
      'Building #2, Shop #13, Ground Floor, Chandi Chawk Market, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    phones: ['9666178', '9671889', '+8801711843707'],
    whatsapp: '+8801711843707',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
    lat: 23.7232,
    lng: 90.4084,
    googleMapsUrl: 'https://maps.google.com/?q=Chandi+Chawk+Market+Dhaka',
  },
  {
    name: 'Dhanmondi Branch',
    address:
      'Anam Rangs Plaza, Shop #21-22, Sat Mosjid Road, Dhanmondi, Dhaka-1205',
    city: 'Dhaka',
    country: 'Bangladesh',
    phones: ['55000819', '55000820', '+8801717204663'],
    whatsapp: '+8801717204663',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Tuesday',
    lat: 23.7461,
    lng: 90.3742,
    googleMapsUrl:
      'https://maps.google.com/?q=Anam+Rangs+Plaza+Dhanmondi+Dhaka',
  },
  {
    name: 'Jamuna Future Park Branch',
    address: 'Shop No. 2-A, 002, Level #2, Jamuna Future Park, Dhaka-1229',
    city: 'Dhaka',
    country: 'Bangladesh',
    phones: ['9823243', '9823244', '+8801841334468'],
    whatsapp: '+8801841334468',
    hours: '10:30 AM – 8:30 PM',
    closedOn: 'Wednesday',
    lat: 23.8137,
    lng: 90.4239,
    googleMapsUrl: 'https://maps.google.com/?q=Jamuna+Future+Park+Dhaka',
  },
];

@Injectable()
export class StoresService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    const stores = await this.prisma.store.findMany({
      orderBy: [{ country: 'asc' }, { city: 'asc' }, { name: 'asc' }],
    });

    return stores.length > 0 ? stores : DEFAULT_STORES;
  }

  async findNearest(lat: number, lng: number) {
    const stores = await this.findAll();
    const withDistance = stores.map((store) => ({
      ...store,
      distanceKm: this.calculateDistanceKm(lat, lng, store.lat, store.lng),
    }));

    return withDistance.sort((a, b) => a.distanceKm - b.distanceKm)[0] ?? null;
  }

  private calculateDistanceKm(
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number,
  ) {
    const toRad = (value: number) => (value * Math.PI) / 180;
    const earthRadiusKm = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLng = toRad(lng2 - lng1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return earthRadiusKm * c;
  }
}
