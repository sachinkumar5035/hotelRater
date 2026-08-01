import { apiFetch } from './client';

export interface RatingApiItem {
  ratingId?: string;
  hotelId: string;
  userId: string;
  feedBack?: string;
  rating: number;
}

const RATING_BASE_URL = 'http://localhost:8083/rating';

export const ratingApi = {
  getRatingsForHotel: (hotelId: string) => apiFetch<RatingApiItem[]>(`${RATING_BASE_URL}/hotels/${hotelId}`),
  getRatingsForUser: (userId: string) => apiFetch<RatingApiItem[]>(`${RATING_BASE_URL}/user/${userId}`),
  createRating: (payload: RatingApiItem) =>
    apiFetch<RatingApiItem>(RATING_BASE_URL, {
      method: 'POST',
      data: payload,
    }),
};
