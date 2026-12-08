import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Heart,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Volume2,
  VolumeX,
  Wallet,
} from 'lucide-react';
import { GameBoard } from './components/GameBoard';
import { LifeSummaryScreen } from './components/LifeSummaryScreen';
import { MiniCooperCabinDashboard } from './components/MiniCooperArt';
import { SpaceModal } from './components/SpaceModal';
import { SpinnerWheel } from './components/SpinnerWheel';
import { TitleScreen } from './components/TitleScreen';
import { TILE_MAP } from './game/boardData';
import {
  ackTileModal,
  chooseActionOption,
  chooseCrossroadsPath,
  createInitialGameState,
  formatCurrency,
  getNextTileStepIds,
  resolveSkipTurn,
  resolveTileLanding,
  selectCareerCard,
  selectDreamCard,
} from './game/engine';
import { soundEngine } from './game/sound';
import {
  ActionChoice,
  BoardTile,
  CareerCard,
  DreamCard,
  GameState,
} from './game/types';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

export default function App() {
  const [state, setState] = useState<GameState>(() =>
    createInitialGameState(shouldAutostart())
  );
  const [spinning, setSpinning] = useState(false);
  const [animatingMove, setAnimatingMove] = useState(false);
  const [wheelRotation, setWheelRotation] = useState(0);
  const [muted, setMuted] = useState(false);
  const [inspectedTile, setInspectedTile] = useState<BoardTile | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  // Sync game state to body attribute for accessibility & testability
  useEffect(() => {
    document.body.dataset.state = state.screen;
  }, [state.screen]);

  const handleToggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      soundEngine.muted = next;
      return next;
    });
  }, []);

  const handleStartGame = useCallback(() => {
    clearTimers();
    setSpinning(false);
    setAnimatingMove(false);
    setInspectedTile(null);
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    setState(createInitialGameState(true));
    soundEngine.playPositiveChime();
  }, [clearTimers]);

  const handleRestart = useCallback(() => {
    clearTimers();
    setSpinning(false);
    setAnimatingMove(false);
    setInspectedTile(null);
    setWheelRotation(0);
    setState(createInitialGameState(true));
  }, [clearTimers]);

  const handleReturnToTitle = useCallback(() => {
    clearTimers();
    setSpinning(false);
    setAnimatingMove(false);
    setInspectedTile(null);
    setState(createInitialGameState(false));
  }, [clearTimers]);

  const handleSpin = useCallback(() => {
    if (
      state.screen !== 'playing' ||
      spinning ||
      animatingMove ||
      state.pendingModal ||
      state.skipNextTurn
    ) {
      return;
    }

    setInspectedTile(null);
    setSpinning(true);

    const roll = Math.floor(Math.random() * 4) + 1;
    // Slice idx (0..3) has midAngle = idx*90 - 90 deg. Pointer is at -90 deg (top).
    // Rotating clockwise by `targetMod = (360 - idx * 90) % 360` puts slice idx under top pointer!
    const sliceIndex = roll - 1;
    const targetMod = (360 - sliceIndex * 90) % 360;
    const currentMod = wheelRotation % 360;
    const deltaAngle = ((targetMod - currentMod + 360) % 360) + 720;
    setWheelRotation((prev) => prev + deltaAngle);

    // Gentle spin ticks
    [0, 140, 300, 480, 680].forEach((delay, idx) => {
      const t = window.setTimeout(() => {
        soundEngine.playSpinTick(1 + idx * 0.06);
      }, delay);
      timersRef.current.push(t);
    });

    const spinDoneTimer = window.setTimeout(() => {
      setSpinning(false);
      setAnimatingMove(true);

      const stepInfo = getNextTileStepIds(
        state.currentTileId,
        roll,
        state.majorPath
      );

      if (stepInfo.pathIds.length === 0) {
        setAnimatingMove(false);
        return;
      }

      // Hop tile-by-tile so player sees the Mini Cooper cruise along the road
      stepInfo.pathIds.forEach((tileId, i) => {
        const hopTimer = window.setTimeout(() => {
          soundEngine.playStepHop();
          setState((prev) => ({
            ...prev,
            currentTileId: tileId,
            lastSpin: roll,
          }));

          if (i === stepInfo.pathIds.length - 1) {
            const settleTimer = window.setTimeout(() => {
              setAnimatingMove(false);
              setState((prev) => {
                const next = resolveTileLanding(
                  prev,
                  stepInfo.landedTileId,
                  stepInfo.passedTileIds,
                  roll
                );
                const landedTile = TILE_MAP[stepInfo.landedTileId];
                if (next.screen === 'gameover') {
                  soundEngine.playVictoryFanfare();
                } else if (landedTile?.category === 'weakness') {
                  soundEngine.playSetbackTone();
                } else {
                  soundEngine.playPositiveChime();
                }
                return next;
              });
            }, 220);
            timersRef.current.push(settleTimer);
          }
        }, i * 240);
        timersRef.current.push(hopTimer);
      });
    }, 960);

    timersRef.current.push(spinDoneTimer);
  }, [
    animatingMove,
    spinning,
    state.currentTileId,
    state.majorPath,
    state.pendingModal,
    state.screen,
    state.skipNextTurn,
    wheelRotation,
  ]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (state.screen === 'title') {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleStartGame();
        }
        return;
      }

      if (e.key === 'm' || e.key === 'M') {
        handleToggleMute();
        return;
      }

      if (e.key === 'Escape' || e.key === 'p' || e.key === 'P') {
        if (state.screen === 'playing' && !state.pendingModal) {
          setState((prev) => ({ ...prev, screen: 'paused' }));
        } else if (state.screen === 'paused') {
          setState((prev) => ({ ...prev, screen: 'playing' }));
        }
        return;
      }

      if (state.screen === 'playing') {
        if ((e.key === 's' || e.key === 'S') && !state.pendingModal) {
          e.preventDefault();
          handleSpin();
        } else if (e.key === 'Enter' && state.pendingModal?.type === 'tile') {
          e.preventDefault();
          setState((prev) => ackTileModal(prev));
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    handleSpin,
    handleStartGame,
    handleToggleMute,
    state.pendingModal,
    state.screen,
  ]);

  if (state.screen === 'title') {
    return <TitleScreen onStart={handleStartGame} />;
  }

  if (state.screen === 'gameover') {
    return <LifeSummaryScreen state={state} onPlayAgain={handleStartGame} />;
  }

  const currentTile = TILE_MAP[state.currentTileId];
  const progressPct = Math.round(((currentTile?.stepNumber ?? 1) / 35) * 100);

  return (
    <div className="min-h-screen w-full bg-[#F3F5F4] text-slate-900 flex flex-col">
      {/* Compact Game HUD Header */}
      <header className="bg-white border-b border-slate-200 px-4 sm:px-6 py-2.5">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-4">
          {/* Brand & Progress */}
          <div className="flex items-baseline gap-3">
            <h1 className="font-display text-lg sm:text-xl font-bold text-slate-900 whitespace-nowrap">
              The Game of My Life
            </h1>
            <span className="hidden sm:inline text-xs text-slate-500 tabular-nums whitespace-nowrap">
              Step {currentTile?.stepNumber ?? 1}/35 · {progressPct}%
            </span>
          </div>

          {/* 3 Tracked Stats */}
          <div className="flex items-center gap-4 sm:gap-7">
            <div className="flex items-center gap-2" data-testid="stat-networth">
              <Wallet className="w-4 h-4 text-emerald-700 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-[11px] text-slate-500 leading-none">
                  Net Worth
                </div>
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                  {formatCurrency(state.stats.netWorth)}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2" data-testid="stat-resilience">
              <ShieldCheck className="w-4 h-4 text-blue-700 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-[11px] text-slate-500 leading-none">
                  Resilience
                </div>
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                  {state.stats.resilience} pts
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2" data-testid="stat-fulfillment">
              <Heart className="w-4 h-4 text-rose-600 shrink-0" aria-hidden="true" />
              <div>
                <div className="text-[11px] text-slate-500 leading-none">
                  Fulfillment
                </div>
                <div className="font-mono tabular-nums text-sm sm:text-base font-bold text-slate-900">
                  {state.stats.fulfillment} hearts
                </div>
              </div>
            </div>
          </div>

          {/* Compact Game Controls */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
              title={muted ? 'Unmute (M)' : 'Mute (M)'}
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            >
              {muted ? (
                <VolumeX className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Volume2 className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={() =>
                setState((prev) => ({
                  ...prev,
                  screen: prev.screen === 'paused' ? 'playing' : 'paused',
                }))
              }
              aria-label={state.screen === 'paused' ? 'Resume game' : 'Pause game'}
              title="Pause (P / Esc)"
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            >
              {state.screen === 'paused' ? (
                <Play className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Pause className="w-4 h-4" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={handleRestart}
              aria-label="Restart journey"
              title="Restart"
              className="p-2 rounded-lg border border-slate-200 bg-white hover:bg-slate-50 text-slate-700"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Playfield + Player Dashboard */}
      <main className="flex-1 max-w-[1400px] w-full mx-auto p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-[1fr_330px] gap-5 items-start">
        {/* Winding 35-Tile Board */}
        <section aria-label="Game board">
          <GameBoard
            currentTileId={state.currentTileId}
            majorPath={state.majorPath}
            passengers={state.passengers}
            miniCooperBought={state.miniCooperBought}
            visitedTileIds={state.visitedTileIds}
            onInspectTile={(tile) => {
              if (!spinning && !animatingMove && !state.pendingModal) {
                setInspectedTile(tile);
              }
            }}
          />
        </section>

        {/* Right Perimeter Player & Mini Cooper Dashboard */}
        <aside className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 space-y-5">
          {/* Spinner */}
          <SpinnerWheel
            spinning={spinning}
            rotation={wheelRotation}
            lastSpin={state.lastSpin}
            disabled={animatingMove || Boolean(state.pendingModal)}
            skipNextTurn={state.skipNextTurn}
            onSpin={handleSpin}
            onResolveSkip={() => setState((prev) => resolveSkipTurn(prev))}
          />

          <hr className="border-slate-200" />

          {/* Mini Cooper Passenger Slots */}
          <MiniCooperCabinDashboard
            passengers={state.passengers}
            bought={state.miniCooperBought}
          />

          <hr className="border-slate-200" />

          {/* Active Career & Dreams */}
          <div className="space-y-2 text-xs">
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-500">Academic Path</span>
              <span className="font-semibold text-slate-900">
                {state.majorPath === 'physiology'
                  ? 'Physiology'
                  : state.majorPath === 'bme'
                  ? 'Biomedical Eng.'
                  : 'Undecided'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-500">Career</span>
              <span className="font-semibold text-slate-900 text-right truncate max-w-[190px]">
                {state.career ? state.career.title : 'Drawn at Career Stop'}
              </span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="font-semibold text-slate-500">Dreams</span>
              <span className="font-mono tabular-nums font-semibold text-slate-900">
                {state.dreamsAchieved.length}/4
              </span>
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* Journey Highlights Log */}
          <div className="space-y-2">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Recent Milestones
            </h3>
            <ul className="space-y-2 max-h-36 overflow-y-auto pr-1 text-xs">
              {state.history.slice(0, 5).map((entry) => (
                <li
                  key={entry.id}
                  className="pb-2 border-b border-slate-100 last:border-none last:pb-0"
                >
                  <div className="font-semibold text-slate-800">
                    #{entry.stepNumber} · {entry.title}
                  </div>
                  <div className="text-slate-600 leading-snug mt-0.5">
                    {entry.summary}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      {/* Space / Card / Crossroads / Dream Modal */}
      <SpaceModal
        modal={state.pendingModal}
        inspectedTile={inspectedTile}
        onAckTile={() => setState((prev) => ackTileModal(prev))}
        onChooseCrossroads={(choice) =>
          setState((prev) => chooseCrossroadsPath(prev, choice))
        }
        onSelectCareer={(careerId: CareerCard['id']) =>
          setState((prev) => selectCareerCard(prev, careerId))
        }
        onChooseAction={(choiceId: ActionChoice['id']) =>
          setState((prev) => chooseActionOption(prev, choiceId))
        }
        onSelectDream={(dreamId: DreamCard['id']) =>
          setState((prev) => selectDreamCard(prev, dreamId))
        }
        onCloseInspect={() => setInspectedTile(null)}
      />

      {/* Pause Modal */}
      {state.screen === 'paused' && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pause-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white border border-slate-200 shadow-2xl p-6 space-y-4 text-center">
            <h2
              id="pause-title"
              className="font-display text-2xl font-bold text-slate-900"
            >
              Journey Paused
            </h2>
            <p className="text-sm text-slate-600">
              Your Mini Cooper is parked at Tile #{currentTile?.stepNumber ?? 1}.
            </p>
            <div className="space-y-2.5 pt-2">
              <button
                type="button"
                onClick={() => setState((prev) => ({ ...prev, screen: 'playing' }))}
                className="w-full py-2.5 px-4 rounded-lg bg-[#1E5B45] hover:bg-[#174836] text-white text-sm font-semibold whitespace-nowrap"
              >
                Resume Journey
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="w-full py-2.5 px-4 rounded-lg border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-semibold whitespace-nowrap"
              >
                Restart Journey
              </button>
              <button
                type="button"
                onClick={handleReturnToTitle}
                className="w-full py-2.5 px-4 rounded-lg text-slate-600 hover:text-slate-900 text-sm font-medium whitespace-nowrap"
              >
                Back to Title Screen
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
