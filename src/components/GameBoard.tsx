import React, { useEffect, useRef } from 'react';
import {
  AlertTriangle,
  Flag,
  Heart,
  MapPin,
  Octagon,
  Sparkles,
  Star,
  TrendingUp,
} from 'lucide-react';
import { BOARD_TILES, TILE_MAP } from '../game/boardData';
import { BoardTile, MajorPath, PassengerId } from '../game/types';
import { MiniCooperToken } from './MiniCooperArt';
import seattleZoneScenic from '../assets/images/seattle_zone_scenic_1796753084688.jpg';
import tucsonZoneScenic from '../assets/images/tucson_zone_scenic_1796753083641.jpg';
import horizonZoneScenic from '../assets/images/horizon_zone_scenic_1796753085488.jpg';

interface GameBoardProps {
  currentTileId: string;
  majorPath: MajorPath;
  passengers: Record<PassengerId, boolean>;
  miniCooperBought: boolean;
  visitedTileIds: string[];
  onInspectTile: (tile: BoardTile) => void;
}

const ROAD_SEGMENTS: Array<[string, string, 'main' | 'physiology' | 'bme']> = [
  ['t0', 't1', 'main'],
  ['t1', 't2', 'main'],
  ['t2', 't3', 'main'],
  ['t3', 't4', 'main'],
  ['t4', 't5', 'main'],
  ['t5', 't6', 'main'],
  ['t6', 't7', 'main'],
  ['t7', 't8', 'main'],
  ['t8', 't9', 'main'],
  ['t9', 't10', 'main'],
  ['t10', 't11', 'main'],
  ['t11', 't12', 'main'],
  ['t12', 't13', 'main'],
  ['t13', 't14', 'main'],
  // Physiology branch
  ['t14', 't15a', 'physiology'],
  ['t15a', 't16a', 'physiology'],
  ['t16a', 't17a', 'physiology'],
  ['t17a', 't18', 'physiology'],
  // BME branch
  ['t14', 't15b', 'bme'],
  ['t15b', 't16b', 'bme'],
  ['t16b', 't17b', 'bme'],
  ['t17b', 't18', 'bme'],
  // Post merge
  ['t18', 't19', 'main'],
  ['t19', 't20', 'main'],
  ['t20', 't21', 'main'],
  ['t21', 't22', 'main'],
  ['t22', 't23', 'main'],
  ['t23', 't24', 'main'],
  ['t24', 't25', 'main'],
  ['t25', 't26', 'main'],
  ['t26', 't27', 'main'],
  ['t27', 't28', 'main'],
  ['t28', 't29', 'main'],
  ['t29', 't30', 'main'],
  ['t30', 't31', 'main'],
  ['t31', 't32', 'main'],
  ['t32', 't33', 'main'],
  ['t33', 't34', 'main'],
];

function getTileStyle(tile: BoardTile) {
  switch (tile.category) {
    case 'start':
      return {
        bg: 'bg-[#1E5B45] text-white border-[#0F3326]',
        badge: 'START',
        icon: MapPin,
      };
    case 'stop':
      return {
        bg: 'bg-[#1D4ED8] text-white border-[#1E3A8A]',
        badge: 'STOP',
        icon: Octagon,
      };
    case 'memory':
      return {
        bg: 'bg-[#FEF3C7] text-[#78350F] border-[#D97706]',
        badge: 'MEMORY',
        icon: Star,
      };
    case 'strength':
      return {
        bg: 'bg-[#DCFCE7] text-[#14532D] border-[#15803D]',
        badge: 'STRENGTH',
        icon: TrendingUp,
      };
    case 'weakness':
      return {
        bg: 'bg-[#FFE4E6] text-[#881337] border-[#BE123C]',
        badge: 'SETBACK',
        icon: AlertTriangle,
      };
    case 'action':
      return {
        bg: 'bg-[#E0E7FF] text-[#1E1B4B] border-[#4338CA]',
        badge: 'CHOICE',
        icon: Heart,
      };
    case 'dream':
      return {
        bg: 'bg-[#FFEDD5] text-[#7C2D12] border-[#EA580C]',
        badge: 'DREAM',
        icon: Sparkles,
      };
    case 'finish':
      return {
        bg: 'bg-[#0F172A] text-[#FEF08A] border-[#F59E0B]',
        badge: 'FINISH',
        icon: Flag,
      };
  }
}

