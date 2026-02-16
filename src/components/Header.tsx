import { useAuthStore } from '@/lib/store';
import { Link, useNavigate } from '@tanstack/react-router';
import { LogOut, Menu } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const { isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate({ to: '/' });
  };

  return (
    <header className="bg-slate-900 border-b border-slate-700 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg" />
          <span className="text-xl font-bold text-white hidden sm:inline">RiftStats</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {isAuthenticated ? (
            <>
              <Link to="/summoner" className="text-slate-300 hover:text-white transition">
                Search
              </Link>
              <Link to="/builds" className="text-slate-300 hover:text-white transition">
                Builds
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="text-slate-300 hover:text-white transition">
                Sign In
              </Link>
              <Link
                to="/auth/register"
                className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white rounded-lg transition">
                Sign Up
              </Link>
            </>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden text-slate-300 hover:text-white">
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <nav className="md:hidden bg-slate-800 border-t border-slate-700 px-4 py-4 space-y-3">
          {isAuthenticated ? (
            <>
              <Link to="/summoner" className="block text-slate-300 hover:text-white">
                Search
              </Link>
              <Link to="/builds" className="block text-slate-300 hover:text-white">
                Builds
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition">
                <LogOut className="w-4 h-4" />
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/auth/login" className="block text-slate-300 hover:text-white">
                Sign In
              </Link>
              <Link
                to="/auth/register"
                className="block px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 text-white rounded-lg text-center">
                Sign Up
              </Link>
            </>
          )}
        </nav>
      )}
    </header>
  );
}
