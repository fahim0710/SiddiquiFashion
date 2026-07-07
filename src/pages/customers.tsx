import * as React from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Star } from "lucide-react"

export default function Customers() {
  const nominated = [
    { name: "Matalan", country: "UK" },
    { name: "Tom Tailor", country: "Germany" },
    { name: "Bhs", country: "Bangladesh" }
  ];

  const others = [
    "East West Group", "JK Group", "Liz Fashion", 
    "Trade Route Sourcing Ltd.", "NZ Group", "Apparel Today", 
    "Ajax Sweater", "Grey Line BD", "Milina Fashion Co. Ltd.", 
    "Sparkling Sourcing", "Square Group", "Cordial Design", 
    "Mascot Garments Ltd.", "Pandughar Group", "Karooni Fashion Ltd."
  ];

  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />
      
      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-foreground">Our Customers</h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              We are proud to partner with leading global fashion brands and prominent regional manufacturers as their trusted accessories supplier.
            </p>
          </div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 py-16 lg:py-24">
          
          <div className="mb-20">
            <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Star className="text-[#C9A227] fill-[#C9A227]" size={24} /> 
              Nominated Buyers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {nominated.map((buyer) => (
                <div key={buyer.name} className="border-2 border-[#C9A227]/30 bg-white p-8 rounded-sm text-center shadow-sm hover:border-[#C9A227] transition-colors">
                  <div className="text-2xl font-bold text-foreground mb-2">{buyer.name}</div>
                  <div className="text-sm font-medium uppercase tracking-widest text-gray-500">{buyer.country}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold mb-8 border-b border-gray-100 pb-4">Valued Partners</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-4 gap-x-8 text-gray-700">
              {others.map((client) => (
                <div key={client} className="flex items-center gap-2 py-2 border-b border-gray-50">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-300"></span>
                  <span className="font-medium">{client}</span>
                </div>
              ))}
              <div className="flex items-center gap-2 py-2 border-b border-gray-50 italic text-gray-500">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-200"></span>
                <span>& many others...</span>
              </div>
            </div>
          </div>

        </div>
      </main>
      
      <Footer />
    </div>
  )
}