export const GameBoard: React.FC<GameBoardProps> = ({
  currentTileId,
  majorPath,
  passengers,
  miniCooperBought,
  visitedTileIds,
  onInspectTile,
}) => {
  const activeTileRef = useRef<HTMLButtonElement | null>(null);
  const currentTile = TILE_MAP[currentTileId] ?? BOARD_TILES[0];

  useEffect(() => {
    activeTileRef.current?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
      inline: 'center',
    });
  }, [currentTileId]);

  const visitedSet = new Set(visitedTileIds);

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="relative min-w-[900px] w-full aspect-[1120/800] overflow-hidden select-none">
        {/* Continuous Flowing Atmospheric Gradient Canvas (No Hard Zone Borders) */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #CFE0DA 0%, #DAE6E0 14%, #EAE0D2 22%, #F6DFCB 31%, #F1CCA9 57%, #F6D6BA 75%, #FCE4CA 83%, #F9D1BE 92%, #F7DFC2 100%)',
          }}
        />

        {/* Feathered Zone 1 Artwork: Seattle, WA */}
        <div
          className="absolute inset-x-0 top-0 h-[27%] overflow-hidden pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 58%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.75) 58%, transparent 100%)',
          }}
        >
          <img
            src={seattleZoneScenic}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-20 mix-blend-multiply"
          />
        </div>

        {/* Feathered Zone 2 Artwork: Tucson, AZ */}
        <div
          className="absolute inset-x-0 top-[14%] h-[72%] overflow-hidden pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,0.85) 82%, transparent 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 18%, rgba(0,0,0,0.85) 82%, transparent 100%)',
          }}
        >
          <img
            src={tucsonZoneScenic}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-[0.07] blur-[1.5px] mix-blend-multiply"
          />
        </div>

        {/* Feathered Zone 3 Artwork: Future Horizon Dream Land */}
        <div
          className="absolute inset-x-0 bottom-0 h-[29%] overflow-hidden pointer-events-none"
          style={{
            WebkitMaskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.78) 38%, rgba(0,0,0,0.98) 100%)',
            maskImage:
              'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.78) 38%, rgba(0,0,0,0.98) 100%)',
          }}
        >
          <img
            src={horizonZoneScenic}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-30 mix-blend-multiply"
          />
        </div>

        {/* Clean Zone Headers */}
        <div className="absolute top-2.5 left-4 z-20 flex items-center gap-2 text-xs font-semibold text-emerald-950/90 pointer-events-none">
          <span>Zone 1 · Seattle, WA</span>
          <span aria-hidden="true">·</span>
          <span className="font-normal">Rainy Evergreen Roots</span>
        </div>
        <div className="absolute top-[20.5%] left-4 z-20 flex items-center gap-2 text-xs font-semibold text-[#7C2D12] pointer-events-none">
          <span>Zone 2 · Tucson, AZ</span>
          <span aria-hidden="true">·</span>
          <span className="font-normal">University of Arizona &amp; Sonoran Desert</span>
        </div>
        <div className="absolute top-[79%] left-4 z-20 flex items-center gap-2 rounded-md bg-[#FBE2C6]/85 px-2 py-0.5 text-xs font-semibold text-amber-950 shadow-2xs backdrop-blur-[2px] pointer-events-none">
          <span>Zone 3 · Future Horizon</span>
          <span aria-hidden="true">·</span>
          <span className="font-normal">Dream Land &amp; Life Beyond</span>
        </div>

        {/* Decorative SVG Landmarks, Scenery & Winding Road */}
        <svg
          viewBox="0 0 1120 800"
          className="absolute inset-0 w-full h-full pointer-events-none"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="rainierMist" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#64748B" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#94A3B8" stopOpacity="0.06" />
            </linearGradient>
            <radialGradient id="dreamSunGlow" cx="50%" cy="65%" r="55%">
              <stop offset="0%" stopColor="#FEF08A" stopOpacity="0.72" />
              <stop offset="50%" stopColor="#FDBA74" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#FBCFE8" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* ================= ZONE 1: SPACE NEEDLE, MT. RAINIER & EVERGREENS ================= */}
          {/* Mt. Rainier Snow-Capped Silhouette */}
          <g>
            <path
              d="M655 162 L768 62 L816 34 L848 24 L876 34 L924 68 L1035 162 Z"
              fill="url(#rainierMist)"
            />
            {/* Snow Cap */}
            <path
              d="M788 50 L816 34 L848 24 L876 34 L902 53 L884 58 L866 47 L848 61 L831 48 L810 59 Z"
              fill="#FFFFFF"
              opacity="0.62"
            />
            {/* Misty Puget Sound Foothill Layer */}
            <path
              d="M0 156 Q180 132 360 152 T740 144 T1120 154 L1120 182 L0 182 Z"
              fill="#94B0A7"
              opacity="0.22"
            />
          </g>

          {/* Seattle Space Needle Silhouette */}
          <g transform="translate(342, 14)" opacity="0.46">
            {/* Spire */}
            <line x1="0" y1="0" x2="0" y2="26" stroke="#1F3D34" strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="0" cy="14" r="2.2" fill="#1F3D34" />
            {/* Observation Deck Saucer */}
            <ellipse cx="0" cy="34" rx="26" ry="5.5" fill="#1F3D34" />
            <ellipse cx="0" cy="31" rx="19" ry="4" fill="#3B6E5E" />
            <rect x="-15" y="25" width="30" height="5" rx="2" fill="#E2E8F0" opacity="0.7" />
            <ellipse cx="0" cy="25" rx="16" ry="3.2" fill="#1F3D34" />
            {/* Tripod Legs & Core */}
            <line x1="0" y1="38" x2="0" y2="142" stroke="#1F3D34" strokeWidth="4" />
            <path d="M-7 39 Q-9 88 -19 142" fill="none" stroke="#1F3D34" strokeWidth="3.2" />
            <path d="M7 39 Q9 88 19 142" fill="none" stroke="#1F3D34" strokeWidth="3.2" />
            <line x1="-11" y1="92" x2="11" y2="92" stroke="#1F3D34" strokeWidth="2" />
            <line x1="-14" y1="118" x2="14" y2="118" stroke="#1F3D34" strokeWidth="2" />
          </g>

          {/* Seattle Evergreen Silhouettes & Gentle Rain */}
          <g fill="#2F5947" opacity="0.24">
            <polygon points="30,162 48,104 66,162" />
            <polygon points="154,158 170,112 186,158" />
            <polygon points="502,158 515,118 528,158" />
            <polygon points="682,158 696,112 710,158" />
            <polygon points="1032,152 1048,98 1064,152" />
            <polygon points="1062,158 1076,116 1090,158" />
          </g>
          <g stroke="#4B6F73" strokeWidth="1.2" opacity="0.22">
            <line x1="140" y1="22" x2="132" y2="42" />
            <line x1="296" y1="24" x2="288" y2="44" />
            <line x1="530" y1="26" x2="522" y2="46" />
            <line x1="708" y1="22" x2="700" y2="42" />
            <line x1="990" y1="24" x2="982" y2="44" />
          </g>

          {/* ================= ZONE 2: CATALINA MOUNTAINS, OLD MAIN, ALPHA PHI HOUSE & CACTI ================= */}
          {/* Catalina Foothill Ridgeline */}
          <path
            d="M0 305 L140 272 L265 292 L410 264 L540 288 L705 262 L850 286 L995 260 L1120 290 L1120 335 L0 335 Z"
            fill="#C97C56"
            opacity="0.16"
          />

          {/* University of Arizona OLD MAIN (Open Pocket Right-Center) */}
          <g transform="translate(808, 278)" opacity="0.72">
            {/* Ground shadow */}
            <ellipse cx="66" cy="70" rx="68" ry="6" fill="#B45309" opacity="0.18" />
            {/* Main Red Brick Building */}
            <rect x="14" y="24" width="104" height="44" rx="2" fill="#A33B20" />
            {/* Pitched Terracotta Roof & Dormers */}
            <polygon points="8,26 66,7 124,26" fill="#7C2D12" />
            <rect x="58" y="4" width="16" height="12" fill="#9A3412" />
            <polygon points="55,5 66,-3 77,5" fill="#5C200D" />
            {/* Flagpole */}
            <line x1="66" y1="-3" x2="66" y2="-16" stroke="#78350F" strokeWidth="1.6" />
            <rect x="66" y="-15" width="9" height="5" fill="#1D4ED8" />
            {/* Wraparound Shaded Porch & Columns */}
            <rect x="6" y="39" width="120" height="29" fill="#FDE68A" opacity="0.88" />
            <rect x="6" y="37" width="120" height="4" fill="#9A3412" />
            {/* Veranda Arches / Posts */}
            {[14, 30, 46, 62, 78, 94, 110].map((px) => (
              <rect key={px} x={px} y="41" width="3.5" height="27" fill="#7C2D12" opacity="0.75" />
            ))}
            {/* Windows */}
            {[24, 42, 82, 100].map((wx) => (
              <rect key={wx} x={wx} y="27" width="7" height="8" rx="1" fill="#FEF3C7" />
            ))}
            {/* Central Entrance */}
            <rect x="60" y="49" width="12" height="19" rx="6" fill="#7C2D12" />
            <text
              x="66"
              y="81"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#7C2D12"
              opacity="0.85"
            >
              U of A · Old Main
            </text>
          </g>

          {/* ALPHA PHI HOUSE (Open Pocket Left-Lower Tucson) */}
          <g transform="translate(182, 456)" opacity="0.74">
            <ellipse cx="58" cy="60" rx="60" ry="5.5" fill="#B45309" opacity="0.16" />
            {/* Side Wings */}
            <rect x="8" y="22" width="100" height="36" rx="2" fill="#C2593F" />
            <polygon points="4,23 58,9 112,23" fill="#7C2D12" />
            {/* White Portico & Pediment */}
            <rect x="33" y="20" width="50" height="38" fill="#FFFDF8" />
            <polygon points="29,21 58,6 87,21" fill="#F8FAFC" stroke="#9A3412" strokeWidth="1.4" />
            {/* Alpha Phi Crest Letters */}
            <text
              x="58"
              y="18"
              textAnchor="middle"
              fontSize="8.5"
              fontWeight="700"
              fill="#991B1B"
            >
              ΑΦ
            </text>
            {/* 4 Classic Columns */}
            {[37, 46, 66, 75].map((cx) => (
              <rect key={cx} x={cx} y="22" width="4" height="36" fill="#E2E8F0" />
            ))}
            {/* Front Door & Wing Windows */}
            <rect x="53" y="39" width="10" height="19" rx="1.5" fill="#7C2D12" />
            <rect x="16" y="29" width="9" height="10" rx="1" fill="#FEF3C7" />
            <rect x="16" y="43" width="9" height="10" rx="1" fill="#FEF3C7" />
            <rect x="91" y="29" width="9" height="10" rx="1" fill="#FEF3C7" />
            <rect x="91" y="43" width="9" height="10" rx="1" fill="#FEF3C7" />
            <text
              x="58"
              y="70"
              textAnchor="middle"
              fontSize="9"
              fontWeight="700"
              fill="#7C2D12"
              opacity="0.85"
            >
              Alpha Phi House
            </text>
          </g>

          {/* Tucson Saguaro & Prickly Pear Cacti */}
          <g fill="#5F8446" opacity="0.40">
            {/* Left Foothill Saguaro */}
            <rect x="34" y="256" width="10" height="58" rx="5" />
            <path d="M34 280 H23 V266" fill="none" stroke="#5F8446" strokeWidth="6" strokeLinecap="round" />
            <path d="M44 273 H55 V260" fill="none" stroke="#5F8446" strokeWidth="6" strokeLinecap="round" />
            {/* Mid-Left Saguaro */}
            <rect x="352" y="256" width="8" height="44" rx="4" />
            <path d="M352 274 H344 V264" fill="none" stroke="#5F8446" strokeWidth="5" strokeLinecap="round" />
            {/* Center Saguaro */}
            <rect x="650" y="258" width="8.5" height="46" rx="4" />
            <path d="M658 276 H666 V264" fill="none" stroke="#5F8446" strokeWidth="5" strokeLinecap="round" />
            {/* Right Desert Saguaro */}
            <rect x="1068" y="292" width="11" height="66" rx="5.5" />
            <path d="M1068 320 H1056 V302" fill="none" stroke="#5F8446" strokeWidth="6" strokeLinecap="round" />
            <path d="M1079 312 H1091 V296" fill="none" stroke="#5F8446" strokeWidth="6" strokeLinecap="round" />
            {/* Lower-Right Saguaro */}
            <rect x="1058" y="514" width="9" height="48" rx="4.5" />
            <path d="M1058 534 H1049 V522" fill="none" stroke="#5F8446" strokeWidth="5.5" strokeLinecap="round" />
            {/* Prickly Pear Cluster near Left Desert */}
            <ellipse cx="48" cy="488" rx="8" ry="10" />
            <ellipse cx="59" cy="484" rx="7" ry="9" />
            <ellipse cx="40" cy="482" rx="6" ry="8" />
          </g>

          {/* ================= ZONE 3: DREAM LAND HORIZON ================= */}
          <g>
            {/* Glowing Sunrise Aura */}
            <circle cx="760" cy="688" r="150" fill="url(#dreamSunGlow)" />
            <circle cx="760" cy="686" r="42" fill="#FEF08A" opacity="0.58" />
            {/* Rolling Dream Hills */}
            <path
              d="M0 688 Q180 644 380 676 T780 660 T1120 684 L1120 800 L0 800 Z"
              fill="#F59E0B"
              opacity="0.11"
            />
            <path
              d="M0 718 Q260 676 540 706 T1120 692 L1120 800 L0 800 Z"
              fill="#FB7185"
              opacity="0.09"
            />
            {/* Soft Dream Clouds */}
            <g fill="#FFFFFF" opacity="0.52">
              <ellipse cx="280" cy="656" rx="44" ry="11" />
              <ellipse cx="298" cy="650" rx="28" ry="10" />
              <ellipse cx="920" cy="652" rx="52" ry="12" />
              <ellipse cx="942" cy="645" rx="30" ry="10" />
            </g>
            {/* Subtle Dream Sparkles */}
            <g fill="#F59E0B" opacity="0.45">
              <polygon points="498,642 501,649 508,652 501,655 498,662 495,655 488,652 495,649" />
              <polygon points="632,638 634,643 639,645 634,647 632,652 630,647 625,645 630,643" />
              <polygon points="844,644 846,649 851,651 846,653 844,658 842,653 837,651 842,649" />
            </g>
          </g>

          {/* Crossroads Branch Labels */}
          <text
            x="545"
            y="300"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#14532D"
            opacity="0.9"
          >
            Physiology Path · Direct to Workforce
          </text>
          <text
            x="545"
            y="502"
            textAnchor="middle"
            fontSize="11"
            fontWeight="700"
            fill="#881337"
            opacity="0.9"
          >
            Biomedical Engineering · Extra School &amp; Lab Stress
          </text>

          {/* Road Underlay & Centerline */}
          {ROAD_SEGMENTS.map(([fromId, toId, lane]) => {
            const a = TILE_MAP[fromId];
            const b = TILE_MAP[toId];
            if (!a || !b) return null;

            const isInactiveBranch =
              (lane === 'physiology' && majorPath === 'bme') ||
              (lane === 'bme' && majorPath === 'physiology');

            const midX = (a.x + b.x) / 2;
            const d =
              Math.abs(a.y - b.y) > 45
                ? `M ${a.x} ${a.y} C ${a.x} ${(a.y + b.y) / 2}, ${b.x} ${(a.y + b.y) / 2}, ${b.x} ${b.y}`
                : `M ${a.x} ${a.y} Q ${midX} ${(a.y + b.y) / 2 - 4} ${b.x} ${b.y}`;

            return (
              <g key={`${fromId}-${toId}`} opacity={isInactiveBranch ? 0.3 : 0.95}>
                <path
                  d={d}
                  fill="none"
                  stroke="#334155"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                <path
                  d={d}
                  fill="none"
                  stroke="#F8FAFC"
                  strokeWidth="2"
                  strokeDasharray="6 6"
                  strokeLinecap="round"
                  opacity="0.7"
                />
              </g>
            );
          })}
        </svg>

        {/* Interactive Board Tile Buttons */}
        {BOARD_TILES.map((tile) => {
          const style = getTileStyle(tile);
          const Icon = style.icon;
          const isCurrent = tile.id === currentTileId;
          const isVisited = visitedSet.has(tile.id);
          const isDimmedBranch =
            (tile.branch === 'physiology' && majorPath === 'bme') ||
            (tile.branch === 'bme' && majorPath === 'physiology');

          return (
            <button
              key={tile.id}
              ref={isCurrent ? activeTileRef : undefined}
              type="button"
              onClick={() => onInspectTile(tile)}
              aria-label={`Tile ${tile.stepNumber}: ${tile.fullTitle}${
                isCurrent ? ' (Current position)' : ''
              }`}
              data-tile-id={tile.id}
              style={{
                left: `${(tile.x / 1120) * 100}%`,
                top: `${(tile.y / 800) * 100}%`,
                transform: 'translate(-50%, -50%)',
              }}
              className={`absolute z-10 w-[96px] min-h-[48px] px-1.5 py-1 rounded-lg border-2 text-left transition-transform duration-150 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 shadow-sm ${
                style.bg
              } ${
                isCurrent
                  ? 'ring-3 ring-amber-400 ring-offset-1 scale-105 z-20'
                  : isVisited
                  ? 'opacity-95'
                  : ''
              } ${isDimmedBranch ? 'opacity-40' : ''}`}
            >
              <div className="flex items-center gap-1 text-[9px] font-bold tracking-tight leading-none opacity-90">
                <Icon className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                <span>{style.badge}</span>
              </div>
              <div className="mt-1 text-[10.5px] font-semibold leading-tight truncate">
                {tile.shortTitle}
              </div>
            </button>
          );
        })}

        {/* Animated Mini Cooper Token */}
        <div
          data-testid="mini-cooper-token"
          style={{
            left: `${(currentTile.x / 1120) * 100}%`,
            top: `${(currentTile.y / 800) * 100}%`,
            transform: 'translate(-50%, -146%)',
            transition:
              'left 260ms cubic-bezier(0.16, 1, 0.3, 1), top 260ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="absolute z-30 pointer-events-none"
        >
          <MiniCooperToken
            passengers={passengers}
            bought={miniCooperBought}
          />
        </div>
      </div>
    </div>
  );
};
