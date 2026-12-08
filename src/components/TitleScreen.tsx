import React from 'react';
import { ArrowRight } from 'lucide-react';
import titleRoadtripBackdrop from '../assets/images/title_roadtrip_backdrop_1796753084041.jpg';

interface TitleScreenProps {
  onStart: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({ onStart }) => {
  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#142024] text-white flex flex-col justify-between">
      {/* Full-bleed illustrated key art backdrop */}
      <div className="absolute inset-0">
        <img
          src={titleRoadtripBackdrop}
          alt="Illustrated road trip from misty Seattle evergreens to sunny Arizona saguaros"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Measured scrim ensuring >= 4.5:1 contrast in upper negative space & lower band */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(16, 28, 32, 0.84) 0%, rgba(16, 28, 32, 0.56) 44%, rgba(20, 28, 30, 0.88) 100%)',
          }}
        />
      </div>

      {/* Top/Center Focal Lockup over calm negative space */}
      <div className="relative z-10 max-w-5xl mx-auto w-full px-6 pt-12 md:pt-16 pb-8 flex-1 flex flex-col justify-between">
        <div className="max-w-2xl space-y-5">
          {/* Custom inline SVG Journey Emblem */}
          <div className="flex items-center gap-3">
            <svg
              viewBox="0 0 64 36"
              className="w-14 h-8 shrink-0"
              aria-hidden="true"
            >
              <polygon points="8,30 16,10 24,30" fill="#34D399" opacity="0.9" />
              <path
                d="M20 30 Q32 16 44 26"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <rect x="49" y="10" width="5" height="20" rx="2.5" fill="#FDBA74" />
              <path
                d="M49 20 H44 V14 M54 18 H59 V13"
                fill="none"
                stroke="#FDBA74"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
            <span className="text-sm font-medium tracking-wide text-amber-100/90">
              Seattle, WA · University of Arizona · Future Horizon
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-white leading-[1.08]">
            The Game of My Life
          </h1>

          <p className="text-base sm:text-lg text-slate-100/90 max-w-xl leading-relaxed">
            Steer your Mini Cooper across 35 life milestones—from an engineering
            family in rainy Seattle to Alpha Phi sisterhood, Beau the cat,
            Tucson saguaros, and a thriving medical device sales career.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-5">
            <button
              type="button"
              data-start="true"
              onClick={onStart}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-semibold text-base shadow-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
            >
              <span>Start Journey</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Bottom 3-Stat & Crew Preview Strip */}
        <div className="mt-10 pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm">
          <div>
            <div className="text-xs text-amber-200/85 font-medium">
              Starting Net Worth
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
              $1,000
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              Farmland investments, Roth IRA &amp; career income
            </p>
          </div>
          <div>
            <div className="text-xs text-emerald-200/85 font-medium">
              Resilience &amp; Growth
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
              50 pts
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              Earned by overcoming setbacks &amp; showing grit
            </p>
          </div>
          <div>
            <div className="text-xs text-rose-200/85 font-medium">
              Fulfillment &amp; Crew
            </div>
            <div className="mt-1 font-mono tabular-nums text-2xl font-semibold text-white">
              50 hearts
            </div>
            <p className="mt-0.5 text-xs text-slate-300">
              Alpha Phi Sisters, Beau the Cat &amp; Dad aboard
            </p>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-300/80">
          Space / Enter Start · S Spin Wheel · Esc Pause · M Mute
        </p>
      </div>
    </main>
  );
};
