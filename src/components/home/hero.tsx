import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
import homepageBanner from "../../../Photo for siddiqui/Sticker-04 - Wabsite Banner_page-0001.jpg";

export function HeroSlider() {
  return (
    <section className="relative w-full min-h-[50vh] md:min-h-[calc(100vh-72px)] overflow-hidden bg-white">
      {/* Slider Background Layer */}
      <div
        className="absolute inset-0 bg-contain bg-no-repeat bg-center md:bg-cover md:bg-top md:bg-fixed"
        style={{
          backgroundImage: `url(${homepageBanner})`,
          backgroundPosition: "center -10%",
        }}
        aria-label="Siddiqui Fashion Marks homepage banner slider"
        role="img"
      />
      <div className="absolute inset-0 bg-white/5 md:bg-white/10" />

      {/* Interactive Floating Content Layer */}
      <div className="relative z-10 min-h-[50vh] md:min-h-[calc(100vh-72px)] flex items-end">
        <div className="container mx-auto px-4 md:px-6 pb-6 md:pb-12 max-w-7xl">
          <div className="inline-flex items-center gap-2 rounded-sm bg-white/85 px-4 py-2 shadow-sm backdrop-blur-sm">
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-gray-700">
              Siddiqui Fashion Marks
            </span>
          </div>

          <div className="mt-4 max-w-2xl rounded-sm bg-white/85 p-5 md:p-6 shadow-sm backdrop-blur-sm">
            <p className="text-sm md:text-base text-gray-700 leading-relaxed">
              Garments accessories manufacturer with trusted quality, precise
              production, and a banner that now fills the homepage.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link
                href="/products/printed-labels"
                className="inline-flex items-center gap-2 text-foreground font-medium hover:text-primary transition-colors"
              >
                Explore more <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
