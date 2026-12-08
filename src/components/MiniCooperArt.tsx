import React from 'react';
import { PassengerId } from '../game/types';
import { PASSENGER_INFO } from '../game/boardData';

interface MiniCooperProps {
  passengers: Record<PassengerId, boolean>;
  bought?: boolean;
}

export const MiniCooperToken: React.FC<MiniCooperProps> = ({
  passengers,
  bought,
}) => {
  return (
    <svg
      viewBox="0 0 88 54"
      className="w-12 h-8 drop-shadow-md"
      aria-hidden="true"
    >
      {/* Shadow */}
      <ellipse cx="44" cy="48" rx="34" ry="4.5" fill="rgba(15,23,42,0.28)" />
      {/* Body - British Racing Green */}
      <path
        d="M12 34 C12 24, 18 20, 26 20 L31 11 C34 7, 56 7, 61 12 L68 21 C76 22, 81 26, 81 34 L81 40 C81 42, 79 44, 76 44 L15 44 C12 44, 10 42, 10 40 Z"
        fill="#1E5B45"
        stroke="#0F2D22"
        strokeWidth="2"
      />
      {/* Racing Stripes */}
      <path d="M68 23 L78 27 L78 30 L67 26 Z" fill="#F8F5EE" opacity="0.9" />
      {/* Cream Contrast Roof */}
      <path
        d="M31 11 C35 7.5, 55 7.5, 60 12 L63 18 L28 18 Z"
        fill="#F8F5EE"
        stroke="#0F2D22"
        strokeWidth="1.5"
      />
      {/* Windows with passenger silhouettes */}
      <path d="M31 13 L44 13 L44 21 L27 21 Z" fill="#CBD5E1" stroke="#0F2D22" strokeWidth="1.2" />
      <path d="M47 13 L59 13 L64 21 L47 21 Z" fill="#CBD5E1" stroke="#0F2D22" strokeWidth="1.2" />

      {/* Driver */}
      <circle cx="53" cy="17.5" r="2.8" fill="#E07A5F" />
      {/* Alpha Phi peg */}
      {passengers.alphaPhi && <circle cx="34" cy="17.5" r="2.6" fill="#D97706" />}
      {/* Dad peg */}
      {passengers.dad && <circle cx="40" cy="17.5" r="2.6" fill="#2563EB" />}
      {/* Beau the Cat ears */}
      {passengers.beau && (
        <g>
          <circle cx="59.5" cy="18" r="2.3" fill="#475569" />
          <polygon points="57.5,16.5 58.8,14 60,16.5" fill="#475569" />
          <polygon points="59.5,16.5 60.8,14 62,16.5" fill="#475569" />
        </g>
      )}

      {/* Headlight */}
      <circle cx="78" cy="31" r="3" fill="#FEF08A" stroke="#0F2D22" strokeWidth="1.2" />
      {/* Wheels */}
      <circle cx="24" cy="43" r="6.8" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="24" cy="43" r="3" fill="#E2E8F0" />
      <circle cx="66" cy="43" r="6.8" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
      <circle cx="66" cy="43" r="3" fill="#E2E8F0" />
      {bought && (
        <circle cx="44" cy="29" r="3.5" fill="#F59E0B" stroke="#FFFBEB" strokeWidth="1" />
      )}
    </svg>
  );
};

