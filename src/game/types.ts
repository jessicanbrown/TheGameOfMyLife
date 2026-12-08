export type GameScreenState = 'title' | 'playing' | 'paused' | 'gameover';

export type BoardZone = 'seattle' | 'tucson' | 'horizon';

export type TileCategory =
  | 'start'
  | 'stop'
  | 'memory'
  | 'strength'
  | 'weakness'
  | 'action'
  | 'dream'
  | 'finish';

export type MajorPath = 'undecided' | 'physiology' | 'bme';

export type PassengerId = 'alphaPhi' | 'beau' | 'dad';

export type ValueTrait =
  | 'Problem-Solving'
  | 'Loyalty'
  | 'Empathy'
  | 'Independence'
  | 'Persuasiveness';

export interface StatDelta {
  netWorth?: number;
  resilience?: number;
  fulfillment?: number;
}

export interface ActionChoice {
  id: 'A' | 'B';
  label: string;
  outcomeText: string;
  delta: StatDelta;
}

export interface ActionCardData {
  trait: ValueTrait;
  prompt: string;
  choices: [ActionChoice, ActionChoice];
}

export interface CareerCard {
  id: 'med-device-sales' | 'physical-therapist' | 'med-device-engineer';
  title: string;
  isTargetGoal: boolean;
  salaryLabel: string;
  graduationBonus: number;
  schoolingNote: string;
  immediateDelta: StatDelta;
  description: string;
}

export interface DreamCard {
  id: 'marathon' | 'real-estate' | 'horse' | 'german';
  title: string;
  delta: StatDelta;
  description: string;
}

export type StopBehavior =
  | 'hs-grad'
  | 'uofa-move'
  | 'major-crossroads'
  | 'career-realization'
  | 'uofa-grad';

export interface BoardTile {
  id: string;
  stepNumber: number; // 1-35 along active path
  zone: BoardZone;
  category: TileCategory;
  shortTitle: string;
  fullTitle: string;
  subtitle?: string;
  description: string;
  x: number; // SVG/canvas coordinate 0..1120
  y: number; // SVG/canvas coordinate 0..780
  branch?: 'physiology' | 'bme';
  delta?: StatDelta;
  advanceSpaces?: number;
  loseTurn?: boolean;
  unlocksPassenger?: PassengerId;
  marksMiniCooperBought?: boolean;
  stopBehavior?: StopBehavior;
  actionCard?: ActionCardData;
}

export interface Stats {
  netWorth: number;
  resilience: number;
  fulfillment: number;
}

export interface LogEntry {
  id: string;
  stepNumber: number;
  title: string;
  summary: string;
  zone: BoardZone;
}

export type PendingModal =
  | { type: 'tile'; tile: BoardTile; note?: string }
  | { type: 'crossroads'; tile: BoardTile }
  | { type: 'career'; tile: BoardTile; drawnCards: CareerCard[]; selectedCardId?: CareerCard['id'] }
  | { type: 'action'; tile: BoardTile; card: ActionCardData }
  | { type: 'dream'; tile: BoardTile; options: DreamCard[] }
  | { type: 'skip-turn'; tile: BoardTile };

export interface GameState {
  screen: GameScreenState;
  currentTileId: string;
  majorPath: MajorPath;
  stats: Stats;
  passengers: Record<PassengerId, boolean>;
  miniCooperBought: boolean;
  career: CareerCard | null;
  dreamsAchieved: DreamCard[];
  turnCount: number;
  lastSpin: number | null;
  skipNextTurn: boolean;
  pendingModal: PendingModal | null;
  history: LogEntry[];
  visitedTileIds: string[];
}
