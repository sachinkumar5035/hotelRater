interface RatingStarsProps {
  rating: number;
  size?: 'sm' | 'md' | 'lg';
}

const sizeMap = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
};

export default function RatingStars({ rating, size = 'md' }: RatingStarsProps) {
  return (
    <div className={`flex items-center gap-1 text-amber-500 ${sizeMap[size]}`}>
      {Array.from({ length: 5 }).map((_, index) => (
        <span key={index}>{index < Math.round(rating) ? '★' : '☆'}</span>
      ))}
      <span className="ml-1 text-slate-600">{rating.toFixed(1)}</span>
    </div>
  );
}
