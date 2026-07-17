import { ArrowRight, MapPin, Search, SlidersHorizontal, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HotelCard from '../components/hotel/HotelCard';
import { hotels } from '../data/mockData';

const popularDestinations = ['Barcelona', 'Tokyo', 'Lisbon', 'Dubai'];

export default function HomePage() {
  return (
    <div className="space-y-10">
      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-8 rounded-[32px] border border-slate-200 bg-white p-8 shadow-soft lg:grid-cols-[1.2fr_0.8fr] lg:p-12">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-blue-50 px-3 py-1 text-sm font-medium text-primary">
            <Sparkles className="h-4 w-4" /> Curated hotel insights
          </div>
          <div className="space-y-4">
            <h1 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Discover trusted hotel ratings from real travelers.
            </h1>
            <p className="max-w-xl text-lg leading-8 text-slate-600">
              Compare stylish stays, see what guests loved most, and book with confidence.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to="/hotels" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-white transition hover:bg-blue-700">
              Explore Hotels <ArrowRight className="h-4 w-4" />
            </Link>
            <Link to="/top-rated" className="rounded-full border border-slate-200 px-5 py-3 font-semibold text-slate-700 transition hover:border-primary hover:text-primary">
              See Top Rated
            </Link>
          </div>
        </div>
        <div className="rounded-[28px] bg-slate-900 p-6 text-white">
          <div className="rounded-2xl bg-white/10 p-5">
            <div className="mb-6 flex items-center gap-3">
              <Search className="h-5 w-5 text-accent" />
              <span className="text-sm font-medium">Find your next stay</span>
            </div>
            <div className="space-y-3 rounded-2xl bg-white p-4 text-slate-800">
              <input className="w-full rounded-xl border border-slate-200 px-3 py-3 outline-none" placeholder="Search by hotel or city" />
              <div className="flex items-center justify-between rounded-xl bg-slate-100 px-3 py-3 text-sm text-slate-600">
                <span>2 guests</span>
                <button className="flex items-center gap-2 font-semibold text-primary">
                  <SlidersHorizontal className="h-4 w-4" /> Filter
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Featured hotels</h2>
            <p className="text-sm text-slate-500">Fresh picks loved by travelers worldwide.</p>
          </div>
          <Link to="/hotels" className="text-sm font-semibold text-primary">View all</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {hotels.slice(0, 3).map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Popular destinations</h2>
            <p className="text-sm text-slate-500">Trending places with standout hotel reviews.</p>
          </div>
        </div>
        <div className="mt-5 grid gap-4 md:grid-cols-4">
          {popularDestinations.map((destination) => (
            <div key={destination} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                <MapPin className="h-5 w-5" />
              </div>
              <h3 className="font-semibold text-slate-900">{destination}</h3>
              <p className="mt-1 text-sm text-slate-500">High-rated stays and local favorites.</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
