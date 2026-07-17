import { TrendingUp } from 'lucide-react';
import { topHotels } from '../data/mockData';
import RatingStars from '../components/common/RatingStars';

export default function TopRatedPage() {
  return (
    <div className="space-y-6">
      <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-amber-100 p-3 text-amber-700">
            <TrendingUp className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Top rated hotels</h1>
            <p className="text-sm text-slate-500">The most praised stays by our traveler community.</p>
          </div>
        </div>
      </div>
      <div className="grid gap-4">
        {topHotels.map((hotel, index) => (
          <article key={hotel.id} className="flex flex-col gap-4 rounded-[24px] border border-slate-200 bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-lg font-semibold text-primary">#{index + 1}</div>
              <img src={hotel.image} alt={hotel.name} className="h-20 w-28 rounded-2xl object-cover" />
              <div>
                <h2 className="text-lg font-semibold text-slate-900">{hotel.name}</h2>
                <p className="text-sm text-slate-500">{hotel.location}</p>
                <p className="mt-2 text-sm text-slate-600">{hotel.city}</p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div>
                <p className="font-semibold text-slate-900">{hotel.reviews} reviews</p>
                <RatingStars rating={hotel.rating} />
              </div>
              <div className="rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-700">Trending</div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
