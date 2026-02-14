'use client';

import { Header } from '@/components/Header';
import { ModelNFTCard } from '@/components/ModelNFTCard';

export default function ModelsPage() {
  const mockModels = [
    {
      id: 1,
      name: 'Hyperrealistic Portrait Model',
      description: 'Fine-tuned model for generating photorealistic human portraits',
      owner: '0x1234...5678',
      pricePerUse: '0.1',
      totalUses: 245,
    },
    {
      id: 2,
      name: 'Cinematic Landscape Generator',
      description: 'Specialized in creating epic landscape scenes with cinematic quality',
      owner: '0x8765...4321',
      pricePerUse: '0.15',
      totalUses: 189,
    },
    {
      id: 3,
      name: 'Anime Style Converter',
      description: 'Transform any scene into beautiful anime-style animation',
      owner: '0xabcd...efgh',
      pricePerUse: '0.08',
      totalUses: 512,
    },
  ];

  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            AI Model Marketplace
          </h1>
          <p className="text-gray-400">
            License AI models for your video generation projects
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockModels.map((model) => (
            <ModelNFTCard key={model.id} model={model} />
          ))}
        </div>
      </main>
    </div>
  );
}
