# VividChain - AI Video NFT Platform on X Layer

Unleash Hyperrealistic AI Video: Own, Monetize, and Collaborate on X Layer.

## Features

- **On-Demand Video Minting**: Generate hyperrealistic AI videos and mint them as ERC-721 NFTs
- **AI Model Licensing**: Tokenize and license AI models with transparent on-chain payments
- **Dataset Contribution**: Earn OKB rewards by contributing quality datasets
- **Collaborative DAOs**: Create and join DAOs for video project collaboration

## Tech Stack

- **Frontend**: Next.js 15 + React 19
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2 + Viem
- **Styling**: Tailwind CSS
- **Icons**: Heroicons

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Integration

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000 with fast finality
- **Gas Fees**: Negligible compared to Ethereum

## Smart Contract Integration

This is a frontend-only demo. To enable full functionality:

1. Deploy ERC-721 contracts for Video NFTs and Model NFTs
2. Deploy ERC-20 contracts for DAO governance tokens
3. Implement dataset contribution tracking contracts
4. Add IPFS integration for decentralized storage
5. Connect to AI video generation API

## License

MIT
