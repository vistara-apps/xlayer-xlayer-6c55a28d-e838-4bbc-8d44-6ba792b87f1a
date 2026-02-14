export const VIDEO_NFT_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with deployed contract
export const MODEL_NFT_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with deployed contract
export const DATASET_MARKETPLACE_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with deployed contract
export const DAO_FACTORY_ADDRESS = '0x0000000000000000000000000000000000000000'; // Replace with deployed contract

export const VIDEO_NFT_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'metadataURI', type: 'string' },
      { name: 'ipfsHash', type: 'string' },
      { name: 'prompt', type: 'string' },
    ],
    name: 'mintVideo',
    outputs: [{ name: 'tokenId', type: 'uint256' }],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'tokenURI',
    outputs: [{ name: '', type: 'string' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [{ name: 'owner', type: 'address' }],
    name: 'balanceOf',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
] as const;

export const MODEL_NFT_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'modelURI', type: 'string' },
      { name: 'description', type: 'string' },
      { name: 'pricePerUse', type: 'uint256' },
    ],
    name: 'mintModel',
    outputs: [{ name: 'tokenId', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [
      { name: 'tokenId', type: 'uint256' },
      { name: 'pricePerUse', type: 'uint256' },
    ],
    name: 'setLicensingTerms',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'tokenId', type: 'uint256' }],
    name: 'licenseModel',
    outputs: [],
    stateMutability: 'payable',
    type: 'function',
  },
] as const;
