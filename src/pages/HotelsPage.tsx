import { useMemo, useState } from 'react';
import { SlidersHorizontal } from 'lucide-react';
import HotelCard from '../components/hotel/HotelCard';
import { hotels } from '../data/mockData';
import SearchBar from '../components/common/SearchBar';
import FilterSidebar from '../components/common/FilterSidebar';
import EmptyState from '../components/common/EmptyState';
import LoadingSkeleton from '../components/common/LoadingSkeleton';
import ErrorState from '../components/common/ErrorState';
import { useUI } from '../context/UIContext';

export default function HotelsPage() {
  const { isSidebarOpen, toggleSidebar } = useUI();
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('All');
  const [sortBy, setSortBy] = useState('highest-rated');
  const [minRating, setMinRating] = useState('all');
  const [maxPrice, setMaxPrice] = useState('all');

  const filteredHotels = useMemo(() => {
    const query = search.toLowerCase();
    const result = hotels.filter((hotel) => {
      const matchesSearch = `${hotel.name} ${hotel.location} ${hotel.city}`.toLowerCase().includes(query);
      const matchesCity = city === 'All' || hotel.city === city;
      const matchesRating = minRating === 'all' || hotel.rating >= Number(minRating);
      const matchesPrice = maxPrice === 'all' || hotel.price <= Number(maxPrice);
      return matchesSearch && matchesCity && matchesRating && matchesPrice;
    });

    return result.sort((a, b) => {
      switch (sortBy) {
        case 'most-reviewed':
          return b.reviews - a.reviews;
        case 'lowest-price':
          return a.price - b.price;
        case 'highest-price':
          return b.price - a.price;
        default:
          return b.rating - a.rating;
      }
    });
  }, [city, maxPrice, minRating, search, sortBy]);

  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-5 shadow-soft sm:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h1 className="text-3xl font-semibold text-slate-900">Browse hotels</h1>
            <p className="mt-2 text-sm text-slate-500">Filter by location, rating, and price to find a stay you’ll love.</p>
          </div>
          <button onClick={toggleSidebar} className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-600">
            <SlidersHorizontal className="h-4 w-4" /> Responsive filters
          </button>
        </div>
        <div className="mt-6 grid gap-4 lg:grid-cols-5">
          <label className="lg:col-span-2">
            <span className="mb-2 block text-sm font-medium text-slate-700">Search hotel</span>
            <SearchBar value={search} onChange={setSearch} placeholder="Search hotels" />
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-slate-700">Minimum rating</span>
            <select value={minRating} onChange={(event) => setMinRating(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none">
              <option value="all">All</option>
              <option value="4">4+</option>
              <option value="4.5">4.5+</option>
            </select>
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-slate-700">Max price</span>
            <select value={maxPrice} onChange={(event) => setMaxPrice(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none">
              <option value="all">Any</option>
              <option value="200">Under $200</option>
              <option value="300">Under $300</option>
            </select>
          </label>
          <label>
            <span className="mb-2 block text-sm font-medium text-slate-700">Sort by</span>
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none">
              <option value="highest-rated">Highest Rated</option>
              <option value="most-reviewed">Most Reviewed</option>
              <option value="lowest-price">Lowest Price</option>
              <option value="highest-price">Highest Price</option>
            </select>
          </label>
        </div>
        <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label>
            <span className="mb-2 block text-sm font-medium text-slate-700">City</span>
            <select value={city} onChange={(event) => setCity(event.target.value)} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-3 py-3 outline-none">
              <option value="All">All cities</option>
              <option value="San Francisco">San Francisco</option>
              <option value="Seattle">Seattle</option>
              <option value="Austin">Austin</option>
              <option value="Chicago">Chicago</option>
            </select>
          </label>
        </div>
      </section>

      <FilterSidebar isOpen={isSidebarOpen} onClose={toggleSidebar} />
      {filteredHotels.length === 0 ? (
        <EmptyState title="No hotels matched your filters" description="Try widening your search or switching to another city." />
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}
