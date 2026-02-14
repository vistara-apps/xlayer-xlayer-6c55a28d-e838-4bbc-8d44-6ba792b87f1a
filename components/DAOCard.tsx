'use client';

import { UsersIcon, CurrencyDollarIcon, DocumentTextIcon } from '@heroicons/react/24/outline';

interface DAOCardProps {
  dao: {
    id: number;
    name: string;
    description: string;
    members: number;
    treasury: string;
    proposals: number;
  };
}

export function DAOCard({ dao }: DAOCardProps) {
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <h3 className="text-xl font-semibold text-white mb-2">
        {dao.name}
      </h3>
      
      <p className="text-sm text-gray-400 mb-6">
        {dao.description}
      </p>

      <div className="space-y-3 mb-6">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-400">
            <UsersIcon className="h-4 w-4" />
            <span>Members</span>
          </div>
          <span className="text-white font-semibold">{dao.members}</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-400">
            <CurrencyDollarIcon className="h-4 w-4" />
            <span>Treasury</span>
          </div>
          <span className="text-green-500 font-semibold">{dao.treasury} OKB</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2 text-gray-400">
            <DocumentTextIcon className="h-4 w-4" />
            <span>Active Proposals</span>
          </div>
          <span className="text-white font-semibold">{dao.proposals}</span>
        </div>
      </div>

      <button className="w-full bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
        Join DAO
      </button>
    </div>
  );
}
