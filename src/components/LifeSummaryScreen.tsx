import React from 'react';
import { Award, RotateCcw, Sparkles } from 'lucide-react';
import {
  buildPersonalizedReflection,
  formatCurrency,
  getPassengerCount,
} from '../game/engine';
import { GameState } from '../game/types';
import { MiniCooperCabinDashboard } from './MiniCooperArt';

interface LifeSummaryScreenProps {
  state: GameState;
  onPlayAgain: () => void;
}

export const LifeSummaryScreen: React.FC<LifeSummaryScreenProps> = ({
  state,
  onPlayAgain,
}) => {
  const reflection = buildPersonalizedReflection(state);
  const passengerCount = getPassengerCount(state.passengers);

  return (
    <main className="min-h-screen w-full bg-[#F3F5F4] text-slate-900 py-10 px-4 sm:px-6 flex items-center justify-center">
      <div className="w-full max-w-4xl rounded-2xl bg-white border border-slate-200 shadow-lg overflow-hidden">
        {/* Top Horizon Banner */}
        <div
          className="relative px-6 sm:px-10 py-8 text-white overflow-hidden"
          style={{
            background:
              'linear-gradient(125deg, #1E5B45 0%, #B45309 55%, #C2593F 100%)',
          }}
        >
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-amber-100">
                Seattle, WA · University of Arizona · Future Horizon
              </div>
              <h1 className="mt-1 font-display text-3xl sm:text-4xl font-bold">
                Life Summary · Future Horizon Reached
              </h1>
            </div>
            <button
              type="button"
              data-start="true"
              onClick={onPlayAgain}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white text-slate-900 hover:bg-amber-50 text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Play Again</span>
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-10 space-y-8">
          {/* 3 Final Stats Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-medium text-slate-500">
                Final Net Worth
              </div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-slate-900">
                {formatCurrency(state.stats.netWorth)}
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-medium text-slate-500">
                Resilience &amp; Growth
              </div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-emerald-700">
                {state.stats.resilience} pts
              </div>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
              <div className="text-xs font-medium text-slate-500">
                Fulfillment
              </div>
              <div className="mt-1 font-mono tabular-nums text-2xl font-bold text-rose-700">
                {state.stats.fulfillment} hearts
              </div>
            </div>
          </div>

          {/* Personalized Reflection */}
          <section className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-5 sm:p-6 space-y-2">
            <h2 className="font-display text-lg font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-700" aria-hidden="true" />
              <span>Your Story Reflection</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {reflection}
            </p>
          </section>

          {/* 2-Column Crew + Career & Dreams */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
            <MiniCooperCabinDashboard
              passengers={state.passengers}
              bought={state.miniCooperBought}
            />

            <div className="space-y-5">
              <div className="rounded-xl border border-slate-200 p-4 space-y-1.5">
                <div className="text-xs font-semibold text-slate-500">
                  Career Chosen ·{' '}
                  {state.majorPath === 'bme'
                    ? 'Biomedical Engineering'
                    : 'Physiology'}
                </div>
                <div className="font-display text-xl font-bold text-slate-900">
                  {state.career?.title ?? 'Medical Device Sales Rep'}
                </div>
                <div className="text-xs font-medium text-emerald-700">
                  {state.career?.salaryLabel ?? '$55k Base + High Commission'}
                </div>
                <p className="text-xs text-slate-600 leading-relaxed pt-1">
                  {state.career?.description}
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 p-4 space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="text-xs font-semibold text-slate-500 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-orange-600" aria-hidden="true" />
                    <span>Dreams Achieved</span>
                  </div>
                  <span className="text-xs font-mono tabular-nums text-slate-500">
                    {state.dreamsAchieved.length} collected
                  </span>
                </div>
                {state.dreamsAchieved.length > 0 ? (
                  <ul className="divide-y divide-slate-100">
                    {state.dreamsAchieved.map((dream) => (
                      <li key={dream.id} className="py-2 first:pt-0 last:pb-0">
                        <div className="text-sm font-semibold text-slate-900">
                          {dream.title}
                        </div>
                        <div className="text-xs text-slate-600">
                          {dream.description}
                        </div>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-500">
                    Ready to chase your next Future Horizon dream!
                  </p>
                )}
              </div>

              <div className="text-xs text-slate-500 tabular-nums">
                Completed in {state.turnCount} turns · {passengerCount}/3 Mini
                Cooper passengers aboard
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
