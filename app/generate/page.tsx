'use client';

import { Header } from '@/components/Header';
import { VideoGenerator } from '@/components/VideoGenerator';

export default function GeneratePage() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Generate AI Video
          </h1>
          <p className="text-gray-400">
            Create hyperrealistic videos from text prompts and mint them as NFTs on X Layer
          </p>
        </div>
        <VideoGenerator />
      </main>
    </div>
  );
}
