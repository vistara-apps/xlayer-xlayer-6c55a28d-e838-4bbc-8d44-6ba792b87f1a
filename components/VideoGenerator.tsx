'use client'

import { useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { parseEther } from 'viem'
import { VideoCameraIcon, SparklesIcon } from '@heroicons/react/24/outline'

export default function VideoGenerator() {
  const [prompt, setPrompt] = useState('')
  const [duration, setDuration] = useState('5')
  const [style, setStyle] = useState('realistic')
  const [isGenerating, setIsGenerating] = useState(false)
  
  const { address, isConnected } = useAccount()
  const { writeContract, data: hash } = useWriteContract()
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash })

  const estimatedCost = (parseInt(duration) * 0.001).toFixed(4)

  const handleGenerate = async () => {
    if (!isConnected || !prompt) return
    
    setIsGenerating(true)
    
    // Simulate AI generation (in production, this would call your AI service)
    setTimeout(() => {
      setIsGenerating(false)
      alert('Video generation complete! In production, this would mint an NFT with the video metadata.')
    }, 3000)
  }

  return (
    <div id="generate" className="bg-black py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Generate AI Video NFTs
          </h2>
          <p className="mt-4 text-lg text-gray-400">
            Create hyperrealistic videos from text prompts and mint them as NFTs on X Layer
          </p>
        </div>
        
        <div className="mx-auto mt-16 max-w-3xl">
          <div className="rounded-lg bg-gray-900 p-8 shadow-xl border border-gray-800">
            <div className="space-y-6">
              <div>
                <label htmlFor="prompt" className="block text-sm font-medium text-gray-300">
                  Video Prompt
                </label>
                <textarea
                  id="prompt"
                  rows={4}
                  className="mt-2 block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white placeholder-gray-500 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe the video you want to generate..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="duration" className="block text-sm font-medium text-gray-300">
                    Duration (seconds)
                  </label>
                  <select
                    id="duration"
                    className="mt-2 block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={duration}
                    onChange={(e) => setDuration(e.target.value)}
                  >
                    <option value="5">5 seconds</option>
                    <option value="10">10 seconds</option>
                    <option value="15">15 seconds</option>
                    <option value="30">30 seconds</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="style" className="block text-sm font-medium text-gray-300">
                    Style
                  </label>
                  <select
                    id="style"
                    className="mt-2 block w-full rounded-lg border border-gray-700 bg-gray-800 px-4 py-3 text-white focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={style}
                    onChange={(e) => setStyle(e.target.value)}
                  >
                    <option value="realistic">Realistic</option>
                    <option value="cinematic">Cinematic</option>
                    <option value="animated">Animated</option>
                    <option value="artistic">Artistic</option>
                  </select>
                </div>
              </div>

              <div className="rounded-lg bg-gray-800 p-4 border border-gray-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-400">Estimated Cost</span>
                  <span className="text-lg font-semibold text-white">{estimatedCost} OKB</span>
                </div>
                <p className="mt-2 text-xs text-gray-500">
                  Includes AI generation + NFT minting on X Layer
                </p>
              </div>

              <button
                onClick={handleGenerate}
                disabled={!isConnected || !prompt || isGenerating}
                className="w-full flex items-center justify-center gap-2 rounded-lg bg-blue-500 px-6 py-3 text-base font-semibold text-white shadow-lg hover:bg-blue-600 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition-colors"
              >
                {isGenerating ? (
                  <>
                    <SparklesIcon className="h-5 w-5 animate-spin" />
                    Generating Video...
                  </>
                ) : (
                  <>
                    <VideoCameraIcon className="h-5 w-5" />
                    Generate & Mint NFT
                  </>
                )}
              </button>

              {!isConnected && (
                <p className="text-center text-sm text-red-500">
                  Please connect your wallet to generate videos
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
