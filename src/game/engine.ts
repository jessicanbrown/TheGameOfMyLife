import { BOARD_TILES, CAREER_CARDS, DREAM_CARDS, TILE_MAP } from './boardData';
import {
  ActionChoice,
  BoardTile,
  CareerCard,
  DreamCard,
  GameState,
  LogEntry,
  MajorPath,
  PassengerId,
  StatDelta,
} from './types';

export function createInitialGameState(autostart = false): GameState {
  return {
    screen: autostart ? 'playing' : 'title',
    currentTileId: 't0',
    majorPath: 'undecided',
    stats: {
      netWorth: 1000,
      resilience: 50,
      fulfillment: 50,
    },
    passengers: {
      alphaPhi: false,
      beau: false,
      dad: false,
    },
    miniCooperBought: false,
    career: null,
    dreamsAchieved: [],
    turnCount: 0,
    lastSpin: null,
    skipNextTurn: false,
    pendingModal: null,
    history: [
      {
        id: 'init-0',
        stepNumber: 1,
        title: 'Journey Begins in Seattle, WA',
        summary:
          'Raised in a family of engineers, developing a problem-solving worldview.',
        zone: 'seattle',
      },
    ],
    visitedTileIds: ['t0'],
  };
}

export function getActivePathIds(majorPath: MajorPath): string[] {
  const preFork = [
    't0',
    't1',
    't2',
    't3',
    't4',
    't5',
    't6',
    't7',
    't8',
    't9',
    't10',
    't11',
    't12',
    't13',
    't14',
  ];
  const fork =
    majorPath === 'bme'
      ? ['t15b', 't16b', 't17b']
      : ['t15a', 't16a', 't17a']; // default/physiology
  const postMerge = [
    't18',
    't19',
    't20',
    't21',
    't22',
    't23',
    't24',
    't25',
    't26',
    't27',
    't28',
    't29',
    't30',
    't31',
    't32',
    't33',
    't34',
  ];
  return [...preFork, ...fork, ...postMerge];
}

export function applyDelta(
  stats: GameState['stats'],
  delta?: StatDelta
): GameState['stats'] {
  if (!delta) return stats;
  return {
    netWorth: stats.netWorth + (delta.netWorth ?? 0),
    resilience: Math.max(0, stats.resilience + (delta.resilience ?? 0)),
    fulfillment: Math.max(0, stats.fulfillment + (delta.fulfillment ?? 0)),
  };
}

export function formatCurrency(amount: number): string {
  const abs = Math.abs(Math.round(amount)).toLocaleString('en-US');
  return amount < 0 ? `-$${abs}` : `$${abs}`;
}

export function getNextTileStepIds(
  currentTileId: string,
  steps: number,
  majorPath: MajorPath
): {
  pathIds: string[];
  landedTileId: string;
  passedTileIds: string[];
  stoppedAtBlueStop: boolean;
} {
  const activeIds = getActivePathIds(majorPath);
  const startIdx = activeIds.indexOf(currentTileId);
  if (startIdx === -1) {
    return {
      pathIds: [currentTileId],
      landedTileId: currentTileId,
      passedTileIds: [],
      stoppedAtBlueStop: false,
    };
  }

  const stepPath: string[] = [];
  let stoppedAtBlueStop = false;

  for (let i = 1; i <= steps; i++) {
    const nextIdx = startIdx + i;
    if (nextIdx >= activeIds.length) {
      break;
    }
    const nextId = activeIds[nextIdx];
    stepPath.push(nextId);
    const tile = TILE_MAP[nextId];
    if (tile.category === 'stop' || tile.category === 'finish') {
      if (tile.category === 'stop') {
        stoppedAtBlueStop = true;
      }
      break;
    }
  }

  const landedTileId =
    stepPath.length > 0 ? stepPath[stepPath.length - 1] : currentTileId;

  return {
    pathIds: stepPath,
    landedTileId,
    passedTileIds: stepPath.slice(0, Math.max(0, stepPath.length - 1)),
    stoppedAtBlueStop,
  };
}

export function getRemainingDreams(achieved: DreamCard[]): DreamCard[] {
  const achievedIds = new Set(achieved.map((d) => d.id));
  return DREAM_CARDS.filter((d) => !achievedIds.has(d.id));
}

function createLogEntry(
  tile: BoardTile,
  summary: string,
  suffix: string
): LogEntry {
  return {
    id: `${tile.id}-${suffix}`,
    stepNumber: tile.stepNumber,
    title: tile.fullTitle,
    summary,
    zone: tile.zone,
  };
}

