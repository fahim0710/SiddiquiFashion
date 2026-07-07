import * as React from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Link } from "wouter"
import { categories } from "@/lib/data"
import { ArrowRight } from "lucide-react"

export default function Products() {
  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-foreground">Products Overview</h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              We manufacture a comprehensive suite of garment accessories. Every label, tag, and polybag is produced to exacting specifications with strict quality control.
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {categories.map((cat) => (
              <Link key={cat.id} href={`/products/${cat.id}`} className="group bg-white border border-gray-200 hover:border-primary transition-colors duration-300 rounded-sm overflow-hidden flex flex-col shadow-sm hover:shadow-md">
                <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                  <img src={cat.image} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h3 className="text-xl font-bold mb-3 text-foreground">{cat.title}</h3>
                  <p className="text-sm text-gray-600 mb-6 flex-1 leading-relaxed">{cat.desc}</p>
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                    <span className="font-mono text-xs bg-gray-50 text-gray-600 px-3 py-1 rounded-sm border border-gray-200">
                      Capacity: {cat.capacity}
                    </span>
                    <span className="text-primary font-medium flex items-center gap-1 text-sm">
                      Details <ArrowRight size={16} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
}