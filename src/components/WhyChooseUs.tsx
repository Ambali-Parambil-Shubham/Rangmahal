import React from 'react';
import { siteConfig } from '../config/siteConfig';

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-choose-us" className="py-24 lg:py-32 bg-beige-light border-b border-burgundy/10 scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Identification */}
        <div className="flex items-center gap-4 mb-12 sm:mb-16">
          <span className="text-[11px] font-mono tracking-widest uppercase text-burgundy font-medium">
            03 / Studio Distinction
          </span>
          <div className="h-px bg-burgundy/20 flex-1" />
          <span className="text-[11px] font-mono tracking-widest uppercase text-brandMuted hidden sm:block">
            Architectural Commitments
          </span>
        </div>

        {/* Studio Manifesto Grid: Asymmetric Layout eliminating generic AI card grids */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Studio Manifesto Statement */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-xs font-serif italic text-burgundy block mb-2">
                Execution Integrity
              </span>
              <h2 className="font-display text-3xl sm:text-4xl text-brandDark tracking-tight leading-tight">
                Built Upon Architectural Discipline
              </h2>
            </div>

            <p className="text-sm leading-relaxed text-brandDark/80 font-light text-justify">
              Rather than assembling off-the-shelf catalog interiors, Rangmahal by Shantam operates as a dedicated spatial atelier. Every project balances artistic vision with uncompromising structural and millwork oversight.
            </p>

            {/* Grounded Studio Credibility */}
            <div className="pt-6 border-t border-burgundy/20 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-xs font-mono uppercase tracking-wider text-brandMuted">Project Footprint</span>
                <span className="font-display text-sm font-semibold text-burgundy">100,000+ SQ.FT UNDERWAY</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-xs font-mono uppercase tracking-wider text-brandMuted">Regional Coverage</span>
                <span className="font-display text-xs sm:text-sm font-semibold text-brandDark">Prayagraj • Lucknow • Varanasi</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <span className="text-xs font-mono uppercase tracking-wider text-brandMuted">Design Direction</span>
                <span className="font-display text-sm font-semibold text-brandDark">Led Personally by Shantam</span>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Commitments (Hairline divided editorial list) */}
          <div className="lg:col-span-8 divide-y divide-burgundy/15 border-t border-b border-burgundy/15">
            {siteConfig.whyChooseUs.map((item, index) => (
              <div
                key={item.id}
                className="py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-start group"
              >
                {/* Large Architectural Numeral */}
                <div className="sm:col-span-2">
                  <span className="font-display text-3xl sm:text-4xl text-burgundy/40 group-hover:text-burgundy transition-colors duration-300 font-light">
                    0{index + 1}
                  </span>
                </div>

                {/* Principle Content */}
                <div className="sm:col-span-10 space-y-2">
                  <h3 className="font-display text-xl sm:text-2xl text-brandDark group-hover:text-burgundy transition-colors duration-300">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brandDark/80 font-light leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
