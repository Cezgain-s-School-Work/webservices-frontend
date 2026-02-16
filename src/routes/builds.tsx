import { useBuilds, useCreateBuild } from '@/hooks/queries';
import { createFileRoute } from '@tanstack/react-router';
import { AlertCircle, CheckCircle, Plus } from 'lucide-react';
import { useState } from 'react';

export const Route = createFileRoute('/builds')({
  component: BuildsPage,
});

const CHAMPIONS = ['Jinx', 'Ezreal', 'Vayne', 'Caitlyn', 'Jhin', 'Ahri', 'Lux', 'Yasuo', 'Lee Sin', 'Thresh'];
const ITEMS = [
  { id: 3031, name: 'Infinity Edge' },
  { id: 3094, name: 'Rapid Firecannon' },
  { id: 3087, name: 'Statikk Shiv' },
  { id: 3036, name: "Lord Dominik's Regards" },
  { id: 3072, name: 'Manamune' },
  { id: 3139, name: 'The Collector' },
];

function BuildsPage() {
  const [showForm, setShowForm] = useState(false);
  const [champion, setChampion] = useState('');
  const [buildName, setBuildName] = useState('');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [description, setDescription] = useState('');
  const [isPublic, setIsPublic] = useState(false);

  const buildsQuery = useBuilds();
  const createMutation = useCreateBuild();

  const handleAddItem = (itemId: number) => {
    if (selectedItems.length < 6 && !selectedItems.includes(itemId)) {
      setSelectedItems([...selectedItems, itemId]);
    }
  };

  const handleRemoveItem = (itemId: number) => {
    setSelectedItems(selectedItems.filter((id) => id !== itemId));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    createMutation.mutate(
      {
        champion_name: champion,
        build_name: buildName,
        items: selectedItems,
        description,
        is_public: isPublic,
      },
      {
        onSuccess: () => {
          setChampion('');
          setBuildName('');
          setSelectedItems([]);
          setDescription('');
          setIsPublic(false);
          setShowForm(false);
        },
      },
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-white mb-2">Builds</h1>
            <p className="text-slate-400">Create and manage your custom item builds</p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white font-semibold rounded-lg transition">
            <Plus className="w-5 h-5" />
            New Build
          </button>
        </div>

        {showForm && (
          <div className="bg-slate-800 rounded-lg shadow-lg p-8 border border-slate-700 mb-8">
            <h2 className="text-xl font-bold text-white mb-6">Create New Build</h2>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Champion</label>
                  <select
                    value={champion}
                    onChange={(e) => setChampion(e.target.value)}
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-cyan-500"
                    required>
                    <option value="">Select a champion</option>
                    {CHAMPIONS.map((champ) => (
                      <option key={champ} value={champ}>
                        {champ}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Build Name</label>
                  <input
                    type="text"
                    value={buildName}
                    onChange={(e) => setBuildName(e.target.value)}
                    placeholder="e.g., Crit Build, AP Build"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-3">Items (up to 6)</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 p-4 bg-slate-700/50 rounded-lg border border-slate-600 mb-4">
                  {ITEMS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleAddItem(item.id)}
                      disabled={selectedItems.includes(item.id) || selectedItems.length >= 6}
                      className={`p-3 rounded-lg text-sm font-medium transition ${
                        selectedItems.includes(item.id)
                          ? 'bg-cyan-500 text-white'
                          : 'bg-slate-600 text-slate-300 hover:bg-slate-500'
                      } disabled:opacity-50 disabled:cursor-not-allowed`}>
                      {item.name}
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {selectedItems.map((itemId) => {
                    const item = ITEMS.find((i) => i.id === itemId);
                    return (
                      <div
                        key={itemId}
                        className="flex items-center gap-2 px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded-lg">
                        <span className="text-cyan-400 text-sm">{item?.name}</span>
                        <button
                          type="button"
                          onClick={() => handleRemoveItem(itemId)}
                          className="text-cyan-400 hover:text-cyan-300">
                          ×
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your build strategy..."
                  className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 resize-none h-20"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="is_public"
                  checked={isPublic}
                  onChange={(e) => setIsPublic(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-600 text-cyan-500 focus:ring-cyan-500"
                />
                <label htmlFor="is_public" className="text-slate-300">
                  Make this build public
                </label>
              </div>

              {createMutation.isError && (
                <div className="p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm flex items-center gap-2">
                  <AlertCircle className="w-4 h-4" />
                  {createMutation.error instanceof Error ? createMutation.error.message : 'Failed to create build'}
                </div>
              )}

              <div className="flex gap-4">
                <button
                  type="submit"
                  disabled={createMutation.isPending}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 disabled:opacity-50 text-white font-semibold rounded-lg transition">
                  {createMutation.isPending ? 'Creating...' : 'Create Build'}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition">
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {createMutation.isSuccess && (
          <div className="p-4 bg-green-500/10 border border-green-500/50 rounded-lg text-green-400 flex items-center gap-2 mb-6">
            <CheckCircle className="w-5 h-5" />
            Build created successfully!
          </div>
        )}

        {buildsQuery.isPending && <div className="text-center text-slate-400">Loading builds...</div>}

        {buildsQuery.data && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {buildsQuery.data.data.map((build) => (
              <div
                key={build.id}
                className="bg-slate-800 rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-bold text-white">{build.build_name}</h3>
                    <p className="text-cyan-400 text-sm">{build.champion_name}</p>
                  </div>
                  {build.is_public && (
                    <span className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-cyan-400 text-xs">
                      Public
                    </span>
                  )}
                </div>

                {build.description && <p className="text-slate-400 text-sm mb-3">{build.description}</p>}

                <div className="mb-4">
                  <p className="text-xs text-slate-500 mb-2">Items:</p>
                  <div className="flex flex-wrap gap-1">
                    {build.items.map((itemId) => {
                      const item = ITEMS.find((i) => i.id === itemId);
                      return (
                        <span key={itemId} className="px-2 py-1 bg-slate-700 rounded text-xs text-slate-300">
                          {item?.name || itemId}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
