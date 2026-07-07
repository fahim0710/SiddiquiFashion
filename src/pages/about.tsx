import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import nasirPhoto from "../../Photo for siddiqui/Nasir.png";
import helaliPhoto from "../../Photo for siddiqui/Helali.jpeg";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />

      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16 lg:py-24 relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-foreground">
              House of Quality Garments <br />
              Accessories Manufacturer
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl leading-relaxed font-medium">
              "We are always with you — providing best services up to your door
              steps."
            </p>
          </div>
          {/* Subtle background element */}
          <div className="absolute right-0 top-0 w-1/3 h-full bg-gray-100 skew-x-12 translate-x-24 opacity-50 z-0"></div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            <div className="lg:col-span-8 space-y-12">
              <section className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p>
                  Siddiqui Fashion Marks is a precision manufacturer of garment
                  accessories based in Dhaka, Bangladesh. We specialize in
                  producing woven labels, printed labels, hang tags, price tags,
                  polybags, and comprehensive packaging solutions for
                  international buyers, merchandisers, and sourcing agents.
                </p>
                <p>
                  Built on a foundation of strict quality assurance and ethical
                  labor practices, we operate a two-shift, 16-hour daily
                  production cycle to meet aggressive turnaround times without
                  compromising on precision.
                </p>
              </section>

              <section className="bg-gray-50 p-8 border-l-4 border-primary rounded-r-sm">
                <h2 className="text-2xl font-bold mb-4 text-foreground">
                  Our Environment Policy
                </h2>
                <p className="text-gray-700 leading-relaxed italic">
                  "We are devoted to producing without harming the environment,
                  considering the health and protection of our employees, and
                  ensuring hygienic and safe working conditions per Bangladesh's
                  environmental laws and regulations."
                </p>
              </section>
            </div>

            <div className="lg:col-span-4 space-y-8">
              <div className="border border-gray-200 p-6 rounded-sm bg-white shadow-sm">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-6 border-b border-gray-100 pb-2">
                  Management
                </h3>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <img
                      src={nasirPhoto}
                      alt="Siddiqui Nasir Uddin"
                      className="h-20 w-20 rounded-sm object-cover border border-gray-200 shrink-0"
                    />
                    <div>
                      <span className="block text-sm text-gray-500">
                        Managing Director
                      </span>
                      <strong className="text-foreground text-lg">
                        Siddiqui Nasir Uddin
                      </strong>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <img
                      src={helaliPhoto}
                      alt="Shuaib Ahmad Helali"
                      className="h-20 w-20 rounded-sm object-cover border border-gray-200 shrink-0"
                    />
                    <div>
                      <span className="block text-sm text-gray-500">CEO</span>
                      <strong className="text-foreground text-lg">
                        Shuaib Ahmad Helali
                      </strong>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border border-gray-200 p-6 rounded-sm bg-gray-50">
                <h3 className="font-bold text-sm uppercase tracking-widest text-gray-500 mb-4 border-b border-gray-200 pb-2">
                  Headquarters
                </h3>
                <address className="not-italic text-gray-700 leading-relaxed">
                  244, New Circular Road
                  <br />
                  Bara Moghbazar
                  <br />
                  Dhaka-1217, Bangladesh
                </address>
                <div className="pt-6">
                  <Link href="/contact">
                    <Button
                      variant="outline"
                      className="w-full bg-white border-primary text-primary hover:bg-primary hover:text-white rounded-sm"
                    >
                      Get Directions
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
