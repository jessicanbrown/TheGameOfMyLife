import React, { useState } from 'react';
import {
  CheckCircle2,
  Compass,
  Sparkles,
  X,
} from 'lucide-react';
import { formatCurrency } from '../game/engine';
import {
  ActionChoice,
  BoardTile,
  CareerCard,
  DreamCard,
  PendingModal,
  StatDelta,
} from '../game/types';

interface SpaceModalProps {
  modal: PendingModal | null;
  inspectedTile: BoardTile | null;
  onAckTile: () => void;
  onChooseCrossroads: (choice: 'physiology' | 'bme') => void;
  onSelectCareer: (careerId: CareerCard['id']) => void;
  onChooseAction: (choiceId: ActionChoice['id']) => void;
  onSelectDream: (dreamId: DreamCard['id']) => void;
  onCloseInspect: () => void;
}

function DeltaSummary({ delta }: { delta?: StatDelta }) {
  if (!delta) return null;
  const items: Array<{ label: string; positive: boolean }> = [];
  if (delta.netWorth) {
    items.push({
      label: `${delta.netWorth > 0 ? '+' : ''}${formatCurrency(delta.netWorth)} Net Worth`,
      positive: delta.netWorth > 0,
    });
  }
  if (delta.resilience) {
    items.push({
      label: `${delta.resilience > 0 ? '+' : ''}${delta.resilience} Resilience`,
      positive: delta.resilience > 0,
    });
  }
  if (delta.fulfillment) {
    items.push({
      label: `${delta.fulfillment > 0 ? '+' : ''}${delta.fulfillment} Fulfillment`,
      positive: delta.fulfillment > 0,
    });
  }
  if (items.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm font-semibold tabular-nums">
      {items.map((item) => (
        <span
          key={item.label}
          className={item.positive ? 'text-emerald-700' : 'text-rose-700'}
        >
          {item.label}
        </span>
      ))}
    </div>
  );
}