export const MiniCooperCabinDashboard: React.FC<MiniCooperProps> = ({
  passengers,
  bought,
}) => {
  const slots: Array<{
    id: PassengerId;
    title: string;
    subtitle: string;
    filled: boolean;
  }> = [
    {
      id: 'alphaPhi',
      title: PASSENGER_INFO.alphaPhi.name,
      subtitle: PASSENGER_INFO.alphaPhi.subtitle,
      filled: passengers.alphaPhi,
    },
    {
      id: 'beau',
      title: PASSENGER_INFO.beau.name,
      subtitle: PASSENGER_INFO.beau.subtitle,
      filled: passengers.beau,
    },
    {
      id: 'dad',
      title: PASSENGER_INFO.dad.name,
      subtitle: PASSENGER_INFO.dad.subtitle,
      filled: passengers.dad,
    },
  ];

  return (
    <div className="space-y-3" data-testid="mini-cooper-dashboard">
      <div className="flex items-baseline justify-between gap-2">
        <div>
          <h3 className="font-display text-base font-semibold text-slate-900">
            The Mini Cooper Crew
          </h3>
          <p className="text-xs text-slate-600">
            {bought ? 'Owned & road-ready' : 'Sophomore year dream ride'} ·{' '}
            <span className="tabular-nums font-medium">
              {Object.values(passengers).filter(Boolean).length}/3
            </span>{' '}
            passengers aboard
          </p>
        </div>
      </div>

      {/* Cutaway Mini Cooper Car SVG with 4 Seats (Driver + 3 Passengers) */}
      <div className="rounded-xl bg-[#EEF2EF] border border-slate-200 p-3">
        <svg
          viewBox="0 0 340 124"
          className="w-full h-auto"
          role="img"
          aria-label="Mini Cooper dashboard showing driver and three passenger seats"
        >
          {/* Road strip */}
          <rect x="8" y="108" width="324" height="6" rx="3" fill="#CBD5E1" />
          {/* Car Silhouette */}
          <path
            d="M32 88 C32 66, 46 56, 68 54 L86 24 C94 14, 218 14, 232 26 L256 54 C284 56, 304 68, 304 88 L304 98 C304 103, 299 106, 292 106 L44 106 C36 106, 32 102, 32 97 Z"
            fill="#1E5B45"
            stroke="#103628"
            strokeWidth="2.5"
          />
          {/* Cream Roof */}
          <path
            d="M84 24 C94 14, 218 14, 232 26 L242 40 L76 40 Z"
            fill="#F9F6EE"
            stroke="#103628"
            strokeWidth="2"
          />
          {/* Cabin Window Cutaway */}
          <rect
            x="70"
            y="40"
            width="180"
            height="42"
            rx="10"
            fill="#F8FAFC"
            stroke="#103628"
            strokeWidth="2"
          />

          {/* Seat 1: Alpha Phi Sisters (Back Left) */}
          <g transform="translate(80, 44)">
            <rect
              x="0"
              y="2"
              width="38"
              height="34"
              rx="6"
              fill={passengers.alphaPhi ? '#FEF3C7' : '#F1F5F9'}
              stroke={passengers.alphaPhi ? '#D97706' : '#CBD5E1'}
              strokeDasharray={passengers.alphaPhi ? undefined : '3 3'}
              strokeWidth="1.5"
            />
            {passengers.alphaPhi ? (
              <g>
                {/* Two smiling friends */}
                <circle cx="14" cy="15" r="6" fill="#D97706" />
                <circle cx="25" cy="16" r="5.5" fill="#B45309" />
                <path d="M7 32 C7 24, 21 24, 21 32" fill="#F59E0B" />
                <path d="M18 32 C18 25, 31 25, 31 32" fill="#EA580C" />
              </g>
            ) : (
              <text
                x="19"
                y="22"
                textAnchor="middle"
                fontSize="8"
                fill="#94A3B8"
                fontWeight="600"
              >
                Empty
              </text>
            )}
          </g>

          {/* Seat 2: Dad (Back Right) */}
          <g transform="translate(126, 44)">
            <rect
              x="0"
              y="2"
              width="38"
              height="34"
              rx="6"
              fill={passengers.dad ? '#DBEAFE' : '#F1F5F9'}
              stroke={passengers.dad ? '#2563EB' : '#CBD5E1'}
              strokeDasharray={passengers.dad ? undefined : '3 3'}
              strokeWidth="1.5"
            />
            {passengers.dad ? (
              <g>
                <circle cx="19" cy="14" r="6.5" fill="#1D4ED8" />
                <rect x="13" y="8" width="12" height="3.5" rx="1.5" fill="#1E3A8A" />
                <path d="M9 32 C9 23, 29 23, 29 32" fill="#3B82F6" />
              </g>
            ) : (
              <text
                x="19"
                y="22"
                textAnchor="middle"
                fontSize="8"
                fill="#94A3B8"
                fontWeight="600"
              >
                Empty
              </text>
            )}
          </g>

          {/* Seat 3: Beau the Cat (Front Passenger) */}
          <g transform="translate(172, 44)">
            <rect
              x="0"
              y="2"
              width="34"
              height="34"
              rx="6"
              fill={passengers.beau ? '#FFE4E6' : '#F1F5F9'}
              stroke={passengers.beau ? '#E11D48' : '#CBD5E1'}
              strokeDasharray={passengers.beau ? undefined : '3 3'}
              strokeWidth="1.5"
            />
            {passengers.beau ? (
              <g>
                <polygon points="10,13 13,6 16,13" fill="#475569" />
                <polygon points="18,13 21,6 24,13" fill="#475569" />
                <circle cx="17" cy="18" r="7" fill="#64748B" />
                <circle cx="14.5" cy="17" r="1.1" fill="#FEF08A" />
                <circle cx="19.5" cy="17" r="1.1" fill="#FEF08A" />
                <path d="M10 32 C10 25, 24 25, 24 32" fill="#475569" />
              </g>
            ) : (
              <text
                x="17"
                y="22"
                textAnchor="middle"
                fontSize="8"
                fill="#94A3B8"
                fontWeight="600"
              >
                Empty
              </text>
            )}
          </g>

          {/* Seat 4: Driver (You!) */}
          <g transform="translate(212, 44)">
            <rect
              x="0"
              y="2"
              width="32"
              height="34"
              rx="6"
              fill="#ECFDF5"
              stroke="#059669"
              strokeWidth="1.5"
            />
            <circle cx="16" cy="14" r="6" fill="#0F766E" />
            <path d="M7 32 C7 23, 25 23, 25 32" fill="#14B8A6" />
            <circle cx="24" cy="24" r="4" fill="none" stroke="#334155" strokeWidth="1.5" />
          </g>

          {/* Headlight & Wheels */}
          <circle cx="294" cy="76" r="6" fill="#FEF08A" stroke="#103628" strokeWidth="1.5" />
          <circle cx="82" cy="102" r="15" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="82" cy="102" r="6.5" fill="#E2E8F0" />
          <circle cx="256" cy="102" r="15" fill="#1E293B" stroke="#0F172A" strokeWidth="2" />
          <circle cx="256" cy="102" r="6.5" fill="#E2E8F0" />
        </svg>

        {/* Clean 3-slot passenger roster (no pill badges) */}
        <div className="mt-2.5 divide-y divide-slate-200/80">
          {slots.map((slot) => (
            <div
              key={slot.id}
              className="py-1.5 flex items-center justify-between gap-2 text-xs"
            >
              <div>
                <span
                  className={
                    slot.filled
                      ? 'font-semibold text-slate-900'
                      : 'font-medium text-slate-500'
                  }
                >
                  {slot.title}
                </span>
                <span className="text-slate-400 mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-500">{slot.subtitle}</span>
              </div>
              <span
                className={
                  slot.filled
                    ? 'font-semibold text-emerald-700 whitespace-nowrap shrink-0'
                    : 'text-slate-400 whitespace-nowrap shrink-0'
                }
              >
                {slot.filled ? 'Aboard' : 'Waiting'}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
