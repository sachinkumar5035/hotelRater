import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft, Bath, BedDouble, MapPin, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hotels, reviewsByHotel } from '../data/mockData';
import ReviewCard from '../components/review/ReviewCard';
import RatingStars from '../components/common/RatingStars';

const PAGE_SIZE = 2;

export default function HotelDetailsPage() {
  const { id } = useParams();
  const [page, setPage] = useState(1);

  const hotel = hotels.find((item) => item.id === id);
  const reviews = useMemo(() => reviewsByHotel[id ?? ''] ?? [], [id]);

  if (!hotel) {
    return <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center text-slate-600">Hotel not found.</div>;
  }

  const totalPages = Math.max(1, Math.ceil(reviews.length / PAGE_SIZE));
  const visibleReviews = reviews.slice(0, page * PAGE_SIZE);

  return (
    <div className="space-y-8">
      <Link to="/hotels" className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
        <ArrowLeft className="h-4 w-4" /> Back to hotels
      </Link>
      <section className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-soft">
        <img src={hotel.image} alt={hotel.name} className="h-72 w-full object-cover" />
        <div className="grid gap-8 p-6 lg:grid-cols-[1.2fr_0.8fr] lg:p-8">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-primary">
              <Sparkles className="h-4 w-4" /> Featured stay
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-slate-900">{hotel.name}</h1>
              <p className="mt-2 flex items-center gap-2 text-slate-500">
                <MapPin className="h-4 w-4" /> {hotel.address}
              </p>
            </div>
            <RatingStars rating={hotel.rating} size="lg" />
            <p className="max-w-2xl text-base leading-7 text-slate-600">{hotel.description}</p>
            <div className="flex flex-wrap gap-2">
              {hotel.amenities.map((item) => (
                <span key={item} className="rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-600">{item}</span>
              ))}
            </div>
          </div>
          <div className="rounded-[24px] border border-slate-200 bg-slate-50 p-5">
            <h2 className="text-xl font-semibold text-slate-900">Rating breakdown</h2>
            <div className="mt-4 space-y-3">
              {[5, 4, 3, 2, 1].map((star) => (
                <div key={star} className="flex items-center gap-3">
                  <span className="w-6 text-sm font-medium text-slate-600">{star}★</span>
                  <div className="h-2 flex-1 rounded-full bg-slate-200">
                    <div className="h-2 rounded-full bg-primary" style={{ width: `${star === 5 ? 82 : star === 4 ? 12 : 5}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-white p-4 shadow-sm">
              <div className="flex items-center justify-between text-sm text-slate-500">
                <span>Average</span>
                <span className="text-lg font-semibold text-slate-900">{hotel.rating.toFixed(1)}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                <span>Reviews</span>
                <span className="font-semibold text-slate-900">{hotel.reviews}</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-slate-500">
                <span>Price</span>
                <span className="font-semibold text-slate-900">${hotel.price}/night</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Reviews</h2>
            <p className="text-sm text-slate-500">What guests are saying about their stay.</p>
          </div>
        </div>
        <div className="grid gap-4">
          {visibleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
        <div className="mt-6 flex items-center justify-between">
          <span className="text-sm text-slate-500">Page {page} of {totalPages}</span>
          <div className="flex gap-2">
            <button disabled={page === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 disabled:opacity-50">
              Previous
            </button>
            <button disabled={page === totalPages} onClick={() => setPage((value) => Math.min(totalPages, value + 1))} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 disabled:opacity-50">
              Next
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
