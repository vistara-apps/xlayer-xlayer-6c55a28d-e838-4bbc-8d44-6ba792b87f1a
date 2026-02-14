'use client';

import { Header } from '@/components/Header';
import { DatasetUploader } from '@/components/DatasetUploader';
import { DatasetList } from '@/components/DatasetList';

export default function DatasetsPage() {
  return (
    <div className="bg-black min-h-screen">
      <Header />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">
            Dataset Marketplace
          </h1>
          <p className="text-gray-400">
            Contribute datasets and earn OKB rewards
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <DatasetUploader />
          </div>
          <div className="lg:col-span-2">
            <DatasetList />
          </div>
        </div>
      </main>
    </div>
  );
}
