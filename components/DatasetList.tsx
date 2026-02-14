'use client';

import { CircleStackIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export function DatasetList() {
  const mockDatasets = [
    {
      id: 1,
      title: 'Urban Landscapes Collection',
      contributor: '0x1234...5678',
      size: '2.5 GB',
      uses: 45,
      rewards: '12.5',
    },
    {
      id: 2,
      title: 'Portrait Photography Dataset',
      contributor: '0x8765...4321',
      size: '1.8 GB',
      uses: 32,
      rewards: '8.2',
    },
    {
      id: 3,
      title: 'Nature & Wildlife Videos',
      contributor: '0xabcd...efgh',
      size: '4.2 GB',
      uses: 67,
      rewards: '18.9',
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold text-white mb-4">
        Available Datasets
      </h2>

      {mockDatasets.map((dataset) => (
        <div
          key={dataset.id}
          className="bg-gray-900 rounded-lg p-6 border border-gray-800 hover:border-gray-700 transition-colors"
        >
          <div className="flex items-start justify-between mb-4">
            <div className="flex items-start space-x-3">
              <CircleStackIcon className="h-8 w-8 text-blue-500 flex-shrink-0" />
              <div>
                <h3 className="text-lg font-semibold text-white mb-1">
                  {dataset.title}
                </h3>
                <p className="text-sm text-gray-400">
                  by {dataset.contributor}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-400">Size</div>
              <div className="text-white font-semibold">{dataset.size}</div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1">Total Uses</div>
              <div className="text-lg font-semibold text-white">
                {dataset.uses}
              </div>
            </div>
            <div className="bg-gray-800 rounded-lg p-3">
              <div className="text-xs text-gray-400 mb-1 flex items-center space-x-1">
                <CurrencyDollarIcon className="h-3 w-3" />
                <span>Rewards Earned</span>
              </div>
              <div className="text-lg font-semibold text-green-500">
                {dataset.rewards} OKB
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
