export interface ProductMedia {
  url: string;
  type: string;
  alt: string;
}

export interface Product {
  id: string;
  slug?: string;
  name: string;
  category: string;
  material?: string;
  price?: number | string;
  discountPrice?: number | string | null;
  stock?: number;
  status?: string;
  description?: string;
  scheduledAt?: string;
  media?: ProductMedia[];
}

export interface Appointment {
  id: string;
  service: string;
  date: string;
  timeSlot: string;
  store: string;
  status: string;
  user?: {
    name?: string | null;
    email?: string | null;
  } | null;
}

export interface AnalyticsSummary {
  totalRevenue: number;
  totalOrders: number;
  upcomingAppointments: number;
  totalUsers: number;
  notifications: number;
  liveProducts?: number;
}

export interface Store {
  id: string;
  name: string;
  subtitle?: string;
  address: string;
  city: string;
  country: string;
  flag?: string;
  phones: string[];
  whatsapp?: string | null;
  hours: string;
  closedOn?: string | null;
  googleMapsUrl?: string;
  mapsUrl?: string;
}

export interface UserSummary {
  id: string;
  name?: string | null;
  email: string;
  role: string;
  createdAt: string;
}

export function getErrorMessage(error: unknown, defaultMessage = 'Something went wrong') {
  return error instanceof Error ? error.message : defaultMessage;
}
