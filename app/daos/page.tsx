'use client';

import { Header } from '@/components/Header';
import { DAOCard } from '@/components/DAOCard';
import { PlusIcon } from '@heroicons/react/24/outline';

export default function DAOsPage() {
  const mockDAOs = [
    {
      id: 1,
      name: 'Cinematic Creators DAO',
      description: 'Collaborative production of cinematic AI videos',
      members: 24,
      treasury: '125.5',
      proposals: 8,
    },
    {
      id: 2,
      name: 'Anime Studio Collective',
      description: 'Creating anime-style content together',
      members: 18,
      treasury: '89.2',
      proposals: 5,
    },
    {
      id: 3,
      name: 'Documentary Filmmakers',
      description: 'AI-powered documentary production',
      members: 31,
      treasury: '203.8',
      proposals: 12,
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              Collaborative DAOs
            </h1>
            <p className="text-gray-400">
              Join or create DAOs for collaborative video projects
            </p>
          </div>
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold flex items-center space-x-2 shadow-lg">
            <PlusIcon className="h-5 w-5" />
            <span>Create DAO</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockDAOs.map((dao) => (
            <DAOCard key={dao.id} dao={dao} />
          ))}
        </div>
      </main>
    </div>
  );
}
