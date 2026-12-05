import {
  BoatSpawnEntry,
  BoatType,
  CAMPAIGN_FINAL_NIGHT,
  COLLECTOR_MULTIPLIER,
  NIGHTS_PER_CHAPTER,
  NIGHT_CAMPAIGN_CONFIGS,
  NightCampaignConfig,
  PLAYABLE_FINAL_NIGHT,
  getChapterForNight,
  getNightCampaignConfig,
  getNightReelCount,
  hasNightConfig,
  isChapterFinalNight,
  isFinalPlayableNight,
  nightHasOceanLiner,
  shouldClearIntoVictory,
  toDisplayTurnNumber,
  toInternalTurnIndex,
} from './constants';

export {
  CAMPAIGN_FINAL_NIGHT,
  COLLECTOR_MULTIPLIER,
  PLAYABLE_FINAL_NIGHT,
  getChapterForNight,
  getNightCampaignConfig,
  getNightReelCount,
  hasNightConfig,
  isChapterFinalNight,
  isFinalPlayableNight,
  nightHasOceanLiner,
  shouldClearIntoVictory,
  toDisplayTurnNumber,
  toInternalTurnIndex,
};
export type {BoatSpawnEntry, BoatType, NightCampaignConfig};

export type OpticalPartId =
  | 'glass'
  | 'flame1'
  | 'flame2'
  | 'flame3'
  | 'ember'
  | 'lens2'
  | 'lens3'
  | 'lens4'
  | 'mirrorUp'
  | 'mirrorDown'
  | 'prism'
  | 'collector';

export interface OpticalPartDef {
  id: OpticalPartId;
  name: string;
  shortLabel: string;
  symbol: string;
  description: string;
  bgColor: string;
  borderColor: string;
  glowColor: string;
  textColor: string;
}

export const OPTICAL_PARTS: Record<OpticalPartId, OpticalPartDef> = {
  glass: {
    id: 'glass',
    name: '透明ガラス',
    shortLabel: '素通し',
    symbol: '○',
    description: '光をそのまま真っ直ぐ通す。',
    bgColor: '#1e2c3f',
    borderColor: '#7ca2c4',
    glowColor: 'rgba(147, 197, 253, 0.35)',
    textColor: '#dbeafe',
  },
  flame1: {
    id: 'flame1',
    name: '灯火 +1',
    shortLabel: '炎 +1',
    symbol: '+1',
    description: '入った光に +1 する（入力0でも光1を生む）。',
    bgColor: '#3a2214',
    borderColor: '#f59e0b',
    glowColor: 'rgba(251, 191, 36, 0.5)',
    textColor: '#fde68a',
  },
  flame2: {
    id: 'flame2',
    name: '強火 +2',
    shortLabel: '強火 +2',
    symbol: '+2',
    description: '入った光に +2 する（入力0でも光2を生む）。',
    bgColor: '#4c1d13',
    borderColor: '#fb7185',
    glowColor: 'rgba(251, 113, 133, 0.55)',
    textColor: '#fecdd3',
  },
  flame3: {
    id: 'flame3',
    name: '極炎 +3',
    shortLabel: '炎 +3',
    symbol: '+3',
    description: '入った光に +3 する（入力0でも光3を生む）。',
    bgColor: '#5c1411',
    borderColor: '#f43f5e',
    glowColor: 'rgba(244, 63, 94, 0.65)',
    textColor: '#ffe4e6',
  },
  ember: {
    id: 'ember',
    name: '種火 +1',
    shortLabel: '種火',
    symbol: '+1',
    description:
      '入った光に +n する（入力0でも光nを生む）。照射時にこのコマへ入った光が n 以上なら +1 成長する（最大+9）。',
    bgColor: '#280b12',
    borderColor: '#e11d48',
    glowColor: 'rgba(244, 63, 94, 0.68)',
    textColor: '#ffe4e6',
  },
  lens2: {
    id: 'lens2',
    name: 'レンズ ×2',
    shortLabel: 'レンズ ×2',
    symbol: '×2',
    description: '入った光の強さを 2倍 に増幅する（入力0なら0）。',
    bgColor: '#15343c',
    borderColor: '#38bdf8',
    glowColor: 'rgba(56, 189, 248, 0.55)',
    textColor: '#bae6fd',
  },
  lens3: {
    id: 'lens3',
    name: '大レンズ ×3',
    shortLabel: '大レンズ ×3',
    symbol: '×3',
    description: '入った光の強さを 3倍 に劇的に増幅する（入力0なら0）。',
    bgColor: '#272048',
    borderColor: '#a78bfa',
    glowColor: 'rgba(167, 139, 250, 0.6)',
    textColor: '#ddd6fe',
  },
  lens4: {
    id: 'lens4',
    name: '極レンズ ×4',
    shortLabel: 'レンズ ×4',
    symbol: '×4',
    description: '入った光の強さを 4倍 に増幅する（入力0なら0）。',
    bgColor: '#1e1b4b',
    borderColor: '#818cf8',
    glowColor: 'rgba(129, 140, 248, 0.65)',
    textColor: '#e0e7ff',
  },
  mirrorUp: {
    id: 'mirrorUp',
    name: '反射鏡 ↑',
    shortLabel: '鏡 ↑',
    symbol: '↗',
    description: '次の列の上段へ光を曲げる（上端では直進）。',
    bgColor: '#2c301c',
    borderColor: '#a3e635',
    glowColor: 'rgba(163, 230, 53, 0.5)',
    textColor: '#ecfccb',
  },
  mirrorDown: {
    id: 'mirrorDown',
    name: '反射鏡 ↓',
    shortLabel: '鏡 ↓',
    symbol: '↘',
    description: '次の列の下段へ光を曲げる（下端では直進）。',
    bgColor: '#2c301c',
    borderColor: '#4ade80',
    glowColor: 'rgba(74, 222, 128, 0.5)',
    textColor: '#dcfce7',
  },
  prism: {
    id: 'prism',
    name: 'プリズム',
    shortLabel: 'プリズム',
    symbol: '◇',
    description:
      '入った光を直進させつつ隣接する段へも同じ強さで分配する（入力0なら0）。',
    bgColor: '#132d3b',
    borderColor: '#67e8f9',
    glowColor: 'rgba(103, 232, 249, 0.6)',
    textColor: '#cffafe',
  },
  collector: {
    id: 'collector',
    name: '集光器',
    shortLabel: '集光器',
    symbol: '⇥',
    description: `上下の隣接する段の入力光を自段に集め（元の段は0）、合計を${COLLECTOR_MULTIPLIER}倍（×${COLLECTOR_MULTIPLIER}）にして直進させる。`,
    bgColor: '#2d2312',
    borderColor: '#eab308',
    glowColor: 'rgba(234, 179, 8, 0.58)',
    textColor: '#fef08a',
  },
};

export const DEFAULT_SLOTS_PER_REEL = 8;
export const MIN_REEL_LENGTH = 5;
export const SWAP_TOOL_COST = 0;
export const REMOVE_SLOT_TOOL_COST = 4;
export const MAX_SAME_FAMILY_PER_REEL = 4;
export const NUM_REELS = 3;
export const MAX_REELS = 4;
export const NUM_ROWS = 3;
export const MAX_TRUST = 3;
export const DEFAULT_WICK_LEVEL = 1;
export const MAX_WICK_LEVEL = 7;
export const DEFAULT_SPRINGS_MAX = 3;
export const MAX_SPRINGS_MAX = 6;
export const MIN_EMBER_VALUE = 1;
export const MAX_EMBER_VALUE = 9;
export const MAX_NUDGE_OFFSET = 3;
export const SPRING_RECOVERY_INTERVAL = 2;

export function getMaxWickForNextNight(nextNight: number): number {
  const safeNight = Math.trunc(nextNight) || 1;
  if (safeNight <= 8) return 4;
  if (safeNight <= 12) return 5;
  if (safeNight <= 16) return 6;
  return MAX_WICK_LEVEL;
}

export const getNightWickCap = getMaxWickForNextNight;

export function calcWickUpgradeCost(
  wickLevel: number,
  nextNight?: number,
): number | null {
  const cap =
    nextNight !== undefined ? getMaxWickForNextNight(nextNight) : MAX_WICK_LEVEL;
  if (wickLevel < DEFAULT_WICK_LEVEL || wickLevel >= cap) {
    return null;
  }
  return 10 + (wickLevel - 1) * 8;
}

export const getWickUpgradeCost = calcWickUpgradeCost;

export function calcSpringMaxUpgradeCost(springsMax: number): number | null {
  if (springsMax < DEFAULT_SPRINGS_MAX || springsMax >= MAX_SPRINGS_MAX) {
    return null;
  }
  return 6 + (springsMax - DEFAULT_SPRINGS_MAX) * 4;
}

export function calcNudgeCost(nudgeOffsets: readonly number[]): number {
  let total = 0;
  for (let i = 0; i < nudgeOffsets.length; i++) {
    total += Math.abs(nudgeOffsets[i] ?? 0);
  }
  return total;
}

export function canNudgeCol(
  nudgeOffsets: readonly number[],
  col: number,
  dir: 1 | -1,
  springs: number,
): boolean {
  if (col < 0 || col >= nudgeOffsets.length) return false;
  const nextOffset = (nudgeOffsets[col] ?? 0) + dir;
  if (nextOffset < -MAX_NUDGE_OFFSET || nextOffset > MAX_NUDGE_OFFSET) {
    return false;
  }
  let nextCost = 0;
  for (let c = 0; c < nudgeOffsets.length; c++) {
    nextCost += c === col ? Math.abs(nextOffset) : Math.abs(nudgeOffsets[c] ?? 0);
  }
  return nextCost <= springs;
}

export function isMirrorPart(
  part: OpticalPartId,
): part is 'mirrorUp' | 'mirrorDown' {
  return part === 'mirrorUp' || part === 'mirrorDown';
}

export function flipMirrorPart(part: OpticalPartId): OpticalPartId {
  if (part === 'mirrorUp') return 'mirrorDown';
  if (part === 'mirrorDown') return 'mirrorUp';
  return part;
}

export function getMirrorSlotKey(col: number, slotIdx: number): string {
  return `${col}:${slotIdx}`;
}

export function calcMirrorFlipSpringCost(flippedCount: number): number {
  const safeCount = Math.max(0, Math.trunc(flippedCount || 0));
  return Math.max(0, safeCount - 1);
}

function toReadonlySlotKeySet(
  flippedSlotIds?: ReadonlySet<string> | readonly string[],
): ReadonlySet<string> | null {
  if (!flippedSlotIds) return null;
  if (Array.isArray(flippedSlotIds)) {
    return flippedSlotIds.length > 0 ? new Set(flippedSlotIds) : null;
  }
  const setLike = flippedSlotIds as ReadonlySet<string>;
  return setLike.size > 0 ? setLike : null;
}

/**
 * Filters `flippedSlotIds` strictly to physical mirror slots (`mirrorUp` / `mirrorDown`,
 * `!hasSeagull`) currently inside the 3-row visible window (`row = 0, 1, 2`).
 */
export function getVisibleFlippedSlotIds(
  reels: readonly ReelRing[],
  positions: readonly number[],
  flippedSlotIds?: ReadonlySet<string> | readonly string[],
): Set<string> {
  const result = new Set<string>();
  const sourceSet = toReadonlySlotKeySet(flippedSlotIds);
  if (!sourceSet) return result;

  for (let col = 0; col < reels.length; col++) {
    const ring = reels[col];
    if (!ring || ring.length === 0) continue;
    const basePos = positions[col] ?? 0;
    for (let row = 0; row < NUM_ROWS; row++) {
      const actualSlotIdx = wrapSlot(basePos + row, ring.length);
      const slotKey = getMirrorSlotKey(col, actualSlotIdx);
      if (!sourceSet.has(slotKey)) continue;
      const slot = ring[actualSlotIdx];
      if (!getSlotHasSeagull(slot) && isMirrorPart(getSlotPartType(slot))) {
        result.add(slotKey);
      }
    }
  }
  return result;
}

export function hasVisibleFlippableMirror(
  reels: readonly ReelRing[],
  positions: readonly number[],
): boolean {
  for (let col = 0; col < reels.length; col++) {
    const ring = reels[col];
    if (!ring || ring.length === 0) continue;
    const basePos = positions[col] ?? 0;
    for (let row = 0; row < NUM_ROWS; row++) {
      const actualSlotIdx = wrapSlot(basePos + row, ring.length);
      const slot = ring[actualSlotIdx];
      if (!getSlotHasSeagull(slot) && isMirrorPart(getSlotPartType(slot))) {
        return true;
      }
    }
  }
  return false;
}

export interface PlannedAdjustSpringCost {
  nudgeCost: number;
  flipCost: number;
  totalCost: number;
  visibleFlippedCount: number;
  visibleFlippedSlotIds: Set<string>;
}

export function calcPlannedAdjustSpringCost(
  reels: readonly ReelRing[],
  positions: readonly number[],
  nudgeOffsets: readonly number[],
  flippedSlotIds?: ReadonlySet<string> | readonly string[],
): PlannedAdjustSpringCost {
  const nudgeCost = calcNudgeCost(nudgeOffsets);
  const visibleFlippedSlotIds = getVisibleFlippedSlotIds(
    reels,
    positions,
    flippedSlotIds,
  );
  const visibleFlippedCount = visibleFlippedSlotIds.size;
  const flipCost = calcMirrorFlipSpringCost(visibleFlippedCount);
  return {
    nudgeCost,
    flipCost,
    totalCost: nudgeCost + flipCost,
    visibleFlippedCount,
    visibleFlippedSlotIds,
  };
}

