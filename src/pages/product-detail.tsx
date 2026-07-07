import * as React from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Link, useParams } from "wouter"
import { categories } from "@/lib/data"
import { ArrowLeft, CheckCircle2 } from "lucide-react"
import { Button } from "@/components/ui/button"

export default function ProductDetail() {
  const { id } = useParams()
  const category = categories.find(c => c.id === id)

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col pt-[72px]">
        <Header />
        <div className="flex-1 flex items-center justify-center flex-col gap-4">
          <h1 className="text-2xl font-bold">Product not found</h1>
          <Link href="/products" className="text-primary hover:underline">Return to products</Link>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />
      
      <main className="flex-1 bg-white">
        {/* Breadcrumb */}
        <div className="border-b border-gray-100 py-4 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-primary transition-colors">
              <ArrowLeft size={16} /> Back to Products
            </Link>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-12 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
            <div className="bg-gray-50 p-4 border border-gray-100 rounded-sm">
              <img 
                src={category.image} 
                alt={category.title} 
                className="w-full h-auto object-cover rounded-sm shadow-sm"
              />
            </div>
            
            <div className="space-y-8">
              <div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">{category.title}</h1>
                <p className="text-xl text-gray-600 leading-relaxed">{category.desc}</p>
              </div>

              <div className="bg-gray-50 border border-gray-100 p-6 rounded-sm">
                <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-2">Production Capacity</h3>
                <div className="font-mono text-3xl font-bold text-foreground">{category.capacity}</div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-lg border-b border-gray-100 pb-2">Technical Specifications</h3>
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">AZO-free raw materials used in all production runs</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">Strict quality assurance before packaging</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle2 className="text-primary shrink-0 mt-0.5" size={20} />
                    <span className="text-gray-700">Custom finishing available upon request</span>
                  </li>
                </ul>
              </div>

              <div className="pt-8 flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <Button className="w-full sm:w-auto h-12 px-8 text-base bg-primary hover:bg-primary/90">Request a Quote</Button>
                </Link>
                <Link href="/contact">
                  <Button variant="outline" className="w-full sm:w-auto h-12 px-8 text-base border-gray-300">Request Samples</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}