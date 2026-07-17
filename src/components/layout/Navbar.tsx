import { Link, NavLink } from 'react-router-dom';
import { Compass, Hotel, Sparkles, UserRound } from 'lucide-react';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/hotels', label: 'Hotels' },
  { to: '/top-rated', label: 'Top Rated' },
  { to: '/profile', label: 'Profile' },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200/70 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 text-lg font-semibold text-slate-900">
          <div className="rounded-xl bg-primary p-2 text-white shadow-soft">
            <Hotel className="h-5 w-5" />
          </div>
          <span>HotelRater</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `transition hover:text-primary ${isActive ? 'text-primary' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <Link to="/profile" className="flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-sm font-medium text-slate-700">
          <UserRound className="h-4 w-4" />
          <span>Guest</span>
        </Link>
      </div>
    </header>
  );
}
