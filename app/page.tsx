"use client"
import Header from "@/components/header"
import Hero from "@/components/hero"
import FeaturedCollection from "@/components/featured-collection"
import WhyChooseSafa from "@/components/why-choose-safa"
import CraftProcess from "@/components/craft-process"
import Newsletter from "@/components/newsletter"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <FeaturedCollection />
      <WhyChooseSafa />
      <CraftProcess />
      <Newsletter />
      <Footer />
    </div>
  )
}