export function resolveTileLanding(
  state: GameState,
  landedTileId: string,
  passedTileIds: string[],
  spinValue: number | null,
  incrementTurn = true
): GameState {
  const tile = TILE_MAP[landedTileId];
  if (!tile) return state;

  let nextStats = { ...state.stats };
  const nextPassengers = { ...state.passengers };
  let nextMiniBought = state.miniCooperBought;
  const nextHistory = [...state.history];
  const nextVisited = Array.from(new Set([...state.visitedTileIds, landedTileId]));
  const nextTurn = incrementTurn ? state.turnCount + 1 : state.turnCount;

  // Check if player drove past any passenger milestone tiles (or Mini Cooper purchase)
  // Unlock passenger peg along the way so the Mini Cooper dashboard fills up naturally,
  // while direct landings still award the full Core Memory bonus & story pop-up.
  for (const passedId of passedTileIds) {
    const passedTile = TILE_MAP[passedId];
    if (passedTile?.unlocksPassenger && !nextPassengers[passedTile.unlocksPassenger]) {
      nextPassengers[passedTile.unlocksPassenger] = true;
      const pName =
        passedTile.unlocksPassenger === 'alphaPhi'
          ? 'Alpha Phi Sisters'
          : passedTile.unlocksPassenger === 'beau'
          ? 'Beau the Cat'
          : 'Dad (Kenworth Carpool)';
      nextHistory.unshift(
        createLogEntry(
          passedTile,
          `Picked up ${pName} along the road!`,
          `pass-${nextTurn}`
        )
      );
    }
    if (passedTile?.marksMiniCooperBought && !nextMiniBought) {
      nextMiniBought = true;
    }
  }

  // Handle Skip Turn penalty first if player had skipNextTurn flag
  // (Normally skipNextTurn is handled before spinning, handled in ackSkipTurn)

  if (tile.category === 'finish') {
    // If player hasn't collected any dreams yet on the final stretch, grant one signature dream!
    if (state.dreamsAchieved.length === 0) {
      return {
        ...state,
        currentTileId: landedTileId,
        turnCount: nextTurn,
        lastSpin: spinValue,
        stats: nextStats,
        passengers: nextPassengers,
        miniCooperBought: nextMiniBought,
        visitedTileIds: nextVisited,
        history: nextHistory,
        pendingModal: {
          type: 'dream',
          tile,
          options: DREAM_CARDS.slice(0, 2),
        },
      };
    }

    return {
      ...state,
      screen: 'gameover',
      currentTileId: landedTileId,
      turnCount: nextTurn,
      lastSpin: spinValue,
      stats: nextStats,
      passengers: nextPassengers,
      miniCooperBought: nextMiniBought,
      visitedTileIds: nextVisited,
      pendingModal: null,
      history: [
        createLogEntry(tile, 'Crossed the Future Horizon finish line!', `t${nextTurn}`),
        ...nextHistory,
      ],
    };
  }

  // Interactive special stops
  if (tile.stopBehavior === 'major-crossroads') {
    return {
      ...state,
      currentTileId: landedTileId,
      turnCount: nextTurn,
      lastSpin: spinValue,
      stats: nextStats,
      passengers: nextPassengers,
      miniCooperBought: nextMiniBought,
      visitedTileIds: nextVisited,
      history: nextHistory,
      pendingModal: { type: 'crossroads', tile },
    };
  }

  if (tile.stopBehavior === 'career-realization') {
    // Deal Career Cards: Physiology direct-to-workforce puts Medical Device Sales Rep right up front!
    const orderedCards =
      state.majorPath === 'physiology'
        ? [...CAREER_CARDS]
        : [CAREER_CARDS[2], CAREER_CARDS[0], CAREER_CARDS[1]];
    return {
      ...state,
      currentTileId: landedTileId,
      turnCount: nextTurn,
      lastSpin: spinValue,
      stats: nextStats,
      passengers: nextPassengers,
      miniCooperBought: nextMiniBought,
      visitedTileIds: nextVisited,
      history: nextHistory,
      pendingModal: {
        type: 'career',
        tile,
        drawnCards: orderedCards,
      },
    };
  }

  if (tile.category === 'action' && tile.actionCard) {
    return {
      ...state,
      currentTileId: landedTileId,
      turnCount: nextTurn,
      lastSpin: spinValue,
      stats: nextStats,
      passengers: nextPassengers,
      miniCooperBought: nextMiniBought,
      visitedTileIds: nextVisited,
      history: nextHistory,
      pendingModal: {
        type: 'action',
        tile,
        card: tile.actionCard,
      },
    };
  }

  if (tile.category === 'dream') {
    const remaining = getRemainingDreams(state.dreamsAchieved);
    if (remaining.length > 0) {
      return {
        ...state,
        currentTileId: landedTileId,
        turnCount: nextTurn,
        lastSpin: spinValue,
        stats: nextStats,
        passengers: nextPassengers,
        miniCooperBought: nextMiniBought,
        visitedTileIds: nextVisited,
        history: nextHistory,
        pendingModal: {
          type: 'dream',
          tile,
          options: remaining,
        },
      };
    }
    // If all 4 dreams already collected, award bonus fulfillment!
    nextStats = applyDelta(nextStats, { fulfillment: 10 });
    return {
      ...state,
      currentTileId: landedTileId,
      turnCount: nextTurn,
      lastSpin: spinValue,
      stats: nextStats,
      passengers: nextPassengers,
      miniCooperBought: nextMiniBought,
      visitedTileIds: nextVisited,
      history: [
        createLogEntry(tile, 'All Dreams Achieved (+10 Fulfillment)!', `t${nextTurn}`),
        ...nextHistory,
      ],
      pendingModal: {
        type: 'tile',
        tile,
        note: 'You already achieved every Dream Card—bonus +10 Fulfillment!',
      },
    };
  }

  // Standard or Stop with immediate delta (HS Grad, U of A Move, U of A Grad, Core Memory, Strength, Weakness)
  nextStats = applyDelta(nextStats, tile.delta);

  // If U of A Graduation, add Career launch bonus too!
  let graduationNote: string | undefined;
  if (tile.stopBehavior === 'uofa-grad' && state.career) {
    nextStats = applyDelta(nextStats, { netWorth: state.career.graduationBonus });
    graduationNote = `Includes +${formatCurrency(
      state.career.graduationBonus
    )} career launch bonus as a ${state.career.title}!`;
  }

  if (tile.unlocksPassenger) {
    nextPassengers[tile.unlocksPassenger] = true;
  }
  if (tile.marksMiniCooperBought) {
    nextMiniBought = true;
  }

  return {
    ...state,
    currentTileId: landedTileId,
    turnCount: nextTurn,
    lastSpin: spinValue,
    stats: nextStats,
    passengers: nextPassengers,
    miniCooperBought: nextMiniBought,
    skipNextTurn: tile.loseTurn ? true : state.skipNextTurn,
    visitedTileIds: nextVisited,
    history: [
      createLogEntry(tile, tile.description, `t${nextTurn}`),
      ...nextHistory,
    ],
    pendingModal: {
      type: 'tile',
      tile,
      note: graduationNote,
    },
  };
}

