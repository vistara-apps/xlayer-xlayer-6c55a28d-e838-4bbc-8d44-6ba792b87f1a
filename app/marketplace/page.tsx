'use client';

import { Header } from '@/components/Header';
import { VideoNFTCard } from '@/components/VideoNFTCard';

export default function MarketplacePage() {
  // Mock data - in production, fetch from blockchain
  const mockVideos = [
    {
      id: 1,
      title: 'Sunset Over Mountains',
      creator: '0x1234...5678',
      price: '0.5',
      thumbnail: 'https://via.placeholder.com/400x300',
      ipfsHash: 'QmExample1',
    },
    {
      id: 2,
      title: 'Cyberpunk City',
      creator: '0x8765...4321',
      price: '1.2',
      thumbnail: 'https://via.placeholder.com/400x300',
      ipfsHash: 'QmExample2',
    },
    {
      id: 3,
      title: 'Ocean Waves',
      creator: '0xabcd...efgh',
      price: '0.8',
      thumbnail: 'https://via.placeholder.com/400x300',
      ipfsHash: 'QmExample3',
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Video NFT Marketplace
          </h1>
          <p className="text-gray-400">
            Discover and collect AI-generated video NFTs on X Layer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockVideos.map((video) => (
            <VideoNFTCard key={video.id} video={video} />
          ))}
        </div>
      </main>
    </div>
  );
}