export const SpaceModal: React.FC<SpaceModalProps> = ({
  modal,
  inspectedTile,
  onAckTile,
  onChooseCrossroads,
  onSelectCareer,
  onChooseAction,
  onSelectDream,
  onCloseInspect,
}) => {
  const [flippedCareerIdx, setFlippedCareerIdx] = useState<number | null>(null);
  const [compareAllCareers, setCompareAllCareers] = useState(false);

  // Read-only inspect mode when user clicks a tile on the board
  if (!modal && inspectedTile) {
    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/55 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inspect-tile-title"
      >
        <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="text-xs font-semibold text-slate-500">
                Tile #{inspectedTile.stepNumber} ·{' '}
                {inspectedTile.zone === 'seattle'
                  ? 'Seattle, WA'
                  : inspectedTile.zone === 'tucson'
                  ? 'Tucson, AZ / U of A'
                  : 'Future Horizon'}
              </div>
              <h2
                id="inspect-tile-title"
                className="mt-1 font-display text-xl font-bold text-slate-900"
              >
                {inspectedTile.fullTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={onCloseInspect}
              aria-label="Close tile preview"
              className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-800"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <p className="text-sm text-slate-700 leading-relaxed">
            {inspectedTile.description}
          </p>
          <DeltaSummary delta={inspectedTile.delta} />
          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={onCloseInspect}
              className="px-5 py-2.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-sm font-semibold whitespace-nowrap"
            >
              Close Preview
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!modal) return null;

  // 1. MAJOR CROSSROADS (FORK IN THE ROAD)
  if (modal.type === 'crossroads') {
    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="crossroads-title"
      >
        <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              Mandatory Stop · Major Crossroads
            </div>
            <h2
              id="crossroads-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              {modal.tile.fullTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              {modal.tile.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button
              type="button"
              onClick={() => onChooseCrossroads('physiology')}
              className="text-left p-5 rounded-xl border-2 border-emerald-600 bg-emerald-50/50 hover:bg-emerald-50 transition-colors space-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
            >
              <div className="text-xs font-semibold text-emerald-800">
                Recommended Path · Direct to Workforce
              </div>
              <div className="font-display text-lg font-bold text-slate-900">
                Switch to Physiology
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Align your degree with human health, patient impact, and
                graduating straight into the workforce.
              </p>
              <div className="pt-1 text-xs font-bold text-emerald-700 tabular-nums">
                +20 Fulfillment · Direct-to-Workforce Route
              </div>
            </button>

            <button
              type="button"
              onClick={() => onChooseCrossroads('bme')}
              className="text-left p-5 rounded-xl border border-slate-300 bg-slate-50 hover:bg-slate-100 transition-colors space-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-700"
            >
              <div className="text-xs font-semibold text-slate-600">
                Alternative Path · Extra Schooling
              </div>
              <div className="font-display text-lg font-bold text-slate-900">
                Stay in Biomedical Engineering
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                Double down on heavy technical design labs, extra engineering
                stress, and rigorous prototypes.
              </p>
              <div className="pt-1 text-xs font-bold text-slate-700 tabular-nums">
                +15 Resilience · -15 Fulfillment
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // 2. CAREER REALIZATION (DRAW A CAREER CARD)
  if (modal.type === 'career') {
    const revealedCard =
      flippedCareerIdx !== null ? modal.drawnCards[flippedCareerIdx] : null;

    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="career-title"
      >
        <div className="w-full max-w-3xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5 my-auto">
          <div>
            <div className="text-xs font-semibold text-blue-700">
              Mandatory Stop · Career Realization
            </div>
            <h2
              id="career-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              {modal.tile.fullTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              {modal.tile.description}
            </p>
          </div>

          {!compareAllCareers && !revealedCard && (
            <div className="space-y-4">
              <p className="text-xs font-medium text-slate-500">
                Click any Career Card below to draw from the deck, or compare all three paths.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {modal.drawnCards.map((card, idx) => (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => setFlippedCareerIdx(idx)}
                    className="h-44 rounded-xl border-2 border-slate-800 bg-[#162226] hover:bg-[#1E3137] text-white p-5 flex flex-col items-center justify-center gap-3 transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500"
                  >
                    <Compass className="w-8 h-8 text-amber-300" aria-hidden="true" />
                    <span className="font-display text-lg font-semibold">
                      Career Card #{idx + 1}
                    </span>
                    <span className="text-xs text-slate-300">
                      Click to draw &amp; reveal
                    </span>
                  </button>
                ))}
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => setCompareAllCareers(true)}
                  className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline underline-offset-4"
                >
                  Reveal &amp; compare all 3 career cards
                </button>
              </div>
            </div>
          )}

          {!compareAllCareers && revealedCard && (
            <div className="space-y-4">
              <div
                className={`rounded-xl border-2 p-5 space-y-3 ${
                  revealedCard.isTargetGoal
                    ? 'border-amber-500 bg-amber-50/40'
                    : 'border-slate-300 bg-slate-50'
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {revealedCard.title}
                  </h3>
                  {revealedCard.isTargetGoal && (
                    <span className="text-xs font-bold text-amber-700">
                      Target Goal!
                    </span>
                  )}
                </div>
                <div className="text-sm font-semibold text-slate-800 tabular-nums">
                  {revealedCard.salaryLabel} · {revealedCard.schoolingNote}
                </div>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {revealedCard.description}
                </p>
                <DeltaSummary delta={revealedCard.immediateDelta} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setCompareAllCareers(true)}
                  className="px-4 py-2.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-700 text-sm font-semibold whitespace-nowrap"
                >
                  Compare Other Careers
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setFlippedCareerIdx(null);
                    setCompareAllCareers(false);
                    onSelectCareer(revealedCard.id);
                  }}
                  className="px-6 py-2.5 rounded-lg bg-[#1E5B45] hover:bg-[#174836] text-white text-sm font-semibold whitespace-nowrap"
                >
                  Accept {revealedCard.title}
                </button>
              </div>
            </div>
          )}

          {compareAllCareers && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {modal.drawnCards.map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => {
                    setFlippedCareerIdx(null);
                    setCompareAllCareers(false);
                    onSelectCareer(card.id);
                  }}
                  className={`text-left p-4 rounded-xl border-2 transition-colors flex flex-col justify-between gap-3 ${
                    card.isTargetGoal
                      ? 'border-amber-500 bg-amber-50/40 hover:bg-amber-50'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <div className="space-y-1.5">
                    <div className="text-xs font-bold text-amber-700">
                      {card.isTargetGoal ? 'Target Goal' : 'Graduate Route'}
                    </div>
                    <div className="font-display text-lg font-bold text-slate-900">
                      {card.title}
                    </div>
                    <div className="text-xs font-semibold text-slate-800 tabular-nums">
                      {card.salaryLabel}
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {card.schoolingNote}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-slate-200 space-y-2">
                    <DeltaSummary delta={card.immediateDelta} />
                    <span className="inline-block text-xs font-semibold text-[#1E5B45]">
                      Select Career →
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  // 3. ACTION / VALUE CARD (2-OPTION CHOICE)
  if (modal.type === 'action') {
    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="action-title"
      >
        <div className="w-full max-w-xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
          <div>
            <div className="text-xs font-semibold text-indigo-700">
              Action &amp; Value Card · Testing {modal.card.trait}
            </div>
            <h2
              id="action-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              {modal.tile.fullTitle}
            </h2>
            <p className="mt-2 text-sm text-slate-700 leading-relaxed">
              {modal.card.prompt}
            </p>
          </div>

          <div className="space-y-3">
            {modal.card.choices.map((choice) => (
              <button
                key={choice.id}
                type="button"
                onClick={() => onChooseAction(choice.id)}
                className="w-full text-left p-4 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/40 transition-colors space-y-1.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                <div className="text-sm font-semibold text-slate-900">
                  Option {choice.id}: {choice.label}
                </div>
                <DeltaSummary delta={choice.delta} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 4. DREAM / DESIRE CARD
  if (modal.type === 'dream') {
    return (
      <div
        className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="dream-title"
      >
        <div className="w-full max-w-2xl rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-7 space-y-5">
          <div>
            <div className="text-xs font-semibold text-orange-700 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Future Horizon · Dream &amp; Desire Deck</span>
            </div>
            <h2
              id="dream-title"
              className="mt-1 font-display text-2xl font-bold text-slate-900"
            >
              {modal.tile.fullTitle}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              Choose a dream to achieve and add to your Life Summary.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {modal.options.map((dream) => (
              <button
                key={dream.id}
                type="button"
                onClick={() => onSelectDream(dream.id)}
                className="text-left p-4 rounded-xl border border-orange-200 bg-orange-50/40 hover:bg-orange-50 hover:border-orange-400 transition-colors space-y-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
              >
                <div className="font-display text-lg font-bold text-slate-900">
                  {dream.title}
                </div>
                <p className="text-xs text-slate-700 leading-relaxed">
                  {dream.description}
                </p>
                <DeltaSummary delta={dream.delta} />
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 5. STANDARD TILE / STOP / CORE MEMORY / STRENGTH / WEAKNESS
  if (modal.type !== 'tile') return null;
  const { tile } = modal;

  const categoryLabel =
    tile.category === 'stop'
      ? 'Mandatory Blue STOP Milestone'
      : tile.category === 'memory'
      ? 'Core Memory · Gold Space'
      : tile.category === 'strength'
      ? 'Personal Strength · Green Space'
      : tile.category === 'weakness'
      ? 'Personal Weakness · Red Space'
      : 'Journey Space';

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tile-modal-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4">
        <div>
          <div className="text-xs font-semibold text-slate-500">
            Tile #{tile.stepNumber} · {categoryLabel}
          </div>
          <h2
            id="tile-modal-title"
            className="mt-1 font-display text-2xl font-bold text-slate-900"
          >
            {tile.fullTitle}
          </h2>
          {tile.subtitle && (
            <div className="mt-0.5 text-xs font-medium text-slate-500">
              {tile.subtitle}
            </div>
          )}
        </div>

        <p className="text-sm text-slate-700 leading-relaxed">
          {tile.description}
        </p>

        {modal.note && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs font-medium text-emerald-900">
            {modal.note}
          </div>
        )}

        <DeltaSummary delta={tile.delta} />

        {tile.unlocksPassenger && (
          <div className="rounded-lg bg-amber-50 border border-amber-200 p-3 flex items-center gap-2.5 text-xs font-semibold text-amber-900">
            <CheckCircle2 className="w-4 h-4 text-amber-700 shrink-0" aria-hidden="true" />
            <span>
              Passenger Peg Unlocked:{' '}
              {tile.unlocksPassenger === 'alphaPhi'
                ? 'Alpha Phi Sisters joined the Mini Cooper!'
                : tile.unlocksPassenger === 'beau'
                ? 'Beau the Cat hopped into the front passenger seat!'
                : 'Dad hopped in for the Kenworth carpool!'}
            </span>
          </div>
        )}

        {tile.advanceSpaces && (
          <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-900">
            Bonus Move: Advance {tile.advanceSpaces} extra space!
          </div>
        )}

        {tile.loseTurn && (
          <div className="rounded-lg bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-900">
            Setback: Lose your next turn catching up on coursework.
          </div>
        )}

        <div className="pt-2 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onAckTile}
            className="px-6 py-2.5 rounded-lg bg-[#1E5B45] hover:bg-[#174836] text-white text-sm font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5B45]"
          >
            Continue Journey
          </button>
        </div>
      </div>
    </div>
  );
};
