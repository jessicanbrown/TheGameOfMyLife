import React from 'react';

interface SpinnerWheelProps {
  spinning: boolean;
  rotation: number;
  lastSpin: number | null;
  disabled: boolean;
  skipNextTurn: boolean;
  onSpin: () => void;
  onResolveSkip: () => void;
}

const SLICE_COLORS = [
  '#1E5B45', // 1 - Seattle Evergreen
  '#C2593F', // 2 - Tucson Terracotta
  '#2563EB', // 3 - Arizona Sky Blue
  '#D97706', // 4 - Gold Memory
];

export const SpinnerWheel: React.FC<SpinnerWheelProps> = ({
  spinning,
  rotation,
  lastSpin,
  disabled,
  skipNextTurn,
  onSpin,
  onResolveSkip,
}) => {
  if (skipNextTurn) {
    return (
      <div className="rounded-xl border border-rose-200 bg-rose-50/70 p-4 text-center space-y-3">
        <p className="text-xs font-semibold text-rose-800">
          Procrastination Penalty · Lose 1 Turn
        </p>
        <p className="text-xs text-slate-700">
          Take a catch-up study session to clear your missed turn before spinning again.
        </p>
        <button
          type="button"
          onClick={onResolveSkip}
          className="w-full py-2.5 px-4 rounded-lg bg-rose-700 hover:bg-rose-800 text-white text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-700 whitespace-nowrap"
        >
          Catch Up &amp; Continue
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative w-36 h-36 select-none">
        {/* Top pointer */}
        <svg
          viewBox="0 0 24 24"
          className="w-6 h-6 absolute -top-2.5 left-1/2 -translate-x-1/2 z-20 drop-shadow"
          aria-hidden="true"
        >
          <polygon
            points="12,22 3,4 21,4"
            fill="#162226"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        </svg>

        {/* Wheel */}
        <button
          type="button"
          onClick={onSpin}
          disabled={disabled || spinning}
          aria-label={
            spinning
              ? 'Spinning wheel'
              : `Spin wheel (1 to 4)${lastSpin ? `, last spin was ${lastSpin}` : ''}`
          }
          className="w-full h-full rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-800 disabled:cursor-not-allowed group"
        >
          <svg
            viewBox="0 0 200 200"
            className="w-full h-full rounded-full shadow-md"
            style={{
              transform: `rotate(${rotation}deg)`,
              transition: spinning
                ? 'transform 950ms cubic-bezier(0.16, 1, 0.3, 1)'
                : 'transform 200ms ease-out',
            }}
          >
            <circle cx="100" cy="100" r="98" fill="#162226" />
            {[1, 2, 3, 4].map((num, idx) => {
              const startAngle = (idx * 90 - 135) * (Math.PI / 180);
              const endAngle = ((idx + 1) * 90 - 135) * (Math.PI / 180);
              const x1 = 100 + 92 * Math.cos(startAngle);
              const y1 = 100 + 92 * Math.sin(startAngle);
              const x2 = 100 + 92 * Math.cos(endAngle);
              const y2 = 100 + 92 * Math.sin(endAngle);
              const midAngle = (startAngle + endAngle) / 2;
              const tx = 100 + 60 * Math.cos(midAngle);
              const ty = 100 + 60 * Math.sin(midAngle);

              return (
                <g key={num}>
                  <path
                    d={`M100,100 L${x1},${y1} A92,92 0 0,1 ${x2},${y2} Z`}
                    fill={SLICE_COLORS[idx]}
                    stroke="#F8FAFC"
                    strokeWidth="2.5"
                  />
                  <text
                    x={tx}
                    y={ty}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#FFFFFF"
                    fontSize="24"
                    fontWeight="700"
                    className="font-mono"
                  >
                    {num}
                  </text>
                </g>
              );
            })}
            {/* Center Cap */}
            <circle
              cx="100"
              cy="100"
              r="26"
              fill="#FFFFFF"
              stroke="#162226"
              strokeWidth="4"
            />
            <text
              x="100"
              y="101"
              textAnchor="middle"
              dominantBaseline="central"
              fill="#162226"
              fontSize="13"
              fontWeight="700"
              className="font-sans"
            >
              SPIN
            </text>
          </svg>
        </button>
      </div>

      <div className="w-full flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onSpin}
          disabled={disabled || spinning}
          className="flex-1 py-2.5 px-4 rounded-lg bg-[#1E5B45] hover:bg-[#174836] disabled:bg-slate-300 text-white text-sm font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E5B45]"
        >
          {spinning ? 'Spinning...' : 'Spin Wheel'}
        </button>
        <div
          className="px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-center min-w-[56px]"
          aria-live="polite"
        >
          <span className="block text-[10px] text-slate-500 leading-none">
            Roll
          </span>
          <span className="font-mono tabular-nums text-base font-bold text-slate-900">
            {lastSpin ?? '—'}
          </span>
        </div>
      </div>
    </div>
  );
};
