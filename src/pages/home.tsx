import * as React from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSlider } from "@/components/home/hero";
import { Link } from "wouter";
import { ArrowRight, Check } from "lucide-react";
import { categories } from "@/lib/data";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import previousWorkPhoto from "../../Photo for siddiqui/previous work.png";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col pt-[72px]">
      <Header />

      <main className="flex-1">
        <HeroSlider />

        {/* Trust Strip */}
        <section className="bg-gray-50 py-12 lg:pt-32 lg:pb-12 border-b border-gray-100 mt-0 lg:mt-0">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row items-center gap-6 justify-center">
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                Trusted by global fashion brands
              </span>
              <div className="flex flex-wrap items-center justify-center gap-3">
                {[
                  "Matalan (UK)",
                  "Tom Tailor (Germany)",
                  "Bhs (Bangladesh)",
                ].map((brand) => (
                  <div
                    key={brand}
                    className="px-4 py-2 border border-gray-200 bg-white text-sm font-semibold text-gray-700 rounded shadow-sm"
                  >
                    {brand}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* What We Do */}
        <section className="py-20 lg:py-28 bg-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                  Precision Manufacturing. <br />
                  <span className="text-gray-400">
                    Strict Quality Assurance.
                  </span>
                </h2>
                <p className="text-lg text-gray-600 leading-relaxed max-w-lg">
                  We're dedicated to producing accessories of the highest
                  quality — on time, at a competitive price — through strict
                  quality assurance at every stage.
                </p>
                <ul className="space-y-4 pt-4">
                  {[
                    "Printed labels, woven labels, hang tags, price tags",
                    "Polybags, backboards, lace, elastic, ribbon, button",
                    "AZO-free raw materials throughout",
                    "ILO & Bangladesh labor law compliant",
                    "No child labour — verified workforce age compliance",
                    "On-time delivery via dedicated Toyota delivery van",
                  ].map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <Check className="text-primary mt-1 shrink-0" size={18} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-4">
                  <Link
                    href="/about"
                    className="text-primary font-medium hover:underline inline-flex items-center gap-1"
                  >
                    Learn about our company <ArrowRight size={16} />
                  </Link>
                </div>
              </div>
              <div className="relative">
                <img
                  src={previousWorkPhoto}
                  alt="Siddiqui previous work"
                  className="w-full h-auto object-cover rounded-sm shadow-xl"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Products Grid */}
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-12">
              <div className="max-w-2xl space-y-4">
                <h2 className="text-3xl font-bold tracking-tight">
                  Our Production Lines
                </h2>
                <p className="text-gray-600">
                  A comprehensive suite of garment accessories manufactured to
                  exact specifications.
                </p>
              </div>
              <Link
                href="/products"
                className="text-primary font-medium hover:underline inline-flex items-center gap-1 whitespace-nowrap"
              >
                View all products <ArrowRight size={16} />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/products/${cat.id}`}
                  className="group bg-white border border-gray-100 hover:shadow-lg transition-all duration-300 rounded-sm overflow-hidden flex flex-col"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-gray-100">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-gray-600 mb-6 flex-1">
                      {cat.desc}
                    </p>
                    <div className="flex items-center justify-between border-t border-gray-100 pt-4 mt-auto">
                      <span className="font-mono text-xs bg-gray-50 text-gray-600 px-2 py-1 rounded">
                        Capacity: {cat.capacity}
                      </span>
                      <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                        <ArrowRight size={18} />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-16 bg-white border-b border-gray-100">
          <div className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4 divide-x divide-gray-100 text-center">
              {[
                { val: "44", label: "Total Employees" },
                { val: "3", label: "Nominated Buyers" },
                { val: "2M+", label: "Printed Labels / month" },
                { val: "AZO-free", label: "Material Compliance" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className={`flex flex-col items-center justify-center ${i === 0 ? "border-l-0" : ""}`}
                >
                  <div className="text-3xl md:text-4xl font-mono font-bold text-foreground mb-2">
                    {stat.val}
                  </div>
                  <div className="text-xs md:text-sm font-medium text-gray-500 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Quality & Compliance */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-4 md:px-6 relative z-10">
            <div className="flex flex-col lg:flex-row gap-16">
              <div className="lg:w-1/2 border-l-4 border-primary pl-8 space-y-8">
                <h2 className="text-3xl font-bold tracking-tight">
                  Ethical Production.
                  <br />
                  No Compromises.
                </h2>
                <div className="space-y-4 text-gray-700">
                  <p className="flex items-center gap-3 font-medium text-lg">
                    <Check className="text-primary" size={24} /> AZO-free raw
                    materials
                  </p>
                  <p className="flex items-center gap-3 font-medium text-lg">
                    <Check className="text-primary" size={24} /> ILO &
                    Bangladesh labor law compliant
                  </p>
                  <p className="flex items-center gap-3 font-medium text-lg">
                    <Check className="text-primary" size={24} /> Explicit No
                    Child Labour policy
                  </p>
                  <p className="flex items-center gap-3 font-medium text-lg">
                    <Check className="text-primary" size={24} /> Free medical
                    service
                  </p>
                  <p className="flex items-center gap-3 font-medium text-lg">
                    <Check className="text-primary" size={24} /> First aid, fire
                    extinguishers & trained team
                  </p>
                </div>
              </div>

              <div className="lg:w-1/2 bg-gray-50 p-8 rounded-sm border border-gray-100">
                <h3 className="font-bold text-xl mb-6">Compliance Overview</h3>
                <div className="space-y-4 text-gray-700 leading-relaxed">
                  <p>
                    Our compliance framework covers labor law, safety, and raw
                    material standards across the entire production process.
                  </p>
                  <p>
                    We maintain a zero child labor policy and monitor workplace
                    practices to align with international buyer expectations.
                  </p>
                </div>

                <Link
                  href="/quality"
                  className="mt-6 text-primary font-medium hover:underline inline-flex items-center gap-1"
                >
                  View detailed compliance report <ArrowRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gray-50 border-t border-gray-100">
          <div className="container mx-auto px-4 md:px-6 max-w-3xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Frequently Asked Questions
              </h2>
              <p className="text-gray-600">
                Direct answers about our capacity, compliance, and process.
              </p>
            </div>

            <Accordion
              type="single"
              collapsible
              className="w-full bg-white rounded-sm border border-gray-100 shadow-sm"
            >
              <AccordionItem value="item-1">
                <AccordionTrigger className="px-6 hover:bg-gray-50">
                  What do you specialize in?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                  Printed labels (2M/month), woven labels (1.5M/month), hang
                  tags (3M/month), price tags, polybags, and full packaging
                  accessories.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="px-6 hover:bg-gray-50">
                  What's your MOQ?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                  Contact us — volume depends on product type and finishing. We
                  are structured to handle both high-volume runs and specialized
                  smaller batches.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="px-6 hover:bg-gray-50">
                  What's your typical lead time?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                  We operate 16 hours daily across two shifts. Lead times vary
                  by order complexity, but our dual-shift structure allows for
                  aggressive turnaround on urgent orders. Contact us for
                  specific timelines.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-4">
                <AccordionTrigger className="px-6 hover:bg-gray-50">
                  Do you support export documentation?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                  Yes, we provide full support for export documentation. Please
                  contact our commercial team with your specific requirements.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-5">
                <AccordionTrigger className="px-6 hover:bg-gray-50">
                  Why Siddiqui Fashion Marks?
                </AccordionTrigger>
                <AccordionContent className="px-6 text-gray-600 leading-relaxed">
                  44 dedicated employees, 16-hour two-shift operation, and
                  trusted as nominated suppliers for international brands like
                  Matalan (UK), Tom Tailor (Germany), and Bhs (Bangladesh).
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
