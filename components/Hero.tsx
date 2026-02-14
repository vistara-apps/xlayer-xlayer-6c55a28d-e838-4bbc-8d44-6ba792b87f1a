import { SparklesIcon, CubeIcon, CircleStackIcon } from '@heroicons/react/24/outline'

export default function Hero() {
  return (
    <div className="relative isolate px-6 pt-14 lg:px-8">
      <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80">
        <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-blue-500 to-blue-900 opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
      </div>
      <div className="mx-auto max-w-4xl py-32 sm:py-48 lg:py-56">
        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Unleash Hyperrealistic AI Video on{' '}
            <span className="text-blue-500">X Layer</span>
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-300">
            Own, monetize, and collaborate on AI-generated video content. Built on X Layer for lightning-fast transactions and minimal gas fees with OKB.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
            <a
              href="#generate"
              className="rounded-lg bg-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg hover:bg-blue-600 transition-colors"
            >
              Start Creating
            </a>
            <a
              href="#models"
              className="text-sm font-semibold leading-6 text-gray-300 hover:text-white transition-colors"
            >
              Explore Models <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div className="flex flex-col items-center text-center">
            <div className="rounded-lg bg-blue-500 bg-opacity-10 p-3 border border-blue-500">
              <SparklesIcon className="h-8 w-8 text-blue-500" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">AI Video NFTs</h3>
            <p className="mt-2 text-sm text-gray-400">Generate and mint hyperrealistic videos as NFTs</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="rounded-lg bg-green-500 bg-opacity-10 p-3 border border-green-500">
              <CubeIcon className="h-8 w-8 text-green-500" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">Model Licensing</h3>
            <p className="mt-2 text-sm text-gray-400">Monetize your AI models with transparent licensing</p>
          </div>
          <div className="flex flex-col items-center text-center">
            <div className="rounded-lg bg-red-500 bg-opacity-10 p-3 border border-red-500">
              <CircleStackIcon className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="mt-4 text-lg font-semibold text-white">Dataset Rewards</h3>
            <p className="mt-2 text-sm text-gray-400">Earn OKB by contributing quality datasets</p>
          </div>
        </div>
      </div>
    </div>
  )
}
