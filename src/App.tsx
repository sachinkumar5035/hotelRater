import { Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import HotelsPage from './pages/HotelsPage';
import HotelDetailsPage from './pages/HotelDetailsPage';
import TopRatedPage from './pages/TopRatedPage';
import ProfilePage from './pages/ProfilePage';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { UIProvider } from './context/UIContext';

function App() {
  return (
    <UIProvider>
      <div className="min-h-screen bg-background text-slate-900">
        <Navbar />
        <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/hotels" element={<HotelsPage />} />
            <Route path="/hotels/:id" element={<HotelDetailsPage />} />
            <Route path="/top-rated" element={<TopRatedPage />} />
            <Route path="/profile" element={<ProfilePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </UIProvider>
  );
}

export default App;