export function canNudgeColWithFlips(params: {
  reels: readonly ReelRing[];
  stoppedIndices: readonly number[];
  nudgeOffsets: readonly number[];
  flippedSlotIds?: ReadonlySet<string> | readonly string[];
  col: number;
  dir: 1 | -1;
  springs: number;
}): {
  allowed: boolean;
  reason?: 'out_of_range' | 'insufficient_springs';
  nextOffset: number;
  nextPositions: number[];
  remainingFlippedSlotIds: Set<string>;
  cost: PlannedAdjustSpringCost;
} {
  const {reels, stoppedIndices, nudgeOffsets, flippedSlotIds, col, dir, springs} =
    params;
  const currentPositions = reels.map((ring, c) =>
    wrapSlot((stoppedIndices[c] ?? 0) + (nudgeOffsets[c] ?? 0), ring.length),
  );
  const currentCost = calcPlannedAdjustSpringCost(
    reels,
    currentPositions,
    nudgeOffsets,
    flippedSlotIds,
  );
  if (col < 0 || col >= reels.length) {
    return {
      allowed: false,
      reason: 'out_of_range',
      nextOffset: nudgeOffsets[col] ?? 0,
      nextPositions: currentPositions,
      remainingFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }
  const nextOffset = (nudgeOffsets[col] ?? 0) + dir;
  if (nextOffset < -MAX_NUDGE_OFFSET || nextOffset > MAX_NUDGE_OFFSET) {
    return {
      allowed: false,
      reason: 'out_of_range',
      nextOffset,
      nextPositions: currentPositions,
      remainingFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }

  const nextOffsets = reels.map((_, c) =>
    c === col ? nextOffset : (nudgeOffsets[c] ?? 0),
  );
  const nextPositions = reels.map((ring, c) =>
    wrapSlot((stoppedIndices[c] ?? 0) + nextOffsets[c], ring.length),
  );
  const nextCost = calcPlannedAdjustSpringCost(
    reels,
    nextPositions,
    nextOffsets,
    flippedSlotIds,
  );

  if (nextCost.totalCost > springs) {
    return {
      allowed: false,
      reason: 'insufficient_springs',
      nextOffset,
      nextPositions,
      remainingFlippedSlotIds: nextCost.visibleFlippedSlotIds,
      cost: nextCost,
    };
  }

  return {
    allowed: true,
    nextOffset,
    nextPositions,
    remainingFlippedSlotIds: nextCost.visibleFlippedSlotIds,
    cost: nextCost,
  };
}

export function toggleMirrorFlip(params: {
  reels: readonly ReelRing[];
  positions: readonly number[];
  nudgeOffsets: readonly number[];
  flippedSlotIds?: ReadonlySet<string> | readonly string[];
  col: number;
  row: number;
  springs: number;
}): {
  accepted: boolean;
  reason?: 'not_mirror' | 'seagull' | 'insufficient_springs';
  slotKey: string;
  isNowFlipped: boolean;
  nextFlippedSlotIds: Set<string>;
  cost: PlannedAdjustSpringCost;
} {
  const {reels, positions, nudgeOffsets, flippedSlotIds, col, row, springs} =
    params;
  const currentCost = calcPlannedAdjustSpringCost(
    reels,
    positions,
    nudgeOffsets,
    flippedSlotIds,
  );
  const ring = reels[col];
  if (!ring || ring.length === 0 || row < 0 || row >= NUM_ROWS) {
    return {
      accepted: false,
      reason: 'not_mirror',
      slotKey: '',
      isNowFlipped: false,
      nextFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }

  const actualSlotIdx = wrapSlot((positions[col] ?? 0) + row, ring.length);
  const slot = ring[actualSlotIdx];
  const slotKey = getMirrorSlotKey(col, actualSlotIdx);

  if (!isMirrorPart(getSlotPartType(slot))) {
    return {
      accepted: false,
      reason: 'not_mirror',
      slotKey,
      isNowFlipped: false,
      nextFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }
  if (getSlotHasSeagull(slot)) {
    return {
      accepted: false,
      reason: 'seagull',
      slotKey,
      isNowFlipped: false,
      nextFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }

  if (currentCost.visibleFlippedSlotIds.has(slotKey)) {
    const nextSet = new Set(currentCost.visibleFlippedSlotIds);
    nextSet.delete(slotKey);
    const nextCost = calcPlannedAdjustSpringCost(
      reels,
      positions,
      nudgeOffsets,
      nextSet,
    );
    return {
      accepted: true,
      slotKey,
      isNowFlipped: false,
      nextFlippedSlotIds: nextCost.visibleFlippedSlotIds,
      cost: nextCost,
    };
  }

  const candidateSet = new Set(currentCost.visibleFlippedSlotIds);
  candidateSet.add(slotKey);
  const candidateCost = calcPlannedAdjustSpringCost(
    reels,
    positions,
    nudgeOffsets,
    candidateSet,
  );

  if (candidateCost.totalCost > springs) {
    return {
      accepted: false,
      reason: 'insufficient_springs',
      slotKey,
      isNowFlipped: false,
      nextFlippedSlotIds: currentCost.visibleFlippedSlotIds,
      cost: currentCost,
    };
  }

  return {
    accepted: true,
    slotKey,
    isNowFlipped: true,
    nextFlippedSlotIds: candidateCost.visibleFlippedSlotIds,
    cost: candidateCost,
  };
}

export function calcIrradiationSpringBonuses(
  matchedRowsCount: number,
  rescuedCount: number,
): {matchBonus: number; rescueBonus: number; totalBonus: number} {
  const matchBonus = matchedRowsCount >= 1 ? 1 : 0;
  const rescueBonus = rescuedCount >= 2 ? 1 : 0;
  return {
    matchBonus,
    rescueBonus,
    totalBonus: matchBonus + rescueBonus,
  };
}

export function applyTurnEndSpringRecovery(
  springs: number,
  springsMax: number,
  recoveryCounter: number,
): {springs: number; springRecoveryCounter: number} {
  if (springs < springsMax) {
    const nextCounter = recoveryCounter + 1;
    if (nextCounter >= SPRING_RECOVERY_INTERVAL) {
      return {
        springs: Math.min(springsMax, springs + 1),
        springRecoveryCounter: 0,
      };
    }
    return {
      springs,
      springRecoveryCounter: nextCounter,
    };
  }
  return {
    springs,
    springRecoveryCounter: 0,
  };
}

export interface ReelSlotObject {
  partType: OpticalPartId;
  emberValue?: number;
  hasSeagull?: boolean;
}

export type ReelSlot = OpticalPartId | ReelSlotObject;
export type ReelRing = ReelSlot[];

const VALID_OPTICAL_PART_IDS = new Set<OpticalPartId>([
  'glass',
  'flame1',
  'flame2',
  'flame3',
  'ember',
  'lens2',
  'lens3',
  'lens4',
  'mirrorUp',
  'mirrorDown',
  'prism',
  'collector',
]);

export function isValidOpticalPartId(value: unknown): value is OpticalPartId {
  return (
    typeof value === 'string' &&
    VALID_OPTICAL_PART_IDS.has(value as OpticalPartId)
  );
}

export function clampEmberValue(value: unknown): number {
  if (typeof value !== 'number' || !Number.isFinite(value)) {
    return MIN_EMBER_VALUE;
  }
  return Math.max(MIN_EMBER_VALUE, Math.min(MAX_EMBER_VALUE, Math.trunc(value)));
}

export function getSlotPartType(slot: ReelSlot | unknown): OpticalPartId {
  if (isValidOpticalPartId(slot)) return slot;
  if (slot && typeof slot === 'object') {
    const obj = slot as {partType?: unknown; type?: unknown};
    if (isValidOpticalPartId(obj.partType)) return obj.partType;
    if (isValidOpticalPartId(obj.type)) return obj.type;
  }
  return 'glass';
}

export function getSlotEmberValue(slot: ReelSlot | unknown): number {
  if (slot && typeof slot === 'object') {
    const obj = slot as {emberValue?: unknown; value?: unknown};
    if (typeof obj.emberValue === 'number') {
      return clampEmberValue(obj.emberValue);
    }
    if (typeof obj.value === 'number') {
      return clampEmberValue(obj.value);
    }
  }
  return MIN_EMBER_VALUE;
}

export function getSlotHasSeagull(slot: ReelSlot | unknown): boolean {
  if (slot && typeof slot === 'object') {
    return Boolean((slot as {hasSeagull?: unknown}).hasSeagull);
  }
  return false;
}

export function createReelSlot(
  partType: OpticalPartId,
  emberValue = MIN_EMBER_VALUE,
  hasSeagull = false,
): ReelSlot {
  if (partType === 'ember' || hasSeagull) {
    const obj: ReelSlotObject = {partType};
    if (partType === 'ember') {
      obj.emberValue = clampEmberValue(emberValue);
    }
    if (hasSeagull) {
      obj.hasSeagull = true;
    }
    return obj;
  }
  return partType;
}

export function setSlotHasSeagull(
  slot: ReelSlot,
  hasSeagull: boolean,
): ReelSlot {
  return createReelSlot(
    getSlotPartType(slot),
    getSlotEmberValue(slot),
    hasSeagull,
  );
}

export function clearAllSeagulls(reels: readonly ReelRing[]): ReelRing[] {
  return reels.map((ring) => ring.map((sl) => setSlotHasSeagull(sl, false)));
}

export function cloneReelSlot(slot: ReelSlot): ReelSlot {
  return createReelSlot(
    getSlotPartType(slot),
    getSlotEmberValue(slot),
    getSlotHasSeagull(slot),
  );
}

export function normalizeReelSlot(value: unknown): ReelSlot | null {
  if (isValidOpticalPartId(value)) {
    return createReelSlot(value, MIN_EMBER_VALUE, false);
  }
  if (value && typeof value === 'object') {
    const obj = value as {
      partType?: unknown;
      type?: unknown;
      emberValue?: unknown;
      value?: unknown;
      hasSeagull?: unknown;
    };
    const pt = isValidOpticalPartId(obj.partType)
      ? obj.partType
      : isValidOpticalPartId(obj.type)
        ? obj.type
        : null;
    if (!pt) return null;
    const ev =
      typeof obj.emberValue === 'number'
        ? obj.emberValue
        : typeof obj.value === 'number'
          ? obj.value
          : MIN_EMBER_VALUE;
    return createReelSlot(pt, ev, Boolean(obj.hasSeagull));
  }
  return null;
}

export function normalizeReelRing(value: unknown): ReelRing | null {
  if (!Array.isArray(value) || value.length < MIN_REEL_LENGTH) return null;
  const out: ReelRing = [];
  for (const item of value) {
    const norm = normalizeReelSlot(item);
    if (!norm) return null;
    out.push(norm);
  }
  return out;
}

export function isValidReelRing(value: unknown): value is ReelRing {
  return normalizeReelRing(value) !== null;
}

/**
 * Original 3x8 initial reel layout:
 * - Reel 1: F ・ ・ ・ F ・ ・ ・
 * - Reel 2: ・ L ・ ・ ・ F ・ ・
 * - Reel 3: ・ ・ F ・ ・ ・ L ・
 * At stopIndex [0, 0, 0], top/middle/bottom outputs are 2 · 2 · 2.
 */
export function createInitialReels(): ReelRing[] {
  return [
    ['flame1', 'glass', 'glass', 'glass', 'flame1', 'glass', 'glass', 'glass'],
    ['glass', 'lens2', 'glass', 'glass', 'glass', 'flame1', 'glass', 'glass'],
    ['glass', 'glass', 'flame1', 'glass', 'glass', 'glass', 'lens2', 'glass'],
  ];
}

/**
 * 4th reel appended once for free when departing Dawn Workshop for Night 5.
 * Slots 1..8: [glass, flame1, glass, glass, glass, lens2, glass, glass].
 */
export function createFourthReel(): ReelRing {
  return ['glass', 'flame1', 'glass', 'glass', 'glass', 'lens2', 'glass', 'glass'];
}

export function createReelsForNight(nightNumber: number): ReelRing[] {
  const targetCount = getNightReelCount(nightNumber);
  const reels = createInitialReels();
  while (reels.length < targetCount) {
    reels.push(createFourthReel());
  }
  return reels;
}

export const INITIAL_REELS: ReelRing[] = createInitialReels();

export interface BeamSegment {
  fromCol: number; // -1 = emitter, 0..numCols-1 = reel col
  fromRow: number;
  toCol: number; // 0..numCols-1 = reel col, numCols = sea lane exit
  toRow: number;
  power: number;
  isBranch?: boolean;
}

export interface OpticsCellTrace {
  col: number;
  row: number;
  /** Light arriving from the left column (or wick for col 0) before Collector gather. */
  rawIncomingLight: number;
  /** Effective incoming light at this cell after Collector gather (matches cellInputs[col][row]). */
  incomingLight: number;
  /** Light emitted by this cell (0 when blockedBySeagull). */
  outgoingLight: number;
  /** True when Flame, Ember, Lens, Collector, or Row Match increased light output at this cell. */
  amplified: boolean;
  /** True specifically when the part itself (Flame, Ember, Lens, Collector) boosted light. */
  amplifiedByPart: boolean;
  /** True when this cell belongs to a matched row with outgoing light > 0. */
  amplifiedByRowMatch: boolean;
  blockedBySeagull: boolean;
  partType: OpticalPartId;
  effectivePartType: OpticalPartId;
  isMirrorFlipped: boolean;
  emberValue: number;
}

export interface OpticsTransitionEdge {
  kind: 'wick' | 'gather' | 'forward';
  fromCol: number; // -1 for wick, 0..numCols-1 for reels
  fromRow: number;
  toCol: number; // 0..numCols-1 for reels, numCols for Output Window
  toRow: number;
  /** Positive light amount actually flowing along this edge (> 0). */
  amount: number;
  partType?: OpticalPartId;
  isBranch?: boolean;
  isBend?: boolean;
  isGather?: boolean;
}

export type MatchKind =
  | 'flame'
  | 'ember'
  | 'lens'
  | 'mirror_up'
  | 'mirror_down'
  | 'prism'
  | 'collector';

/**
 * Maps an optical part to its horizontal Row Match family.
 * - flame1, flame2 & flame3 share 'flame'
 * - ember has its own distinct 'ember' family (any +1..+9 values match together)
 * - lens2, lens3 & lens4 share 'lens'
 * - mirrorUp & mirrorDown are distinct ('mirror_up' vs 'mirror_down')
 * - prism and collector each have their own distinct family
 * - glass returns null and is excluded from matching
 */
export function getMatchKind(part: OpticalPartId): MatchKind | null {
  switch (part) {
    case 'flame1':
    case 'flame2':
    case 'flame3':
      return 'flame';
    case 'ember':
      return 'ember';
    case 'lens2':
    case 'lens3':
    case 'lens4':
      return 'lens';
    case 'mirrorUp':
      return 'mirror_up';
    case 'mirrorDown':
      return 'mirror_down';
    case 'prism':
      return 'prism';
    case 'collector':
      return 'collector';
    case 'glass':
      return null;
  }
}

export interface OpticsSolution {
  numCols: number;
  visibleParts: [OpticalPartId[], OpticalPartId[], OpticalPartId[]]; // [row][col]
  visibleEmberValues: [number[], number[], number[]]; // [row][col]
  visibleSeagulls: [boolean[], boolean[], boolean[]]; // [row][col]
  visibleFlippedMirrors: [boolean[], boolean[], boolean[]]; // [row][col]
  cellIn: number[][]; // [row][col]
  cellInputs: number[][]; // [col][row]
  cellOut: number[][]; // [row][col]
  cellTrace: OpticsCellTrace[][]; // [col][row]
  transitions: OpticsTransitionEdge[];
  wickLevel: number;
  baseOutputs: [number, number, number];
  matchedRows: number[];
  matchMultiplier: number;
  laneOutputs: [number, number, number];
  laneOut: [number, number, number];
  segments: BeamSegment[];
}

export function wrapSlot(index: number, length: number): number {
  const safeLen = Math.max(1, Math.floor(length));
  return ((index % safeLen) + safeLen) % safeLen;
}

export function getVisibleIndices(
  position: number,
  length: number,
  rowCount = NUM_ROWS,
): number[] {
  const safeLen = Math.max(1, Math.floor(length));
  return Array.from({length: rowCount}, (_, row) =>
    wrapSlot(position + row, safeLen),
  );
}

export function getExposedSlot(
  reel: ReelRing,
  position: number,
  row: number,
): ReelSlot {
  if (reel.length === 0) return 'glass';
  return reel[wrapSlot(position + row, reel.length)];
}

export function getExposedPart(
  reel: ReelRing,
  position: number,
  row: number,
): OpticalPartId {
  return getSlotPartType(getExposedSlot(reel, position, row));
}

/**
 * Unified optical component rule:
 * - Flame (+1 / +2 / +3): outputs inLight + value even if inLight === 0
 * - Ember (+n, 1..9): outputs inLight + n even if inLight === 0
 * - Lens (x2 / x3 / x4): outputs inLight * mult (0 stays 0)
 * - Glass / Mirror / Prism: outputs inLight unchanged
 */
export function applyOpticalPart(
  inLight: number,
  part: OpticalPartId,
  emberValue = MIN_EMBER_VALUE,
): number {
  const safeIn = Math.max(0, inLight);
  switch (part) {
    case 'glass':
    case 'mirrorUp':
    case 'mirrorDown':
    case 'prism':
      return safeIn;
    case 'flame1':
      return safeIn + 1;
    case 'flame2':
      return safeIn + 2;
    case 'flame3':
      return safeIn + 3;
    case 'ember':
      return safeIn + clampEmberValue(emberValue);
    case 'lens2':
      return safeIn * 2;
    case 'lens3':
      return safeIn * 3;
    case 'lens4':
      return safeIn * 4;
    case 'collector':
      return Math.floor(safeIn * COLLECTOR_MULTIPLIER);
  }
}

/**
 * Unified directional routing:
 * - Edge mirrors (top-row mirrorUp, bottom-row mirrorDown) go straight forward.
 * - Prism sends straight + adjacent row(s) (2 directions on edges, 3 in middle).
 */
export function getTargetRows(row: number, part: OpticalPartId): number[] {
  if (part === 'mirrorUp') {
    return [row === 0 ? 0 : row - 1];
  }
  if (part === 'mirrorDown') {
    return [row === 2 ? 2 : row + 1];
  }
  if (part === 'prism') {
    if (row === 0) return [0, 1];
    if (row === 1) return [0, 1, 2];
    return [1, 2];
  }
  return [row];
}

/**
 * Deterministic left-to-right DAG optical solver across the dynamic 3 x numCols exposed lantern matrix.
 * Shared identically by Night preview, Night irradiation, and Dawn Workshop test-spin.
 */
export function solveOptics(
  reels: readonly ReelRing[],
  positions: readonly number[],
  wickLevel = DEFAULT_WICK_LEVEL,
  flippedSlotIds?: ReadonlySet<string> | readonly string[],
): OpticsSolution {
  const numCols = Math.max(1, reels.length);
  const safeWickLevel = Math.max(
    DEFAULT_WICK_LEVEL,
    Math.min(MAX_WICK_LEVEL, Math.trunc(wickLevel) || DEFAULT_WICK_LEVEL),
  );
  const flippedSet = toReadonlySlotKeySet(flippedSlotIds);
  const visibleParts: [OpticalPartId[], OpticalPartId[], OpticalPartId[]] = [
    [],
    [],
    [],
  ];
  const visibleEmberValues: [number[], number[], number[]] = [[], [], []];
  const visibleSeagulls: [boolean[], boolean[], boolean[]] = [[], [], []];
  const visibleFlippedMirrors: [boolean[], boolean[], boolean[]] = [[], [], []];
  const cellIn: number[][] = Array.from({length: NUM_ROWS}, () =>
    Array<number>(numCols).fill(0),
  );
  const cellInputs: number[][] = Array.from({length: numCols}, () =>
    Array<number>(NUM_ROWS).fill(0),
  );
  const cellOut: number[][] = Array.from({length: NUM_ROWS}, () =>
    Array<number>(numCols).fill(0),
  );
  const baseOutputs: [number, number, number] = [0, 0, 0];
  const segments: BeamSegment[] = [];
  const transitions: OpticsTransitionEdge[] = [];
  const cellTrace: OpticsCellTrace[][] = Array.from({length: numCols}, () => []);

  for (let row = 0; row < NUM_ROWS; row++) {
    cellIn[row][0] = safeWickLevel;
    cellInputs[0][row] = safeWickLevel;
    if (safeWickLevel > 0) {
      segments.push({
        fromCol: -1,
        fromRow: row,
        toCol: 0,
        toRow: row,
        power: safeWickLevel,
      });
      transitions.push({
        kind: 'wick',
        fromCol: -1,
        fromRow: row,
        toCol: 0,
        toRow: row,
        amount: safeWickLevel,
      });
    }
    for (let col = 0; col < numCols; col++) {
      const ring = reels[col] ?? [];
      const actualSlotIdx =
        ring.length > 0 ? wrapSlot((positions[col] ?? 0) + row, ring.length) : 0;
      const slot = ring.length > 0 ? ring[actualSlotIdx] : 'glass';
      const origPart = getSlotPartType(slot);
      const hasGull = getSlotHasSeagull(slot);
      visibleParts[row][col] = origPart;
      visibleEmberValues[row][col] = getSlotEmberValue(slot);
      visibleSeagulls[row][col] = hasGull;
      visibleFlippedMirrors[row][col] = Boolean(
        !hasGull &&
          isMirrorPart(origPart) &&
          flippedSet &&
          flippedSet.has(getMirrorSlotKey(col, actualSlotIdx)),
      );
    }
  }

  for (let col = 0; col < numCols; col++) {
    const working: [number, number, number] = [
      cellIn[0][col],
      cellIn[1][col],
      cellIn[2][col],
    ];

    // Pre-Pass Gather (Top-to-Bottom row = 0, 1, 2) for unblocked Collector slots
    for (let row = 0; row < NUM_ROWS; row++) {
      if (visibleParts[row][col] === 'collector' && !visibleSeagulls[row][col]) {
        let gathered = working[row];
        if (row - 1 >= 0) {
          const donorTop = working[row - 1];
          gathered += donorTop;
          working[row - 1] = 0;
          if (donorTop > 0) {
            segments.push({
              fromCol: col,
              fromRow: row - 1,
              toCol: col,
              toRow: row,
              power: donorTop,
              isBranch: true,
            });
            transitions.push({
              kind: 'gather',
              fromCol: col,
              fromRow: row - 1,
              toCol: col,
              toRow: row,
              amount: donorTop,
              partType: 'collector',
              isBranch: true,
              isGather: true,
            });
          }
        }
        if (row + 1 <= 2) {
          const donorBot = working[row + 1];
          gathered += donorBot;
          working[row + 1] = 0;
          if (donorBot > 0) {
            segments.push({
              fromCol: col,
              fromRow: row + 1,
              toCol: col,
              toRow: row,
              power: donorBot,
              isBranch: true,
            });
            transitions.push({
              kind: 'gather',
              fromCol: col,
              fromRow: row + 1,
              toCol: col,
              toRow: row,
              amount: donorBot,
              partType: 'collector',
              isBranch: true,
              isGather: true,
            });
          }
        }
        working[row] = gathered;
      }
    }

    // Part Effect Pass (row = 0, 1, 2) using each row's working[row]
    for (let row = 0; row < NUM_ROWS; row++) {
      const rawIn = cellIn[row][col];
      const inVal = working[row];
      cellInputs[col][row] = inVal;
      const part = visibleParts[row][col];
      const emberVal = visibleEmberValues[row][col];
      const blockedBySeagull = visibleSeagulls[row][col];
      const isMirrorFlipped = !blockedBySeagull && visibleFlippedMirrors[row][col];
      const effectivePart = isMirrorFlipped ? flipMirrorPart(part) : part;
      const outVal = blockedBySeagull
        ? 0
        : applyOpticalPart(inVal, effectivePart, emberVal);
      cellOut[row][col] = outVal;

      const isBoostPart =
        effectivePart === 'flame1' ||
        effectivePart === 'flame2' ||
        effectivePart === 'flame3' ||
        effectivePart === 'ember' ||
        effectivePart === 'lens2' ||
        effectivePart === 'lens3' ||
        effectivePart === 'lens4' ||
        effectivePart === 'collector';
      const amplifiedByPart =
        !blockedBySeagull &&
        isBoostPart &&
        outVal > 0 &&
        (outVal > inVal || outVal > rawIn);

      cellTrace[col][row] = {
        col,
        row,
        rawIncomingLight: rawIn,
        incomingLight: inVal,
        outgoingLight: outVal,
        amplified: amplifiedByPart,
        amplifiedByPart,
        amplifiedByRowMatch: false,
        blockedBySeagull,
        partType: part,
        effectivePartType: effectivePart,
        isMirrorFlipped,
        emberValue: emberVal,
      };

      if (outVal > 0) {
        const targets = getTargetRows(row, effectivePart);
        for (const targetRow of targets) {
          const isBranch = effectivePart === 'prism' && targetRow !== row;
          const isBend =
            (effectivePart === 'mirrorUp' || effectivePart === 'mirrorDown') &&
            targetRow !== row;
          if (col < numCols - 1) {
            cellIn[targetRow][col + 1] += outVal;
            segments.push({
              fromCol: col,
              fromRow: row,
              toCol: col + 1,
              toRow: targetRow,
              power: outVal,
              isBranch,
            });
            transitions.push({
              kind: 'forward',
              fromCol: col,
              fromRow: row,
              toCol: col + 1,
              toRow: targetRow,
              amount: outVal,
              partType: effectivePart,
              isBranch,
              isBend,
            });
          } else {
            baseOutputs[targetRow] += outVal;
            segments.push({
              fromCol: col,
              fromRow: row,
              toCol: numCols,
              toRow: targetRow,
              power: outVal,
              isBranch,
            });
            transitions.push({
              kind: 'forward',
              fromCol: col,
              fromRow: row,
              toCol: numCols,
              toRow: targetRow,
              amount: outVal,
              partType: effectivePart,
              isBranch,
              isBend,
            });
          }
        }
      }
    }
  }

  const matchedRows: number[] = [];
  for (let row = 0; row < NUM_ROWS; row++) {
    let anySeagull = false;
    for (let col = 0; col < numCols; col++) {
      if (visibleSeagulls[row][col]) {
        anySeagull = true;
        break;
      }
    }
    if (anySeagull) continue;

    const firstKind = getMatchKind(visibleParts[row][0]);
    if (firstKind === null) continue;
    let allMatch = true;
    for (let col = 1; col < numCols; col++) {
      if (getMatchKind(visibleParts[row][col]) !== firstKind) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      matchedRows.push(row);
    }
  }

  const perRowFactor = numCols === 4 ? 3 : 2;
  const matchMultiplier = perRowFactor ** matchedRows.length;
  const laneOutputs: [number, number, number] = [
    baseOutputs[0] * matchMultiplier,
    baseOutputs[1] * matchMultiplier,
    baseOutputs[2] * matchMultiplier,
  ];
  const laneOut: [number, number, number] = [
    laneOutputs[0],
    laneOutputs[1],
    laneOutputs[2],
  ];

  // Mark Row Match amplification on cells in matched rows when matchMultiplier > 1
  if (matchedRows.length > 0 && matchMultiplier > 1) {
    const matchedRowSet = new Set(matchedRows);
    for (let col = 0; col < numCols; col++) {
      for (let row = 0; row < NUM_ROWS; row++) {
        const cell = cellTrace[col][row];
        if (
          cell &&
          matchedRowSet.has(row) &&
          !cell.blockedBySeagull &&
          cell.outgoingLight > 0
        ) {
          cell.amplifiedByRowMatch = true;
          cell.amplified = true;
        }
      }
    }
  }

  return {
    numCols,
    visibleParts,
    visibleEmberValues,
    visibleSeagulls,
    visibleFlippedMirrors,
    cellIn,
    cellInputs,
    cellOut,
    cellTrace,
    transitions,
    wickLevel: safeWickLevel,
    baseOutputs,
    matchedRows,
    matchMultiplier,
    laneOutputs,
    laneOut,
    segments,
  };
}

export type LaneIndex = 0 | 1 | 2;

export type BoatKind =
  | 'small'
  | 'convoy'
  | 'merchant'
  | 'fast'
  | 'fog'
  | 'twin'
  | 'flagship'
  | 'liner';

export const OCEAN_LINER_LANE_REQ = 110;
export type LinerStatus = 'before_spawn' | 'active' | 'rescued';

export function getConvoyRemainingBoats(
  totalRemaining: number,
  unitLight: number,
): number {
  if (totalRemaining <= 0) return 0;
  const safeUnit = Math.max(1, Math.trunc(unitLight) || 1);
  return Math.ceil(totalRemaining / safeUnit);
}

export function getConvoyNextBoatRemaining(
  totalRemaining: number,
  unitLight: number,
): number {
  if (totalRemaining <= 0) return 0;
  const safeUnit = Math.max(1, Math.trunc(unitLight) || 1);
  return ((totalRemaining - 1) % safeUnit) + 1;
}

export function getBoatActualCount(boat: {
  kind?: BoatKind;
  remainingLight?: number;
  reqLight: number;
  deliveredLight?: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
}): number {
  if (boat.kind === 'convoy') {
    const rem =
      boat.remainingLight !== undefined
        ? boat.remainingLight
        : Math.max(0, boat.reqLight - (boat.deliveredLight ?? 0));
    const unit = Math.max(
      1,
      Math.trunc(boat.convoyUnitLight ?? boat.reqLight) || 1,
    );
    return getConvoyRemainingBoats(rem, unit);
  }
  return 1;
}

export function getOceanLinerTurnsLeft(grace: number): number {
  return Math.max(0, Math.ceil(grace * 2 - 1e-9));
}

export function advanceBoatGrace(grace: number, step: number): number {
  return Math.max(0, Math.round((grace - step) * 10) / 10);
}

export function getBoatSpeed(kind: BoatKind): number {
  if (kind === 'liner' || kind === 'twin') return 0.5;
  return kind === 'fast' ? 2 : 1;
}

export function getBoatCoinReward(kind: BoatKind): number {
  if (kind === 'liner') return 0;
  if (kind === 'twin') return 4;
  if (kind === 'fast' || kind === 'fog' || kind === 'convoy') return 3;
  return COINS_PER_RESCUED_BOAT;
}

export function getBoatRemainingLightTotal(boat: {
  kind?: BoatKind;
  twinLights?: readonly [number, number];
  laneRemaining?: readonly [number, number, number];
  linerLights?: readonly [number, number, number];
  remainingLight?: number;
  reqLight: number;
  deliveredLight?: number;
}): number {
  if (boat.kind === 'twin' && boat.twinLights) {
    return (
      Math.max(0, Math.trunc(boat.twinLights[0] ?? 0)) +
      Math.max(0, Math.trunc(boat.twinLights[1] ?? 0))
    );
  }
  const linerArr = boat.laneRemaining ?? boat.linerLights;
  if (boat.kind === 'liner' && linerArr) {
    return (
      Math.max(0, Math.trunc(linerArr[0] ?? 0)) +
      Math.max(0, Math.trunc(linerArr[1] ?? 0)) +
      Math.max(0, Math.trunc(linerArr[2] ?? 0))
    );
  }
  if (boat.remainingLight !== undefined) {
    return Math.max(0, Math.trunc(boat.remainingLight));
  }
  return Math.max(0, Math.trunc(boat.reqLight - (boat.deliveredLight ?? 0)));
}

export interface BoatScheduleTemplate {
  spawnTurnIndex: number; // 0-based (Turn 1 = 0)
  id: string;
  kind: BoatKind;
  name: string;
  reqLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  laneRequired?: [number, number, number];
  twinLights?: [number, number];
  grace: number;
  speed?: number;
  fixedLane?: 0 | 1 | 2;
  lanes?: [LaneIndex, LaneIndex];
  singleShot?: boolean;
}

export const RNG_STREAM_ID = {
  lane: 1,
  spin: 2,
  shop: 3,
  gull: 4,
} as const;

export type RngStreamName = keyof typeof RNG_STREAM_ID;

export interface RngStream {
  state: number;
}

export interface RunRngStreams {
  lane: RngStream;
  spin: RngStream;
  shop: RngStream;
  gull: RngStream;
}

export function hashRngSeed(
  seed: number,
  night: number,
  tag: number,
  streamId: number,
): number {
  let h = 2166136261 ^ (seed | 0);
  for (const x of [night, tag, streamId]) {
    h = Math.imul(h ^ (x | 0), 16777619);
    h ^= h >>> 13;
  }
  return h | 0;
}

export function drawFromRngStream(stream: RngStream): number {
  stream.state = (stream.state + 0x6d2b79f5) | 0;
  let t = stream.state;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

export function generateRunSeed(): number {
  return (Math.random() * 0x100000000) | 0;
}

export function createNightRngStreams(
  seed: number,
  nightNumber: number,
  nightAttempt: number,
): Pick<RunRngStreams, 'lane' | 'spin' | 'gull'> {
  return {
    lane: {
      state: hashRngSeed(seed, nightNumber, nightAttempt, RNG_STREAM_ID.lane),
    },
    spin: {
      state: hashRngSeed(seed, nightNumber, nightAttempt, RNG_STREAM_ID.spin),
    },
    gull: {
      state: hashRngSeed(seed, nightNumber, nightAttempt, RNG_STREAM_ID.gull),
    },
  };
}

export function createShopRngStream(
  seed: number,
  nightNumber: number,
  tag: number,
): RngStream {
  return {
    state: hashRngSeed(seed, nightNumber, 1000 + tag, RNG_STREAM_ID.shop),
  };
}

export function createRunRngStreams(
  seed: number,
  nightNumber: number,
  nightAttempt: number,
  shopNightNumber = nightNumber,
  shopTag = 0,
): RunRngStreams {
  return {
    ...createNightRngStreams(seed, nightNumber, nightAttempt),
    shop: createShopRngStream(seed, shopNightNumber, shopTag),
  };
}

export function cloneRngStreams(streams: RunRngStreams): RunRngStreams {
  return {
    lane: {state: streams.lane.state | 0},
    spin: {state: streams.spin.state | 0},
    shop: {state: streams.shop.state | 0},
    gull: {state: streams.gull.state | 0},
  };
}

export function drawLaneForBoat(
  laneStream: RngStream,
  excludedLanes: readonly (0 | 1 | 2)[] = [],
): 0 | 1 | 2 {
  const candidates = ([0, 1, 2] as const).filter(
    (lane) => !excludedLanes.includes(lane),
  );
  const pool = candidates.length > 0 ? candidates : ([0, 1, 2] as const);
  const idx = Math.min(
    pool.length - 1,
    Math.floor(drawFromRngStream(laneStream) * pool.length),
  );
  return pool[idx];
}

export function drawLanePairForTwin(
  laneStream: RngStream,
  excludedLanes: readonly LaneIndex[] = [],
): [LaneIndex, LaneIndex] {
  const pairs: ReadonlyArray<[LaneIndex, LaneIndex]> = [
    [0, 1],
    [1, 2],
  ];
  const candidates = pairs.filter(
    ([a, b]) => !excludedLanes.includes(a) && !excludedLanes.includes(b),
  );
  const pool = candidates.length > 0 ? candidates : pairs;
  const idx = Math.min(
    pool.length - 1,
    Math.floor(drawFromRngStream(laneStream) * pool.length),
  );
  return [...pool[idx]] as [LaneIndex, LaneIndex];
}

export function spawnBoatsForTurn(params: {
  dueSpawns: readonly ScheduledBoatSpawn[];
  laneStream: RngStream;
}): Array<ScheduledBoatSpawn & {lane: 0 | 1 | 2}> {
  const usedLanes = new Set<0 | 1 | 2>();
  for (const sp of params.dueSpawns) {
    if (sp.lanes && sp.lanes.length === 2) {
      usedLanes.add(sp.lanes[0]);
      usedLanes.add(sp.lanes[1]);
    } else if (sp.fixedLane !== undefined) {
      usedLanes.add(sp.fixedLane);
      if (sp.kind === 'twin') {
        usedLanes.add(sp.fixedLane === 1 ? 2 : 1);
      }
    } else if (sp.kind === 'liner') {
      usedLanes.add(1);
    } else if (sp.lane !== undefined) {
      usedLanes.add(sp.lane);
      if (sp.kind === 'twin') {
        usedLanes.add(sp.lane === 1 ? 2 : 1);
      }
    }
  }

  return params.dueSpawns.map((sp) => {
    if (sp.kind === 'liner') {
      return {...sp, lane: 1 as const};
    }
    if (sp.kind === 'twin') {
      if (sp.lanes && sp.lanes.length === 2) {
        const pair: [LaneIndex, LaneIndex] =
          sp.lanes[0] === 1 ? [1, 2] : [0, 1];
        usedLanes.add(pair[0]);
        usedLanes.add(pair[1]);
        return {...sp, lane: pair[0], lanes: pair};
      }
      if (sp.fixedLane !== undefined) {
        const pair: [LaneIndex, LaneIndex] =
          sp.fixedLane === 1 ? [1, 2] : [0, 1];
        usedLanes.add(pair[0]);
        usedLanes.add(pair[1]);
        return {...sp, lane: pair[0], lanes: pair};
      }
      if (sp.lane !== undefined) {
        const pair: [LaneIndex, LaneIndex] =
          sp.lane === 1 ? [1, 2] : [0, 1];
        usedLanes.add(pair[0]);
        usedLanes.add(pair[1]);
        return {...sp, lane: pair[0], lanes: pair};
      }
      const lanes = drawLanePairForTwin(
        params.laneStream,
        Array.from(usedLanes),
      );
      usedLanes.add(lanes[0]);
      usedLanes.add(lanes[1]);
      return {...sp, lane: lanes[0], lanes};
    }
    if (sp.fixedLane !== undefined) {
      return {...sp, lane: sp.fixedLane};
    }
    if (sp.lane !== undefined) {
      return {...sp, lane: sp.lane};
    }
    const lane = drawLaneForBoat(params.laneStream, Array.from(usedLanes));
    usedLanes.add(lane);
    return {...sp, lane};
  });
}

export function drawSpinStopIndices(params: {
  reels: readonly ReelRing[];
  currentPositions: readonly number[];
  locked: readonly boolean[];
  spinStream: RngStream;
}): number[] {
  return params.reels.map((ring, col) => {
    if (params.locked[col]) {
      return wrapSlot(params.currentPositions[col] ?? 0, ring.length);
    }
    const reelLen = Math.max(1, ring.length);
    return Math.min(
      reelLen - 1,
      Math.floor(drawFromRngStream(params.spinStream) * reelLen),
    );
  });
}

export interface SeagullSpawnRecord {
  col: number;
  row: number;
  slotIdx: number;
}

/**
 * Draws seagull landing positions directly from `gullStream`:
 * - For each seagull (`count`), tries up to 12 attempts:
 *   1) draw column (`0 .. reels.length - 1`)
 *   2) draw visible row (`0 .. 2`)
 *   3) resolve `(stopIndex + row) % reel.length`
 *   4) if unoccupied, place seagull and move to next seagull; else retry both draws
 */
export function spawnSeagullsWithRng(params: {
  reels: readonly ReelRing[];
  positions: readonly number[];
  count: number;
  gullStream: RngStream;
}): {
  reels: ReelRing[];
  spawned: SeagullSpawnRecord[];
  spawnedCount: number;
} {
  const nextReels = params.reels.map((ring) => ring.map(cloneReelSlot));
  const spawned: SeagullSpawnRecord[] = [];
  const numCols = nextReels.length;
  const targetCount = Math.max(0, Math.trunc(params.count));
  if (numCols === 0 || targetCount === 0) {
    return {reels: nextReels, spawned, spawnedCount: 0};
  }

  for (let i = 0; i < targetCount; i++) {
    for (let attempt = 0; attempt < 12; attempt++) {
      const col = Math.min(
        numCols - 1,
        Math.floor(drawFromRngStream(params.gullStream) * numCols),
      );
      const row = Math.min(
        NUM_ROWS - 1,
        Math.floor(drawFromRngStream(params.gullStream) * NUM_ROWS),
      );
      const reelLen = nextReels[col].length;
      if (reelLen === 0) continue;
      const stopIdx = wrapSlot(params.positions[col] ?? 0, reelLen);
      const slotIdx = (stopIdx + row) % reelLen;
      if (!getSlotHasSeagull(nextReels[col][slotIdx])) {
        nextReels[col][slotIdx] = setSlotHasSeagull(
          nextReels[col][slotIdx],
          true,
        );
        spawned.push({col, row, slotIdx});
        break;
      }
    }
  }

  return {
    reels: nextReels,
    spawned,
    spawnedCount: spawned.length,
  };
}

export function drawSeagullSlots(params: {
  candidates: ReadonlyArray<{col: number; slotIdx: number}>;
  count: number;
  gullStream: RngStream;
}): Array<{col: number; slotIdx: number}> {
  const pool = [...params.candidates];
  const picked: Array<{col: number; slotIdx: number}> = [];
  const toSpawn = Math.min(
    Math.max(0, Math.trunc(params.count)),
    pool.length,
  );
  for (let i = 0; i < toSpawn; i++) {
    const idx = Math.min(
      pool.length - 1,
      Math.floor(drawFromRngStream(params.gullStream) * pool.length),
    );
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

export interface LegacyRngHydrationInput {
  runSeed?: unknown;
  rngStreams?: unknown;
  nightNumber?: unknown;
  level?: unknown;
  nightRetryCount?: unknown;
  cargoSeqInAttempt?: unknown;
  turnPhase?: unknown;
  workshopMode?: unknown;
  workshopClearedNight?: unknown;
  workshopTargetNight?: unknown;
  fallbackSeed?: number;
}

export interface LegacyRngHydrationResult {
  runSeed: number;
  rngStreams: RunRngStreams;
  nightRetryCount: number;
  cargoSeqInAttempt: number;
  migrated: boolean;
}

export function hydrateLegacyRunRng(
  input: LegacyRngHydrationInput,
): LegacyRngHydrationResult {
  const rawNight =
    typeof input.nightNumber === 'number' && Number.isFinite(input.nightNumber)
      ? input.nightNumber
      : typeof input.level === 'number' && Number.isFinite(input.level)
        ? input.level
        : 1;
  const nightNumber = Math.max(1, Math.trunc(rawNight));

  const hasValidRetry =
    typeof input.nightRetryCount === 'number' &&
    Number.isFinite(input.nightRetryCount) &&
    input.nightRetryCount >= 0;
  const nightRetryCount = hasValidRetry
    ? Math.trunc(input.nightRetryCount as number)
    : 0;

  const hasValidCargoSeq =
    typeof input.cargoSeqInAttempt === 'number' &&
    Number.isFinite(input.cargoSeqInAttempt) &&
    input.cargoSeqInAttempt >= 0;
  const cargoSeqInAttempt = hasValidCargoSeq
    ? Math.trunc(input.cargoSeqInAttempt as number)
    : 0;

  const hasValidSeed =
    typeof input.runSeed === 'number' && Number.isFinite(input.runSeed);
  const runSeed = hasValidSeed
    ? (input.runSeed as number) | 0
    : input.fallbackSeed !== undefined && Number.isFinite(input.fallbackSeed)
      ? input.fallbackSeed | 0
      : generateRunSeed();

  const isRetryWorkshop =
    input.turnPhase === 'WORKSHOP' && input.workshopMode === 'retry';
  const isDawnWorkshop =
    input.turnPhase === 'WORKSHOP' && input.workshopMode !== 'retry';
  const shopNight = isRetryWorkshop
    ? typeof input.workshopTargetNight === 'number' &&
      Number.isFinite(input.workshopTargetNight)
      ? Math.max(1, Math.trunc(input.workshopTargetNight))
      : nightNumber
    : isDawnWorkshop
      ? typeof input.workshopClearedNight === 'number' &&
        Number.isFinite(input.workshopClearedNight) &&
        input.workshopClearedNight > 0
        ? Math.trunc(input.workshopClearedNight)
        : Math.max(1, nightNumber - 1)
      : nightNumber;
  const shopTag = isRetryWorkshop ? 100 + Math.max(1, nightRetryCount) : 0;

  const rawStreams =
    input.rngStreams && typeof input.rngStreams === 'object'
      ? (input.rngStreams as Partial<Record<RngStreamName, unknown>>)
      : null;
  const readState = (raw: unknown): number | null => {
    if (
      raw &&
      typeof raw === 'object' &&
      typeof (raw as {state?: unknown}).state === 'number' &&
      Number.isFinite((raw as {state: number}).state)
    ) {
      return (raw as {state: number}).state | 0;
    }
    return null;
  };

  const laneState = readState(rawStreams?.lane);
  const spinState = readState(rawStreams?.spin);
  const shopState = readState(rawStreams?.shop);
  const gullState = readState(rawStreams?.gull);

  const rngStreams: RunRngStreams = {
    lane: {
      state:
        laneState !== null
          ? laneState
          : hashRngSeed(
              runSeed,
              nightNumber,
              nightRetryCount,
              RNG_STREAM_ID.lane,
            ),
    },
    spin: {
      state:
        spinState !== null
          ? spinState
          : hashRngSeed(
              runSeed,
              nightNumber,
              nightRetryCount,
              RNG_STREAM_ID.spin,
            ),
    },
    shop: {
      state:
        shopState !== null
          ? shopState
          : createShopRngStream(runSeed, shopNight, shopTag).state,
    },
    gull: {
      state:
        gullState !== null
          ? gullState
          : hashRngSeed(
              runSeed,
              nightNumber,
              nightRetryCount,
              RNG_STREAM_ID.gull,
            ),
    },
  };

  const migrated =
    !hasValidSeed ||
    !hasValidCargoSeq ||
    laneState === null ||
    spinState === null ||
    shopState === null ||
    gullState === null;

  return {
    runSeed,
    rngStreams,
    nightRetryCount,
    cargoSeqInAttempt,
    migrated,
  };
}

export interface ScheduledBoatSpawn {
  spawnTurnIndex: number;
  id: string;
  kind: BoatKind;
  name: string;
  reqLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  laneRequired?: [number, number, number];
  twinLights?: [number, number];
  grace: number;
  maxGrace: number;
  speed: number;
  fixedLane?: 0 | 1 | 2;
  lane?: 0 | 1 | 2;
  lanes?: [LaneIndex, LaneIndex];
  singleShot?: boolean;
}

export interface BoatBlueprint {
  id: string;
  kind: BoatKind;
  name: string;
  lane: 0 | 1 | 2;
  lanes?: [LaneIndex, LaneIndex];
  reqLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  laneRequired?: [number, number, number];
  twinLights?: [number, number];
  grace: number;
  speed?: number;
  singleShot?: boolean;
}

export interface ActiveBoat extends BoatBlueprint {
  uid: string;
  maxGrace: number;
  speed: number;
  deliveredLight: number;
  remainingLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  lanes?: [LaneIndex, LaneIndex];
  laneRequired?: [number, number, number];
  laneRemaining?: [number, number, number];
  linerLights?: [number, number, number];
  twinLights?: [number, number];
  singleShot: boolean;
  spawnOrder: number;
  status: 'DRIFTING' | 'RESCUED' | 'WRECKED';
  x: number;
  y: number;
  targetX: number;
  lanternLitProgress: number; // 0..1
  alpha: number;
}

export interface BoatAllocationInput {
  uid: string;
  id?: string;
  kind?: BoatKind;
  lane: 0 | 1 | 2;
  lanes?: [LaneIndex, LaneIndex];
  grace: number;
  reqLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  remainingLight?: number;
  deliveredLight?: number;
  laneRequired?: [number, number, number];
  laneRemaining?: [number, number, number];
  linerLights?: [number, number, number];
  twinLights?: [number, number];
  singleShot?: boolean;
  spawnOrder?: number;
  status?: 'DRIFTING' | 'RESCUED' | 'WRECKED';
}

export interface BoatLightAllocation {
  uid: string;
  incomingLight: number;
  remainingBefore: number;
  remainingAfter: number;
  willRescue: boolean;
  absorbedByFog?: boolean;
  convoyUnitLight?: number;
  convoyRescuedCount?: number;
  convoyCompleted?: boolean;
  convoyRemainingBefore?: number;
  convoyRemainingAfter?: number;
  convoyNextBefore?: number;
  convoyNextAfter?: number;
  laneIncoming?: [number, number, number];
  laneRemainingBefore?: [number, number, number];
  laneRemainingAfter?: [number, number, number];
  twinDelivered?: [number, number];
  twinRemainingBefore?: [number, number];
  twinRemainingAfter?: [number, number];
}

export type LaneAllocationStatus =
  | 'rescued'
  | 'lane_cleared'
  | 'damaged'
  | 'fog_absorbed'
  | 'no_light'
  | 'already_clear';

export interface LaneAllocationStep {
  uid: string;
  id?: string;
  boatId: string;
  kind: BoatKind;
  boatType: BoatKind;
  lane: LaneIndex;
  orderIndex: number;
  grace: number;
  /** Committed beam light entering this boat on this lane BEFORE it processed it. */
  laneLightBefore: number;
  incomingAvail: number;
  /** Light consumed/applied toward this boat's requirement on this lane (0 when fog_absorbed). */
  delivered: number;
  /** Light swallowed by an unsatisfied Fog Boat (`0 < incomingAvail < requiredLight`). */
  absorbedLight: number;
  /** Explicit per-lane allocation status separating no_light vs fog_absorbed vs damaged/cleared/rescued. */
  status: LaneAllocationStatus;
  /** Committed beam light remaining to continue rightward past this boat on this lane (0 if consumed or absorbed by fog). */
  remainingAfterBoat: number;
  remainingBefore: number;
  remainingAfter: number;
  beforeLight: number;
  afterLight: number;
  willRescue: boolean;
  willRescueBoat: boolean;
  laneCleared: boolean;
  isLiner: boolean;
  linerLaneFulfilled: boolean;
  twinSideIndex?: 0 | 1;
  absorbedByFog?: boolean;
  convoyUnitLight?: number;
  convoyRescuedCount?: number;
  convoyRemainingBefore?: number;
  convoyRemainingAfter?: number;
  convoyNextBefore?: number;
  convoyNextAfter?: number;
}

export interface LightAllocationResult {
  byBoat: Record<string, BoatLightAllocation>;
  byBoatMap: Map<string, BoatLightAllocation>;
  laneOrder: [
    LaneAllocationStep[],
    LaneAllocationStep[],
    LaneAllocationStep[],
  ];
  laneLeftoverStars: [number, number, number];
  laneSurplus: [number, number, number];
  laneDeliveredTotal: [number, number, number];
  earnedStars: number;
  totalRescued: number;
  totalBoatsRescued: number;
  actualRescuedBoats: number;
  rescuedGroups: number;
  rescuedUids: string[];
}

/**
 * Pure deterministic front-to-back per-lane light allocator.
 * - Serves active drifting boats in each lane sorted ascending by distance to reef (`grace` ascending; tie-break by spawnOrder / uid).
 * - Ocean Liner (`kind: 'liner'`) spans ALL 3 lanes (`0, 1, 2`) at its current `grace`, tracking `laneRemaining` independently per lane, passing excess behind in each lane, and rescuing once all 3 lamps reach 0 (counted as 1 boat).
 * - Small boats, Fast boats, and Cargo/Merchant ships retain delivered light across turns.
 * - Fog boats (`kind: 'fog'`) require full `reqLight` in 1 shot AND absorb ALL insufficient `remainingLight` (`remainingLight = 0`, blocking behind boats and ★ Stars).
 * - Flagship (`singleShot: true`, non-fog) requires full `reqLight` in a single irradiation without absorbing insufficient light.
 * - Any remaining light after all boats in a lane (including empty lanes) converts 1:1 to Stars (`★`).
 */
export function allocateLightToBoats(
  boats: readonly BoatAllocationInput[],
  laneOutputs: readonly [number, number, number],
): LightAllocationResult {
  const byBoat: Record<string, BoatLightAllocation> = {};
  const byBoatMap = new Map<string, BoatLightAllocation>();
  const laneOrder: [
    LaneAllocationStep[],
    LaneAllocationStep[],
    LaneAllocationStep[],
  ] = [[], [], []];
  const laneLeftoverStars: [number, number, number] = [0, 0, 0];
  const laneDeliveredTotal: [number, number, number] = [0, 0, 0];
  const rescuedUids: string[] = [];
  let earnedStars = 0;
  let totalBoatsRescued = 0;

  const linerStates = new Map<
    string,
    {
      boat: BoatAllocationInput;
      laneRemainingBefore: [number, number, number];
      laneRemainingAfter: [number, number, number];
      laneIncoming: [number, number, number];
    }
  >();

  const twinStates = new Map<
    string,
    {
      boat: BoatAllocationInput;
      lanes: [LaneIndex, LaneIndex];
      twinLightsBefore: [number, number];
      twinLightsAfter: [number, number];
      twinDelivered: [number, number];
    }
  >();

  for (const b of boats) {
    if ((b.status ?? 'DRIFTING') !== 'DRIFTING') continue;
    if (b.kind === 'liner') {
      const baseReq = b.laneRequired ?? [
        OCEAN_LINER_LANE_REQ,
        OCEAN_LINER_LANE_REQ,
        OCEAN_LINER_LANE_REQ,
      ];
      const remSource = b.laneRemaining ?? b.linerLights ?? baseReq;
      const before: [number, number, number] = [
        Math.max(0, Math.trunc(remSource[0] ?? OCEAN_LINER_LANE_REQ)),
        Math.max(0, Math.trunc(remSource[1] ?? OCEAN_LINER_LANE_REQ)),
        Math.max(0, Math.trunc(remSource[2] ?? OCEAN_LINER_LANE_REQ)),
      ];
      linerStates.set(b.uid, {
        boat: b,
        laneRemainingBefore: before,
        laneRemainingAfter: [before[0], before[1], before[2]],
        laneIncoming: [0, 0, 0],
      });
    } else if (b.kind === 'twin') {
      const lanes: [LaneIndex, LaneIndex] =
        b.lanes && b.lanes.length === 2
          ? b.lanes[0] === 1
            ? [1, 2]
            : [0, 1]
          : b.lane === 1
            ? [1, 2]
            : [0, 1];
      const fallbackHalf = Math.max(0, Math.ceil(b.reqLight / 2));
      const before: [number, number] = b.twinLights
        ? [
            Math.max(0, Math.trunc(b.twinLights[0] ?? 0)),
            Math.max(0, Math.trunc(b.twinLights[1] ?? 0)),
          ]
        : [fallbackHalf, fallbackHalf];
      twinStates.set(b.uid, {
        boat: b,
        lanes,
        twinLightsBefore: before,
        twinLightsAfter: [before[0], before[1]],
        twinDelivered: [0, 0],
      });
    }
  }

  for (let lane = 0; lane < NUM_ROWS; lane++) {
    const laneIdx = lane as LaneIndex;
    let remainingLight = Math.max(0, laneOutputs[lane] ?? 0);
    const laneBoats = boats
      .filter((b) => {
        if ((b.status ?? 'DRIFTING') !== 'DRIFTING') return false;
        if (b.kind === 'liner') return true;
        if (b.kind === 'twin') {
          const st = twinStates.get(b.uid);
          return st ? st.lanes[0] === laneIdx || st.lanes[1] === laneIdx : false;
        }
        return b.lane === laneIdx;
      })
      .slice()
      .sort((a, b) => {
        if (a.grace !== b.grace) return a.grace - b.grace;
        const orderDiff = (a.spawnOrder ?? 0) - (b.spawnOrder ?? 0);
        if (orderDiff !== 0) return orderDiff;
        return a.uid.localeCompare(b.uid);
      });

    for (const boat of laneBoats) {
      const laneLightBefore = remainingLight;
      const orderIndex = laneOrder[laneIdx].length;
      const resolvedBoatId = boat.id ?? boat.uid;

      if (boat.kind === 'liner') {
        const st = linerStates.get(boat.uid);
        if (!st) continue;
        const need = st.laneRemainingBefore[lane];
        const delivered = need <= 0 ? 0 : Math.min(need, remainingLight);
        const remAfter = need - delivered;
        st.laneIncoming[lane] = delivered;
        st.laneRemainingAfter[lane] = remAfter;
        remainingLight -= delivered;
        laneDeliveredTotal[lane] += delivered;
        const stepStatus: LaneAllocationStatus =
          need <= 0
            ? 'already_clear'
            : laneLightBefore <= 0
              ? 'no_light'
              : remAfter === 0
                ? 'lane_cleared'
                : 'damaged';
        laneOrder[laneIdx].push({
          uid: boat.uid,
          id: boat.id,
          boatId: resolvedBoatId,
          kind: 'liner',
          boatType: 'liner',
          lane: laneIdx,
          orderIndex,
          grace: boat.grace,
          laneLightBefore,
          incomingAvail: laneLightBefore,
          delivered,
          absorbedLight: 0,
          status: stepStatus,
          remainingAfterBoat: remainingLight,
          remainingBefore: need,
          remainingAfter: remAfter,
          beforeLight: need,
          afterLight: remAfter,
          willRescue: false,
          willRescueBoat: false,
          laneCleared: remAfter === 0,
          isLiner: true,
          linerLaneFulfilled: remAfter === 0,
        });
        continue;
      }

      if (boat.kind === 'twin') {
        const st = twinStates.get(boat.uid);
        if (!st) continue;
        const sideIdx: 0 | 1 = st.lanes[0] === laneIdx ? 0 : 1;
        const sideRem = st.twinLightsBefore[sideIdx];
        const delivered =
          sideRem <= 0 ? 0 : Math.min(sideRem, remainingLight);
        const remAfter = sideRem - delivered;
        st.twinDelivered[sideIdx] = delivered;
        st.twinLightsAfter[sideIdx] = remAfter;
        remainingLight -= delivered;
        laneDeliveredTotal[lane] += delivered;
        const stepStatus: LaneAllocationStatus =
          sideRem <= 0
            ? 'already_clear'
            : laneLightBefore <= 0
              ? 'no_light'
              : remAfter === 0
                ? 'lane_cleared'
                : 'damaged';
        laneOrder[laneIdx].push({
          uid: boat.uid,
          id: boat.id,
          boatId: resolvedBoatId,
          kind: 'twin',
          boatType: 'twin',
          lane: laneIdx,
          orderIndex,
          grace: boat.grace,
          laneLightBefore,
          incomingAvail: laneLightBefore,
          delivered,
          absorbedLight: 0,
          status: stepStatus,
          remainingAfterBoat: remainingLight,
          remainingBefore: sideRem,
          remainingAfter: remAfter,
          beforeLight: sideRem,
          afterLight: remAfter,
          willRescue: false,
          willRescueBoat: false,
          laneCleared: remAfter === 0,
          isLiner: false,
          linerLaneFulfilled: false,
          twinSideIndex: sideIdx,
        });
        continue;
      }

      const remBefore = Math.max(
        0,
        boat.remainingLight !== undefined
          ? boat.remainingLight
          : boat.reqLight - (boat.deliveredLight ?? 0),
      );

      if (boat.kind === 'convoy') {
        const unitLight = Math.max(
          1,
          Math.trunc(boat.convoyUnitLight ?? boat.reqLight) || 1,
        );
        const delivered = Math.min(remainingLight, remBefore);
        const remainingAfter = remBefore - delivered;
        remainingLight -= delivered;

        const prevBoatCount = getConvoyRemainingBoats(remBefore, unitLight);
        const afterBoatCount = getConvoyRemainingBoats(
          remainingAfter,
          unitLight,
        );
        const convoyRescuedCount = Math.max(0, prevBoatCount - afterBoatCount);
        const convoyNextBefore = getConvoyNextBoatRemaining(
          remBefore,
          unitLight,
        );
        const convoyNextAfter = getConvoyNextBoatRemaining(
          remainingAfter,
          unitLight,
        );
        const willRescue = remainingAfter <= 0;

        laneDeliveredTotal[lane] += delivered;
        totalBoatsRescued += convoyRescuedCount;
        if (willRescue) {
          rescuedUids.push(boat.uid);
        }

        const entry: BoatLightAllocation = {
          uid: boat.uid,
          incomingLight: delivered,
          remainingBefore: remBefore,
          remainingAfter,
          willRescue,
          convoyUnitLight: unitLight,
          convoyRescuedCount,
          convoyCompleted: willRescue,
          convoyRemainingBefore: prevBoatCount,
          convoyRemainingAfter: afterBoatCount,
          convoyNextBefore,
          convoyNextAfter,
        };
        byBoat[boat.uid] = entry;
        byBoatMap.set(boat.uid, entry);
        const stepStatus: LaneAllocationStatus = willRescue
          ? 'rescued'
          : laneLightBefore <= 0
            ? 'no_light'
            : 'damaged';
        laneOrder[laneIdx].push({
          uid: boat.uid,
          id: boat.id,
          boatId: resolvedBoatId,
          kind: 'convoy',
          boatType: 'convoy',
          lane: laneIdx,
          orderIndex,
          grace: boat.grace,
          laneLightBefore,
          incomingAvail: laneLightBefore,
          delivered,
          absorbedLight: 0,
          status: stepStatus,
          remainingAfterBoat: remainingLight,
          remainingBefore: remBefore,
          remainingAfter,
          beforeLight: remBefore,
          afterLight: remainingAfter,
          willRescue,
          willRescueBoat: willRescue,
          laneCleared: willRescue,
          isLiner: false,
          linerLaneFulfilled: false,
          convoyUnitLight: unitLight,
          convoyRescuedCount,
          convoyRemainingBefore: prevBoatCount,
          convoyRemainingAfter: afterBoatCount,
          convoyNextBefore,
          convoyNextAfter,
        });
        continue;
      }

      const isFog = boat.kind === 'fog';
      const isSingleShot = Boolean(
        boat.singleShot || boat.kind === 'flagship' || isFog,
      );

      let delivered = 0;
      let absorbedLight = 0;
      let remainingAfter = remBefore;
      let willRescue = false;
      let absorbedByFog = false;

      if (isFog) {
        if (remainingLight >= remBefore) {
          delivered = remBefore;
          remainingAfter = 0;
          willRescue = true;
          remainingLight -= remBefore;
        } else {
          delivered = 0;
          absorbedLight = remainingLight;
          remainingAfter = remBefore;
          willRescue = false;
          absorbedByFog = remainingLight > 0;
          remainingLight = 0;
        }
      } else if (isSingleShot) {
        if (remainingLight >= boat.reqLight) {
          delivered = boat.reqLight;
          remainingAfter = 0;
          willRescue = true;
          remainingLight -= boat.reqLight;
        } else {
          delivered = 0;
          remainingAfter = boat.reqLight;
          willRescue = false;
        }
      } else {
        delivered = Math.min(remBefore, remainingLight);
        remainingAfter = remBefore - delivered;
        willRescue = remainingAfter === 0;
        remainingLight -= delivered;
      }

      laneDeliveredTotal[lane] += isFog ? delivered + absorbedLight : delivered;
      if (willRescue) {
        rescuedUids.push(boat.uid);
        totalBoatsRescued += 1;
      }

      const entry: BoatLightAllocation = {
        uid: boat.uid,
        incomingLight: absorbedByFog ? absorbedLight : delivered,
        remainingBefore: remBefore,
        remainingAfter,
        willRescue,
        absorbedByFog,
      };
      byBoat[boat.uid] = entry;
      byBoatMap.set(boat.uid, entry);
      const stepKind: BoatKind = boat.kind ?? 'small';
      const stepStatus: LaneAllocationStatus = willRescue
        ? 'rescued'
        : absorbedByFog
          ? 'fog_absorbed'
          : laneLightBefore <= 0 || delivered <= 0
            ? 'no_light'
            : 'damaged';
      laneOrder[laneIdx].push({
        uid: boat.uid,
        id: boat.id,
        boatId: resolvedBoatId,
        kind: stepKind,
        boatType: stepKind,
        lane: laneIdx,
        orderIndex,
        grace: boat.grace,
        laneLightBefore,
        incomingAvail: laneLightBefore,
        delivered,
        absorbedLight,
        status: stepStatus,
        remainingAfterBoat: remainingLight,
        remainingBefore: remBefore,
        remainingAfter,
        beforeLight: remBefore,
        afterLight: remainingAfter,
        willRescue,
        willRescueBoat: willRescue,
        laneCleared: willRescue,
        isLiner: false,
        linerLaneFulfilled: false,
        absorbedByFog,
      });
    }

    laneLeftoverStars[lane] = remainingLight;
    earnedStars += remainingLight;
  }

  for (const [uid, st] of linerStates.entries()) {
    const remBefore =
      st.laneRemainingBefore[0] +
      st.laneRemainingBefore[1] +
      st.laneRemainingBefore[2];
    const remAfter =
      st.laneRemainingAfter[0] +
      st.laneRemainingAfter[1] +
      st.laneRemainingAfter[2];
    const incoming =
      st.laneIncoming[0] + st.laneIncoming[1] + st.laneIncoming[2];
    const willRescue =
      st.laneRemainingAfter[0] === 0 &&
      st.laneRemainingAfter[1] === 0 &&
      st.laneRemainingAfter[2] === 0;

    if (willRescue) {
      rescuedUids.push(uid);
      totalBoatsRescued += 1;
    }

    const entry: BoatLightAllocation = {
      uid,
      incomingLight: incoming,
      remainingBefore: remBefore,
      remainingAfter: remAfter,
      willRescue,
      laneIncoming: [...st.laneIncoming] as [number, number, number],
      laneRemainingBefore: [...st.laneRemainingBefore] as [
        number,
        number,
        number,
      ],
      laneRemainingAfter: [...st.laneRemainingAfter] as [
        number,
        number,
        number,
      ],
    };
    byBoat[uid] = entry;
    byBoatMap.set(uid, entry);
    for (const laneIdx of [0, 1, 2] as const) {
      for (const step of laneOrder[laneIdx]) {
        if (step.uid === uid) {
          step.willRescue = willRescue;
          step.willRescueBoat = willRescue;
          if (willRescue && step.status === 'lane_cleared') {
            step.status = 'rescued';
          }
        }
      }
    }
  }

  for (const [uid, st] of twinStates.entries()) {
    const remBefore = st.twinLightsBefore[0] + st.twinLightsBefore[1];
    const remAfter = st.twinLightsAfter[0] + st.twinLightsAfter[1];
    const incoming = st.twinDelivered[0] + st.twinDelivered[1];
    const willRescue =
      st.twinLightsAfter[0] === 0 && st.twinLightsAfter[1] === 0;

    if (willRescue) {
      rescuedUids.push(uid);
      totalBoatsRescued += 1;
    }

    const entry: BoatLightAllocation = {
      uid,
      incomingLight: incoming,
      remainingBefore: remBefore,
      remainingAfter: remAfter,
      willRescue,
      twinDelivered: [...st.twinDelivered] as [number, number],
      twinRemainingBefore: [...st.twinLightsBefore] as [number, number],
      twinRemainingAfter: [...st.twinLightsAfter] as [number, number],
    };
    byBoat[uid] = entry;
    byBoatMap.set(uid, entry);
    for (const laneIdx of st.lanes) {
      for (const step of laneOrder[laneIdx]) {
        if (step.uid === uid) {
          step.willRescue = willRescue;
          step.willRescueBoat = willRescue;
          if (willRescue && step.status === 'lane_cleared') {
            step.status = 'rescued';
          }
        }
      }
    }
  }

  return {
    byBoat,
    byBoatMap,
    laneOrder,
    laneLeftoverStars,
    laneSurplus: [
      laneLeftoverStars[0],
      laneLeftoverStars[1],
      laneLeftoverStars[2],
    ],
    laneDeliveredTotal,
    earnedStars,
    totalRescued: rescuedUids.length,
    totalBoatsRescued,
    actualRescuedBoats: totalBoatsRescued,
    rescuedGroups: rescuedUids.length,
    rescuedUids,
  };
}

export interface TurnResolutionBoatInput {
  uid: string;
  id: string;
  kind: BoatKind;
  name: string;
  lane: 0 | 1 | 2;
  lanes?: [LaneIndex, LaneIndex];
  reqLight: number;
  convoyUnitLight?: number;
  convoyTotalCount?: number;
  laneRequired?: [number, number, number];
  laneRemaining?: [number, number, number];
  linerLights?: [number, number, number];
  twinLights?: [number, number];
  grace: number;
  maxGrace: number;
  speed: number;
  deliveredLight: number;
  remainingLight: number;
  singleShot: boolean;
  spawnOrder: number;
}

export interface TurnResolutionInput {
  nightNumber: number;
  boats: readonly TurnResolutionBoatInput[];
  laneOutputs: readonly [number, number, number];
  pendingSpawnsCount: number;
  trust: number;
  linerStatus: LinerStatus;
  baseRescueScore: number;
  simultaneousBonusScore: number;
}

export interface TurnResolutionResult {
  allocation: LightAllocationResult;
  rescuedBoats: Array<{
    uid: string;
    id: string;
    kind: BoatKind;
    name: string;
    reqLight: number;
    coinReward: number;
  }>;
  wreckedBoats: Array<{
    uid: string;
    id: string;
    kind: BoatKind;
    name: string;
    isLiner: boolean;
  }>;
  updatedBoats: Array<{
    uid: string;
    status: 'DRIFTING' | 'RESCUED' | 'WRECKED';
    grace: number;
    remainingLight: number;
    deliveredLight: number;
    laneRemaining?: [number, number, number];
    twinLights?: [number, number];
  }>;
  nextTrust: number;
  nextLinerStatus: LinerStatus;
  linerTimedOut: boolean;
  trustDepleted: boolean;
  isDefeat: boolean;
  failReason: 'liner_timeout' | 'trust_zero' | null;
  earnedScore: number;
  earnedCoins: number;
  earnedStars: number;
  actualRescuedBoats: number;
  actualStrandedBoats: number;
  rescuedCargoCount: number;
  canClearNightNow: boolean;
}

export function canClearNight(params: {
  nightNumber: number;
  linerStatus: LinerStatus;
  trust: number;
  driftingBoatsCount: number;
  pendingSpawnsCount: number;
}): boolean {
  if (params.trust < 1) return false;
  if (params.driftingBoatsCount > 0) return false;
  if (params.pendingSpawnsCount > 0) return false;
  if (
    nightHasOceanLiner(params.nightNumber) &&
    params.linerStatus !== 'rescued'
  ) {
    return false;
  }
  return true;
}

/**
 * Pure deterministic turn resolution invoked on every confirmed irradiation (Shine).
 * 1) Allocates light front-to-back per lane across all active boats.
 * 2) Checks Ocean Liner rescue FIRST (if all 3 lanes hit 0, rescues immediately even on grace 0.5).
 *    Otherwise advances the Ocean Liner by 0.5; if nextGrace <= 0, immediately triggers Night 5 defeat
 *    even when Trust >= 1 remains.
 * 3) Resolves normal boat rescues, movement, and Trust deduction on normal boat strandings.
 * 4) Evaluates Night clear condition (Night 5 requires linerStatus === 'rescued', trust >= 1,
 *    zero active boats, and zero pendingSpawns).
 */
export function resolveTurnIrradiation(
  input: TurnResolutionInput,
): TurnResolutionResult {
  const allocation = allocateLightToBoats(input.boats, input.laneOutputs);
  const rescuedBoats: TurnResolutionResult['rescuedBoats'] = [];
  const wreckedBoats: TurnResolutionResult['wreckedBoats'] = [];
  const updatedBoats: TurnResolutionResult['updatedBoats'] = [];

  let nextLinerStatus: LinerStatus = input.linerStatus;
  let linerTimedOut = false;
  let nextTrust = Math.max(0, Math.trunc(input.trust));
  let trustDepleted = nextTrust <= 0;
  let actualRescuedBoats = 0;
  let actualStrandedBoats = 0;

  // Step 2: Check Ocean Liner(s) FIRST
  for (const boat of input.boats) {
    if (boat.kind !== 'liner') continue;
    const alloc = allocation.byBoat[boat.uid];
    if (!alloc) continue;
    const laneAfter = alloc.laneRemainingAfter ?? [
      boat.laneRemaining?.[0] ?? OCEAN_LINER_LANE_REQ,
      boat.laneRemaining?.[1] ?? OCEAN_LINER_LANE_REQ,
      boat.laneRemaining?.[2] ?? OCEAN_LINER_LANE_REQ,
    ];
    const allThreeLit =
      laneAfter[0] === 0 && laneAfter[1] === 0 && laneAfter[2] === 0;

    if (allThreeLit || alloc.willRescue) {
      nextLinerStatus = 'rescued';
      actualRescuedBoats += 1;
      rescuedBoats.push({
        uid: boat.uid,
        id: boat.id,
        kind: boat.kind,
        name: boat.name,
        reqLight: boat.reqLight,
        coinReward: 0,
      });
      updatedBoats.push({
        uid: boat.uid,
        status: 'RESCUED',
        grace: boat.grace,
        remainingLight: 0,
        deliveredLight: boat.reqLight,
        laneRemaining: [0, 0, 0],
      });
    } else {
      const nextGrace = advanceBoatGrace(boat.grace, 0.5);
      const timedOut = nextGrace <= 0;
      if (timedOut) {
        linerTimedOut = true;
        nextTrust = 0;
        trustDepleted = true;
        actualStrandedBoats += 1;
        wreckedBoats.push({
          uid: boat.uid,
          id: boat.id,
          kind: boat.kind,
          name: boat.name,
          isLiner: true,
        });
      }
      updatedBoats.push({
        uid: boat.uid,
        status: timedOut ? 'WRECKED' : 'DRIFTING',
        grace: nextGrace,
        remainingLight: alloc.remainingAfter,
        deliveredLight: Math.max(0, boat.reqLight - alloc.remainingAfter),
        laneRemaining: [...laneAfter] as [number, number, number],
      });
    }
  }

  // Step 3: Process normal & Twin Ship boats (rescues first, then advance unrescued boats)
  for (const boat of input.boats) {
    if (boat.kind === 'liner') continue;
    const alloc = allocation.byBoat[boat.uid];
    if (!alloc) continue;

    const twinAfter: [number, number] | undefined =
      boat.kind === 'twin'
        ? ([
            ...(alloc.twinRemainingAfter ?? boat.twinLights ?? [0, 0]),
          ] as [number, number])
        : undefined;
    const isRescued =
      boat.kind === 'twin' && twinAfter
        ? twinAfter[0] === 0 && twinAfter[1] === 0
        : alloc.willRescue;

    if (isRescued) {
      actualRescuedBoats +=
        boat.kind === 'convoy' ? (alloc.convoyRescuedCount ?? 1) : 1;
      const coinReward = getBoatCoinReward(boat.kind);
      rescuedBoats.push({
        uid: boat.uid,
        id: boat.id,
        kind: boat.kind,
        name: boat.name,
        reqLight: boat.reqLight,
        coinReward,
      });
      updatedBoats.push({
        uid: boat.uid,
        status: 'RESCUED',
        grace: boat.grace,
        remainingLight: 0,
        deliveredLight: boat.reqLight,
        ...(boat.kind === 'twin' ? {twinLights: [0, 0] as [number, number]} : {}),
      });
    } else {
      if (boat.kind === 'convoy') {
        actualRescuedBoats += alloc.convoyRescuedCount ?? 0;
      }
      const step = boat.speed ?? getBoatSpeed(boat.kind);
      const nextGrace = advanceBoatGrace(boat.grace, step);
      const stranded = nextGrace <= 0;
      if (stranded) {
        const strandedCount =
          boat.kind === 'convoy'
            ? getConvoyRemainingBoats(
                alloc.remainingAfter,
                boat.convoyUnitLight ?? boat.reqLight,
              )
            : 1;
        actualStrandedBoats += strandedCount;
        wreckedBoats.push({
          uid: boat.uid,
          id: boat.id,
          kind: boat.kind,
          name: boat.name,
          isLiner: false,
        });
        nextTrust = Math.max(0, nextTrust - 1);
        if (nextTrust === 0) {
          trustDepleted = true;
        }
      }
      updatedBoats.push({
        uid: boat.uid,
        status: stranded ? 'WRECKED' : 'DRIFTING',
        grace: nextGrace,
        remainingLight: alloc.remainingAfter,
        deliveredLight: Math.max(0, boat.reqLight - alloc.remainingAfter),
        ...(twinAfter ? {twinLights: twinAfter} : {}),
      });
    }
  }

  let earnedScore = 0;
  let earnedCoins = 0;
  let rescuedCargoCount = 0;
  for (const rb of rescuedBoats) {
    earnedScore += input.baseRescueScore + rb.reqLight * 20;
    earnedCoins += rb.coinReward;
    if (rb.kind === 'merchant') {
      rescuedCargoCount += 1;
    }
  }
  if (rescuedBoats.length >= 2) {
    earnedScore += input.simultaneousBonusScore * (rescuedBoats.length - 1);
  }

  const isDefeat = linerTimedOut || trustDepleted;
  const failReason: TurnResolutionResult['failReason'] = linerTimedOut
    ? 'liner_timeout'
    : trustDepleted
      ? 'trust_zero'
      : null;

  const driftingCount = updatedBoats.filter(
    (b) => b.status === 'DRIFTING',
  ).length;
  const canClearNightNow =
    !isDefeat &&
    rescuedCargoCount === 0 &&
    canClearNight({
      nightNumber: input.nightNumber,
      linerStatus: nextLinerStatus,
      trust: nextTrust,
      driftingBoatsCount: driftingCount,
      pendingSpawnsCount: input.pendingSpawnsCount,
    });

  return {
    allocation,
    rescuedBoats,
    wreckedBoats,
    updatedBoats,
    nextTrust,
    nextLinerStatus,
    linerTimedOut,
    trustDepleted,
    isDefeat,
    failReason,
    earnedScore,
    earnedCoins,
    earnedStars: allocation.earnedStars,
    actualRescuedBoats,
    actualStrandedBoats,
    rescuedCargoCount,
    canClearNightNow,
  };
}

export function mapBoatTypeToKind(type: BoatType): BoatKind {
  if (type === 'cargo') return 'merchant';
  return type;
}

function getDefaultBoatJaName(kind: BoatKind): string {
  switch (kind) {
    case 'small':
      return '小舟';
    case 'convoy':
      return '船団';
    case 'fast':
      return '早舟';
    case 'merchant':
      return '貨物船';
    case 'fog':
      return '霧の船';
    case 'twin':
      return '双胴船';
    case 'flagship':
      return '母船';
    case 'liner':
      return '大型客船';
  }
}

function getBoatIdPrefix(kind: BoatKind): string {
  switch (kind) {
    case 'small':
      return 'skiff';
    case 'convoy':
      return 'convoy';
    case 'merchant':
      return 'cargo';
    case 'fast':
      return 'fast';
    case 'fog':
      return 'fog';
    case 'twin':
      return 'twin';
    case 'flagship':
      return 'flagship';
    case 'liner':
      return 'liner';
  }
}

export function buildNightScheduleTemplates(
  cfg: NightCampaignConfig,
): BoatScheduleTemplate[] {
  const counts: Partial<Record<BoatKind, number>> = {};
  return cfg.boatSpawns.map((entry: BoatSpawnEntry) => {
    const kind = mapBoatTypeToKind(entry.type);
    const nextCount = (counts[kind] ?? 0) + 1;
    counts[kind] = nextCount;
    const prefix = getBoatIdPrefix(kind);
    const laneRequired: [number, number, number] | undefined =
      entry.laneRequired ??
      (kind === 'liner'
        ? [
            entry.requiredLight || OCEAN_LINER_LANE_REQ,
            entry.requiredLight || OCEAN_LINER_LANE_REQ,
            entry.requiredLight || OCEAN_LINER_LANE_REQ,
          ]
        : undefined);
    const twinLights: [number, number] | undefined =
      kind === 'twin'
        ? [entry.requiredLight, entry.requiredLight]
        : undefined;
    const convoyTotalCount =
      kind === 'convoy'
        ? Math.max(1, Math.trunc(entry.convoyTotalCount ?? 1))
        : undefined;
    const convoyUnitLight =
      kind === 'convoy'
        ? Math.max(
            1,
            Math.trunc(
              entry.convoyUnitLight ??
                Math.round(entry.requiredLight / (convoyTotalCount ?? 1)),
            ),
          )
        : undefined;
    const reqLight =
      kind === 'twin'
        ? entry.requiredLight * 2
        : kind === 'convoy' &&
            convoyUnitLight !== undefined &&
            convoyTotalCount !== undefined
          ? convoyUnitLight * convoyTotalCount
          : entry.requiredLight;

    return {
      spawnTurnIndex: toInternalTurnIndex(entry.turn),
      id: `n${cfg.nightNumber}_${prefix}_${nextCount}`,
      kind,
      name: getDefaultBoatJaName(kind),
      reqLight,
      convoyUnitLight,
      convoyTotalCount,
      laneRequired,
      twinLights,
      grace: entry.grace ?? 6,
      speed: entry.speed ?? getBoatSpeed(kind),
      fixedLane: entry.fixedLane ?? (kind === 'liner' ? 1 : undefined),
      lanes: entry.lanes,
      singleShot: Boolean(
        entry.singleShot || kind === 'flagship' || kind === 'fog',
      ),
    };
  });
}

export function getSeagullSpawnCountForTurn(
  nightNumber: number,
  turnIndex: number,
): number {
  const cfg = getNightCampaignConfig(nightNumber);
  let total = 0;
  for (const entry of cfg.seagullSpawns) {
    if (toInternalTurnIndex(entry.turn) === turnIndex) {
      total += Math.max(0, Math.trunc(entry.count));
    }
  }
  return total;
}

export interface NightConfig {
  night: number;
  title: string;
  subtitle: string;
  schedule: BoatScheduleTemplate[];
}

export const NIGHT_CONFIGS: NightConfig[] = NIGHT_CAMPAIGN_CONFIGS.map(
  (cfg) => ({
    night: cfg.nightNumber,
    title: cfg.nameJa,
    subtitle: cfg.subtitleJa,
    schedule: buildNightScheduleTemplates(cfg),
  }),
);

export type GameMode = 'normal' | 'rough';

export type KeeperTitleKey =
  | 'legendary'
  | 'renowned'
  | 'dependable'
  | 'apprentice';

export interface BestRecord {
  stranded: number;
  stars: number;
  maxIrradiationOutput: number;
  achievedAt?: number;
}

export interface BestRecordsMap {
  normal: BestRecord | null;
  rough: BestRecord | null;
}

export interface MetaProgression {
  roughSeasUnlocked: boolean;
  bestRecords: BestRecordsMap;
  completedChapters?: number[];
}

export function sanitizeCompletedChapters(raw: unknown): number[] {
  if (!Array.isArray(raw)) return [];
  const seen = new Set<number>();
  for (const item of raw) {
    if (typeof item === 'number' && Number.isFinite(item)) {
      const ch = Math.trunc(item);
      if (ch >= 1) seen.add(ch);
    }
  }
  return Array.from(seen).sort((a, b) => a - b);
}

export function markChapterCompleted(
  existing: readonly number[] | undefined,
  chapter: number,
): number[] {
  const next = new Set<number>(sanitizeCompletedChapters(existing ?? []));
  const ch = Math.trunc(chapter);
  if (ch >= 1) next.add(ch);
  return Array.from(next).sort((a, b) => a - b);
}

export interface VictoryResult {
  evaluated: boolean;
  gameMode: GameMode;
  totalRescued: number;
  totalStranded: number;
  stars: number;
  maxIrradiationOutput: number;
  matchCount: number;
  totalRetryCount: number;
  keeperTitleKey: KeeperTitleKey;
  isNewBest: boolean;
  newlyUnlockedRoughSeas: boolean;
}

/**
 * Returns the Keeper Title tier key based on total stranded boats in the run:
 * - 0 -> 'legendary'
 * - 1..2 -> 'renowned'
 * - 3..5 -> 'dependable'
 * - 6+ -> 'apprentice'
 */
export function getKeeperTitleKey(totalStranded: number): KeeperTitleKey {
  const safeStranded = Math.max(0, Math.trunc(totalStranded || 0));
  if (safeStranded === 0) return 'legendary';
  if (safeStranded <= 2) return 'renowned';
  if (safeStranded <= 5) return 'dependable';
  return 'apprentice';
}

export function isBetterRecord(
  existing: BestRecord | null,
  candidate: BestRecord,
): boolean {
  if (existing === null) return true;
  if (candidate.stranded < existing.stranded) return true;
  if (
    candidate.stranded === existing.stranded &&
    candidate.stars > existing.stars
  ) {
    return true;
  }
  return false;
}

export function evaluateAndUpdateBestRecord(
  existing: BestRecord | null,
  candidate: BestRecord,
): {record: BestRecord; isNewBest: boolean} {
  if (isBetterRecord(existing, candidate)) {
    return {
      record: {
        stranded: Math.max(0, Math.trunc(candidate.stranded)),
        stars: Math.max(0, Math.trunc(candidate.stars)),
        maxIrradiationOutput: Math.max(
          0,
          Math.trunc(candidate.maxIrradiationOutput),
        ),
        achievedAt: candidate.achievedAt,
      },
      isNewBest: true,
    };
  }
  return {
    record: existing as BestRecord,
    isNewBest: false,
  };
}

export function updateRecordsOnClear(
  meta: MetaProgression,
  gameMode: GameMode,
  candidate: BestRecord,
): {
  meta: MetaProgression;
  isNewBest: boolean;
  newlyUnlockedRoughSeas: boolean;
} {
  if (gameMode === 'rough') {
    const res = evaluateAndUpdateBestRecord(meta.bestRecords.rough, candidate);
    return {
      meta: {
        roughSeasUnlocked: meta.roughSeasUnlocked,
        bestRecords: {
          normal: meta.bestRecords.normal,
          rough: res.record,
        },
        completedChapters: sanitizeCompletedChapters(meta.completedChapters),
      },
      isNewBest: res.isNewBest,
      newlyUnlockedRoughSeas: false,
    };
  }
  const res = evaluateAndUpdateBestRecord(meta.bestRecords.normal, candidate);
  const newlyUnlockedRoughSeas = !meta.roughSeasUnlocked;
  return {
    meta: {
      roughSeasUnlocked: true,
      bestRecords: {
        normal: res.record,
        rough: meta.bestRecords.rough,
      },
      completedChapters: sanitizeCompletedChapters(meta.completedChapters),
    },
    isNewBest: res.isNewBest,
    newlyUnlockedRoughSeas,
  };
}

function scaleRequiredLight(baseReq: number, gameMode: GameMode): number {
  return gameMode === 'rough' ? Math.round(baseReq * 1.5) : baseReq;
}

/**
 * Generates scheduled boat spawns for a night without drawing random lanes yet;
 * random lanes are assigned at actual spawn time via `spawnBoatsForTurn` using `lane` stream.
 * In 'rough' mode, each boat's initial required light is scaled once by Math.round(base * 1.5).
 */
export function createNightFleet(
  nightNumber: number,
  gameMode: GameMode = 'normal',
  extraGrace = 0,
  _rng?: () => number,
): ScheduledBoatSpawn[] {
  const campaignCfg = getNightCampaignConfig(nightNumber);
  const schedule = buildNightScheduleTemplates(campaignCfg);

  const byTurn = new Map<number, BoatScheduleTemplate[]>();
  for (const tpl of schedule) {
    const arr = byTurn.get(tpl.spawnTurnIndex);
    if (arr) arr.push(tpl);
    else byTurn.set(tpl.spawnTurnIndex, [tpl]);
  }

  const spawns: ScheduledBoatSpawn[] = [];
  const sortedTurns = Array.from(byTurn.keys()).sort((a, b) => a - b);

  for (const turnIdx of sortedTurns) {
    const group = byTurn.get(turnIdx) ?? [];
    for (const tpl of group) {
      const grace = tpl.grace + extraGrace;
      const baseLaneRequired: [number, number, number] | undefined =
        tpl.laneRequired ??
        (tpl.kind === 'liner'
          ? [OCEAN_LINER_LANE_REQ, OCEAN_LINER_LANE_REQ, OCEAN_LINER_LANE_REQ]
          : undefined);
      const scaledLaneRequired: [number, number, number] | undefined =
        baseLaneRequired
          ? [
              scaleRequiredLight(baseLaneRequired[0], gameMode),
              scaleRequiredLight(baseLaneRequired[1], gameMode),
              scaleRequiredLight(baseLaneRequired[2], gameMode),
            ]
          : undefined;
      const baseTwinLights: [number, number] | undefined =
        tpl.kind === 'twin'
          ? tpl.twinLights ?? [Math.round(tpl.reqLight / 2), Math.round(tpl.reqLight / 2)]
          : undefined;
      const scaledTwinLights: [number, number] | undefined = baseTwinLights
        ? [
            scaleRequiredLight(baseTwinLights[0], gameMode),
            scaleRequiredLight(baseTwinLights[1], gameMode),
          ]
        : undefined;
      const convoyTotalCount =
        tpl.kind === 'convoy'
          ? Math.max(1, Math.trunc(tpl.convoyTotalCount ?? 1))
          : undefined;
      const scaledConvoyUnitLight =
        tpl.kind === 'convoy'
          ? scaleRequiredLight(
              tpl.convoyUnitLight ??
                Math.round(tpl.reqLight / Math.max(1, convoyTotalCount ?? 1)),
              gameMode,
            )
          : undefined;
      const scaledReqLight = scaledLaneRequired
        ? scaledLaneRequired[0] + scaledLaneRequired[1] + scaledLaneRequired[2]
        : scaledTwinLights
          ? scaledTwinLights[0] + scaledTwinLights[1]
          : scaledConvoyUnitLight !== undefined && convoyTotalCount !== undefined
            ? scaledConvoyUnitLight * convoyTotalCount
            : scaleRequiredLight(tpl.reqLight, gameMode);

      spawns.push({
        spawnTurnIndex: tpl.spawnTurnIndex,
        id: tpl.id,
        kind: tpl.kind,
        name: tpl.name,
        reqLight: scaledReqLight,
        convoyUnitLight: scaledConvoyUnitLight,
        convoyTotalCount,
        laneRequired: scaledLaneRequired,
        twinLights: scaledTwinLights,
        grace,
        maxGrace: grace,
        speed: tpl.speed ?? getBoatSpeed(tpl.kind),
        fixedLane: tpl.fixedLane,
        lanes: tpl.lanes,
        lane:
          tpl.lanes !== undefined
            ? tpl.lanes[0]
            : tpl.fixedLane !== undefined
              ? tpl.fixedLane
              : tpl.kind === 'liner'
                ? 1
                : undefined,
        singleShot: Boolean(
          tpl.singleShot || tpl.kind === 'flagship' || tpl.kind === 'fog',
        ),
      });
    }
  }

  return spawns;
}

export function generateNightSpawns(
  nightNum: number,
  extraGrace = 0,
  rng?: () => number,
  gameMode: GameMode = 'normal',
): ScheduledBoatSpawn[] {
  return createNightFleet(nightNum, gameMode, extraGrace, rng);
}

/** Dawn after Night 1 offers a 1-of-3 candidate choice before Night 2 (legacy fallback). */
export const DAWN_1_CHOICES: OpticalPartId[] = ['flame2', 'lens2', 'prism'];

/** Fixed Dawn rewards after clearing Night 2, 3, 4 (legacy fallback). */
export const WORKSHOP_REWARDS: Record<number, OpticalPartId[]> = {
  2: ['lens2', 'mirrorUp'],
  3: ['lens3', 'flame2'],
  4: ['lens3', 'mirrorDown'],
};

export const COINS_PER_RESCUED_BOAT = 2;

export function calcNightClearCoins(remainingTrust: number): number {
  return 3 + Math.max(0, Math.trunc(remainingTrust));
}

export const BASE_PART_PRICES: Record<OpticalPartId, number> = {
  glass: 0,
  flame1: 3,
  flame2: 5,
  flame3: 8,
  ember: 5,
  mirrorUp: 2,
  mirrorDown: 2,
  lens2: 6,
  lens3: 9,
  lens4: 12,
  prism: 7,
  collector: 8,
};

export const SHOP_PART_PRICES: Record<OpticalPartId, number> = BASE_PART_PRICES;

export type PartFamily =
  | 'flame'
  | 'lens'
  | 'mirror_up'
  | 'mirror_down'
  | 'prism'
  | 'ember'
  | 'collector'
  | 'glass';

export function getPartFamily(partOrSlot: ReelSlot): PartFamily {
  const part = getSlotPartType(partOrSlot);
  switch (part) {
    case 'flame1':
    case 'flame2':
    case 'flame3':
      return 'flame';
    case 'lens2':
    case 'lens3':
    case 'lens4':
      return 'lens';
    case 'mirrorUp':
      return 'mirror_up';
    case 'mirrorDown':
      return 'mirror_down';
    case 'prism':
      return 'prism';
    case 'ember':
      return 'ember';
    case 'collector':
      return 'collector';
    case 'glass':
      return 'glass';
  }
}

export function countFamilyInReel(
  reel: readonly ReelSlot[],
  family: PartFamily,
): number {
  let count = 0;
  for (let i = 0; i < reel.length; i++) {
    if (getPartFamily(reel[i]) === family) {
      count += 1;
    }
  }
  return count;
}

export function countOwnedPartsByFamily(
  reels: readonly ReelRing[],
  family: PartFamily,
): number {
  let total = 0;
  for (let col = 0; col < reels.length; col++) {
    total += countFamilyInReel(reels[col], family);
  }
  return total;
}

/**
 * Dynamic new-placement price (onto Clear Glass or replacing a different family):
 * Math.round(basePrice * (1 + 0.12 * totalOwnedFamilyCount))
 */
export function getNewPlacementPrice(
  partType: OpticalPartId,
  reels: readonly ReelRing[],
): number {
  const basePrice = BASE_PART_PRICES[partType] ?? 0;
  if (basePrice <= 0) return 0;
  const family = getPartFamily(partType);
  if (family === 'glass') return 0;
  const ownedCount = countOwnedPartsByFamily(reels, family);
  return Math.round(basePrice * (1 + 0.12 * ownedCount));
}

export type PlacementSource = 'workshop' | 'cargo';
export type PlacementActionType = 'place' | 'replace' | 'upgrade' | 'blocked';
export type PlacementBlockReason =
  | 'ok'
  | 'reel_cap'
  | 'max_tier'
  | 'already_same'
  | 'insufficient_coins';

export interface PartPlacementEvaluation {
  actionType: PlacementActionType;
  intendedAction: 'place' | 'replace' | 'upgrade' | 'blocked';
  actualPrice: number;
  canPlace: boolean;
  reason: PlacementBlockReason;
  beforePartType: OpticalPartId;
  afterPartType: OpticalPartId | null;
  beforeEmberValue?: number;
  afterEmberValue?: number;
  upgradeBadge?: string;
}

export interface EvaluatePartPlacementInput {
  source: PlacementSource;
  partType: OpticalPartId;
  targetCol: number;
  targetSlotIdx: number;
  reels: readonly ReelRing[];
  coins: number;
}

export function getStackingUpgradeSpec(
  targetPart: OpticalPartId,
  incomingPart: OpticalPartId,
):
  | {
      kind: 'upgrade';
      afterPartType: OpticalPartId;
      price: number;
      badge: string;
    }
  | {kind: 'max_tier'}
  | null {
  if (isFlamePart(targetPart) && isFlamePart(incomingPart)) {
    if (targetPart === 'flame1') {
      return {
        kind: 'upgrade',
        afterPartType: 'flame2',
        price: 3,
        badge: '+1→+2',
      };
    }
    if (targetPart === 'flame2') {
      return {
        kind: 'upgrade',
        afterPartType: 'flame3',
        price: 6,
        badge: '+2→+3',
      };
    }
    return {kind: 'max_tier'};
  }
  if (isLensPart(targetPart) && isLensPart(incomingPart)) {
    if (targetPart === 'lens2') {
      return {
        kind: 'upgrade',
        afterPartType: 'lens3',
        price: 6,
        badge: '×2→×3',
      };
    }
    if (targetPart === 'lens3') {
      return {
        kind: 'upgrade',
        afterPartType: 'lens4',
        price: 12,
        badge: '×3→×4',
      };
    }
    return {kind: 'max_tier'};
  }
  return null;
}

/**
 * Single unified evaluator for Dawn Workshop, Retry Workshop, and Cargo Ship
 * part placement, replacement, and stacking upgrades.
 */
export function evaluatePartPlacement(
  input: EvaluatePartPlacementInput,
): PartPlacementEvaluation {
  const {source, partType, targetCol, targetSlotIdx, reels, coins} = input;
  const targetReel = reels[targetCol];
  const targetSlot = targetReel?.[targetSlotIdx];
  if (!targetReel || targetSlot === undefined) {
    return {
      actionType: 'blocked',
      intendedAction: 'blocked',
      actualPrice: 0,
      canPlace: false,
      reason: 'reel_cap',
      beforePartType: 'glass',
      afterPartType: null,
    };
  }

  const beforePartType = getSlotPartType(targetSlot);
  const incomingFamily = getPartFamily(partType);
  const targetFamily = getPartFamily(beforePartType);

  const beforeEmberValue =
    beforePartType === 'ember' ? getSlotEmberValue(targetSlot) : undefined;
  const afterEmberValue =
    partType === 'ember' ? MIN_EMBER_VALUE : undefined;

  // 1. Same-family interactions (Ember replacement -> +1, stacking upgrades, OR non-stackable block)
  //    These never increase the reel's family count, so they bypass the cap of 4.
  if (targetFamily === incomingFamily) {
    if (partType === 'ember' && beforePartType === 'ember') {
      const actualPrice =
        source === 'cargo' ? 0 : getNewPlacementPrice('ember', reels);
      if (source === 'workshop' && coins < actualPrice) {
        return {
          actionType: 'blocked',
          intendedAction: 'replace',
          actualPrice,
          canPlace: false,
          reason: 'insufficient_coins',
          beforePartType,
          afterPartType: 'ember',
          beforeEmberValue,
          afterEmberValue: MIN_EMBER_VALUE,
        };
      }
      return {
        actionType: 'replace',
        intendedAction: 'replace',
        actualPrice,
        canPlace: true,
        reason: 'ok',
        beforePartType,
        afterPartType: 'ember',
        beforeEmberValue,
        afterEmberValue: MIN_EMBER_VALUE,
      };
    }

    const stackSpec = getStackingUpgradeSpec(beforePartType, partType);
    if (stackSpec?.kind === 'max_tier') {
      return {
        actionType: 'blocked',
        intendedAction: 'blocked',
        actualPrice: 0,
        canPlace: false,
        reason: 'max_tier',
        beforePartType,
        afterPartType: null,
        beforeEmberValue,
      };
    }
    if (stackSpec?.kind === 'upgrade') {
      const actualPrice = source === 'cargo' ? 0 : stackSpec.price;
      if (source === 'workshop' && coins < actualPrice) {
        return {
          actionType: 'blocked',
          intendedAction: 'upgrade',
          actualPrice,
          canPlace: false,
          reason: 'insufficient_coins',
          beforePartType,
          afterPartType: stackSpec.afterPartType,
          upgradeBadge: stackSpec.badge,
        };
      }
      return {
        actionType: 'upgrade',
        intendedAction: 'upgrade',
        actualPrice,
        canPlace: true,
        reason: 'ok',
        beforePartType,
        afterPartType: stackSpec.afterPartType,
        upgradeBadge: stackSpec.badge,
      };
    }

    // Non-stackable same family (mirror_up, mirror_down, prism, glass)
    return {
      actionType: 'blocked',
      intendedAction: 'blocked',
      actualPrice: 0,
      canPlace: false,
      reason: 'already_same',
      beforePartType,
      afterPartType: null,
      beforeEmberValue,
    };
  }

  // 2. New placement onto 'glass' OR replacement onto a different family
  const intended: 'place' | 'replace' =
    beforePartType === 'glass' ? 'place' : 'replace';
  const actualPrice =
    source === 'cargo' ? 0 : getNewPlacementPrice(partType, reels);

  if (
    incomingFamily !== 'glass' &&
    countFamilyInReel(targetReel, incomingFamily) >= MAX_SAME_FAMILY_PER_REEL
  ) {
    return {
      actionType: 'blocked',
      intendedAction: 'blocked',
      actualPrice,
      canPlace: false,
      reason: 'reel_cap',
      beforePartType,
      afterPartType: null,
      beforeEmberValue,
    };
  }

  if (source === 'workshop' && coins < actualPrice) {
    return {
      actionType: 'blocked',
      intendedAction: intended,
      actualPrice,
      canPlace: false,
      reason: 'insufficient_coins',
      beforePartType,
      afterPartType: partType,
      beforeEmberValue,
      afterEmberValue,
    };
  }

  return {
    actionType: intended,
    intendedAction: intended,
    actualPrice,
    canPlace: true,
    reason: 'ok',
    beforePartType,
    afterPartType: partType,
    beforeEmberValue,
    afterEmberValue,
  };
}

/**
 * Returns true if the player can afford a new placement of `partType`, OR if
 * there exists at least one slot across all reels where `partType` can be
 * placed/upgraded with `coins` (e.g. a cheaper flat stacking upgrade).
 */
export function canSelectShopItem(
  partType: OpticalPartId,
  reels: readonly ReelRing[],
  coins: number,
): boolean {
  if (coins >= getNewPlacementPrice(partType, reels)) {
    return true;
  }
  for (let col = 0; col < reels.length; col++) {
    const ring = reels[col];
    for (let slotIdx = 0; slotIdx < ring.length; slotIdx++) {
      const ev = evaluatePartPlacement({
        source: 'workshop',
        partType,
        targetCol: col,
        targetSlotIdx: slotIdx,
        reels,
        coins,
      });
      if (ev.canPlace) {
        return true;
      }
    }
  }
  return false;
}

export interface SlotCoord {
  col: number;
  slotIdx: number;
}

export type SlotPosition = SlotCoord;

export interface SwapAction {
  from: SlotPosition;
  to: SlotPosition;
}

export function recordSwapAction(
  undoStack: readonly SwapAction[],
  action: SwapAction,
): {undoStack: SwapAction[]; redoStack: SwapAction[]} {
  return {
    undoStack: [
      ...undoStack,
      {
        from: {col: action.from.col, slotIdx: action.from.slotIdx},
        to: {col: action.to.col, slotIdx: action.to.slotIdx},
      },
    ],
    redoStack: [],
  };
}

function swapSlotsDirect(
  reels: readonly ReelRing[],
  aCoord: SlotPosition,
  bCoord: SlotPosition,
): ReelRing[] | null {
  const reelA = reels[aCoord.col];
  const reelB = reels[bCoord.col];
  if (
    !reelA ||
    !reelB ||
    aCoord.slotIdx < 0 ||
    aCoord.slotIdx >= reelA.length ||
    bCoord.slotIdx < 0 ||
    bCoord.slotIdx >= reelB.length
  ) {
    return null;
  }
  const cloned = reels.map((ring) => ring.map(cloneReelSlot));
  const slotA = cloneReelSlot(cloned[aCoord.col][aCoord.slotIdx]);
  const slotB = cloneReelSlot(cloned[bCoord.col][bCoord.slotIdx]);
  cloned[aCoord.col][aCoord.slotIdx] = slotB;
  cloned[bCoord.col][bCoord.slotIdx] = slotA;
  return cloned;
}

export function undoSlotSwap(
  reels: readonly ReelRing[],
  undoStack: readonly SwapAction[],
  redoStack: readonly SwapAction[],
): {
  applied: boolean;
  reels: ReelRing[];
  undoStack: SwapAction[];
  redoStack: SwapAction[];
  action?: SwapAction;
} {
  if (undoStack.length === 0) {
    return {
      applied: false,
      reels: reels.map((ring) => ring.map(cloneReelSlot)),
      undoStack: [...undoStack],
      redoStack: [...redoStack],
    };
  }
  const action = undoStack[undoStack.length - 1];
  const nextReels = swapSlotsDirect(reels, action.to, action.from);
  if (!nextReels) {
    return {
      applied: false,
      reels: reels.map((ring) => ring.map(cloneReelSlot)),
      undoStack: [...undoStack],
      redoStack: [...redoStack],
    };
  }
  return {
    applied: true,
    reels: nextReels,
    undoStack: undoStack.slice(0, -1),
    redoStack: [...redoStack, action],
    action,
  };
}

export function redoSlotSwap(
  reels: readonly ReelRing[],
  undoStack: readonly SwapAction[],
  redoStack: readonly SwapAction[],
): {
  applied: boolean;
  reels: ReelRing[];
  undoStack: SwapAction[];
  redoStack: SwapAction[];
  action?: SwapAction;
} {
  if (redoStack.length === 0) {
    return {
      applied: false,
      reels: reels.map((ring) => ring.map(cloneReelSlot)),
      undoStack: [...undoStack],
      redoStack: [...redoStack],
    };
  }
  const action = redoStack[redoStack.length - 1];
  const nextReels = swapSlotsDirect(reels, action.from, action.to);
  if (!nextReels) {
    return {
      applied: false,
      reels: reels.map((ring) => ring.map(cloneReelSlot)),
      undoStack: [...undoStack],
      redoStack: [...redoStack],
    };
  }
  return {
    applied: true,
    reels: nextReels,
    undoStack: [...undoStack, action],
    redoStack: redoStack.slice(0, -1),
    action,
  };
}

export type OpticalPartFamily = Exclude<PartFamily, 'glass'>;

export interface ReelCompositionEntry {
  family: OpticalPartFamily;
  representativePart: OpticalPartId;
  count: number;
  visibleStops: number;
  totalStops: number;
}

const COMPOSITION_FAMILY_ORDER: readonly OpticalPartFamily[] = [
  'flame',
  'ember',
  'lens',
  'mirror_up',
  'mirror_down',
  'prism',
  'collector',
];

function getRepresentativePartForFamily(
  family: OpticalPartFamily,
): OpticalPartId {
  switch (family) {
    case 'flame':
      return 'flame1';
    case 'ember':
      return 'ember';
    case 'lens':
      return 'lens2';
    case 'mirror_up':
      return 'mirrorUp';
    case 'mirror_down':
      return 'mirrorDown';
    case 'prism':
      return 'prism';
    case 'collector':
      return 'collector';
  }
}

/**
 * Computes per-family counts and circular 3-slot Night-window visibility stops
 * for a single reel ring (wrapping cleanly from the end back to index 0, 1).
 * Excludes 'glass'.
 */
export function getReelCompositionSummary(
  reel: readonly ReelSlot[],
): ReelCompositionEntry[] {
  const totalStops = reel.length;
  if (totalStops === 0) return [];

  const counts = new Map<OpticalPartFamily, number>();
  for (let i = 0; i < totalStops; i++) {
    const fam = getPartFamily(reel[i]);
    if (fam === 'glass') continue;
    counts.set(fam, (counts.get(fam) ?? 0) + 1);
  }

  const visibleStopsByFamily = new Map<OpticalPartFamily, number>();
  const windowSize = Math.min(NUM_ROWS, totalStops);

  for (let stop = 0; stop < totalStops; stop++) {
    const seenInStop = new Set<OpticalPartFamily>();
    for (let row = 0; row < windowSize; row++) {
      const idx = wrapSlot(stop + row, totalStops);
      const fam = getPartFamily(reel[idx]);
      if (fam !== 'glass') {
        seenInStop.add(fam);
      }
    }
    for (const fam of seenInStop) {
      visibleStopsByFamily.set(fam, (visibleStopsByFamily.get(fam) ?? 0) + 1);
    }
  }

  const result: ReelCompositionEntry[] = [];
  for (const family of COMPOSITION_FAMILY_ORDER) {
    const count = counts.get(family) ?? 0;
    if (count < 1) continue;
    result.push({
      family,
      representativePart: getRepresentativePartForFamily(family),
      count,
      visibleStops: visibleStopsByFamily.get(family) ?? 0,
      totalStops,
    });
  }
  return result;
}

export interface SlotSwapEvaluation {
  canSwap: boolean;
  price: 0;
  reason: 'ok' | 'reel_cap';
}

/**
 * Evaluates a free (0-coin) slot swap between two reel slots.
 * - Same-reel swaps are always allowed (including legacy reels with 5+ of a family).
 * - Cross-reel swaps block if transferring a non-glass part would exceed
 *   MAX_SAME_FAMILY_PER_REEL (4) on either destination reel.
 */
export function evaluateSlotSwap(
  reels: readonly ReelRing[],
  from: SlotCoord,
  to: SlotCoord,
): SlotSwapEvaluation {
  if (from.col === to.col) {
    return {canSwap: true, price: 0, reason: 'ok'};
  }
  const fromReel = reels[from.col];
  const toReel = reels[to.col];
  const fromSlot = fromReel?.[from.slotIdx];
  const toSlot = toReel?.[to.slotIdx];
  if (!fromReel || !toReel || fromSlot === undefined || toSlot === undefined) {
    return {canSwap: false, price: 0, reason: 'reel_cap'};
  }

  const fromFamily = getPartFamily(fromSlot);
  const toFamily = getPartFamily(toSlot);

  if (fromFamily === toFamily) {
    return {canSwap: true, price: 0, reason: 'ok'};
  }
  if (
    fromFamily !== 'glass' &&
    countFamilyInReel(toReel, fromFamily) >= MAX_SAME_FAMILY_PER_REEL
  ) {
    return {canSwap: false, price: 0, reason: 'reel_cap'};
  }
  if (
    toFamily !== 'glass' &&
    countFamilyInReel(fromReel, toFamily) >= MAX_SAME_FAMILY_PER_REEL
  ) {
    return {canSwap: false, price: 0, reason: 'reel_cap'};
  }

  return {canSwap: true, price: 0, reason: 'ok'};
}

export function applyPartPlacement(input: EvaluatePartPlacementInput): {
  applied: boolean;
  reels: ReelRing[];
  coins: number;
  evaluation: PartPlacementEvaluation;
} {
  const evaluation = evaluatePartPlacement(input);
  const cloned = input.reels.map((ring) => ring.map(cloneReelSlot));
  if (!evaluation.canPlace || !evaluation.afterPartType) {
    return {
      applied: false,
      reels: cloned,
      coins: input.coins,
      evaluation,
    };
  }
  const prevSlot = cloned[input.targetCol][input.targetSlotIdx];
  const keepSeagull = getSlotHasSeagull(prevSlot);
  cloned[input.targetCol][input.targetSlotIdx] = createReelSlot(
    evaluation.afterPartType,
    MIN_EMBER_VALUE,
    keepSeagull,
  );
  const nextCoins = Math.max(0, input.coins - evaluation.actualPrice);
  return {
    applied: true,
    reels: cloned,
    coins: nextCoins,
    evaluation,
  };
}

export function applySlotSwap(
  reels: readonly ReelRing[],
  from: SlotCoord,
  to: SlotCoord,
): {
  applied: boolean;
  reels: ReelRing[];
  evaluation: SlotSwapEvaluation;
} {
  const evaluation = evaluateSlotSwap(reels, from, to);
  const cloned = reels.map((ring) => ring.map(cloneReelSlot));
  if (!evaluation.canSwap) {
    return {applied: false, reels: cloned, evaluation};
  }
  if (from.col === to.col && from.slotIdx === to.slotIdx) {
    return {applied: true, reels: cloned, evaluation};
  }
  const a = cloneReelSlot(cloned[from.col][from.slotIdx]);
  const b = cloneReelSlot(cloned[to.col][to.slotIdx]);
  cloned[from.col][from.slotIdx] = b;
  cloned[to.col][to.slotIdx] = a;
  return {applied: true, reels: cloned, evaluation};
}

export type InstallResolution =
  | {kind: 'PLACE_DIRECT'; resultPart: OpticalPartId; resultSlot: ReelSlot}
  | {
      kind: 'UPGRADE';
      fromPart: OpticalPartId;
      resultPart: OpticalPartId;
      resultSlot: ReelSlot;
      badge: string;
    }
  | {kind: 'MAX_TIER'; existingPart: OpticalPartId}
  | {
      kind: 'REPLACE';
      existingPart: OpticalPartId;
      existingEmberValue?: number;
      resultPart: OpticalPartId;
      resultSlot: ReelSlot;
    };

export function isFlamePart(part: OpticalPartId): boolean {
  return part === 'flame1' || part === 'flame2' || part === 'flame3';
}

export function isLensPart(part: OpticalPartId): boolean {
  return part === 'lens2' || part === 'lens3' || part === 'lens4';
}

/**
 * Legacy helper retained for compatibility; Workshop & Cargo UI use
 * `evaluatePartPlacement` / `applyPartPlacement`.
 */
export function resolvePartInstallation(
  targetSlot: ReelSlot,
  incomingPart: OpticalPartId,
): InstallResolution {
  const targetPart = getSlotPartType(targetSlot);
  const keepSeagull = getSlotHasSeagull(targetSlot);
  if (targetPart === 'glass') {
    return {
      kind: 'PLACE_DIRECT',
      resultPart: incomingPart,
      resultSlot: createReelSlot(incomingPart, MIN_EMBER_VALUE, keepSeagull),
    };
  }
  if (isFlamePart(targetPart) && isFlamePart(incomingPart)) {
    if (targetPart === 'flame1') {
      return {
        kind: 'UPGRADE',
        fromPart: 'flame1',
        resultPart: 'flame2',
        resultSlot: createReelSlot('flame2', MIN_EMBER_VALUE, keepSeagull),
        badge: '+1→+2',
      };
    }
    if (targetPart === 'flame2') {
      return {
        kind: 'UPGRADE',
        fromPart: 'flame2',
        resultPart: 'flame3',
        resultSlot: createReelSlot('flame3', MIN_EMBER_VALUE, keepSeagull),
        badge: '+2→+3',
      };
    }
    return {kind: 'MAX_TIER', existingPart: 'flame3'};
  }
  if (isLensPart(targetPart) && isLensPart(incomingPart)) {
    if (targetPart === 'lens2') {
      return {
        kind: 'UPGRADE',
        fromPart: 'lens2',
        resultPart: 'lens3',
        resultSlot: createReelSlot('lens3', MIN_EMBER_VALUE, keepSeagull),
        badge: '×2→×3',
      };
    }
    if (targetPart === 'lens3') {
      return {
        kind: 'UPGRADE',
        fromPart: 'lens3',
        resultPart: 'lens4',
        resultSlot: createReelSlot('lens4', MIN_EMBER_VALUE, keepSeagull),
        badge: '×3→×4',
      };
    }
    return {kind: 'MAX_TIER', existingPart: 'lens4'};
  }
  return {
    kind: 'REPLACE',
    existingPart: targetPart,
    existingEmberValue:
      targetPart === 'ember' ? getSlotEmberValue(targetSlot) : undefined,
    resultPart: incomingPart,
    resultSlot: createReelSlot(incomingPart, MIN_EMBER_VALUE, keepSeagull),
  };
}

export function calcRestockCost(restockCount: number): number {
  return 1 + Math.max(0, Math.trunc(restockCount));
}

export function removeSlotFromReel(
  ring: ReelRing,
  slotIndex: number,
  stopIndex: number,
): {ring: ReelRing; stopIndex: number} | null {
  if (ring.length <= MIN_REEL_LENGTH) return null;
  if (slotIndex < 0 || slotIndex >= ring.length) return null;
  const nextRing = ring.filter((_, idx) => idx !== slotIndex);
  return {
    ring: nextRing,
    stopIndex: wrapSlot(stopIndex, nextRing.length),
  };
}

export interface ShopItem {
  id: string;
  partType: OpticalPartId;
  price: number;
  sold: boolean;
}

export type RngSource = RngStream | (() => number);

function sampleRngSource(rngOrStream: RngSource = Math.random): number {
  return typeof rngOrStream === 'function'
    ? rngOrStream()
    : drawFromRngStream(rngOrStream);
}

/**
 * Exact candidate pool preserving duplicates in exact order:
 * - Night 1: ['flame1', 'flame1', 'lens2', 'mirrorUp', 'mirrorDown']
 * - Night 2: Night 1 + ['prism', 'lens2']
 * - Night 3..8: Night 2 + ['ember', 'ember', 'prism']
 * - Night 9+: Night 8 + ['collector', 'collector']
 */
export function getShopCandidatePool(nightNumber: number): OpticalPartId[] {
  const pool: OpticalPartId[] = [
    'flame1',
    'flame1',
    'lens2',
    'mirrorUp',
    'mirrorDown',
  ];
  if (nightNumber >= 2) {
    pool.push('prism', 'lens2');
  }
  if (nightNumber >= 3) {
    pool.push('ember', 'ember', 'prism');
  }
  if (nightNumber >= 9) {
    pool.push('collector', 'collector');
  }
  return pool;
}

export const getWeightedPartPool = getShopCandidatePool;

export interface CargoItem {
  id: string;
  partType: OpticalPartId;
}

/**
 * Draws 3 distinct optical part candidates sequentially from `getShopCandidatePool(nightNumber)`:
 * - Each attempt draws once from `cargoStream` against the full `pool`.
 * - If the candidate has already been picked (`count >= 1`), discards & re-draws.
 * - Assigns deterministic non-RNG item IDs (`cargo_${nightNumber}_${cargoSeq}_${slotIdx}`).
 */
export function drawCargoItems(
  nightNumber: number,
  rngOrStream: RngSource = Math.random,
  cargoSeq = 0,
): CargoItem[] {
  const pool = getShopCandidatePool(nightNumber);
  const pickedSet = new Set<OpticalPartId>();
  const items: CargoItem[] = [];
  const safeSeq = Math.max(0, Math.trunc(cargoSeq));
  let guard = 0;

  while (items.length < 3 && guard < 1000) {
    guard += 1;
    const raw = sampleRngSource(rngOrStream);
    const idx = Math.min(
      pool.length - 1,
      Math.max(0, Math.floor(raw * pool.length)),
    );
    const candidate = pool[idx];
    if (pickedSet.has(candidate)) {
      continue;
    }
    pickedSet.add(candidate);
    const slotIdx = items.length;
    items.push({
      id: `cargo_${nightNumber}_${safeSeq}_${slotIdx}`,
      partType: candidate,
    });
  }

  return items;
}

/**
 * Draws 3 distinct optical part types for mid-night Cargo Ship deliveries.
 */
export function drawCargoOffer(
  nightNumber: number,
  rngOrStream: RngSource = Math.random,
  cargoSeq = 0,
): OpticalPartId[] {
  return drawCargoItems(nightNumber, rngOrStream, cargoSeq).map(
    (item) => item.partType,
  );
}

/**
 * Draws 4 paid shop items for the Dawn/Retry Workshop sequentially from `getShopCandidatePool`:
 * - Each attempt draws once from `shopStream` against the full `pool`.
 * - If the candidate has already been picked `>= 2` times, discards & re-draws.
 * - Assigns deterministic non-RNG item IDs (`shop_n${nightNumber}_g${genSeq}_${slotIdx}`).
 */
export type WorkshopMode = 'dawn' | 'retry';

export function calcRetryStipend(nightRetryCount: number): number {
  return 5 + Math.max(0, Math.trunc(nightRetryCount)) * 3;
}

export function drawWorkshopShopItems(
  clearedNightNumber: number,
  rngOrStream: RngSource = Math.random,
  shopGenerationIndex = 0,
): ShopItem[] {
  const pool = getShopCandidatePool(clearedNightNumber);
  const counts: Partial<Record<OpticalPartId, number>> = {};
  const items: ShopItem[] = [];
  const safeGen = Math.max(0, Math.trunc(shopGenerationIndex));
  let guard = 0;

  while (items.length < 4 && guard < 1000) {
    guard += 1;
    const raw = sampleRngSource(rngOrStream);
    const idx = Math.min(
      pool.length - 1,
      Math.max(0, Math.floor(raw * pool.length)),
    );
    const candidate = pool[idx];
    const existingCount = counts[candidate] ?? 0;
    if (existingCount >= 2) {
      continue;
    }
    counts[candidate] = existingCount + 1;
    const slotIdx = items.length;
    items.push({
      id: `shop_n${clearedNightNumber}_g${safeGen}_${slotIdx}`,
      partType: candidate,
      price: SHOP_PART_PRICES[candidate],
      sold: false,
    });
  }

  return items;
}

export const drawShopItems = drawWorkshopShopItems;

// ============================================================================
// LANE BOAT TAG LAYOUT SOLVER (Pure deterministic outer-bounds solver)
// ============================================================================

export interface LaneBoatTagInput {
  boatId: string;
  lane: 0 | 1 | 2;
  boatCenterX: number;
  boatCenterY: number;
  mastTopY: number;
  anchorY: number;
  hullAnchorY?: number;
  isLiner?: boolean;
  textMode: 'single' | 'transition' | 'multiline';
  text: string;
  beforeText?: string;
  afterText?: string;
  separatorText?: string;
  line1Text?: string;
  line2Text?: string;
  line1FontPx?: number;
  line2FontPx?: number;
  fontPx: number;
  arrowFontPx?: number;
  /** Compact priority fallback label used automatically when 3+ boats crowd a lane (✓ > ≥N > remaining). */
  compactText?: string;
  compactFontPx?: number;
  compactInnerHeight?: number;
  innerHeight: number;
  borderWidth: number;
  preferredTopY: number;
  grace?: number;
  spawnOrder?: number;
}

export interface LaneTagSlotBinding {
  horizSide?: 'left' | 'right';
  vertSlot?: 'upper' | 'lower';
  partnerId?: string;
  lane: 0 | 1 | 2;
}

export interface SkyTagRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
}

export interface LaneVerticalBand {
  topBound: number;
  bottomBound: number;
}

export interface ComputeLaneBoatTagLayoutsOptions {
  lane: 0 | 1 | 2;
  canvasWidth: number;
  canvasHeight: number;
  laneY: readonly [number, number, number];
  safeLeft: number;
  safeRight: number;
  skyTagBounds?: SkyTagRect | null;
  linerHullRect?: SkyTagRect | null;
  linerTagRects?: readonly SkyTagRect[];
  minHorizGap?: number;
  minVertGap?: number;
  maxHorizShift?: number;
  maxInnerWidth?: number;
  measureTextWidth?: (text: string, fontPx: number, fontWeight: number) => number;
  existingBindings?: ReadonlyMap<string, LaneTagSlotBinding>;
}

export interface LaneBoatTagLayout {
  boatId: string;
  lane: 0 | 1 | 2;
  x: number;
  y: number;
  width: number;
  height: number;
  outerLeft: number;
  outerTop: number;
  outerRight: number;
  outerBottom: number;
  innerX: number;
  innerY: number;
  innerWidth: number;
  innerHeight: number;
  borderWidth: number;
  anchorX: number;
  anchorY: number;
  leaderStartX: number;
  leaderStartY: number;
  needsLeaderLine: boolean;
  usedCompactLabel: boolean;
  displayText: string;
  displayFontPx: number;
  sidePref: 'center' | 'left' | 'right';
  vertSlot: 'default' | 'upper' | 'lower';
  preferredTopY: number;
}

export interface ComputeLaneBoatTagLayoutsResult {
  layouts: LaneBoatTagLayout[];
  byBoatId: Record<string, LaneBoatTagLayout>;
  nextBindings: Map<string, LaneTagSlotBinding>;
}

/**
 * Deterministic fallback text-width estimator used when Canvas measureText is
 * unavailable (e.g. headless verification tests).
 */
export function estimateTagTextWidth(text: string, fontPx: number): number {
  let w = 0;
  for (const ch of text) {
    if (ch >= '0' && ch <= '9') {
      w += fontPx * 0.61;
    } else if (ch === '→') {
      w += fontPx * 0.88;
    } else if (ch === '✓') {
      w += fontPx * 0.78;
    } else if (ch === '≥' || ch === '✕') {
      w += fontPx * 0.72;
    } else if (ch === 'Ⅰ' || ch === 'Ⅱ' || ch === 'Ⅲ') {
      w += fontPx * 0.82;
    } else if (ch === ' ') {
      w += fontPx * 0.28;
    } else if (ch.charCodeAt(0) > 0x2e00) {
      w += fontPx * 0.98;
    } else {
      w += fontPx * 0.65;
    }
  }
  return w;
}

/**
 * Computes explicit non-overlapping vertical bands for Lanes 0, 1, and 2 from
 * `laneY` and `canvasHeight`, keeping a positive safety margin between lanes
 * and above the bottom sea edge.
 */
export function computeLaneVerticalBands(
  laneY: readonly [number, number, number],
  canvasHeight: number,
): [LaneVerticalBand, LaneVerticalBand, LaneVerticalBand] {
  const safeH = Math.max(160, canvasHeight);
  const gap01 = Math.max(24, laneY[1] - laneY[0]);
  const gap12 = Math.max(24, laneY[2] - laneY[1]);
  const mid01 = (laneY[0] + laneY[1]) * 0.5;
  const mid12 = (laneY[1] + laneY[2]) * 0.5;

  const lane1TagRoof = laneY[1] - 0.72 * gap01;
  const lane2TagRoof = laneY[2] - 0.72 * gap12;

  const lane0Top = Math.max(6, laneY[0] - 0.86 * gap01);
  const lane0Bottom = Math.min(mid01 - 6, lane1TagRoof - 6);

  const lane1Top = Math.max(lane0Bottom + 6, lane1TagRoof);
  const lane1Bottom = Math.min(mid12 - 6, lane2TagRoof - 6);

  const lane2Top = Math.max(lane1Bottom + 6, lane2TagRoof);
  const lane2Bottom = Math.max(lane2Top + 32, safeH - 6);

  return [
    {topBound: lane0Top, bottomBound: Math.max(lane0Top + 28, lane0Bottom)},
    {topBound: lane1Top, bottomBound: Math.max(lane1Top + 28, lane1Bottom)},
    {topBound: lane2Top, bottomBound: Math.max(lane2Top + 28, lane2Bottom)},
  ];
}

function clampVal(v: number, min: number, max: number): number {
  if (max <= min) return min;
  return Math.max(min, Math.min(max, v));
}

function measureTagOuterBox(
  item: LaneBoatTagInput,
  maxInnerW: number,
  measureFn: (text: string, fontPx: number, fontWeight: number) => number,
): {innerW: number; innerH: number; outerW: number; outerH: number; borderW: number} {
  const borderW = Math.max(0, item.borderWidth);
  const innerH = Math.max(18, item.innerHeight);
  let innerW = innerH + 4;

  if (item.textMode === 'multiline') {
    const l1 = item.line1Text ?? item.text;
    const l2 = item.line2Text ?? '';
    const f1 = item.line1FontPx ?? item.fontPx;
    const f2 = item.line2FontPx ?? item.fontPx;
    const w1 = l1.length > 0 ? measureFn(l1, f1, 900) : 0;
    const w2 = l2.length > 0 ? measureFn(l2, f2, 800) : 0;
    const contentW = Math.max(w1, w2);
    innerW = Math.max(
      innerH + 8,
      Math.min(maxInnerW, Math.ceil(contentW) + 14),
    );
  } else if (
    item.textMode === 'transition' &&
    item.beforeText !== undefined &&
    item.afterText !== undefined
  ) {
    const sepText = item.separatorText ?? '→';
    const arrowPx =
      item.arrowFontPx ?? Math.max(10, Math.round(item.fontPx * 0.84));
    const beforeW = measureFn(item.beforeText, item.fontPx, 900);
    const afterW = measureFn(item.afterText, item.fontPx, 900);
    const arrowW = sepText.length > 0 ? measureFn(sepText, arrowPx, 800) : 0;
    const gapTotal = sepText.length > 0 ? 5 : 3;
    const contentW = beforeW + arrowW + afterW + gapTotal;
    innerW = Math.max(
      innerH + 10,
      Math.min(maxInnerW, Math.ceil(contentW) + 13),
    );
  } else {
    const textW = measureFn(item.text, item.fontPx, 900);
    innerW = Math.max(
      innerH + 4,
      Math.min(maxInnerW, Math.ceil(textW) + 14),
    );
  }

  return {
    innerW,
    innerH,
    outerW: innerW + borderW * 2,
    outerH: innerH + borderW * 2,
    borderW,
  };
}

function getEffectiveTopForX(
  baseTopBound: number,
  x: number,
  outerW: number,
  lane: 0 | 1 | 2,
  skyTagBounds?: SkyTagRect | null,
): number {
  if (lane !== 0 || !skyTagBounds) return baseTopBound;
  const horizOverlapsSky =
    x < skyTagBounds.right + 4 && x + outerW > skyTagBounds.left - 4;
  if (!horizOverlapsSky) return baseTopBound;
  return Math.max(baseTopBound, skyTagBounds.bottom + 4);
}

function boxesOverlap(
  ax: number,
  ay: number,
  aw: number,
  ah: number,
  bx: number,
  by: number,
  bw: number,
  bh: number,
  horizGap: number,
  vertGap: number,
): boolean {
  const overlapX = ax < bx + bw + horizGap && ax + aw + horizGap > bx;
  const overlapY = ay < by + bh + vertGap && ay + ah + vertGap > by;
  return overlapX && overlapY;
}

/**
 * Pure deterministic solver for boat numeral tags in a single sea lane (`0 | 1 | 2`).
 * - Computes exact outer bounds including borderWidth on all 4 sides.
 * - Single-boat or naturally non-overlapping boats sit centered above the boat (`真上`) with NO leader line.
 * - 2-boat overlap Step 1: shifts outward by the minimum needed to satisfy `minHorizGap`, preserving left-to-right order inside `[safeLeft, safeRight]`.
 * - 2-boat overlap Step 2: if Step 1 would clip bounds or shift tags too far from their boats, stacks cleanly into upper/lower sub-slots strictly inside the lane's vertical band.
 * - Preserves per-`boatId` side/slot assignments across preview edits (`"10 → 6"` -> `"10 → ✓"`) until a boat leaves or the slot no longer fits.
 */
export function computeLaneBoatTagLayouts(
  items: readonly LaneBoatTagInput[],
  options: ComputeLaneBoatTagLayoutsOptions,
): ComputeLaneBoatTagLayoutsResult {
  const lane = options.lane;
  const laneItems = items.filter((it) => it.lane === lane);
  const nextBindings = new Map<string, LaneTagSlotBinding>();
  if (laneItems.length === 0) {
    return {layouts: [], byBoatId: {}, nextBindings};
  }

  const safeLeft = Math.max(0, options.safeLeft);
  const safeRight = Math.max(safeLeft + 40, options.safeRight);
  const minHorizGap = options.minHorizGap ?? 6;
  const minVertGap = options.minVertGap ?? 5;
  const maxInnerW =
    options.maxInnerWidth ?? Math.max(60, safeRight - safeLeft - 8);
  const measureFn =
    options.measureTextWidth ??
    ((t: string, fpx: number) => estimateTagTextWidth(t, fpx));

  const bands = computeLaneVerticalBands(options.laneY, options.canvasHeight);
  const laneBand = bands[lane];
  const laneSpacing = Math.max(
    40,
    Math.min(
      options.laneY[1] - options.laneY[0],
      options.laneY[2] - options.laneY[1],
    ),
  );
  const maxHorizShift =
    options.maxHorizShift ?? Math.max(14, Math.min(20, laneSpacing * 0.22));

  const sorted = laneItems
    .slice()
    .sort((a, b) => {
      if (Math.abs(a.boatCenterX - b.boatCenterX) > 0.5) {
        return a.boatCenterX - b.boatCenterX;
      }
      const gDiff = (a.grace ?? 0) - (b.grace ?? 0);
      if (gDiff !== 0) return gDiff;
      const oDiff = (a.spawnOrder ?? 0) - (b.spawnOrder ?? 0);
      if (oDiff !== 0) return oDiff;
      return a.boatId.localeCompare(b.boatId);
    });

  const measureItemEntry = (item: LaneBoatTagInput, useCompact: boolean) => {
    const canCompact =
      useCompact &&
      typeof item.compactText === 'string' &&
      item.compactText.length > 0 &&
      (item.textMode !== 'single' || item.compactText !== item.text);
    const effectiveItem: LaneBoatTagInput = canCompact
      ? {
          ...item,
          textMode: 'single',
          text: item.compactText!,
          beforeText: undefined,
          afterText: undefined,
          line1Text: undefined,
          line2Text: undefined,
          fontPx: item.compactFontPx ?? item.fontPx,
          innerHeight: item.compactInnerHeight ?? Math.min(item.innerHeight, 24),
        }
      : item;
    return {
      item: effectiveItem,
      usedCompactLabel: canCompact,
      displayText: effectiveItem.text,
      displayFontPx: effectiveItem.fontPx,
      ...measureTagOuterBox(effectiveItem, maxInnerW, measureFn),
    };
  };

  const measured = sorted.map((item) => measureItemEntry(item, false));

  const buildLayout = (
    m: ReturnType<typeof measureItemEntry>,
    outerLeft: number,
    outerTop: number,
    sidePref: 'center' | 'left' | 'right',
    vertSlot: 'default' | 'upper' | 'lower',
    forceLeaderLine: boolean,
  ): LaneBoatTagLayout => {
    const {
      item,
      innerW,
      innerH,
      outerW,
      outerH,
      borderW,
      usedCompactLabel,
      displayText,
      displayFontPx,
    } = m;
    const clampedLeft = clampVal(outerLeft, safeLeft, safeRight - outerW);
    const effTop = getEffectiveTopForX(
      laneBand.topBound,
      clampedLeft,
      outerW,
      lane,
      options.skyTagBounds,
    );
    const clampedTop = clampVal(outerTop, effTop, laneBand.bottomBound - outerH);
    const outerRight = clampedLeft + outerW;
    const outerBottom = clampedTop + outerH;
    const tagCenterX = clampedLeft + outerW * 0.5;
    const tagCenterY = clampedTop + outerH * 0.5;
    const preferredCenterY = item.preferredTopY + outerH * 0.5;

    const anchorX = item.boatCenterX;
    const baseHullY =
      item.hullAnchorY ?? Math.max(item.anchorY, item.boatCenterY + 6);
    const rawAnchorY =
      clampedTop > baseHullY
        ? baseHullY
        : vertSlot === 'lower'
          ? Math.max(baseHullY, item.anchorY)
          : item.anchorY;
    const anchorY = clampVal(rawAnchorY, 4, options.canvasHeight - 2);

    const horizOffset = Math.abs(tagCenterX - item.boatCenterX);
    const vertOffset = Math.abs(tagCenterY - preferredCenterY);
    const needsLeaderLine =
      !item.isLiner &&
      (forceLeaderLine || horizOffset > 8 || vertOffset > 10);

    const edgeInset = Math.min(10, outerW * 0.25);
    let leaderStartX = clampVal(
      anchorX,
      clampedLeft + edgeInset,
      outerRight - edgeInset,
    );
    let leaderStartY = outerBottom;
    if (
      anchorX < clampedLeft - 2 &&
      anchorY >= clampedTop - 6 &&
      anchorY <= outerBottom + 8
    ) {
      leaderStartX = clampedLeft;
      leaderStartY = clampVal(anchorY, clampedTop + 4, outerBottom - 4);
    } else if (
      anchorX > outerRight + 2 &&
      anchorY >= clampedTop - 6 &&
      anchorY <= outerBottom + 8
    ) {
      leaderStartX = outerRight;
      leaderStartY = clampVal(anchorY, clampedTop + 4, outerBottom - 4);
    } else if (anchorY < clampedTop) {
      leaderStartX = clampVal(
        anchorX,
        clampedLeft + edgeInset,
        outerRight - edgeInset,
      );
      leaderStartY = clampedTop;
    }

    return {
      boatId: item.boatId,
      lane,
      x: clampedLeft,
      y: clampedTop,
      width: outerW,
      height: outerH,
      outerLeft: clampedLeft,
      outerTop: clampedTop,
      outerRight,
      outerBottom,
      innerX: clampedLeft + borderW,
      innerY: clampedTop + borderW,
      innerWidth: innerW,
      innerHeight: innerH,
      borderWidth: borderW,
      anchorX,
      anchorY,
      leaderStartX,
      leaderStartY,
      needsLeaderLine,
      usedCompactLabel,
      displayText,
      displayFontPx,
      sidePref,
      vertSlot,
      preferredTopY: item.preferredTopY,
    };
  };

  // Liner-aware obstacle avoidance: keep Liner lane tags anchored to the Liner hull
  // and offset competing boats' tags cleanly clear of BOTH the Liner's hull window AND
  // the Liner's lane tag (plus sky/screen edges), drawing a leader line ONLY when shifted.
  const hasLinerContext =
    Boolean(options.linerHullRect) ||
    Boolean(options.linerTagRects && options.linerTagRects.length > 0) ||
    measured.some((m) => m.item.isLiner);

  if (hasLinerContext) {
    const runLinerLayoutPass = (
      entries: Array<ReturnType<typeof measureItemEntry>>,
      hGap: number,
      vGap: number,
    ) => {
      const placedLayouts: LaneBoatTagLayout[] = [];
      const byBoatId: Record<string, LaneBoatTagLayout> = {};
      const hardObstacles: SkyTagRect[] = [];
      let totalRemainingOverlap = 0;

      if (options.linerHullRect) {
        hardObstacles.push(options.linerHullRect);
      }
      if (options.linerTagRects) {
        for (const r of options.linerTagRects) {
          hardObstacles.push(r);
        }
      }

      // 1. Place Liner tag(s) first directly anchored at their lane lamp position
      const linerItems = entries.filter((m) => m.item.isLiner);
      const otherItems = entries.filter((m) => !m.item.isLiner);
      let linerCenterX = options.linerHullRect
        ? (options.linerHullRect.left + options.linerHullRect.right) * 0.5
        : options.canvasWidth * 0.5;

      for (const lm of linerItems) {
        linerCenterX = lm.item.boatCenterX;
        const lx = clampVal(
          lm.item.boatCenterX - lm.outerW * 0.5,
          safeLeft,
          safeRight - lm.outerW,
        );
        const effTop = getEffectiveTopForX(
          laneBand.topBound,
          lx,
          lm.outerW,
          lane,
          options.skyTagBounds,
        );
        const ly = clampVal(
          lm.item.preferredTopY,
          effTop,
          laneBand.bottomBound - lm.outerH,
        );
        const layout = buildLayout(lm, lx, ly, 'center', 'default', false);
        placedLayouts.push(layout);
        byBoatId[layout.boatId] = layout;
        hardObstacles.push({
          left: layout.outerLeft,
          top: layout.outerTop,
          right: layout.outerRight,
          bottom: layout.outerBottom,
        });
      }

      const computeOverlapArea = (
        ax: number,
        ay: number,
        aw: number,
        ah: number,
        rect: SkyTagRect,
        gapX: number,
        gapY: number,
      ): number => {
        const ox =
          Math.min(ax + aw + gapX, rect.right) - Math.max(ax, rect.left - gapX);
        const oy =
          Math.min(ay + ah + gapY, rect.bottom) - Math.max(ay, rect.top - gapY);
        return ox > 0 && oy > 0 ? ox * oy : 0;
      };

      const placedTagObstacles: SkyTagRect[] = [
        ...(options.linerTagRects ?? []),
        ...placedLayouts.map((l) => ({
          left: l.outerLeft,
          top: l.outerTop,
          right: l.outerRight,
          bottom: l.outerBottom,
        })),
      ];

      const hullRect = options.linerHullRect ?? null;

      for (const om of otherItems) {
        const defX = clampVal(
          om.item.boatCenterX - om.outerW * 0.5,
          safeLeft,
          safeRight - om.outerW,
        );
        const defEffTop = getEffectiveTopForX(
          laneBand.topBound,
          defX,
          om.outerW,
          lane,
          options.skyTagBounds,
        );
        const defY = clampVal(
          om.item.preferredTopY,
          defEffTop,
          laneBand.bottomBound - om.outerH,
        );

        const scoreCandidate = (cx: number, cy: number) => {
          const effTop = getEffectiveTopForX(
            laneBand.topBound,
            cx,
            om.outerW,
            lane,
            options.skyTagBounds,
          );
          const clampedX = clampVal(cx, safeLeft, safeRight - om.outerW);
          const clampedY = clampVal(
            cy,
            effTop,
            laneBand.bottomBound - om.outerH,
          );
          let tagOverlap = 0;
          for (const r of placedTagObstacles) {
            tagOverlap += computeOverlapArea(
              clampedX,
              clampedY,
              om.outerW,
              om.outerH,
              r,
              hGap,
              vGap,
            );
          }
          let hullOverlap = 0;
          if (hullRect) {
            hullOverlap = computeOverlapArea(
              clampedX,
              clampedY,
              om.outerW,
              om.outerH,
              hullRect,
              4,
              3,
            );
          }
          const skyOverlap =
            lane === 0 && options.skyTagBounds
              ? computeOverlapArea(
                  clampedX,
                  clampedY,
                  om.outerW,
                  om.outerH,
                  options.skyTagBounds,
                  4,
                  4,
                )
              : 0;
          const dist = Math.hypot(
            clampedX + om.outerW * 0.5 - om.item.boatCenterX,
            (clampedY - defY) * 1.35,
          );
          return {
            x: clampedX,
            y: clampedY,
            tagOverlap,
            totalOverlap: tagOverlap * 4 + hullOverlap * 2 + skyOverlap * 5,
            dist,
          };
        };

        const defEval = scoreCandidate(defX, defY);
        if (defEval.totalOverlap <= 0.01) {
          const layout = buildLayout(
            om,
            defEval.x,
            defEval.y,
            'center',
            'default',
            false,
          );
          placedLayouts.push(layout);
          byBoatId[layout.boatId] = layout;
          placedTagObstacles.push({
            left: layout.outerLeft,
            top: layout.outerTop,
            right: layout.outerRight,
            bottom: layout.outerBottom,
          });
          continue;
        }

        let minObsLeft = Infinity;
        let maxObsRight = -Infinity;
        for (const r of hardObstacles) {
          if (r.left < minObsLeft) minObsLeft = r.left;
          if (r.right > maxObsRight) maxObsRight = r.right;
        }
        if (!Number.isFinite(minObsLeft)) {
          minObsLeft = linerCenterX - 30;
          maxObsRight = linerCenterX + 30;
        }

        const preferLeft = om.item.boatCenterX <= linerCenterX;
        const leftClearX = minObsLeft - hGap - om.outerW;
        const rightClearX = maxObsRight + hGap;
        const primaryX = preferLeft ? leftClearX : rightClearX;
        const secondaryX = preferLeft ? rightClearX : leftClearX;

        const ySlots = [
          defY,
          laneBand.topBound,
          laneBand.bottomBound - om.outerH,
          (laneBand.topBound + laneBand.bottomBound - om.outerH) * 0.5,
        ];

        const xSlots: number[] = [primaryX, secondaryX];
        for (const r of placedTagObstacles) {
          xSlots.push(r.left - hGap - om.outerW);
          xSlots.push(r.right + hGap);
        }
        xSlots.push(
          safeLeft,
          safeRight - om.outerW,
          defX - om.outerW * 0.85,
          defX + om.outerW * 0.85,
          defX,
        );

        let best = defEval;
        let bestSide: 'left' | 'right' | 'center' = preferLeft
          ? 'left'
          : 'right';
        let bestVert: 'default' | 'upper' | 'lower' = 'default';

        for (const cx of xSlots) {
          for (let yi = 0; yi < ySlots.length; yi++) {
            const cy = ySlots[yi];
            const cand = scoreCandidate(cx, cy);
            const isBetterOverlap = cand.totalOverlap < best.totalOverlap - 0.5;
            const isSameOverlapCloser =
              Math.abs(cand.totalOverlap - best.totalOverlap) <= 0.5 &&
              cand.dist < best.dist - 0.5;
            if (isBetterOverlap || isSameOverlapCloser) {
              best = cand;
              bestSide =
                cand.x + om.outerW * 0.5 < om.item.boatCenterX - 2
                  ? 'left'
                  : cand.x + om.outerW * 0.5 > om.item.boatCenterX + 2
                    ? 'right'
                    : 'center';
              bestVert = yi === 1 ? 'upper' : yi === 2 ? 'lower' : 'default';
            }
          }
        }

        totalRemainingOverlap += best.tagOverlap;
        const layout = buildLayout(
          om,
          best.x,
          best.y,
          bestSide,
          bestVert,
          true,
        );
        placedLayouts.push(layout);
        byBoatId[layout.boatId] = layout;
        placedTagObstacles.push({
          left: layout.outerLeft,
          top: layout.outerTop,
          right: layout.outerRight,
          bottom: layout.outerBottom,
        });
      }

      placedLayouts.sort((a, b) => a.outerLeft - b.outerLeft);
      return {layouts: placedLayouts, byBoatId, totalRemainingOverlap};
    };

    let linerPass = runLinerLayoutPass(measured, minHorizGap, minVertGap);
    if (measured.length >= 3 && linerPass.totalRemainingOverlap > 0.5) {
      const compactMeasured = sorted.map((item) => measureItemEntry(item, true));
      const compactPass = runLinerLayoutPass(
        compactMeasured,
        Math.max(3, minHorizGap - 2),
        Math.max(3, minVertGap - 1),
      );
      if (compactPass.totalRemainingOverlap <= linerPass.totalRemainingOverlap) {
        linerPass = compactPass;
      }
    }

    return {
      layouts: linerPass.layouts,
      byBoatId: linerPass.byBoatId,
      nextBindings,
    };
  }

  // Default centered-above-sail positions for all items
  const defaultPlaced = measured.map((m) => {
    const x = clampVal(
      m.item.boatCenterX - m.outerW * 0.5,
      safeLeft,
      safeRight - m.outerW,
    );
    const effTop = getEffectiveTopForX(
      laneBand.topBound,
      x,
      m.outerW,
      lane,
      options.skyTagBounds,
    );
    const y = clampVal(
      m.item.preferredTopY,
      effTop,
      laneBand.bottomBound - m.outerH,
    );
    return {m, x, y};
  });

  // Check if default centered placements already clear each other cleanly
  let hasDefaultOverlap = false;
  for (let i = 0; i < defaultPlaced.length; i++) {
    for (let j = i + 1; j < defaultPlaced.length; j++) {
      const a = defaultPlaced[i];
      const b = defaultPlaced[j];
      if (
        boxesOverlap(
          a.x,
          a.y,
          a.m.outerW,
          a.m.outerH,
          b.x,
          b.y,
          b.m.outerW,
          b.m.outerH,
          minHorizGap,
          minVertGap,
        )
      ) {
        hasDefaultOverlap = true;
        break;
      }
    }
    if (hasDefaultOverlap) break;
  }

  // 1-boat case or naturally non-overlapping boats -> centered directly above boat, NO leader line
  if (measured.length === 1 || !hasDefaultOverlap) {
    const layouts = defaultPlaced.map((p) =>
      buildLayout(p.m, p.x, p.y, 'center', 'default', false),
    );
    const byBoatId: Record<string, LaneBoatTagLayout> = {};
    for (const l of layouts) byBoatId[l.boatId] = l;
    return {layouts, byBoatId, nextBindings};
  }

  // 2-boat overlap case
  if (measured.length === 2) {
    const leftM = measured[0];
    const rightM = measured[1];
    const prevLeft = options.existingBindings?.get(leftM.item.boatId);
    const prevRight = options.existingBindings?.get(rightM.item.boatId);
    const samePairBound =
      Boolean(prevLeft && prevRight) &&
      prevLeft?.lane === lane &&
      prevRight?.lane === lane &&
      prevLeft?.partnerId === rightM.item.boatId &&
      prevRight?.partnerId === leftM.item.boatId;

    // Helper: attempt Step 1 (minimal outward horizontal shift at same Y)
    const tryStep1Horizontal = (): LaneBoatTagLayout[] | null => {
      const totalWidth = leftM.outerW + minHorizGap + rightM.outerW;
      if (totalWidth > safeRight - safeLeft) return null;

      const requiredDist = leftM.outerW * 0.5 + minHorizGap + rightM.outerW * 0.5;
      const currentDist = rightM.item.boatCenterX - leftM.item.boatCenterX;
      const deficit = Math.max(0, requiredDist - currentDist);

      let lx = leftM.item.boatCenterX - leftM.outerW * 0.5 - deficit * 0.5;
      let rx = rightM.item.boatCenterX - rightM.outerW * 0.5 + deficit * 0.5;

      if (lx < safeLeft) {
        lx = safeLeft;
        rx = Math.max(rx, lx + leftM.outerW + minHorizGap);
      }
      if (rx + rightM.outerW > safeRight) {
        rx = safeRight - rightM.outerW;
        lx = Math.min(lx, rx - minHorizGap - leftM.outerW);
      }

      if (lx < safeLeft - 0.01 || rx + rightM.outerW > safeRight + 0.01) {
        return null;
      }
      if (rx - (lx + leftM.outerW) < minHorizGap - 0.01) {
        return null;
      }

      const leftShift = Math.abs(
        lx + leftM.outerW * 0.5 - leftM.item.boatCenterX,
      );
      const rightShift = Math.abs(
        rx + rightM.outerW * 0.5 - rightM.item.boatCenterX,
      );
      if (leftShift > maxHorizShift || rightShift > maxHorizShift) {
        return null;
      }

      const effLeftTop = getEffectiveTopForX(
        laneBand.topBound,
        lx,
        leftM.outerW,
        lane,
        options.skyTagBounds,
      );
      const effRightTop = getEffectiveTopForX(
        laneBand.topBound,
        rx,
        rightM.outerW,
        lane,
        options.skyTagBounds,
      );
      const effTop = Math.max(effLeftTop, effRightTop);
      const maxH = Math.max(leftM.outerH, rightM.outerH);
      const sharedY = clampVal(
        Math.min(leftM.item.preferredTopY, rightM.item.preferredTopY),
        effTop,
        laneBand.bottomBound - maxH,
      );

      if (sharedY < effTop - 0.01 || sharedY + maxH > laneBand.bottomBound + 0.01) {
        return null;
      }

      const lCenter = lx + leftM.outerW * 0.5;
      const rCenter = rx + rightM.outerW * 0.5;
      if (lCenter >= rCenter) return null;

      // Mark leader line if either tag moved significantly OR overlapped the neighbor boat's center X
      const lNeedsLine =
        leftShift > 10 ||
        (lx <= rightM.item.boatCenterX &&
          lx + leftM.outerW >= rightM.item.boatCenterX);
      const rNeedsLine =
        rightShift > 10 ||
        (rx <= leftM.item.boatCenterX &&
          rx + rightM.outerW >= leftM.item.boatCenterX);

      return [
        buildLayout(leftM, lx, sharedY, 'left', 'default', lNeedsLine),
        buildLayout(rightM, rx, sharedY, 'right', 'default', rNeedsLine),
      ];
    };

    // Helper: Step 2 (vertical separation strictly within same lane's vertical band)
    const buildStep2Vertical = (
      leftVert: 'upper' | 'lower',
    ): LaneBoatTagLayout[] => {
      const upperM = leftVert === 'upper' ? leftM : rightM;
      const lowerM = leftVert === 'upper' ? rightM : leftM;

      // Subtle diagonal stagger keeps left-to-right order and opens sail visibility
      const upperShiftX = leftVert === 'upper' ? -6 : 10;
      const lowerShiftX = leftVert === 'upper' ? 12 : -6;

      let upperX = clampVal(
        upperM.item.boatCenterX - upperM.outerW * 0.5 + upperShiftX,
        safeLeft,
        safeRight - upperM.outerW,
      );
      let lowerX = clampVal(
        lowerM.item.boatCenterX - lowerM.outerW * 0.5 + lowerShiftX,
        safeLeft,
        safeRight - lowerM.outerW,
      );

      // Ensure left boat's tag center stays <= right boat's tag center
      if (leftVert === 'upper') {
        const uC = upperX + upperM.outerW * 0.5;
        const lC = lowerX + lowerM.outerW * 0.5;
        if (uC > lC) {
          lowerX = clampVal(
            uC - lowerM.outerW * 0.5 + 8,
            safeLeft,
            safeRight - lowerM.outerW,
          );
        }
      } else {
        const lC = lowerX + lowerM.outerW * 0.5;
        const uC = upperX + upperM.outerW * 0.5;
        if (lC > uC) {
          upperX = clampVal(
            lC - upperM.outerW * 0.5 + 8,
            safeLeft,
            safeRight - upperM.outerW,
          );
        }
      }

      const effUpperTop = getEffectiveTopForX(
        laneBand.topBound,
        upperX,
        upperM.outerW,
        lane,
        options.skyTagBounds,
      );
      const effLowerTop = getEffectiveTopForX(
        laneBand.topBound,
        lowerX,
        lowerM.outerW,
        lane,
        options.skyTagBounds,
      );
      const minBandTop = Math.max(effUpperTop, effLowerTop);

      const maxUpperY =
        laneBand.bottomBound - lowerM.outerH - minVertGap - upperM.outerH;
      const upperY = clampVal(
        Math.min(upperM.item.preferredTopY, maxUpperY),
        minBandTop,
        Math.max(minBandTop, maxUpperY),
      );
      const lowerY = Math.min(
        laneBand.bottomBound - lowerM.outerH,
        Math.max(
          minBandTop + upperM.outerH + minVertGap,
          upperY + upperM.outerH + minVertGap,
        ),
      );

      // If lane band is unusually tight vertically, separate horizontally so outer borders never touch
      const vertGapActual = lowerY - (upperY + upperM.outerH);
      if (vertGapActual < 2) {
        const curHorizGap =
          leftVert === 'upper'
            ? lowerX - (upperX + upperM.outerW)
            : upperX - (lowerX + lowerM.outerW);
        if (curHorizGap < minHorizGap) {
          if (leftVert === 'upper') {
            upperX = clampVal(
              lowerX - minHorizGap - upperM.outerW,
              safeLeft,
              safeRight - upperM.outerW,
            );
            if (lowerX - (upperX + upperM.outerW) < minHorizGap) {
              lowerX = clampVal(
                upperX + upperM.outerW + minHorizGap,
                safeLeft,
                safeRight - lowerM.outerW,
              );
            }
          } else {
            lowerX = clampVal(
              upperX - minHorizGap - lowerM.outerW,
              safeLeft,
              safeRight - lowerM.outerW,
            );
            if (upperX - (lowerX + lowerM.outerW) < minHorizGap) {
              upperX = clampVal(
                lowerX + lowerM.outerW + minHorizGap,
                safeLeft,
                safeRight - upperM.outerW,
              );
            }
          }
        }
      }

      const upperLayout = buildLayout(
        upperM,
        upperX,
        upperY,
        leftVert === 'upper' ? 'left' : 'right',
        'upper',
        true,
      );
      const lowerLayout = buildLayout(
        lowerM,
        lowerX,
        lowerY,
        leftVert === 'upper' ? 'right' : 'left',
        'lower',
        true,
      );

      return leftVert === 'upper'
        ? [upperLayout, lowerLayout]
        : [lowerLayout, upperLayout];
    };

    // Preserve existing vertical slot assignment when the same 2-boat pair stays in the lane
    const preservedLeftVert =
      samePairBound &&
      prevLeft?.vertSlot &&
      prevRight?.vertSlot &&
      prevLeft.vertSlot !== prevRight.vertSlot
        ? prevLeft.vertSlot
        : null;

    let finalLayouts: LaneBoatTagLayout[];
    if (preservedLeftVert !== null) {
      finalLayouts = buildStep2Vertical(preservedLeftVert);
    } else {
      const step1 = tryStep1Horizontal();
      if (step1) {
        finalLayouts = step1;
      } else {
        finalLayouts = buildStep2Vertical('upper');
      }
    }

    const leftOut = finalLayouts[0];
    const rightOut = finalLayouts[1];
    nextBindings.set(leftOut.boatId, {
      horizSide: leftOut.sidePref === 'center' ? 'left' : leftOut.sidePref,
      vertSlot: leftOut.vertSlot === 'default' ? undefined : leftOut.vertSlot,
      partnerId: rightOut.boatId,
      lane,
    });
    nextBindings.set(rightOut.boatId, {
      horizSide: rightOut.sidePref === 'center' ? 'right' : rightOut.sidePref,
      vertSlot: rightOut.vertSlot === 'default' ? undefined : rightOut.vertSlot,
      partnerId: leftOut.boatId,
      lane,
    });

    const byBoatId: Record<string, LaneBoatTagLayout> = {};
    for (const l of finalLayouts) byBoatId[l.boatId] = l;
    return {layouts: finalLayouts, byBoatId, nextBindings};
  }

  // Smart 3+ boat crowded-lane placement solver:
  // 1) Tries 2-row staggered sweep strictly inside [safeLeft, safeRight] x [laneBand.topBound, laneBand.bottomBound].
  // 2) If full labels collide or overflow horizontally/vertically, automatically switches the lane's tags
  //    to compact priority labels (✓ > ≥N > remaining) and re-solves cleanly!
  const solveCrowdedLane = (
    entries: Array<ReturnType<typeof measureItemEntry>>,
    hGap: number,
    vGap: number,
  ): {layouts: LaneBoatTagLayout[]; hasCollision: boolean; maxShift: number} => {
    const computeMaxShift = (ls: readonly LaneBoatTagLayout[]): number => {
      let maxS = 0;
      for (const l of ls) {
        const s = Math.abs(l.outerLeft + l.width * 0.5 - l.anchorX);
        if (s > maxS) maxS = s;
      }
      return maxS;
    };
    const sweepRowX = (
      rowIndices: number[],
      gap: number,
    ): {xs: Map<number, number>; overflow: boolean} => {
      const xs = new Map<number, number>();
      if (rowIndices.length === 0) return {xs, overflow: false};

      const rawXs = rowIndices.map((idx) =>
        clampVal(
          entries[idx].item.boatCenterX - entries[idx].outerW * 0.5,
          safeLeft,
          safeRight - entries[idx].outerW,
        ),
      );

      // Forward sweep left-to-right to enforce minimum gap
      for (let k = 1; k < rowIndices.length; k++) {
        const prevRight = rawXs[k - 1] + entries[rowIndices[k - 1]].outerW + gap;
        if (rawXs[k] < prevRight) {
          rawXs[k] = prevRight;
        }
      }

      // Backward sweep right-to-left if rightmost tag exceeds safeRight
      const lastIdx = rowIndices.length - 1;
      const lastRight = rawXs[lastIdx] + entries[rowIndices[lastIdx]].outerW;
      if (lastRight > safeRight) {
        rawXs[lastIdx] = safeRight - entries[rowIndices[lastIdx]].outerW;
        for (let k = lastIdx - 1; k >= 0; k--) {
          const maxAllowed = rawXs[k + 1] - gap - entries[rowIndices[k]].outerW;
          if (rawXs[k] > maxAllowed) {
            rawXs[k] = maxAllowed;
          }
        }
      }

      // Re-clamp leftmost into safeLeft and detect any unavoidable horizontal overflow
      let overflow = false;
      if (rawXs[0] < safeLeft - 0.5) {
        overflow = true;
        rawXs[0] = safeLeft;
        for (let k = 1; k < rowIndices.length; k++) {
          const prevRight =
            rawXs[k - 1] + entries[rowIndices[k - 1]].outerW + gap;
          if (rawXs[k] < prevRight) {
            rawXs[k] = Math.min(
              safeRight - entries[rowIndices[k]].outerW,
              prevRight,
            );
          }
        }
      }

      for (let k = 0; k < rowIndices.length; k++) {
        const idx = rowIndices[k];
        const cx = clampVal(rawXs[k], safeLeft, safeRight - entries[idx].outerW);
        xs.set(idx, cx);
        if (k > 0) {
          const prevIdx = rowIndices[k - 1];
          const prevX = xs.get(prevIdx) ?? safeLeft;
          if (cx < prevX + entries[prevIdx].outerW + gap - 0.5) {
            overflow = true;
          }
        }
      }

      return {xs, overflow};
    };

    const upperIndices: number[] = [];
    const lowerIndices: number[] = [];
    for (let i = 0; i < entries.length; i++) {
      if (i % 2 === 0) upperIndices.push(i);
      else lowerIndices.push(i);
    }

    // First try single-row horizontal sweep if all fit comfortably on one row
    const allIndices = entries.map((_, i) => i);
    const singleRowSweep = sweepRowX(allIndices, hGap);
    if (!singleRowSweep.overflow) {
      let maxShift = 0;
      const singleLayouts: LaneBoatTagLayout[] = [];
      for (let i = 0; i < entries.length; i++) {
        const m = entries[i];
        const x = singleRowSweep.xs.get(i) ?? safeLeft;
        const effTop = getEffectiveTopForX(
          laneBand.topBound,
          x,
          m.outerW,
          lane,
          options.skyTagBounds,
        );
        const y = clampVal(
          m.item.preferredTopY,
          effTop,
          laneBand.bottomBound - m.outerH,
        );
        const shift = Math.abs(x + m.outerW * 0.5 - m.item.boatCenterX);
        if (shift > maxShift) maxShift = shift;
        singleLayouts.push(
          buildLayout(
            m,
            x,
            y,
            x + m.outerW * 0.5 < m.item.boatCenterX - 2
              ? 'left'
              : x + m.outerW * 0.5 > m.item.boatCenterX + 2
                ? 'right'
                : 'center',
            'default',
            shift > 8,
          ),
        );
      }
      if (maxShift <= Math.max(maxHorizShift * 1.45, 28)) {
        return {
          layouts: singleLayouts,
          hasCollision: false,
          maxShift: computeMaxShift(singleLayouts),
        };
      }
    }

    // 2-row staggered upper / lower sweep inside the lane's vertical band
    const upperSweep = sweepRowX(upperIndices, hGap);
    const lowerSweep = sweepRowX(lowerIndices, hGap);
    let hasCollision = upperSweep.overflow || lowerSweep.overflow;

    const maxUpperH = upperIndices.reduce(
      (acc, i) => Math.max(acc, entries[i].outerH),
      20,
    );
    const maxLowerH = lowerIndices.reduce(
      (acc, i) => Math.max(acc, entries[i].outerH),
      20,
    );

    const layouts: LaneBoatTagLayout[] = [];
    for (let i = 0; i < entries.length; i++) {
      const m = entries[i];
      const slot: 'upper' | 'lower' = i % 2 === 0 ? 'upper' : 'lower';
      const x =
        slot === 'upper'
          ? (upperSweep.xs.get(i) ?? safeLeft)
          : (lowerSweep.xs.get(i) ?? safeLeft);
      const effTop = getEffectiveTopForX(
        laneBand.topBound,
        x,
        m.outerW,
        lane,
        options.skyTagBounds,
      );
      const upperMaxY = Math.max(
        effTop,
        laneBand.bottomBound - maxLowerH - vGap - m.outerH,
      );
      const upperY = clampVal(
        Math.min(m.item.preferredTopY, upperMaxY),
        effTop,
        upperMaxY,
      );
      const lowerY = clampVal(
        Math.max(effTop + maxUpperH + vGap, laneBand.bottomBound - m.outerH),
        effTop,
        laneBand.bottomBound - m.outerH,
      );
      const y = slot === 'upper' ? upperY : lowerY;
      const sidePref: 'left' | 'right' | 'center' =
        x + m.outerW * 0.5 < m.item.boatCenterX - 2
          ? 'left'
          : x + m.outerW * 0.5 > m.item.boatCenterX + 2
            ? 'right'
            : 'center';
      layouts.push(buildLayout(m, x, y, sidePref, slot, true));
    }

    // Verify pairwise non-overlap across both rows
    for (let i = 0; i < layouts.length && !hasCollision; i++) {
      for (let j = i + 1; j < layouts.length; j++) {
        const a = layouts[i];
        const b = layouts[j];
        if (
          boxesOverlap(
            a.outerLeft,
            a.outerTop,
            a.width,
            a.height,
            b.outerLeft,
            b.outerTop,
            b.width,
            b.height,
            Math.max(2, hGap - 1),
            Math.max(2, vGap - 1),
          )
        ) {
          hasCollision = true;
          break;
        }
      }
    }

    return {layouts, hasCollision, maxShift: computeMaxShift(layouts)};
  };

  let solvedCrowded = solveCrowdedLane(measured, minHorizGap, minVertGap);
  const crowdShiftThreshold = Math.max(maxHorizShift * 1.6, 32);
  if (
    solvedCrowded.hasCollision ||
    solvedCrowded.maxShift > crowdShiftThreshold
  ) {
    const compactMeasured = sorted.map((item) => measureItemEntry(item, true));
    const compactSolved = solveCrowdedLane(
      compactMeasured,
      Math.max(3, minHorizGap - 2),
      Math.max(3, minVertGap - 1),
    );
    if (
      solvedCrowded.hasCollision ||
      (!compactSolved.hasCollision &&
        compactSolved.maxShift < solvedCrowded.maxShift - 3)
    ) {
      solvedCrowded = compactSolved;
    }
  }

  const byBoatId: Record<string, LaneBoatTagLayout> = {};
  for (const l of solvedCrowded.layouts) {
    byBoatId[l.boatId] = l;
  }
  return {layouts: solvedCrowded.layouts, byBoatId, nextBindings};
}

// ============================================================================
// SPLIT TURN RESOLUTION (Irradiation -> Cargo Choice(s) -> Boat Advancement)
// & SAVE VERSION 2 MIGRATION
// ============================================================================

export const CURRENT_SAVE_VERSION = 2;
export const LEGACY_SAVE_BACKUP_KEY = 'tsukikage_save_legacy_backup_v1';

export interface NightRecord {
  nightNumber: number;
  rescued: number;
  stranded: number;
  strandedBoats?: number;
  turns: number;
  coinReward: number;
}

export type LegacyPostCargoPhase = 'PLAYING' | 'DAWN_WORKSHOP' | 'VICTORY' | null;

export interface EmberGrowthRecord {
  col: number;
  row: number;
  from: number;
  to: number;
}

export interface SeagullClearRecord {
  col: number;
  row: number;
}

export interface ShineCommitInput {
  nightNumber: number;
  gameMode?: GameMode;
  reels: readonly ReelRing[];
  positions: readonly number[];
  wickLevel: number;
  springs: number;
  springsMax: number;
  nudgeOffsets?: readonly number[];
  flippedSlotIds?: ReadonlySet<string> | readonly string[];
  boats: readonly TurnResolutionBoatInput[];
  trust: number;
  linerStatus: LinerStatus;
  coins: number;
  stars: number;
  score: number;
  maxIrradiationOutput: number;
  matchCount: number;
  nightTurnCount: number;
  nightRescued: number;
  nightCoinsEarned: number;
  runSeed: number;
  nightRetryCount: number;
  cargoSeqInAttempt: number;
  baseRescueScore?: number;
  simultaneousBonusScore?: number;
}

export interface ShineCommittedBoat extends TurnResolutionBoatInput {
  status: 'DRIFTING' | 'RESCUED';
}

export interface ShineCommitResult {
  solution: OpticsSolution;
  allocation: LightAllocationResult;
  nextReels: ReelRing[];
  emberGrowths: EmberGrowthRecord[];
  clearedSeagulls: SeagullClearRecord[];
  spentNudgeSprings: number;
  spentFlipSprings: number;
  spentSprings: number;
  springBonuses: {matchBonus: number; rescueBonus: number; totalBonus: number};
  nextSprings: number;
  rescuedBoats: TurnResolutionResult['rescuedBoats'];
  updatedBoats: ShineCommittedBoat[];
  remainingDriftingBoats: TurnResolutionBoatInput[];
  nextLinerStatus: LinerStatus;
  nextCoins: number;
  nextStars: number;
  nextScore: number;
  earnedCoins: number;
  earnedStars: number;
  earnedScore: number;
  nextMaxIrradiationOutput: number;
  nextMatchCount: number;
  nextNightTurnCount: number;
  nextNightRescued: number;
  nextNightCoinsEarned: number;
  rescuedThisTurn: number;
  rescuedGroupCount: number;
  actualRescuedBoats: number;
  rescuedGroups: number;
  rescuedCargoCount: number;
  cargoChoices: OpticalPartId[];
  nextCargoSeqInAttempt: number;
  pendingCargoCount: number;
  pendingBoatAdvance: boolean;
  phase: 'CARGO_CHOICE' | 'ADVANCE_PENDING';
}

/**
 * Step ① of split turn resolution (`照射確定`):
 * - Evaluates optics and boat light allocation.
 * - Deducts spent nudge springs & applies match/multi-rescue spring recovery.
 * - Grows Ember parts and clears Seagulls hit by >= 3 incoming light.
 * - Marks rescued boats as RESCUED immediately and grants Coins, Stars, Score,
 *   and per-night stats.
 * - Leaves ALL unrescued drifting boats at their EXACT pre-advance `grace`
 *   (boats do NOT advance yet!).
 * - If Cargo Ship(s) were rescued, draws Cargo #1's 3 candidates ONCE and sets
 *   `phase = 'CARGO_CHOICE'`, `pendingBoatAdvance = true`.
 */
export function commitShineIrradiation(
  input: ShineCommitInput,
): ShineCommitResult {
  const solution = solveOptics(
    input.reels,
    input.positions,
    input.wickLevel,
    input.flippedSlotIds,
  );
  const allocation = allocateLightToBoats(input.boats, solution.laneOutputs);

  const rescuedBoats: TurnResolutionResult['rescuedBoats'] = [];
  const updatedBoats: ShineCommittedBoat[] = [];
  const remainingDriftingBoats: TurnResolutionBoatInput[] = [];
  let actualRescuedBoats = 0;
  let nextLinerStatus: LinerStatus = input.linerStatus;

  for (const boat of input.boats) {
    const alloc = allocation.byBoat[boat.uid];
    if (!alloc) continue;

    if (boat.kind === 'liner') {
      const laneFallback = boat.laneRemaining ?? boat.linerLights;
      const laneAfter = alloc.laneRemainingAfter ?? [
        laneFallback?.[0] ?? OCEAN_LINER_LANE_REQ,
        laneFallback?.[1] ?? OCEAN_LINER_LANE_REQ,
        laneFallback?.[2] ?? OCEAN_LINER_LANE_REQ,
      ];
      const allThreeLit =
        laneAfter[0] === 0 && laneAfter[1] === 0 && laneAfter[2] === 0;

      
      if (allThreeLit || alloc.willRescue) {
        nextLinerStatus = 'rescued';
        actualRescuedBoats += 1;
        rescuedBoats.push({
          uid: boat.uid,
          id: boat.id,
          kind: boat.kind,
          name: boat.name,
          reqLight: boat.reqLight,
          coinReward: 0,
        });
        updatedBoats.push({
          ...boat,
          status: 'RESCUED',
          remainingLight: 0,
          deliveredLight: boat.reqLight,
          laneRemaining: [0, 0, 0],
          linerLights: [0, 0, 0],
        });
      } else {
        const nextDelivered = Math.max(
          0,
          boat.reqLight - alloc.remainingAfter,
        );
        const nextLaneRem = [...laneAfter] as [number, number, number];
        const driftingCopy: TurnResolutionBoatInput = {
          ...boat,
          grace: boat.grace,
          remainingLight: alloc.remainingAfter,
          deliveredLight: nextDelivered,
          laneRemaining: nextLaneRem,
          linerLights: [...nextLaneRem] as [number, number, number],
        };
        updatedBoats.push({...driftingCopy, status: 'DRIFTING'});
        remainingDriftingBoats.push(driftingCopy);
      }
      continue;
    }

    if (boat.kind === 'twin') {
      const twinAfter: [number, number] = [
        ...(alloc.twinRemainingAfter ?? boat.twinLights ?? [0, 0]),
      ] as [number, number];
      const bothLit = twinAfter[0] === 0 && twinAfter[1] === 0;
      if (bothLit || alloc.willRescue) {
        actualRescuedBoats += 1;
        const coinReward = getBoatCoinReward(boat.kind);
        rescuedBoats.push({
          uid: boat.uid,
          id: boat.id,
          kind: boat.kind,
          name: boat.name,
          reqLight: boat.reqLight,
          coinReward,
        });
        updatedBoats.push({
          ...boat,
          status: 'RESCUED',
          remainingLight: 0,
          deliveredLight: boat.reqLight,
          twinLights: [0, 0],
        });
      } else {
        const nextRem = twinAfter[0] + twinAfter[1];
        const nextDelivered = Math.max(0, boat.reqLight - nextRem);
        const driftingCopy: TurnResolutionBoatInput = {
          ...boat,
          grace: boat.grace,
          remainingLight: nextRem,
          deliveredLight: nextDelivered,
          twinLights: twinAfter,
        };
        updatedBoats.push({...driftingCopy, status: 'DRIFTING'});
        remainingDriftingBoats.push(driftingCopy);
      }
      continue;
    }

    if (boat.kind === 'convoy') {
      actualRescuedBoats += alloc.convoyRescuedCount ?? 0;
      if (alloc.willRescue) {
        const coinReward = getBoatCoinReward('convoy');
        rescuedBoats.push({
          uid: boat.uid,
          id: boat.id,
          kind: boat.kind,
          name: boat.name,
          reqLight: boat.reqLight,
          coinReward,
        });
        updatedBoats.push({
          ...boat,
          status: 'RESCUED',
          remainingLight: 0,
          deliveredLight: boat.reqLight,
        });
      } else {
        const nextDelivered = Math.max(0, boat.reqLight - alloc.remainingAfter);
        const driftingCopy: TurnResolutionBoatInput = {
          ...boat,
          grace: boat.grace,
          remainingLight: alloc.remainingAfter,
          deliveredLight: nextDelivered,
        };
        updatedBoats.push({...driftingCopy, status: 'DRIFTING'});
        remainingDriftingBoats.push(driftingCopy);
      }
      continue;
    }

    if (alloc.willRescue) {
      actualRescuedBoats += 1;
      const coinReward = getBoatCoinReward(boat.kind);
      rescuedBoats.push({
        uid: boat.uid,
        id: boat.id,
        kind: boat.kind,
        name: boat.name,
        reqLight: boat.reqLight,
        coinReward,
      });
      updatedBoats.push({
        ...boat,
        status: 'RESCUED',
        remainingLight: 0,
        deliveredLight: boat.reqLight,
      });
    } else {
      const nextDelivered = Math.max(0, boat.reqLight - alloc.remainingAfter);
      const driftingCopy: TurnResolutionBoatInput = {
        ...boat,
        grace: boat.grace,
        remainingLight: alloc.remainingAfter,
        deliveredLight: nextDelivered,
      };
      updatedBoats.push({...driftingCopy, status: 'DRIFTING'});
      remainingDriftingBoats.push(driftingCopy);
    }
  }

  const baseRescueScore = input.baseRescueScore ?? 120;
  const simultaneousBonusScore = input.simultaneousBonusScore ?? 150;
  let earnedScore = 0;
  let earnedCoins = 0;
  let rescuedCargoCount = 0;
  for (const rb of rescuedBoats) {
    earnedScore += baseRescueScore + rb.reqLight * 20;
    earnedCoins += rb.coinReward;
    if (rb.kind === 'merchant') {
      rescuedCargoCount += 1;
    }
  }
  if (rescuedBoats.length >= 2) {
    earnedScore += simultaneousBonusScore * (rescuedBoats.length - 1);
  }

  const earnedStars = allocation.earnedStars;
  const adjustCost = calcPlannedAdjustSpringCost(
    input.reels,
    input.positions,
    input.nudgeOffsets ?? [],
    input.flippedSlotIds,
  );
  const spentNudgeSprings = adjustCost.nudgeCost;
  const spentFlipSprings = adjustCost.flipCost;
  const spentSprings = adjustCost.totalCost;
  const springBonuses = calcIrradiationSpringBonuses(
    solution.matchedRows.length,
    rescuedBoats.length,
  );
  const springsAfterSpend = Math.max(0, input.springs - spentSprings);
  const nextSprings = Math.min(
    input.springsMax,
    springsAfterSpend + springBonuses.totalBonus,
  );

  // Clone reels and apply Ember growth & Seagull clearing based on committed solution
  const nextReels = input.reels.map((ring) => ring.map(cloneReelSlot));
  const emberGrowths: EmberGrowthRecord[] = [];
  const clearedSeagulls: SeagullClearRecord[] = [];

  for (let col = 0; col < nextReels.length; col++) {
    for (let row = 0; row < NUM_ROWS; row++) {
      const slotIdx = wrapSlot(input.positions[col] ?? 0, nextReels[col].length);
      const actualIdx = wrapSlot(slotIdx + row, nextReels[col].length);
      const slot = nextReels[col][actualIdx];
      const incomingP = solution.cellInputs[col]?.[row] ?? 0;

      if (getSlotPartType(slot) === 'ember' && !getSlotHasSeagull(slot)) {
        const curVal = getSlotEmberValue(slot);
        if (curVal < MAX_EMBER_VALUE && incomingP >= curVal) {
          const nextVal = Math.min(MAX_EMBER_VALUE, curVal + 1);
          nextReels[col][actualIdx] = createReelSlot('ember', nextVal);
          emberGrowths.push({col, row, from: curVal, to: nextVal});
        }
      }

      if (getSlotHasSeagull(slot) && incomingP >= 3) {
        nextReels[col][actualIdx] = setSlotHasSeagull(
          nextReels[col][actualIdx],
          false,
        );
        clearedSeagulls.push({col, row});
      }
    }
  }

  const totalShineOutput =
    (solution.laneOutputs[0] ?? 0) +
    (solution.laneOutputs[1] ?? 0) +
    (solution.laneOutputs[2] ?? 0);
  const nextMaxIrradiationOutput = Math.max(
    input.maxIrradiationOutput,
    totalShineOutput,
  );
  const nextMatchCount =
    input.matchCount + (solution.matchedRows.length >= 1 ? 1 : 0);

  let cargoChoices: OpticalPartId[] = [];
  let nextCargoSeqInAttempt = input.cargoSeqInAttempt;
  if (rescuedCargoCount > 0) {
    const cargoSeq = input.cargoSeqInAttempt;
    const cargoStream = createShopRngStream(
      input.runSeed,
      input.nightNumber,
      500 + input.nightRetryCount * 40 + cargoSeq,
    );
    cargoChoices = drawCargoOffer(
      input.nightNumber,
      cargoStream,
      cargoSeq,
    );
    nextCargoSeqInAttempt += 1;
  }

  return {
    solution,
    allocation,
    nextReels,
    emberGrowths,
    clearedSeagulls,
    spentNudgeSprings,
    spentFlipSprings,
    spentSprings,
    springBonuses,
    nextSprings,
    rescuedBoats,
    updatedBoats,
    remainingDriftingBoats,
    nextLinerStatus,
    nextCoins: input.coins + earnedCoins,
    nextStars: input.stars + earnedStars,
    nextScore: input.score + earnedScore,
    earnedCoins,
    earnedStars,
    earnedScore,
    nextMaxIrradiationOutput,
    nextMatchCount,
    nextNightTurnCount: input.nightTurnCount + 1,
    nextNightRescued: input.nightRescued + actualRescuedBoats,
    nextNightCoinsEarned: input.nightCoinsEarned + earnedCoins,
    rescuedThisTurn: actualRescuedBoats,
    rescuedGroupCount: rescuedBoats.length,
    actualRescuedBoats,
    rescuedGroups: rescuedBoats.length,
    rescuedCargoCount,
    cargoChoices,
    nextCargoSeqInAttempt,
    pendingCargoCount: rescuedCargoCount,
    pendingBoatAdvance: true,
    phase: rescuedCargoCount > 0 ? 'CARGO_CHOICE' : 'ADVANCE_PENDING',
  };
}

export interface CargoCommitInput {
  nightNumber: number;
  reels: readonly ReelRing[];
  coins: number;
  runSeed: number;
  nightRetryCount: number;
  cargoSeqInAttempt: number;
  pendingCargoCount: number;
  cargoChoices: readonly OpticalPartId[];
  pendingBoatAdvance: boolean;
  selection:
    | {action: 'skip'}
    | {
        action: 'install';
        offerIndex: number;
        targetCol: number;
        targetSlotIdx: number;
      };
}

export interface CargoCommitResult {
  accepted: boolean;
  reason?: PlacementBlockReason | 'invalid_offer';
  evaluation?: PartPlacementEvaluation;
  reels: ReelRing[];
  pendingCargoCount: number;
  cargoChoices: OpticalPartId[];
  cargoSeqInAttempt: number;
  pendingBoatAdvance: boolean;
  shouldAdvanceBoats: boolean;
  phase: 'CARGO_CHOICE' | 'ADVANCE_PENDING';
}

/**
 * Step ② of split turn resolution (`積み荷処理`, sequential for each rescued Cargo Ship):
 * - Validates and applies the selected part (0 Coins, subject to 4-per-reel cap & max tier)
 *   or skips without modifying reels.
 * - If invalid slot is tapped, keeps modal open (`accepted: false`) without advancing queue.
 * - Decrements `pendingCargoCount`; if more cargo ships remain, draws next 3 candidates once
 *   and increments `cargoSeqInAttempt`.
 * - If `pendingCargoCount === 0`, returns `shouldAdvanceBoats: true` so caller runs Step ③
 *   (`advanceBoatsAndCheckNightEnd`, which checks `pendingBoatAdvance`).
 */
export function commitCargoSelection(
  input: CargoCommitInput,
): CargoCommitResult {
  let nextReels = input.reels.map((ring) => ring.map(cloneReelSlot));

  if (input.selection.action === 'install') {
    const chosenPart = input.cargoChoices[input.selection.offerIndex];
    if (!chosenPart) {
      return {
        accepted: false,
        reason: 'invalid_offer',
        reels: nextReels,
        pendingCargoCount: input.pendingCargoCount,
        cargoChoices: [...input.cargoChoices],
        cargoSeqInAttempt: input.cargoSeqInAttempt,
        pendingBoatAdvance: input.pendingBoatAdvance,
        shouldAdvanceBoats: false,
        phase: 'CARGO_CHOICE',
      };
    }

    const evalRes = evaluatePartPlacement({
      source: 'cargo',
      partType: chosenPart,
      targetCol: input.selection.targetCol,
      targetSlotIdx: input.selection.targetSlotIdx,
      reels: nextReels,
      coins: input.coins,
    });

    if (!evalRes.canPlace) {
      return {
        accepted: false,
        reason: evalRes.reason,
        evaluation: evalRes,
        reels: nextReels,
        pendingCargoCount: input.pendingCargoCount,
        cargoChoices: [...input.cargoChoices],
        cargoSeqInAttempt: input.cargoSeqInAttempt,
        pendingBoatAdvance: input.pendingBoatAdvance,
        shouldAdvanceBoats: false,
        phase: 'CARGO_CHOICE',
      };
    }

    const applied = applyPartPlacement({
      source: 'cargo',
      partType: chosenPart,
      targetCol: input.selection.targetCol,
      targetSlotIdx: input.selection.targetSlotIdx,
      reels: nextReels,
      coins: input.coins,
    });
    if (!applied.applied) {
      return {
        accepted: false,
        reason: applied.evaluation.reason,
        evaluation: applied.evaluation,
        reels: nextReels,
        pendingCargoCount: input.pendingCargoCount,
        cargoChoices: [...input.cargoChoices],
        cargoSeqInAttempt: input.cargoSeqInAttempt,
        pendingBoatAdvance: input.pendingBoatAdvance,
        shouldAdvanceBoats: false,
        phase: 'CARGO_CHOICE',
      };
    }
    nextReels = applied.reels;
  }

  const nextPendingCargoCount = Math.max(0, input.pendingCargoCount - 1);
  if (nextPendingCargoCount > 0) {
    const cargoStream = createShopRngStream(
      input.runSeed,
      input.nightNumber,
      500 + input.nightRetryCount * 40 + input.cargoSeqInAttempt,
    );
    const nextChoices = drawCargoOffer(
      input.nightNumber,
      cargoStream,
      input.cargoSeqInAttempt,
    );
    return {
      accepted: true,
      reels: nextReels,
      pendingCargoCount: nextPendingCargoCount,
      cargoChoices: nextChoices,
      cargoSeqInAttempt: input.cargoSeqInAttempt + 1,
      pendingBoatAdvance: input.pendingBoatAdvance,
      shouldAdvanceBoats: false,
      phase: 'CARGO_CHOICE',
    };
  }

  return {
    accepted: true,
    reels: nextReels,
    pendingCargoCount: 0,
    cargoChoices: [],
    cargoSeqInAttempt: input.cargoSeqInAttempt,
    pendingBoatAdvance: input.pendingBoatAdvance,
    shouldAdvanceBoats: true,
    phase: 'ADVANCE_PENDING',
  };
}

export interface AdvanceBoatsInput {
  nightNumber: number;
  gameMode: GameMode;
  turnIndex: number;
  boats: readonly TurnResolutionBoatInput[];
  pendingSpawns: readonly ScheduledBoatSpawn[];
  linerStatus: LinerStatus;
  trust: number;
  coins: number;
  stars: number;
  score: number;
  springs: number;
  springsMax: number;
  springRecoveryCounter: number;
  reels: readonly ReelRing[];
  positions: readonly number[];
  seagullSpawnedTurns: readonly number[];
  runSeed: number;
  rngStreams: RunRngStreams;
  nightTurnCount: number;
  nightRescued: number;
  nightStranded: number;
  nightStrandedBoats?: number;
  nightCoinsEarned: number;
  totalRescued: number;
  totalStranded: number;
  totalStrandedBoats?: number;
  maxIrradiationOutput: number;
  matchCount: number;
  totalRetryCount: number;
  pendingBoatAdvance: boolean;
  legacyPostCargoPhase?: LegacyPostCargoPhase;
  nightRecords?: Partial<Record<number, NightRecord | null>>;
  completedChapters?: number[];
}

export interface AdvanceBoatsResult {
  outcome: 'NEXT_TURN' | 'DAWN_WORKSHOP' | 'VICTORY' | 'GAME_OVER';
  status: 'PLAYING' | 'GAME_OVER' | 'VICTORY';
  failReason: 'liner_timeout' | 'trust_zero' | null;
  linerTimedOut: boolean;
  trustDepleted: boolean;
  nextTrust: number;
  nextLinerStatus: LinerStatus;
  survivingBoats: TurnResolutionBoatInput[];
  wreckedBoats: Array<{
    uid: string;
    id: string;
    kind: BoatKind;
    name: string;
    isLiner: boolean;
    grace: number;
    strandedBoatCount: number;
  }>;
  nextTurnIndex: number;
  dueSpawnsResolved: Array<ScheduledBoatSpawn & {lane: 0 | 1 | 2}>;
  remainingPendingSpawns: ScheduledBoatSpawn[];
  nextReels: ReelRing[];
  nextSeagullSpawnedTurns: number[];
  seagullSpawnedCount: number;
  nextSprings: number;
  nextSpringRecoveryCounter: number;
  nextCoins: number;
  clearCoins: number;
  nextScore: number;
  nextNightStranded: number;
  nextTotalStranded: number;
  nextNightStrandedBoats: number;
  nextTotalStrandedBoats: number;
  nextNightCoinsEarned: number;
  nextNightRecords: Partial<Record<number, NightRecord | null>>;
  nextCompletedChapters: number[];
  shopItems: ShopItem[];
  nextNight: number;
  rngStreams: RunRngStreams;
  pendingBoatAdvance: false;
  legacyPostCargoPhase: null;
}

/**
 * Step ③ of split turn resolution (`残った舟の前進・座礁・勝敗判定`):
 * - Runs directly after `commitShineIrradiation` when `rescuedCargoCount === 0`,
 *   OR immediately after the last Cargo Ship choice completes.
 * - Advances unrescued boats ONLY when `pendingBoatAdvance === true`
 *   (legacy migrated v1 saves in CARGO_CHOICE have `pendingBoatAdvance: false`,
 *   preventing double boat movement!).
 * - Evaluates strandings, Trust loss, Liner timeout defeat, Night Clear (Dawn
 *   Workshop with `3 + trust` bonus coins or Night 5 Victory + `nightRecords`),
 *   or Next Turn boat/seagull spawns & spring recovery.
 */
export function advanceBoatsAndCheckNightEnd(
  input: AdvanceBoatsInput,
): AdvanceBoatsResult {
  const rngStreams = cloneRngStreams(input.rngStreams);
  let nextReels = input.reels.map((ring) => ring.map(cloneReelSlot));
  const nextNightRecords: Partial<Record<number, NightRecord | null>> = {
    ...(input.nightRecords ?? {}),
  };
  let nextCompletedChapters = sanitizeCompletedChapters(
    input.completedChapters,
  );

  let nextTrust = Math.max(0, Math.trunc(input.trust));
  let linerTimedOut = false;
  let trustDepleted = nextTrust <= 0;
  const wreckedBoats: AdvanceBoatsResult['wreckedBoats'] = [];
  const survivingBoats: TurnResolutionBoatInput[] = [];
  let nextNightStranded = input.nightStranded;
  let nextTotalStranded = input.totalStranded;
  let nextNightStrandedBoats = input.nightStrandedBoats ?? input.nightStranded;
  let nextTotalStrandedBoats = input.totalStrandedBoats ?? input.totalStranded;

  if (input.pendingBoatAdvance) {
    for (const boat of input.boats) {
      const step =
        boat.kind === 'liner' ? 0.5 : (boat.speed ?? getBoatSpeed(boat.kind));
      const nextGrace = advanceBoatGrace(boat.grace, step);
      const stranded = nextGrace <= 0;

      if (stranded) {
        if (boat.kind === 'liner') {
          linerTimedOut = true;
          nextTrust = 0;
          trustDepleted = true;
          nextNightStranded += 1;
          nextTotalStranded += 1;
          nextNightStrandedBoats += 1;
          nextTotalStrandedBoats += 1;
          wreckedBoats.push({
            uid: boat.uid,
            id: boat.id,
            kind: boat.kind,
            name: boat.name,
            isLiner: true,
            grace: nextGrace,
            strandedBoatCount: 1,
          });
        } else {
          const strandedBoatCount =
            boat.kind === 'convoy'
              ? getConvoyRemainingBoats(
                  boat.remainingLight,
                  boat.convoyUnitLight ?? boat.reqLight,
                )
              : 1;
          wreckedBoats.push({
            uid: boat.uid,
            id: boat.id,
            kind: boat.kind,
            name: boat.name,
            isLiner: false,
            grace: nextGrace,
            strandedBoatCount,
          });
          nextTrust = Math.max(0, nextTrust - 1);
          nextNightStranded += 1;
          nextTotalStranded += 1;
          nextNightStrandedBoats += strandedBoatCount;
          nextTotalStrandedBoats += strandedBoatCount;
          if (nextTrust === 0) {
            trustDepleted = true;
          }
        }
      } else {
        survivingBoats.push({
          ...boat,
          grace: nextGrace,
        });
      }
    }
  } else {
    for (const boat of input.boats) {
      survivingBoats.push({...boat});
    }
  }

  const isDefeat = linerTimedOut || trustDepleted;
  const failReason: AdvanceBoatsResult['failReason'] = linerTimedOut
    ? 'liner_timeout'
    : trustDepleted
      ? 'trust_zero'
      : null;

  if (isDefeat) {
    return {
      outcome: 'GAME_OVER',
      status: 'GAME_OVER',
      failReason,
      linerTimedOut,
      trustDepleted,
      nextTrust,
      nextLinerStatus: input.linerStatus,
      survivingBoats,
      wreckedBoats,
      nextTurnIndex: input.turnIndex,
      dueSpawnsResolved: [],
      remainingPendingSpawns: input.pendingSpawns.map((sp) => ({...sp})),
      nextReels,
      nextSeagullSpawnedTurns: [...input.seagullSpawnedTurns],
      seagullSpawnedCount: 0,
      nextSprings: input.springs,
      nextSpringRecoveryCounter: input.springRecoveryCounter,
      nextCoins: input.coins,
      clearCoins: 0,
      nextScore: input.score,
      nextNightStranded,
      nextTotalStranded,
      nextNightStrandedBoats,
      nextTotalStrandedBoats,
      nextNightCoinsEarned: input.nightCoinsEarned,
      nextNightRecords,
      nextCompletedChapters,
      shopItems: [],
      nextNight: input.nightNumber,
      rngStreams,
      pendingBoatAdvance: false,
      legacyPostCargoPhase: null,
    };
  }

  const clearedByLegacy =
    !input.pendingBoatAdvance &&
    (input.legacyPostCargoPhase === 'DAWN_WORKSHOP' ||
      input.legacyPostCargoPhase === 'VICTORY');
  const clearedNaturally = canClearNight({
    nightNumber: input.nightNumber,
    linerStatus: input.linerStatus,
    trust: nextTrust,
    driftingBoatsCount: survivingBoats.length,
    pendingSpawnsCount: input.pendingSpawns.length,
  });

  if (clearedByLegacy || clearedNaturally) {
    nextReels = clearAllSeagulls(nextReels);
    const clearCoins = calcNightClearCoins(nextTrust);
    const nextCoins = input.coins + clearCoins;
    const nextNightCoinsEarned = input.nightCoinsEarned + clearCoins;
    const clearBonus = 200 * input.nightNumber;
    const nextScore = input.score + clearBonus;

    nextNightRecords[input.nightNumber] = {
      nightNumber: input.nightNumber,
      rescued: input.nightRescued,
      stranded: nextNightStranded,
      strandedBoats: nextNightStrandedBoats,
      turns: input.nightTurnCount,
      coinReward: nextNightCoinsEarned,
    };

    if (isChapterFinalNight(input.nightNumber)) {
      nextCompletedChapters = markChapterCompleted(
        nextCompletedChapters,
        getChapterForNight(input.nightNumber),
      );
    }

    const isVictory =
      shouldClearIntoVictory(input.nightNumber) ||
      (input.legacyPostCargoPhase === 'VICTORY' &&
        shouldClearIntoVictory(input.nightNumber));

    if (isVictory) {
      return {
        outcome: 'VICTORY',
        status: 'VICTORY',
        failReason: null,
        linerTimedOut: false,
        trustDepleted: false,
        nextTrust,
        nextLinerStatus: input.linerStatus,
        survivingBoats: [],
        wreckedBoats,
        nextTurnIndex: input.turnIndex,
        dueSpawnsResolved: [],
        remainingPendingSpawns: [],
        nextReels,
        nextSeagullSpawnedTurns: [],
        seagullSpawnedCount: 0,
        nextSprings: input.springs,
        nextSpringRecoveryCounter: input.springRecoveryCounter,
        nextCoins,
        clearCoins,
        nextScore,
        nextNightStranded,
        nextTotalStranded,
        nextNightStrandedBoats,
        nextTotalStrandedBoats,
        nextNightCoinsEarned,
        nextNightRecords,
        nextCompletedChapters,
        shopItems: [],
        nextNight: input.nightNumber,
        rngStreams,
        pendingBoatAdvance: false,
        legacyPostCargoPhase: null,
      };
    }

    const nextNight = input.nightNumber + 1;
    rngStreams.shop = createShopRngStream(input.runSeed, input.nightNumber, 0);
    const shopItems = drawShopItems(input.nightNumber, rngStreams.shop, 0);

    return {
      outcome: 'DAWN_WORKSHOP',
      status: 'PLAYING',
      failReason: null,
      linerTimedOut: false,
      trustDepleted: false,
      nextTrust,
      nextLinerStatus: input.linerStatus,
      survivingBoats: [],
      wreckedBoats,
      nextTurnIndex: input.turnIndex,
      dueSpawnsResolved: [],
      remainingPendingSpawns: [],
      nextReels,
      nextSeagullSpawnedTurns: [],
      seagullSpawnedCount: 0,
      nextSprings: input.springs,
      nextSpringRecoveryCounter: 0,
      nextCoins,
      clearCoins,
      nextScore,
      nextNightStranded,
      nextTotalStranded,
      nextNightStrandedBoats,
      nextTotalStrandedBoats,
      nextNightCoinsEarned,
      nextNightRecords,
      nextCompletedChapters,
      shopItems,
      nextNight,
      rngStreams,
      pendingBoatAdvance: false,
      legacyPostCargoPhase: null,
    };
  }

  // Otherwise: advance turnIndex, spawn due boats & seagulls, recover springs
  const nextTurnIndex = input.turnIndex + 1;
  let nextLinerStatus: LinerStatus = input.linerStatus;
  const dueSpawns: ScheduledBoatSpawn[] = [];
  const remainingPendingSpawns: ScheduledBoatSpawn[] = [];

  for (const sp of input.pendingSpawns) {
    if (sp.kind === 'liner' && nextLinerStatus !== 'before_spawn') {
      continue;
    }
    if (sp.spawnTurnIndex <= nextTurnIndex) {
      if (
        sp.kind === 'liner' &&
        (nextLinerStatus !== 'before_spawn' ||
          survivingBoats.some((b) => b.kind === 'liner'))
      ) {
        continue;
      }
      dueSpawns.push(sp);
    } else {
      remainingPendingSpawns.push(sp);
    }
  }

  const dueSpawnsResolved = spawnBoatsForTurn({
    dueSpawns,
    laneStream: rngStreams.lane,
  });
  for (const sp of dueSpawnsResolved) {
    if (sp.kind === 'liner') {
      nextLinerStatus = 'active';
    }
  }
  const filteredRemainingPending =
    nextLinerStatus !== 'before_spawn'
      ? remainingPendingSpawns.filter((sp) => sp.kind !== 'liner')
      : remainingPendingSpawns;

  // Spawn seagulls for nextTurnIndex
  const nextSeagullSpawnedTurns = [...input.seagullSpawnedTurns];
  const gullTargetCount = getSeagullSpawnCountForTurn(
    input.nightNumber,
    nextTurnIndex,
  );
  let seagullSpawnedCount = 0;
  if (gullTargetCount > 0 && !nextSeagullSpawnedTurns.includes(nextTurnIndex)) {
    nextSeagullSpawnedTurns.push(nextTurnIndex);
    const gullSpawnRes = spawnSeagullsWithRng({
      reels: nextReels,
      positions: input.positions,
      count: gullTargetCount,
      gullStream: rngStreams.gull,
    });
    nextReels = gullSpawnRes.reels;
    seagullSpawnedCount = gullSpawnRes.spawnedCount;
  }

  const recovered = applyTurnEndSpringRecovery(
    input.springs,
    input.springsMax,
    input.springRecoveryCounter,
  );

  return {
    outcome: 'NEXT_TURN',
    status: 'PLAYING',
    failReason: null,
    linerTimedOut: false,
    trustDepleted: false,
    nextTrust,
    nextLinerStatus,
    survivingBoats,
    wreckedBoats,
    nextTurnIndex,
    dueSpawnsResolved,
    remainingPendingSpawns: filteredRemainingPending,
    nextReels,
    nextSeagullSpawnedTurns,
    seagullSpawnedCount,
    nextSprings: recovered.springs,
    nextSpringRecoveryCounter: recovered.springRecoveryCounter,
    nextCoins: input.coins,
    clearCoins: 0,
    nextScore: input.score,
    nextNightStranded,
    nextTotalStranded,
    nextNightStrandedBoats,
    nextTotalStrandedBoats,
    nextNightCoinsEarned: input.nightCoinsEarned,
    nextNightRecords,
    nextCompletedChapters,
    shopItems: [],
    nextNight: input.nightNumber,
    rngStreams,
    pendingBoatAdvance: false,
    legacyPostCargoPhase: null,
  };
}

export type SaveBackupWriter =
  | ((rawJson: string) => void)
  | {
      hasBackup?: () => boolean;
      writeBackup: (rawJson: string) => void;
    };

export interface MigratedSavePayload extends Record<string, unknown> {
  v: number;
  saveVersion: number;
  status: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY';
  phase?: 'title' | 'night' | 'workshop' | 'cargo' | 'defeat' | 'victory';
  nightNumber: number;
  level: number;
  pendingBoatAdvance: boolean;
  legacyPostCargoPhase: LegacyPostCargoPhase;
  nightTurnCount: number;
  nightRescued: number;
  nightStranded: number;
  nightCoinsEarned: number;
  nightRecords: Partial<Record<number, NightRecord | null>>;
  completedChapters: number[];
}

function sanitizeNightRecordEntry(raw: unknown): NightRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<NightRecord>;
  if (
    typeof r.nightNumber !== 'number' ||
    !Number.isFinite(r.nightNumber) ||
    typeof r.rescued !== 'number' ||
    !Number.isFinite(r.rescued) ||
    typeof r.stranded !== 'number' ||
    !Number.isFinite(r.stranded) ||
    typeof r.turns !== 'number' ||
    !Number.isFinite(r.turns) ||
    typeof r.coinReward !== 'number' ||
    !Number.isFinite(r.coinReward)
  ) {
    return null;
  }
  return {
    nightNumber: Math.max(1, Math.trunc(r.nightNumber)),
    rescued: Math.max(0, Math.trunc(r.rescued)),
    stranded: Math.max(0, Math.trunc(r.stranded)),
    ...(typeof r.strandedBoats === 'number' && Number.isFinite(r.strandedBoats)
      ? {strandedBoats: Math.max(0, Math.trunc(r.strandedBoats))}
      : {}),
    turns: Math.max(0, Math.trunc(r.turns)),
    coinReward: Math.max(0, Math.trunc(r.coinReward)),
  };
}

export interface ResolvedWorkshopState {
  isWorkshop: boolean;
  workshopMode: WorkshopMode;
  workshopClearedNight: number;
  workshopTargetNight: number;
  nightNumber: number;
}

/**
 * Resolves the current run's Workshop cleared/target night strictly from
 * THIS run's saved state (Priority 1: explicit `workshopTargetNight` /
 * `workshopClearedNight`; Priority 2: current run's `workshopMode`,
 * `preNightSnapshot`, shop item IDs, `nightRecords`, and `nightNumber`/`level`).
 * NEVER advances unplayed nights based on cumulative `completedChapters`.
 */
export function resolveWorkshopStateFromSave(
  raw: Record<string, unknown>,
): ResolvedWorkshopState {
  const rawPhaseStr = typeof raw.phase === 'string' ? raw.phase : '';
  const rawTurnPhaseStr =
    typeof raw.turnPhase === 'string' ? raw.turnPhase : '';
  const isWorkshop =
    rawTurnPhaseStr === 'WORKSHOP' ||
    rawPhaseStr === 'workshop' ||
    rawPhaseStr === 'DAWN_WORKSHOP' ||
    rawPhaseStr === 'RETRY_WORKSHOP';

  const rawNightVal =
    typeof raw.nightNumber === 'number' && Number.isFinite(raw.nightNumber)
      ? raw.nightNumber
      : typeof raw.level === 'number' && Number.isFinite(raw.level)
        ? raw.level
        : 1;
  const clampedRawNight = Math.max(1, Math.trunc(rawNightVal));

  const workshopMode: WorkshopMode =
    raw.workshopMode === 'retry' || rawPhaseStr === 'RETRY_WORKSHOP'
      ? 'retry'
      : 'dawn';

  const hasExplicitTarget =
    typeof raw.workshopTargetNight === 'number' &&
    Number.isFinite(raw.workshopTargetNight) &&
    raw.workshopTargetNight >= 1;
  const hasExplicitCleared =
    typeof raw.workshopClearedNight === 'number' &&
    Number.isFinite(raw.workshopClearedNight) &&
    raw.workshopClearedNight >= 0;

  if (!isWorkshop) {
    const nightNumber = Math.min(PLAYABLE_FINAL_NIGHT, clampedRawNight);
    const workshopTargetNight = hasExplicitTarget
      ? Math.min(
          PLAYABLE_FINAL_NIGHT + 1,
          Math.max(1, Math.trunc(raw.workshopTargetNight as number)),
        )
      : nightNumber;
    const workshopClearedNight = hasExplicitCleared
      ? Math.min(
          PLAYABLE_FINAL_NIGHT,
          Math.max(0, Math.trunc(raw.workshopClearedNight as number)),
        )
      : Math.max(0, nightNumber - 1);
    return {
      isWorkshop: false,
      workshopMode,
      workshopClearedNight,
      workshopTargetNight,
      nightNumber,
    };
  }

  if (workshopMode === 'retry') {
    const workshopTargetNight = Math.min(
      PLAYABLE_FINAL_NIGHT,
      Math.max(
        1,
        hasExplicitTarget
          ? Math.trunc(raw.workshopTargetNight as number)
          : clampedRawNight,
      ),
    );
    const workshopClearedNight = hasExplicitCleared
      ? Math.min(
          PLAYABLE_FINAL_NIGHT,
          Math.max(0, Math.trunc(raw.workshopClearedNight as number)),
        )
      : Math.max(0, workshopTargetNight - 1);
    return {
      isWorkshop: true,
      workshopMode: 'retry',
      workshopClearedNight,
      workshopTargetNight,
      nightNumber: workshopTargetNight,
    };
  }

  // Priority 1 (Dawn Workshop): use saved workshopTargetNight & workshopClearedNight verbatim
  if (hasExplicitTarget || hasExplicitCleared) {
    const workshopTargetNight = hasExplicitTarget
      ? Math.min(
          PLAYABLE_FINAL_NIGHT + 1,
          Math.max(1, Math.trunc(raw.workshopTargetNight as number)),
        )
      : Math.min(
          PLAYABLE_FINAL_NIGHT + 1,
          Math.max(1, Math.trunc(raw.workshopClearedNight as number) + 1),
        );
    const workshopClearedNight = hasExplicitCleared
      ? Math.min(
          PLAYABLE_FINAL_NIGHT,
          Math.max(0, Math.trunc(raw.workshopClearedNight as number)),
        )
      : Math.max(0, workshopTargetNight - 1);
    return {
      isWorkshop: true,
      workshopMode: 'dawn',
      workshopClearedNight,
      workshopTargetNight,
      nightNumber: workshopTargetNight,
    };
  }

  // Priority 2 (Legacy Dawn Workshop saves missing workshopTargetNight & workshopClearedNight):
  // Infer strictly from THIS run's workshop snapshot, shop item IDs, nightRecords, and nightNumber.
  const preSnap =
    raw.preNightSnapshot && typeof raw.preNightSnapshot === 'object'
      ? (raw.preNightSnapshot as {
          night?: unknown;
          workshopClearedNight?: unknown;
        })
      : null;

  if (
    preSnap &&
    typeof preSnap.workshopClearedNight === 'number' &&
    Number.isFinite(preSnap.workshopClearedNight) &&
    preSnap.workshopClearedNight >= 1
  ) {
    const cleared = Math.min(
      PLAYABLE_FINAL_NIGHT,
      Math.trunc(preSnap.workshopClearedNight),
    );
    const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, cleared + 1);
    return {
      isWorkshop: true,
      workshopMode: 'dawn',
      workshopClearedNight: cleared,
      workshopTargetNight: target,
      nightNumber: target,
    };
  }

  const rawShopList = Array.isArray(raw.workshopShopItems)
    ? raw.workshopShopItems
    : Array.isArray(raw.shopItems)
      ? raw.shopItems
      : null;
  if (rawShopList) {
    for (const entry of rawShopList) {
      const id =
        entry && typeof entry === 'object'
          ? (entry as {id?: unknown}).id
          : null;
      if (typeof id === 'string') {
        const match = /^shop_n(\d+)_g/.exec(id);
        if (match) {
          const cleared = Math.min(
            PLAYABLE_FINAL_NIGHT,
            Math.max(1, Math.trunc(Number(match[1]))),
          );
          const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, cleared + 1);
          return {
            isWorkshop: true,
            workshopMode: 'dawn',
            workshopClearedNight: cleared,
            workshopTargetNight: target,
            nightNumber: target,
          };
        }
      }
    }
  }

  if (raw.nightRecords && typeof raw.nightRecords === 'object') {
    let highestRecorded = 0;
    for (const [k, val] of Object.entries(
      raw.nightRecords as Record<string, unknown>,
    )) {
      const n = Number(k);
      if (
        Number.isInteger(n) &&
        n >= 1 &&
        sanitizeNightRecordEntry(val) !== null &&
        n > highestRecorded
      ) {
        highestRecorded = n;
      }
    }
    if (highestRecorded > 0) {
      if (highestRecorded >= clampedRawNight) {
        const cleared = Math.min(PLAYABLE_FINAL_NIGHT, highestRecorded);
        const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, cleared + 1);
        return {
          isWorkshop: true,
          workshopMode: 'dawn',
          workshopClearedNight: cleared,
          workshopTargetNight: target,
          nightNumber: target,
        };
      }
      if (highestRecorded === clampedRawNight - 1) {
        const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, clampedRawNight);
        return {
          isWorkshop: true,
          workshopMode: 'dawn',
          workshopClearedNight: highestRecorded,
          workshopTargetNight: target,
          nightNumber: target,
        };
      }
    }
  }

  if (
    preSnap &&
    typeof preSnap.night === 'number' &&
    Number.isFinite(preSnap.night) &&
    Math.trunc(preSnap.night) === clampedRawNight + 1
  ) {
    const cleared = Math.min(PLAYABLE_FINAL_NIGHT, clampedRawNight);
    const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, Math.trunc(preSnap.night));
    return {
      isWorkshop: true,
      workshopMode: 'dawn',
      workshopClearedNight: cleared,
      workshopTargetNight: target,
      nightNumber: target,
    };
  }

  const target = Math.min(PLAYABLE_FINAL_NIGHT + 1, clampedRawNight);
  const cleared = Math.max(0, target - 1);
  return {
    isWorkshop: true,
    workshopMode: 'dawn',
    workshopClearedNight: cleared,
    workshopTargetNight: target,
    nightNumber: target,
  };
}

/**
 * Pure save payload migrator (`saveVersion = 1 -> 2`).
 * - If already `saveVersion === 2`: returns payload as-is WITHOUT touching
 *   `tsukikage_save_legacy_backup_v1` and WITHOUT re-migrating!
 * - If legacy (`!saveVersion || saveVersion < 2`):
 *   1) Backs up exact original raw JSON string ONCE via `backupWriter` (or
 *      `localStorage[LEGACY_SAVE_BACKUP_KEY]` if not already present).
 *   2) Preserves all existing state (reels including 4 reels & emberValue,
 *      coins, stars, score, trust, shopItems/workshopShopItems with sold flags,
 *      workshopEntrySnapshot, preNightSnapshot, defeat/retry state, gameMode,
 *      and runSeed/rngStreams via `hydrateLegacyRunRng`).
 *   3) If legacy save was mid-Cargo (`CARGO_CHOICE` / `CARGO_DELIVERED`), keeps
 *      existing cargoChoices, pendingCargoCount, reels, and already-moved boats,
 *      and sets `pendingBoatAdvance = false` + `legacyPostCargoPhase` so boats
 *      do NOT advance a second time when the cargo choice finishes!
 *   4) Leaves prior cleared nights in `nightRecords` as `null` (unrecorded)
 *      rather than fabricating fake numbers.
 */
export function migrateSavePayload(
  rawJsonOrObj: string | Record<string, unknown> | null | undefined,
  backupWriter?: SaveBackupWriter,
): MigratedSavePayload | null {
  if (!rawJsonOrObj) return null;

  let parsed: Record<string, unknown> | null = null;
  let rawString: string | null = null;
  if (typeof rawJsonOrObj === 'string') {
    rawString = rawJsonOrObj;
    try {
      const candidate = JSON.parse(rawJsonOrObj);
      if (!candidate || typeof candidate !== 'object' || Array.isArray(candidate)) {
        return null;
      }
      parsed = candidate as Record<string, unknown>;
    } catch {
      return null;
    }
  } else if (typeof rawJsonOrObj === 'object' && !Array.isArray(rawJsonOrObj)) {
    parsed = rawJsonOrObj;
  } else {
    return null;
  }

  // Already v2 -> return as-is without touching backup or re-migrating
  if (parsed.saveVersion === CURRENT_SAVE_VERSION) {
    return parsed as MigratedSavePayload;
  }

  // Legacy save (< 2): write raw backup ONCE
  const backupJson = rawString ?? JSON.stringify(parsed);
  if (typeof backupWriter === 'function') {
    backupWriter(backupJson);
  } else if (backupWriter && typeof backupWriter === 'object') {
    if (!(backupWriter.hasBackup?.())) {
      backupWriter.writeBackup(backupJson);
    }
  } else if (typeof window !== 'undefined' && window.localStorage) {
    try {
      if (window.localStorage.getItem(LEGACY_SAVE_BACKUP_KEY) === null) {
        window.localStorage.setItem(LEGACY_SAVE_BACKUP_KEY, backupJson);
      }
    } catch {
      // Ignore storage quota errors
    }
  }

  const rawPhaseStr = typeof parsed.phase === 'string' ? parsed.phase : '';
  const rawTurnPhaseStr =
    typeof parsed.turnPhase === 'string' ? parsed.turnPhase : '';

  const isDefeat =
    parsed.status === 'GAME_OVER' ||
    rawPhaseStr === 'defeat' ||
    rawPhaseStr === 'GAME_OVER';
  const isVictory =
    parsed.status === 'VICTORY' ||
    rawPhaseStr === 'victory' ||
    rawPhaseStr === 'VICTORY';
  const isCargo =
    rawTurnPhaseStr === 'CARGO_DELIVERED' ||
    rawPhaseStr === 'cargo' ||
    rawPhaseStr === 'CARGO_CHOICE';
  const resolvedWorkshop = resolveWorkshopStateFromSave(parsed);
  const isWorkshop = resolvedWorkshop.isWorkshop;
  const nightNumber = resolvedWorkshop.nightNumber;

  const normalizedStatus: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY' =
    isDefeat
      ? 'GAME_OVER'
      : isVictory
        ? 'VICTORY'
        : parsed.status === 'START' || rawPhaseStr === 'title'
          ? 'START'
          : 'PLAYING';

  const normalizedTurnPhase = isCargo
    ? 'CARGO_DELIVERED'
    : isWorkshop
      ? 'WORKSHOP'
      : rawTurnPhaseStr || 'READY_TO_SPIN';

  const normalizedPhase: MigratedSavePayload['phase'] = isDefeat
    ? 'defeat'
    : isVictory
      ? 'victory'
      : normalizedStatus === 'START'
        ? 'title'
        : isWorkshop
          ? 'workshop'
          : isCargo
            ? 'cargo'
            : 'night';

  const rngHydration = hydrateLegacyRunRng({
    runSeed: parsed.runSeed,
    rngStreams: parsed.rngStreams,
    nightNumber,
    nightRetryCount: parsed.nightRetryCount,
    cargoSeqInAttempt: parsed.cargoSeqInAttempt,
    turnPhase: normalizedTurnPhase,
    workshopMode: resolvedWorkshop.workshopMode,
    workshopClearedNight: resolvedWorkshop.workshopClearedNight,
    workshopTargetNight: resolvedWorkshop.workshopTargetNight,
  });

  // Preserve shopItems/workshopShopItems seamlessly
  const rawShop = Array.isArray(parsed.workshopShopItems)
    ? parsed.workshopShopItems
    : Array.isArray(parsed.shopItems)
      ? parsed.shopItems
      : undefined;

  // Preserve activeBoats/boats seamlessly
  const rawBoatsRaw = Array.isArray(parsed.activeBoats)
    ? parsed.activeBoats
    : Array.isArray(parsed.boats)
      ? parsed.boats
      : [];
  const rawPendingSpawnsRaw = Array.isArray(parsed.pendingSpawns)
    ? parsed.pendingSpawns
    : Array.isArray(parsed.queuedBoats)
      ? parsed.queuedBoats
      : [];
  const allowLinerInNight = nightHasOceanLiner(nightNumber);
  const rawBoats = allowLinerInNight
    ? rawBoatsRaw
    : rawBoatsRaw.filter(
        (b) =>
          (b as {kind?: unknown; type?: unknown} | null)?.kind !== 'liner' &&
          (b as {kind?: unknown; type?: unknown} | null)?.type !== 'liner',
      );
  const rawPendingSpawns = allowLinerInNight
    ? rawPendingSpawnsRaw
    : rawPendingSpawnsRaw.filter(
        (sp) =>
          (sp as {kind?: unknown; type?: unknown} | null)?.kind !== 'liner' &&
          (sp as {kind?: unknown; type?: unknown} | null)?.type !== 'liner',
      );

  // Preserve cargo choices under both pendingCargoOffer and cargoChoices
  const rawCargoOffer = Array.isArray(parsed.pendingCargoOffer)
    ? parsed.pendingCargoOffer.filter(isValidOpticalPartId)
    : Array.isArray(parsed.cargoChoices)
      ? parsed.cargoChoices.filter(isValidOpticalPartId)
      : [];
  const rawCargoCount =
    typeof parsed.pendingCargoCount === 'number' &&
    Number.isFinite(parsed.pendingCargoCount)
      ? Math.max(0, Math.trunc(parsed.pendingCargoCount))
      : rawCargoOffer.length > 0
        ? 1
        : 0;

  let pendingBoatAdvance = false;
  let legacyPostCargoPhase: LegacyPostCargoPhase = null;
  let nextPostCargoAction = parsed.postCargoAction ?? null;

  if (isCargo && rawCargoCount > 0) {
    // Critical Old-Version Mid-Cargo Rule: boats already moved in v1!
    pendingBoatAdvance = false;
    const explicitLegacyPost = parsed.legacyPostCargoPhase;
    if (
      explicitLegacyPost === 'PLAYING' ||
      explicitLegacyPost === 'DAWN_WORKSHOP' ||
      (explicitLegacyPost === 'VICTORY' && shouldClearIntoVictory(nightNumber))
    ) {
      legacyPostCargoPhase = explicitLegacyPost;
    } else if (
      explicitLegacyPost === 'VICTORY' ||
      parsed.postCargoAction === 'CLEAR_NIGHT' ||
      (rawBoats.length === 0 &&
        rawPendingSpawns.length === 0 &&
        (!nightHasOceanLiner(nightNumber) || parsed.linerStatus === 'rescued'))
    ) {
      legacyPostCargoPhase = shouldClearIntoVictory(nightNumber)
        ? 'VICTORY'
        : 'DAWN_WORKSHOP';
      nextPostCargoAction = 'CLEAR_NIGHT';
    } else {
      legacyPostCargoPhase = 'PLAYING';
      nextPostCargoAction = 'ADVANCE_TURN';
    }
  }

  // Build nightRecords without fabricating legacy prior nights
  const nightRecords: Partial<Record<number, NightRecord | null>> = {};
  if (parsed.nightRecords && typeof parsed.nightRecords === 'object') {
    for (const [k, val] of Object.entries(
      parsed.nightRecords as Record<string, unknown>,
    )) {
      const n = Number(k);
      if (Number.isInteger(n) && n >= 1) {
        nightRecords[n] = sanitizeNightRecordEntry(val);
      }
    }
  }
  for (let n = 1; n < nightNumber; n++) {
    if (!(n in nightRecords)) {
      nightRecords[n] = null;
    }
  }

  const nightTurnCount =
    typeof parsed.nightTurnCount === 'number' &&
    Number.isFinite(parsed.nightTurnCount)
      ? Math.max(0, Math.trunc(parsed.nightTurnCount))
      : 0;
  const nightRescued =
    typeof parsed.nightRescued === 'number' &&
    Number.isFinite(parsed.nightRescued)
      ? Math.max(0, Math.trunc(parsed.nightRescued))
      : 0;
  const nightRescuedCount =
    typeof parsed.nightRescuedCount === 'number' &&
    Number.isFinite(parsed.nightRescuedCount)
      ? Math.max(0, Math.trunc(parsed.nightRescuedCount))
      : nightRescued;
  const nightStranded =
    typeof parsed.nightStranded === 'number' &&
    Number.isFinite(parsed.nightStranded)
      ? Math.max(0, Math.trunc(parsed.nightStranded))
      : 0;
  const nightStrandedBoats =
    typeof parsed.nightStrandedBoats === 'number' &&
    Number.isFinite(parsed.nightStrandedBoats)
      ? Math.max(0, Math.trunc(parsed.nightStrandedBoats))
      : nightStranded;
  const totalStrandedBoats =
    typeof parsed.totalStrandedBoats === 'number' &&
    Number.isFinite(parsed.totalStrandedBoats)
      ? Math.max(0, Math.trunc(parsed.totalStrandedBoats))
      : typeof parsed.strandedBoats === 'number' &&
          Number.isFinite(parsed.strandedBoats)
        ? Math.max(0, Math.trunc(parsed.strandedBoats))
        : typeof parsed.totalStranded === 'number' &&
            Number.isFinite(parsed.totalStranded)
          ? Math.max(0, Math.trunc(parsed.totalStranded))
          : 0;
  const nightCoinsEarned =
    typeof parsed.nightCoinsEarned === 'number' &&
    Number.isFinite(parsed.nightCoinsEarned)
      ? Math.max(0, Math.trunc(parsed.nightCoinsEarned))
      : 0;
  let completedChapters = sanitizeCompletedChapters(parsed.completedChapters);
  if (
    isWorkshop &&
    resolvedWorkshop.workshopMode === 'dawn' &&
    isChapterFinalNight(resolvedWorkshop.workshopClearedNight)
  ) {
    completedChapters = markChapterCompleted(
      completedChapters,
      getChapterForNight(resolvedWorkshop.workshopClearedNight),
    );
  }
  const migratedLinerStatus =
    parsed.linerRescued === true
      ? 'rescued'
      : parsed.linerStatus === 'before_spawn' ||
          parsed.linerStatus === 'active' ||
          parsed.linerStatus === 'rescued'
        ? parsed.linerStatus
        : undefined;

  const rawReelsNorm =
    isWorkshop && Array.isArray(parsed.reels)
      ? parsed.reels.map((r) => normalizeReelRing(r))
      : null;
  const migratedWorkshopReels =
    rawReelsNorm && rawReelsNorm.every((r): r is ReelRing => r !== null)
      ? clearAllSeagulls(rawReelsNorm)
      : undefined;

  return {
    ...parsed,
    v: 1,
    saveVersion: CURRENT_SAVE_VERSION,
    status: normalizedStatus,
    phase: normalizedPhase,
    turnPhase: normalizedTurnPhase,
    nightNumber,
    level: nightNumber,
    ...(migratedWorkshopReels !== undefined ? {reels: migratedWorkshopReels} : {}),
    ...(isWorkshop
      ? {
          workshopMode: resolvedWorkshop.workshopMode,
          workshopClearedNight: resolvedWorkshop.workshopClearedNight,
          workshopTargetNight: resolvedWorkshop.workshopTargetNight,
        }
      : {}),
    runSeed: rngHydration.runSeed,
    rngStreams: cloneRngStreams(rngHydration.rngStreams),
    nightRetryCount: rngHydration.nightRetryCount,
    cargoSeqInAttempt: rngHydration.cargoSeqInAttempt,
    ...(migratedLinerStatus !== undefined
      ? {
          linerStatus: migratedLinerStatus,
          linerRescued: migratedLinerStatus === 'rescued',
        }
      : {}),
    ...(rawShop !== undefined ? {workshopShopItems: rawShop} : {}),
    activeBoats: rawBoats,
    pendingCargoOffer: rawCargoOffer,
    pendingCargoCount: isCargo ? rawCargoCount : 0,
    postCargoAction: isCargo ? nextPostCargoAction : null,
    pendingBoatAdvance,
    legacyPostCargoPhase,
    nightTurnCount,
    nightRescued,
    nightRescuedCount,
    nightStranded,
    nightStrandedBoats,
    strandedBoats: totalStrandedBoats,
    totalStrandedBoats,
    nightCoinsEarned,
    nightRecords,
    completedChapters,
  };
}



