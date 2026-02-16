import { useAuthStore } from '@/lib/store';
import { createFileRoute, Link } from '@tanstack/react-router';
import { ArrowRight, BarChart3, Route as RouteIcon, Server, Shield, Sparkles, Waves, Zap } from 'lucide-react';

export const Route = createFileRoute('/')({ component: App });

function App() {
  const { isAuthenticated } = useAuthStore();

  const features = [
    {
      icon: <BarChart3 className="w-12 h-12 text-cyan-400" />,
      title: 'Performance Scoring',
      description:
        'Get detailed performance metrics for each match. Our scoring algorithm analyzes KPIs specific to your role.',
    },
    {
      icon: <Server className="w-12 h-12 text-cyan-400" />,
      title: 'Summoner Search',
      description:
        'Search for any summoner and view their match history with performance analysis. Powered by Riot API.',
    },
    {
      icon: <RouteIcon className="w-12 h-12 text-cyan-400" />,
      title: 'Build Creator',
      description: 'Create and save custom item builds for your champions. Share them with the community.',
    },
    {
      icon: <Shield className="w-12 h-12 text-cyan-400" />,
      title: 'Secure Authentication',
      description: 'Your data is protected with Laravel Sanctum. Sign in securely and manage your builds.',
    },
    {
      icon: <Waves className="w-12 h-12 text-cyan-400" />,
      title: 'Real-time Data',
      description: 'Cache data efficiently with TanStack Query. Get fresh data without unnecessary API calls.',
    },
    {
      icon: <Sparkles className="w-12 h-12 text-cyan-400" />,
      title: 'Modern Stack',
      description: 'Built with React 18, TanStack Router, and Tailwind CSS for a responsive experience.',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      {/* Hero Section */}
      <section className="px-4 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/50 rounded-full mb-6">
            <Zap className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400">MVP Now Live</span>
          </div>

          <h1 className="text-5xl sm:text-7xl font-bold text-white mb-6 leading-tight">
            Analyze Your League Performance with{' '}
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">RiftStats</span>
          </h1>

          <p className="text-xl text-slate-400 mb-8 max-w-2xl mx-auto">
            Transform raw League of Legends data into actionable insights. Track performance, create builds, and improve
            your gameplay.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            {isAuthenticated ? (
              <>
                <Link
                  to="/summoner"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-lg transition">
                  <BarChart3 className="w-5 h-5" />
                  Search Summoner
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/builds"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition border border-slate-600">
                  Create Build
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/auth/register"
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-lg transition">
                  Get Started
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/auth/login"
                  className="flex items-center justify-center px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-lg transition border border-slate-600">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-white text-center mb-16">Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-slate-800 rounded-lg p-8 border border-slate-700 hover:border-cyan-500/50 transition">
                <div className="mb-4">{feature.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-4 py-20 border-t border-slate-700">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to improve your gameplay?</h2>
          <p className="text-slate-400 mb-8">
            Start analyzing your League of Legends performance today with RiftStats.
          </p>
          {!isAuthenticated && (
            <Link
              to="/auth/register"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-bold rounded-lg transition">
              Sign Up Now
              <ArrowRight className="w-4 h-4" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