export function ackTileModal(state: GameState): GameState {
  const modal = state.pendingModal;
  if (!modal || modal.type !== 'tile') {
    return { ...state, pendingModal: null };
  }

  // Handle "Take Initiative" advance 1 space!
  if (modal.tile.advanceSpaces && modal.tile.advanceSpaces > 0) {
    const stepInfo = getNextTileStepIds(
      state.currentTileId,
      modal.tile.advanceSpaces,
      state.majorPath
    );
    const cleared = { ...state, pendingModal: null };
    return resolveTileLanding(
      cleared,
      stepInfo.landedTileId,
      stepInfo.passedTileIds,
      state.lastSpin,
      false
    );
  }

  // If player has skipNextTurn armed, show skip-turn prompt cleanly OR let them click "Serve Study Catch-Up Turn" on the spinner
  return {
    ...state,
    pendingModal: null,
  };
}

export function resolveSkipTurn(state: GameState): GameState {
  if (!state.skipNextTurn) return state;
  return {
    ...state,
    skipNextTurn: false,
    turnCount: state.turnCount + 1,
    pendingModal: null,
    history: [
      {
        id: `skip-${state.turnCount + 1}`,
        stepNumber: TILE_MAP[state.currentTileId]?.stepNumber ?? 1,
        title: 'Catch-Up Study Turn',
        summary: 'Took a turn to recover from procrastination and get back on track.',
        zone: TILE_MAP[state.currentTileId]?.zone ?? 'tucson',
      },
      ...state.history,
    ],
  };
}

export function chooseCrossroadsPath(
  state: GameState,
  choice: 'physiology' | 'bme'
): GameState {
  const tile = TILE_MAP['t14'];
  const delta: StatDelta =
    choice === 'physiology'
      ? { fulfillment: 20 }
      : { fulfillment: -15, resilience: 15 };

  const summary =
    choice === 'physiology'
      ? 'Switched to Physiology (+20 Fulfillment) — unlocked direct-to-workforce path!'
      : 'Stayed in Biomedical Engineering (+15 Resilience, -15 Fulfillment) — braced for extra engineering intensity.';

  return {
    ...state,
    majorPath: choice,
    stats: applyDelta(state.stats, delta),
    pendingModal: null,
    history: [
      createLogEntry(tile, summary, `crossroads-${state.turnCount}`),
      ...state.history,
    ],
  };
}

