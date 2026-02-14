'use client';

import { PlayIcon } from '@heroicons/react/24/solid';

interface VideoNFTCardProps {
  video: {
    id: number;
    title: string;
    creator: string;
    price: string;
    thumbnail: string;
    ipfsHash: string;
  };
}

export function VideoNFTCard({ video }: VideoNFTCardProps) {
  return (
    <div className="bg-gray-900 rounded-lg overflow-hidden border border-gray-800 hover:border-gray-700 transition-colors">
      <div className="relative aspect-video bg-gray-800">
        <div className="absolute inset-0 flex items-center justify-center">
          <PlayIcon className="h-16 w-16 text-white opacity-70" />
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-2">
          {video.title}
        </h3>
        
        <div className="flex justify-between items-center text-sm mb-4">
          <span className="text-gray-400">Creator</span>
          <span className="text-blue-500">{video.creator}</span>
        </div>

        <div className="flex justify-between items-center">
          <div>
            <div className="text-xs text-gray-400">Price</div>
            <div className="text-lg font-bold text-white">{video.price} OKB</div>
          </div>
          
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-semibold">
            Buy Now
          </button>
        </div>
      </div>
    </div>
  );
}
