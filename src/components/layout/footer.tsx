import * as React from "react"
import { Link } from "wouter"
import { Button } from "@/components/ui/button"

export function Footer() {
  return (
    <footer className="bg-gray-100 pt-16 pb-8 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left: Logo & Slogan */}
          <div className="space-y-4">
            <Link href="/" className="inline-block">
              <span className="font-bold text-xl tracking-tight text-foreground">
                Siddiqui Fashion Marks
                <span className="text-primary font-black ml-[2px]">.</span>
              </span>
            </Link>
            <p className="text-sm text-gray-600 max-w-sm leading-relaxed">
              We are always with you — providing best services up to your door steps.
            </p>
          </div>

          {/* Middle: Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-500">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/products" className="text-sm text-gray-600 hover:text-primary transition-colors">Products</Link></li>
              <li><Link href="/machinery" className="text-sm text-gray-600 hover:text-primary transition-colors">Machinery</Link></li>
              <li><Link href="/quality" className="text-sm text-gray-600 hover:text-primary transition-colors">Quality</Link></li>
              <li><Link href="/customers" className="text-sm text-gray-600 hover:text-primary transition-colors">Customers</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-600 hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Right: Contact Details */}
          <div className="space-y-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-500">Contact</h4>
            <address className="not-italic space-y-2 text-sm text-gray-600">
              <p>244, New Circular Road, Bara Moghbazar<br />Dhaka-1217, Bangladesh</p>
              <p className="pt-2"><a href="tel:+880248312072" className="hover:text-primary transition-colors">+88-02-48312072</a></p>
              <p><a href="tel:+880258313654" className="hover:text-primary transition-colors">+88-02-58313654</a></p>
              <p className="pt-2"><a href="mailto:s.fashionmarks@gmail.com" className="hover:text-primary transition-colors">s.fashionmarks@gmail.com</a></p>
            </address>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Siddiqui Fashion Marks. All rights reserved.
          </p>
          <Link href="/contact">
            <Button variant="outline" className="border-primary text-primary hover:bg-primary hover:text-white rounded-sm text-xs h-8">
              Request a Sample
            </Button>
          </Link>
        </div>
      </div>
    </footer>
  )
}