export function selectCareerCard(
  state: GameState,
  careerId: CareerCard['id']
): GameState {
  const card = CAREER_CARDS.find((c) => c.id === careerId);
  if (!card) return state;
  const tile = TILE_MAP['t25'];

  return {
    ...state,
    career: card,
    stats: applyDelta(state.stats, card.immediateDelta),
    pendingModal: null,
    history: [
      createLogEntry(
        tile,
        `Chose Career: ${card.title} (${card.salaryLabel}).`,
        `career-${state.turnCount}`
      ),
      ...state.history,
    ],
  };
}

export function chooseActionOption(
  state: GameState,
  choiceId: ActionChoice['id']
): GameState {
  if (!state.pendingModal || state.pendingModal.type !== 'action') return state;
  const { tile, card } = state.pendingModal;
  const chosen = card.choices.find((c) => c.id === choiceId);
  if (!chosen) return state;

  return {
    ...state,
    stats: applyDelta(state.stats, chosen.delta),
    pendingModal: null,
    history: [
      createLogEntry(
        tile,
        `${card.trait}: ${chosen.outcomeText}`,
        `action-${state.turnCount}`
      ),
      ...state.history,
    ],
  };
}

export function selectDreamCard(
  state: GameState,
  dreamId: DreamCard['id']
): GameState {
  if (!state.pendingModal || state.pendingModal.type !== 'dream') return state;
  const { tile } = state.pendingModal;
  const dream = DREAM_CARDS.find((d) => d.id === dreamId);
  if (!dream) return state;

  const alreadyHas = state.dreamsAchieved.some((d) => d.id === dream.id);
  const nextDreams = alreadyHas
    ? state.dreamsAchieved
    : [...state.dreamsAchieved, dream];
  const nextStats = applyDelta(state.stats, dream.delta);
  const nextHistory = [
    createLogEntry(tile, `Dream Achieved: ${dream.title}!`, `dream-${state.turnCount}`),
    ...state.history,
  ];

  // If this dream was granted at the Finish line, transition straight to Life Summary!
  if (tile.category === 'finish') {
    return {
      ...state,
      screen: 'gameover',
      stats: nextStats,
      dreamsAchieved: nextDreams,
      pendingModal: null,
      history: [
        createLogEntry(tile, 'Crossed the Future Horizon finish line!', `finish-${state.turnCount}`),
        ...nextHistory,
      ],
    };
  }

  return {
    ...state,
    stats: nextStats,
    dreamsAchieved: nextDreams,
    pendingModal: null,
    history: nextHistory,
  };
}

export function buildPersonalizedReflection(state: GameState): string {
  const passengerCount = Object.values(state.passengers).filter(Boolean).length;
  const careerTitle = state.career?.title ?? 'Medical Device Sales Rep';
  const isSales = state.career?.id === 'med-device-sales';
  const dreamNames = state.dreamsAchieved.map((d) => d.title).join(', ');

  const seattleOpening =
    'Growing up in rainy Seattle in a family of engineers wired you to look at every obstacle like a puzzle worth solving.';
  const uofaMiddle =
    state.majorPath === 'physiology'
      ? 'At the University of Arizona, trusting your instincts to pivot into Physiology—while leaning on Alpha Phi sisters, Beau the cat, Dad on those Kenworth carpools, and pushing through a concussion and your mom’s battle with breast cancer—forged rare grit and heart.'
      : 'At the University of Arizona, pushing through Biomedical Engineering—with Alpha Phi sisters, Beau the cat, Dad on those Kenworth carpools, and overcoming a concussion and your mom’s battle with breast cancer—forged extraordinary resilience.';
  const careerClosing = isSales
    ? `Now, launching straight into a thriving career as a Medical Device Sales Rep${
        dreamNames ? ` while chasing dreams like ${dreamNames}` : ''
      }, that Seattle problem-solving mindset and Tucson resilience come together—connecting clinical innovation with real people every day.`
    : `Now, stepping forward as a ${careerTitle}${
        dreamNames ? ` while living out dreams like ${dreamNames}` : ''
      } with ${passengerCount}/3 crew members in your Mini Cooper, your Seattle problem-solving foundation and Tucson resilience illuminate every mile of your Future Horizon.`;

  return `${seattleOpening} ${uofaMiddle} ${careerClosing}`;
}

export function getPassengerCount(passengers: GameState['passengers']): number {
  return (Object.keys(passengers) as PassengerId[]).filter(
    (k) => passengers[k]
  ).length;
}

export { BOARD_TILES };
