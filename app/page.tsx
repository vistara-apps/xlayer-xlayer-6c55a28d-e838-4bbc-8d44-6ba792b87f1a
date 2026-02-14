import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Features from '@/components/Features'
import VideoGenerator from '@/components/VideoGenerator'
import ModelMarketplace from '@/components/ModelMarketplace'
import DatasetContribution from '@/components/DatasetContribution'
import DAOSection from '@/components/DAOSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <Hero />
        <Features />
        <VideoGenerator />
        <ModelMarketplace />
        <DatasetContribution />
        <DAOSection />
      </main>
      <Footer />
    </div>
  )
}
