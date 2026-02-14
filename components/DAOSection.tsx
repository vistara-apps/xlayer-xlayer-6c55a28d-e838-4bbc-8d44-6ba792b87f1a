'use client'

import { useState } from 'react'
import { UsersIcon, PlusCircleIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

interface DAO {
  id: number
  name: string
  description: string
  members: number
  treasury: string
  proposals: number
}

export default function DAOSection() {
  const [daos] = useState<DAO[]>([
    {
      id: 1,
      name: 'Cinematic Creators',
      description: 'Collaborative DAO for producing high-quality cinematic AI videos',
      members: 47,
      treasury: '1,247 OKB',
      proposals: 12,
    },
    {
      id: 2,
      name: 'Anime Alliance',
      description: 'Community-driven anime video production and model development',
      members: 89,
      treasury: '2,103 OKB',
      proposals: 23,
    },
    {
      id: 3,
      name: 'Marketing Masters',
      description: 'Professional marketing video creation for brands and businesses',
      members: 34,
      treasury: '892 OKB',
      proposals: 8,
    },
  ])

  return (
    <div id="daos" className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Collaborative Video DAOs
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Join or create DAOs to collaborate on AI video projects with transparent governance
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3">
          {daos.map((dao) => (
            <div
              key={dao.id}
              className="flex flex-col rounded-lg bg-gray-800 p-6 shadow-lg border border-gray-700 hover:border-blue-500 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-lg bg-blue-500 bg-opacity-10 p-2 border border-blue-500">
                  <UsersIcon className="h-6 w-6 text-blue-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">{dao.name}</h3>
              </div>
              
              <p className="mt-4 text-sm text-gray-400 flex-grow">
                {dao.description}
              </p>

              <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-white">{dao.members}</div>
                  <div className="text-xs text-gray-400 mt-1">Members</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-500">{dao.treasury.split(' ')[0]}</div>
                  <div className="text-xs text-gray-400 mt-1">Treasury</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-blue-500">{dao.proposals}</div>
                  <div className="text-xs text-gray-400 mt-1">Proposals</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <button className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-4 py-3 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition-colors">
                  <CheckCircleIcon className="h-5 w-5" />
                  Join DAO
                </button>
                <button className="w-full rounded-lg border border-gray-700 px-4 py-2 text-sm font-semibold text-gray-300 hover:bg-gray-700 hover:text-white transition-colors">
                  View Proposals
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <button className="inline-flex items-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-sm font-semibold text-white shadow-md hover:bg-green-600 transition-colors">
            <PlusCircleIcon className="h-5 w-5" />
            Create New DAO
          </button>
        </div>

        <div className="mt-16 rounded-lg bg-gray-800 p-8 border border-gray-700">
          <h3 className="text-xl font-semibold text-white mb-4">How DAOs Work</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">1</div>
              <h4 className="text-sm font-semibold text-white mb-2">Pool Resources</h4>
              <p className="text-sm text-gray-400">
                Members contribute OKB and Model NFTs to the DAO treasury
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-500 mb-2">2</div>
              <h4 className="text-sm font-semibold text-white mb-2">Collaborate</h4>
              <p className="text-sm text-gray-400">
                Create proposals and vote on video projects and resource allocation
              </p>
            </div>
            <div>
              <div className="text-3xl font-bold text-red-500 mb-2">3</div>
              <h4 className="text-sm font-semibold text-white mb-2">Share Revenue</h4>
              <p className="text-sm text-gray-400">
                Profits are distributed transparently based on DAO token holdings
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
