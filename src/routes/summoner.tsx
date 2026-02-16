import { useMatchHistory, useSummoner } from '@/hooks/queries';
import { createFileRoute } from '@tanstack/react-router';
import { AlertCircle, Loader, Search } from 'lucide-react';
import { useState } from 'react';

export const Route = createFileRoute('/summoner')({
  component: SummonerPage,
});

function SummonerPage() {
  const [gameName, setGameName] = useState('');
  const [tagLine, setTagLine] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const summonerQuery = useSummoner(gameName, tagLine);
  const matchesQuery = useMatchHistory(summonerQuery.data?.data?.puuid || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Summoner Analysis</h1>
          <p className="text-slate-400">Search for a summoner to analyze their performance</p>
        </div>

        <div className="bg-slate-800 rounded-lg shadow-lg p-8 border border-slate-700 mb-8">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <div className="flex-1">
              <input
                type="text"
                value={gameName}
                onChange={(e) => setGameName(e.target.value)}
                placeholder="Game Name"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <div className="flex-1">
              <input
                type="text"
                value={tagLine}
                onChange={(e) => setTagLine(e.target.value)}
                placeholder="Tag Line"
                className="w-full px-4 py-3 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition flex items-center gap-2">
              <Search className="w-5 h-5" />
              Search
            </button>
          </form>
        </div>

        {submitted && summonerQuery.isPending && (
          <div className="flex justify-center items-center gap-3">
            <Loader className="w-5 h-5 text-cyan-400 animate-spin" />
            <span className="text-slate-300">Loading summoner data...</span>
          </div>
        )}

        {summonerQuery.isError && (
          <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-4 flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
            <span className="text-red-400">Summoner not found</span>
          </div>
        )}

        {summonerQuery.data && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-2">Summoner Name</h3>
              <p className="text-2xl font-bold text-white">
                {summonerQuery.data.data.game_name}#{summonerQuery.data.data.tag_line}
              </p>
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-2">Level</h3>
              <p className="text-2xl font-bold text-cyan-400">{summonerQuery.data.data.summoner_level}</p>
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <h3 className="text-slate-400 text-sm uppercase tracking-wider mb-2">PUUID</h3>
              <p className="text-xs font-mono text-slate-300 truncate">{summonerQuery.data.data.puuid}</p>
            </div>
          </div>
        )}

        {matchesQuery.data && (
          <div>
            <h2 className="text-2xl font-bold text-white mb-4">Recent Matches</h2>
            <div className="space-y-3">
              {matchesQuery.data.data.map((match) => (
                <div
                  key={match.match_id}
                  className="bg-slate-800 rounded-lg p-4 border border-slate-700 hover:border-cyan-500/50 transition">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <p className="text-slate-400 text-sm mb-1">Match ID: {match.match_id.substring(0, 20)}...</p>
                      <p className="text-slate-300">Duration: {Math.floor(match.data.info.gameDuration / 60)}m</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-cyan-400">{match.score.toFixed(1)}</p>
                      <p className="text-slate-400 text-sm">Performance Score</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
