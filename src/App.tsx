import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import HomePage from './pages/HomePage';
import HotelsPage from './pages/HotelsPage';
import HotelDetailsPage from './pages/HotelDetailsPage';
import TopRatedPage from './pages/TopRatedPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import { UIProvider } from './context/UIContext';
import { RootState } from './store/store';

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
}

function App() {
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  return (
    <UIProvider>
      <div className="min-h-screen bg-background text-slate-900 flex flex-col">
        {isAuthenticated && <Navbar />}
        <main className={isAuthenticated ? 'mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-1' : 'flex-1'}>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
            <Route path="/hotels" element={<ProtectedRoute><HotelsPage /></ProtectedRoute>} />
            <Route path="/hotels/:id" element={<ProtectedRoute><HotelDetailsPage /></ProtectedRoute>} />
            <Route path="/top-rated" element={<ProtectedRoute><TopRatedPage /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
          </Routes>
        </main>
        {isAuthenticated && <Footer />}
      </div>
    </UIProvider>
  );
}

export default App;
