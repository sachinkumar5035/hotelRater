import { apiFetch } from './client';

export interface HotelApiItem {
  id: string;
  name: string;
  location: string;
  city: string;
  address: string;
  about?: string;
  description?: string;
  price?: number;
  image?: string;
  amenities?: string;
  rating?: number;
  reviews?: number;
  topRated?: boolean;
}

const HOTEL_BASE_URL = 'http://localhost:8082/hotels';

export const hotelApi = {
  listHotels: () => apiFetch<HotelApiItem[]>(`${HOTEL_BASE_URL}/all`),
  getHotelById: (hotelId: string) => apiFetch<HotelApiItem>(`${HOTEL_BASE_URL}/${hotelId}`),
};
