'use client'

import { useState } from 'react'
import { CloudArrowUpIcon, CircleStackIcon, CheckCircleIcon } from '@heroicons/react/24/outline'

export default function DatasetContribution() {
  const [isUploading, setIsUploading] = useState(false)
  const [uploadSuccess, setUploadSuccess] = useState(false)

  const handleUpload = () => {
    setIsUploading(true)
    setTimeout(() => {
      setIsUploading(false)
      setUploadSuccess(true)
      setTimeout(() => setUploadSuccess(false), 3000)
    }, 2000)
  }

  return (
    <div id="datasets" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Contribute Datasets, Earn OKB
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Share your text-to-video datasets and earn rewards when they're used to train AI models
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-4xl">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="rounded-lg bg-gray-900 p-8 shadow-xl border border-gray-800">
              <div className="flex items-center gap-3 mb-6">
                <div className="rounded-lg bg-green-500 bg-opacity-10 p-2 border border-green-500">
                  <CloudArrowUpIcon className="h-6 w-6 text-green-500" />
                </div>
                <h3 className="text-xl font-semibold text-white">Upload Dataset</h3>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Dataset Name
                  </label>
                  <input
                    type="text"
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="My Video Dataset"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    className="w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 focus:border-green-500 focus:outline-none focus:ring-2 focus:ring-green-500"
                    placeholder="Describe your dataset..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">
                    Upload Files
                  </label>
                  <div className="flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-700 border-dashed rounded-lg cursor-pointer bg-gray-800 hover:bg-gray-700 transition-colors">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        <CloudArrowUpIcon className="w-10 h-10 mb-3 text-gray-400" />
                        <p className="mb-2 text-sm text-gray-400">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">JSON, CSV, or ZIP files</p>
                      </div>
                      <input type="file" className="hidden" />
                    </label>
                  </div>
                </div>

                <button
                  onClick={handleUpload}
                  disabled={isUploading}
                  className="w-full flex items-center justify-center gap-2 rounded-lg bg-green-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-green-600 disabled:bg-gray-700 disabled:text-gray-500 transition-colors"
                >
                  {isUploading ? (
                    <>
                      <CloudArrowUpIcon className="h-5 w-5 animate-bounce" />
                      Uploading to IPFS...
                    </>
                  ) : uploadSuccess ? (
                    <>
                      <CheckCircleIcon className="h-5 w-5" />
                      Upload Successful!
                    </>
                  ) : (
                    <>
                      <CloudArrowUpIcon className="h-5 w-5" />
                      Upload Dataset
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="space-y-6">
              <div className="rounded-lg bg-gray-900 p-6 shadow-lg border border-gray-800">
                <h4 className="text-lg font-semibold text-white mb-4">Reward Structure</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Base Contribution</span>
                    <span className="text-green-500 font-semibold">10 OKB</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Per Model Training</span>
                    <span className="text-green-500 font-semibold">5 OKB</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-400">Quality Bonus</span>
                    <span className="text-green-500 font-semibold">Up to 50 OKB</span>
                  </div>
                </div>
              </div>

              <div className="rounded-lg bg-gray-900 p-6 shadow-lg border border-gray-800">
                <h4 className="text-lg font-semibold text-white mb-4">Top Contributors</h4>
                <div className="space-y-3">
                  {[
                    { address: '0x1234...5678', earned: '1,247 OKB' },
                    { address: '0x8765...4321', earned: '892 OKB' },
                    { address: '0xabcd...efgh', earned: '654 OKB' },
                  ].map((contributor, index) => (
                    <div key={index} className="flex items-center justify-between text-sm">
                      <span className="font-mono text-gray-400">{contributor.address}</span>
                      <span className="text-white font-semibold">{contributor.earned}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-blue-500 bg-opacity-10 p-6 border border-blue-500">
                <div className="flex items-start gap-3">
                  <CircleStackIcon className="h-6 w-6 text-blue-500 flex-shrink-0 mt-1" />
                  <div>
                    <h4 className="text-sm font-semibold text-white mb-2">Why Contribute?</h4>
                    <p className="text-sm text-gray-400">
                      Your datasets help train better AI models. Earn passive income in OKB every time your data is used, with transparent on-chain tracking.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
