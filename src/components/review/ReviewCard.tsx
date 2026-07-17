import { MessageCircleHeart, Star } from 'lucide-react';
import { Review } from '../../data/mockData';

interface ReviewCardProps {
  review: Review;
}

export default function ReviewCard({ review }: ReviewCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 font-semibold text-primary">
            {review.avatar}
          </div>
          <div>
            <h4 className="font-semibold text-slate-900">{review.user}</h4>
            <p className="text-sm text-slate-500">{review.date}</p>
          </div>
        </div>
        <div className="flex items-center gap-1 text-amber-500">
          {Array.from({ length: review.rating }).map((_, index) => (
            <Star key={index} className="h-4 w-4 fill-current" />
          ))}
        </div>
      </div>
      <h5 className="mt-4 text-base font-semibold text-slate-900">{review.title}</h5>
      <p className="mt-2 text-sm leading-6 text-slate-600">{review.text}</p>
      <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <MessageCircleHeart className="h-4 w-4" />
        <span>{review.helpful} helpful votes</span>
      </div>
    </article>
  );
}
