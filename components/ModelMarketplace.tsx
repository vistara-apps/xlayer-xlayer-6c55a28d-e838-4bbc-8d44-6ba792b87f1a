'use client'

import { useState } from 'react'
import { CubeIcon, CurrencyDollarIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

interface Model {
  id: number
  name: string
  description: string
  owner: string
  pricePerUse: string
  totalUses: number
  rating: number
}

export default function ModelMarketplace() {
  const [models] = useState<Model[]>([
    {
      id: 1,
      name: 'Cinematic Pro',
      description: 'Professional cinematic video generation with advanced lighting and camera movements',
      owner: '0x1234...5678',
      pricePerUse: '0.05',
      totalUses: 1247,
      rating: 4.8,
    },
    {
      id: 2,
      name: 'Anime Master',
      description: 'High-quality anime-style video generation with consistent character design',
      owner: '0x8765...4321',
      pricePerUse: '0.03',
      totalUses: 892,
      rating: 4.6,
    },
    {
      id: 3,
      name: 'Realistic Vision',
      description: 'Hyperrealistic video generation for product demos and marketing content',
      owner: '0xabcd...efgh',
      pricePerUse: '0.08',
      totalUses: 2103,
      rating: 4.9,
    },
  ])

  return (
    <div id="models" className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            AI Model Marketplace
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            License premium AI models from top creators and earn OKB from your own models
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {models.map((model) => (
            <div
              key={model.id}
              className="flex flex-col rounded-lg bg-gray-800 p-6 shadow-lg border border-gray-700 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500 bg-opacity-10 p-2 border border-blue-500">
                  <CubeIcon className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">{model.name}</h3>
              </div>
              
              <p className="mt-4 text-sm text-gray-400 flex-grow">
                {model.description}
              </p>

              <div className="mt-6 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Owner</span>
                  <span className="font-mono text-gray-300">{model.owner}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Total Uses</span>
                  <span className="text-white font-semibold">{model.totalUses.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Rating</span>
                  <span className="text-white font-semibold">{model.rating} / 5.0</span>
                </div>
              </div>

              <div className="mt-6 rounded-lg bg-gray-900 p-4 border border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Price per use</span>
                  <span className="text-lg font-bold text-white">{model.pricePerUse} OKB</span>
                </div>
              </div>

              <button className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition-colors">
                <CurrencyDollarIcon className="h-5 w-5" />
                License Model
              </button>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-green-600 transition-colors">
            List Your Model
          </button>
        </div>
      </div>
    </div>
  )
}
