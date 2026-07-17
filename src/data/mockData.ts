export interface Hotel {
  id: string;
  name: string;
  location: string;
  city: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  amenities: string[];
  description: string;
  address: string;
  topRated?: boolean;
}

export interface Review {
  id: string;
  user: string;
  avatar: string;
  rating: number;
  title: string;
  text: string;
  date: string;
  helpful: number;
}

export const hotels: Hotel[] = [
  {
    id: 'aurora-bay',
    name: 'Aurora Bay Hotel',
    location: 'Marina District',
    city: 'San Francisco',
    price: 245,
    rating: 4.8,
    reviews: 312,
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Spa', 'Rooftop Pool', 'Free Wi-Fi'],
    description: 'A serene waterfront escape with panoramic bay views and elegant suites.',
    address: '105 Harbor Avenue, San Francisco',
    topRated: true,
  },
  {
    id: 'harbor-crest',
    name: 'Harbor Crest Suites',
    location: 'Old Town',
    city: 'Seattle',
    price: 189,
    rating: 4.6,
    reviews: 208,
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Breakfast', 'Gym', 'Parking'],
    description: 'Contemporary comfort steps away from historic landmarks and cafés.',
    address: '27 Market Street, Seattle',
    topRated: true,
  },
  {
    id: 'cielo-resort',
    name: 'Cielo Resort',
    location: 'Sunset Point',
    city: 'Austin',
    price: 320,
    rating: 4.9,
    reviews: 430,
    image: 'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Private Beach', 'Concierge', 'Wellness'],
    description: 'A luxury retreat offering world-class hospitality and unforgettable views.',
    address: '88 Ridge Road, Austin',
    topRated: true,
  },
  {
    id: 'city-park',
    name: 'City Park Inn',
    location: 'Central District',
    city: 'Chicago',
    price: 155,
    rating: 4.3,
    reviews: 154,
    image: 'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1000&q=80',
    amenities: ['Pet Friendly', 'Business Center', 'Late Check-out'],
    description: 'A polished boutique stay for business and leisure travelers alike.',
    address: '44 W Lake Street, Chicago',
  },
];

export const reviewsByHotel: Record<string, Review[]> = {
  'aurora-bay': [
    {
      id: 'r1',
      user: 'Maya Chen',
      avatar: 'MC',
      rating: 5,
      title: 'Perfect waterfront stay',
      text: 'Great location, beautiful views, and attentive staff. Everything felt effortless.',
      date: '2026-06-12',
      helpful: 24,
    },
    {
      id: 'r2',
      user: 'Liam Ortiz',
      avatar: 'LO',
      rating: 4,
      title: 'Comfortable and polished',
      text: 'The room was elegant and the rooftop pool was a highlight.',
      date: '2026-05-28',
      helpful: 11,
    },
  ],
  'harbor-crest': [
    {
      id: 'r3',
      user: 'Nina Patel',
      avatar: 'NP',
      rating: 5,
      title: 'Excellent city break',
      text: 'The breakfast spread and helpful concierge made this a terrific stay.',
      date: '2026-06-03',
      helpful: 19,
    },
  ],
  'cielo-resort': [
    {
      id: 'r4',
      user: 'Ava Brooks',
      avatar: 'AB',
      rating: 5,
      title: 'Luxury without the fuss',
      text: 'The service felt exceptional and the suites were spotless and spacious.',
      date: '2026-06-08',
      helpful: 34,
    },
  ],
  'city-park': [
    {
      id: 'r5',
      user: 'Owen Flores',
      avatar: 'OF',
      rating: 4,
      title: 'Solid stay for the price',
      text: 'Comfortable, practical, and very convenient for downtown meetings.',
      date: '2026-05-19',
      helpful: 8,
    },
  ],
};

export const topHotels = hotels.filter((hotel) => hotel.topRated);

export const userProfile = {
  name: 'Alicia Stone',
  username: '@aliciastone',
  bio: 'Travel writer and weekend explorer focused on design-forward stays.',
  avatar: 'AS',
  reviewsWritten: 47,
  helpfulVotes: 182,
  averageRatingGiven: 4.7,
};
