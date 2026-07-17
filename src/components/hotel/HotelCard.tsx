import { ArrowRight, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import RatingStars from '../common/RatingStars';
import { Hotel } from '../../data/mockData';

interface HotelCardProps {
  hotel: Hotel;
}

export default function HotelCard({ hotel }: HotelCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-xl">
      <img src={hotel.image} alt={hotel.name} className="h-48 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="space-y-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900">{hotel.name}</h3>
            <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
              <MapPin className="h-4 w-4" /> {hotel.location}
            </p>
          </div>
          {hotel.topRated ? <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-700">Trending</span> : null}
        </div>
        <RatingStars rating={hotel.rating} />
        <div className="flex items-center justify-between text-sm text-slate-600">
          <span>{hotel.reviews} reviews</span>
          <span className="font-semibold text-slate-900">${hotel.price}/night</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {hotel.amenities.slice(0, 3).map((item) => (
            <span key={item} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs text-slate-600">{item}</span>
          ))}
        </div>
        <Link to={`/hotels/${hotel.id}`} className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
          View Details <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
