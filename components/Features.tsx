import { 
  BoltIcon, 
  ShieldCheckIcon, 
  CurrencyDollarIcon,
  UsersIcon 
} from '@heroicons/react/24/outline'

export default function Features() {
  const features = [
    {
      name: 'Lightning Fast',
      description: 'X Layer delivers 5,000 TPS with instant finality for seamless NFT minting and trading.',
      icon: BoltIcon,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500',
    },
    {
      name: 'Secure Ownership',
      description: 'Immutable proof of creation and ownership for all your AI-generated content on-chain.',
      icon: ShieldCheckIcon,
      color: 'text-green-500',
      bgColor: 'bg-green-500',
    },
    {
      name: 'Minimal Gas Fees',
      description: 'Pay negligible fees in OKB compared to Ethereum, making micro-transactions viable.',
      icon: CurrencyDollarIcon,
      color: 'text-red-500',
      bgColor: 'bg-red-500',
    },
    {
      name: 'Collaborative DAOs',
      description: 'Create and join DAOs to collaborate on video projects with transparent governance.',
      icon: UsersIcon,
      color: 'text-gray-400',
      bgColor: 'bg-gray-500',
    },
  ]

  return (
    <div className="bg-gray-900 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-500">Powered by X Layer</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Everything you need to create and monetize AI videos
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Built on X Layer's high-performance blockchain infrastructure with full EVM compatibility and OKX ecosystem integration.
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
            {features.map((feature) => (
              <div key={feature.name} className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-white">
                  <div className={`rounded-lg ${feature.bgColor} bg-opacity-10 p-2 border border-gray-700`}>
                    <feature.icon className={`h-6 w-6 ${feature.color}`} aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-400">
                  <p className="flex-auto">{feature.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}
