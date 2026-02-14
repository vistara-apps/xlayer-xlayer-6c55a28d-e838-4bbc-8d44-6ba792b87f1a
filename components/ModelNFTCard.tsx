'use client';

import { CubeIcon, ChartBarIcon } from '@heroicons/react/24/outline';

interface ModelNFTCardProps {
  model: {
    id: number;
    name: string;
    description: string;
    owner: string;
    pricePerUse: string;
    totalUses: number;
  };
}

export function ModelNFTCard({ model }: ModelNFTCardProps) {
  return (
    <div className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <CubeIcon className="h-12 w-12 text-green-500" />
        <div className="bg-green-500 bg-opacity-10 text-green-500 text-xs px-2 py-1 rounded">
          Available
        </div>
      </div>

      <h3 className="text-lg font-semibold text-white mb-2">
        {model.name}
      </h3>
      
      <p className="text-sm text-gray-400 mb-4">
        {model.description}
      </p>

      <div className="space-y-2 mb-4">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Owner</span>
          <span className="text-blue-500">{model.owner}</span>
        </div>
        
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">Price per Use</span>
          <span className="text-white font-semibold">{model.pricePerUse} OKB</span>
        </div>

        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Total Uses</span>
          <div className="flex items-center space-x-1">
            <ChartBarIcon className="h-4 w-4 text-gray-400" />
            <span className="text-white">{model.totalUses}</span>
          </div>
        </div>
      </div>

      <button className="w-full bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-lg font-semibold">
        License Model
      </button>
    </div>
  );
}
