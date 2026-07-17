import { Heart, MessageCircle, Star, UserRound } from 'lucide-react';
import { userProfile, hotels } from '../data/mockData';

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 text-lg font-semibold text-primary">
              {userProfile.avatar}
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-slate-900">{userProfile.name}</h1>
              <p className="text-sm text-slate-500">{userProfile.username}</p>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600">{userProfile.bio}</p>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-2xl font-semibold text-slate-900">{userProfile.reviewsWritten}</p>
              <p className="text-sm text-slate-500">Reviews</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-2xl font-semibold text-slate-900">{userProfile.helpfulVotes}</p>
              <p className="text-sm text-slate-500">Helpful</p>
            </div>
            <div className="rounded-2xl bg-slate-50 p-4 text-center">
              <p className="text-2xl font-semibold text-slate-900">{userProfile.averageRatingGiven.toFixed(1)}</p>
              <p className="text-sm text-slate-500">Avg rating</p>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-semibold text-slate-900">Recent reviews</h2>
          </div>
          <div className="mt-5 space-y-3">
            {['Perfect waterfront stay', 'Excellent city break'].map((title) => (
              <div key={title} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <p className="font-semibold text-slate-900">{title}</p>
                <p className="mt-1 text-sm text-slate-500">Shared a thoughtful note on design, service, and comfort.</p>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-soft">
          <div className="flex items-center gap-2">
            <Heart className="h-5 w-5 text-error" />
            <h2 className="text-xl font-semibold text-slate-900">Favorite hotels</h2>
          </div>
          <div className="mt-5 space-y-3">
            {hotels.slice(0, 2).map((hotel) => (
              <div key={hotel.id} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <p className="font-semibold text-slate-900">{hotel.name}</p>
                  <p className="text-sm text-slate-500">{hotel.city}</p>
                </div>
                <div className="flex items-center gap-1 text-amber-500">
                  <Star className="h-4 w-4 fill-current" />
                  <span className="text-sm font-semibold text-slate-700">{hotel.rating.toFixed(1)}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
