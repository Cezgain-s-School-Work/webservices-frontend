import { useLogout } from '@/hooks/auth';
import { useAuthStore } from '@/lib/store';
import { Link } from '@tanstack/react-router';
import { LogOut, Menu, Search, X, Zap } from 'lucide-react';
import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user } = useAuthStore();
  const logoutMutation = useLogout();

  const handleLogout = async () => {
    logoutMutation.mutate();
  };

  return (
    <>
      <header className="bg-gradient-to-r from-slate-900 to-slate-800 text-white shadow-lg border-b border-slate-700">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-slate-700 rounded-lg transition-colors md:hidden"
              aria-label="Toggle menu">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
            <Link to="/" className="flex items-center gap-2 font-bold text-2xl">
              <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              RiftStats
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-slate-300 hover:text-white transition">
              Home
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/summoner" className="text-slate-300 hover:text-white transition flex items-center gap-2">
                  <Search className="w-4 h-4" />
                  Search
                </Link>
                <Link to="/builds" className="text-slate-300 hover:text-white transition">
                  Builds
                </Link>
                <div className="flex items-center gap-4">
                  <span className="text-slate-300">{user?.name}</span>
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 transition">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="text-slate-300 hover:text-white transition">
                  Login
                </Link>
                <Link
                  to="/auth/register"
                  className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 rounded-lg font-semibold transition">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>

        {isOpen && (
          <nav className="md:hidden bg-slate-800 border-t border-slate-700 p-4 space-y-3">
            <Link to="/" className="block text-slate-300 hover:text-white transition py-2">
              Home
            </Link>
            {isAuthenticated ? (
              <>
                <Link to="/summoner" className="block text-slate-300 hover:text-white transition py-2">
                  Search
                </Link>
                <Link to="/builds" className="block text-slate-300 hover:text-white transition py-2">
                  Builds
                </Link>
                <div className="pt-2 border-t border-slate-700">
                  <p className="text-slate-400 text-sm mb-3">{user?.name}</p>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 rounded-lg text-red-400 transition">
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                <Link to="/auth/login" className="block text-slate-300 hover:text-white transition py-2">
                  Login
                </Link>
                <Link
                  to="/auth/register"
                  className="block px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg font-semibold transition text-center">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        )}
      </header>
    </>
  );
}
