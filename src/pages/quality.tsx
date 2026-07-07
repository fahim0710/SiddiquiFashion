import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Check } from "lucide-react";

export default function Quality() {
  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />

      <main className="flex-1 bg-white">
        <div className="bg-gray-50 border-b border-gray-100 py-16">
          <div className="container mx-auto px-4 md:px-6">
            <h1 className="text-4xl font-bold tracking-tight mb-4 text-foreground">
              Quality & Compliance
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl leading-relaxed">
              We believe quality is non-negotiable. Our operations adhere
              strictly to international standards, ethical labor practices, and
              rigorous quality assurance.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 md:px-6 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary block"></span> Compliance
                  Standards
                </h2>
                <ul className="space-y-4 text-gray-700 bg-white border border-gray-100 p-6 rounded-sm shadow-sm">
                  <li className="flex items-start gap-3">
                    <Check className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <strong className="block text-foreground">
                        AZO-Free Raw Materials
                      </strong>
                      <span className="text-sm">
                        All our raw materials are guaranteed AZO-free, safe for
                        skin contact, and meet international testing standards.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <strong className="block text-foreground">
                        ILO Compliant
                      </strong>
                      <span className="text-sm">
                        We strictly adhere to International Labour Organization
                        conventions.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <strong className="block text-foreground">
                        Bangladesh Labor Law
                      </strong>
                      <span className="text-sm">
                        Full adherence to national regulations regarding working
                        hours, compensation, and workplace safety.
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <Check className="text-primary mt-1 shrink-0" size={20} />
                    <div>
                      <strong className="block text-foreground">
                        Zero Child Labour
                      </strong>
                      <span className="text-sm">
                        Explicit policy verified by workforce age demographics.
                        No employee is under 18.
                      </span>
                    </div>
                  </li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                  <span className="w-2 h-8 bg-primary block"></span> Environment
                  Policy
                </h2>
                <div className="bg-gray-50 p-6 border-l-4 border-gray-300 text-gray-700 italic leading-relaxed text-lg">
                  "We are devoted to producing without harming the environment,
                  considering the health and protection of our employees, and
                  ensuring hygienic and safe working conditions per Bangladesh's
                  environmental laws and regulations."
                </div>
              </section>

              <div className="bg-gray-50 border border-gray-200 p-4 text-sm text-gray-600 rounded-sm">
                <strong>Note:</strong> Certification logos (BSCI, Sedex, ISO,
                OEKO-TEX) are updated frequently. Please contact our commercial
                team for our current certification status and copies of valid
                certificates.
              </div>
            </div>

            <div className="space-y-12">
              <section>
                <h2 className="text-2xl font-bold mb-6">Health & Safety</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-white border border-gray-200 p-6 shadow-sm rounded-sm text-center">
                    <div className="text-primary mb-3 flex justify-center">
                      <Check size={32} />
                    </div>
                    <strong className="block text-foreground mb-2">
                      Free Medical Service
                    </strong>
                    <span className="text-sm text-gray-600">
                      On-site support for all workers
                    </span>
                  </div>
                  <div className="bg-white border border-gray-200 p-6 shadow-sm rounded-sm text-center">
                    <div className="text-primary mb-3 flex justify-center">
                      <Check size={32} />
                    </div>
                    <strong className="block text-foreground mb-2">
                      Fire Safety
                    </strong>
                    <span className="text-sm text-gray-600">
                      Extinguishers & trained firefighting team
                    </span>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
