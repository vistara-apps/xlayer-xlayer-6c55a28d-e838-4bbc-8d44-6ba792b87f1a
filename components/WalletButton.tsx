'use client';

import { useAccount, useConnect, useDisconnect, useBalance } from 'wagmi';
import { WalletIcon, ArrowRightOnRectangleIcon } from '@heroicons/react/24/outline';
import { xLayer } from '@/lib/wagmi';
import { formatEther } from 'viem';

export function WalletButton() {
  const { address, isConnected } = useAccount();
  const { connect, connectors } = useConnect();
  const { disconnect } = useDisconnect();
  const { data: balance } = useBalance({
    address,
    chainId: xLayer.id,
  });

  if (isConnected && address) {
    return (
      <div className="flex items-center space-x-4">
        <div className="hidden sm:block text-right">
          <div className="text-sm text-gray-400">Balance</div>
          <div className="text-white font-semibold">
            {balance ? `${parseFloat(formatEther(balance.value)).toFixed(4)} OKB` : '0 OKB'}
          </div>
        </div>
        <div className="bg-gray-800 rounded-lg px-4 py-2 flex items-center space-x-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-white text-sm">
            {address.slice(0, 6)}...{address.slice(-4)}
          </span>
        </div>
        <button
          onClick={() => disconnect()}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2"
        >
          <ArrowRightOnRectangleIcon className="h-5 w-5" />
          <span className="hidden sm:inline">Disconnect</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex space-x-2">
      {connectors.map((connector) => (
        <button
          key={connector.id}
          onClick={() => connect({ connector, chainId: xLayer.id })}
          className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg flex items-center space-x-2 shadow-lg"
        >
          <WalletIcon className="h-5 w-5" />
          <span>Connect Wallet</span>
        </button>
      ))}
    </div>
  );
}
