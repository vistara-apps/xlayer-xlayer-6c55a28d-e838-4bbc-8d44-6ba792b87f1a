'use client'

import { useAccount, useConnect, useDisconnect, useSwitchChain } from 'wagmi'
import { useEffect } from 'react'
import { xLayer } from '@/app/providers'

export default function WalletConnect() {
  const { address, isConnected, chain } = useAccount()
  const { connect, connectors } = useConnect()
  const { disconnect } = useDisconnect()
  const { switchChain } = useSwitchChain()

  useEffect(() => {
    if (isConnected && chain?.id !== xLayer.id) {
      switchChain({ chainId: xLayer.id })
    }
  }, [isConnected, chain, switchChain])

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-4">
        {chain?.id !== xLayer.id && (
          <button
            onClick={() => switchChain({ chainId: xLayer.id })}
            className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white shadow-md hover:bg-red-600 transition-colors"
          >
            Switch to X Layer
          </button>
        )}
        <div className="flex items-center gap-3 rounded-lg bg-gray-800 px-4 py-2 border border-gray-700">
          <div className="h-2 w-2 rounded-full bg-green-500"></div>
          <span className="text-sm font-medium text-white">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>
        <button
          onClick={() => disconnect()}
          className="rounded-lg bg-gray-700 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-600 transition-colors"
        >
          Disconnect
        </button>
      </div>
    )
  }

  return (
    <div className="flex gap-3">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector })}
          className="rounded-lg bg-blue-500 px-6 py-2 text-sm font-semibold text-white shadow-md hover:bg-blue-600 transition-colors"
        >
          Connect {connector.name}
        </button>
      ))}
    </div>
  )
}
