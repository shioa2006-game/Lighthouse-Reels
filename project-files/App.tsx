// tslint:disable
/* eslint-disable */
import {
  Anchor,
  ArrowLeft,
  Compass,
  Flame,
  Heart,
  HelpCircle,
  Info,
  Lock,
  Package,
  Play,
  RotateCw,
  Settings,
  Sparkles,
  Star,
  Trophy,
  Unlock,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  LANE_SYMBOLS,
  LighthouseSvg,
  OutputWindowSvg,
  PerimeterConduitsSvg,
  PilotFlameSvg,
  SEA_LANE_Y_FRACTIONS,
  computeLighthouseGeometry,
  drawFogAbsorptionPuff,
  drawFogBoatMistBack,
  drawFogBoatMistFront,
  drawOceanLinerCabinDecks,
  type OceanLinerDeckVisualState,
} from './LighthouseSvgs';
import OpticalPartIcon, {
  SeagullSvg,
  getOpticalPartValueBadge,
} from './OpticalPartIcon';
import {IMAGE_ASSETS_MANIFEST} from './assets';
import {
  COLLECTOR_MULTIPLIER,
  PLAYABLE_FINAL_NIGHT,
  getChapterForNight,
  getConfig,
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
import {
  ActiveBoat,
  AdvanceBoatsResult,
  BestRecord,
  BoatKind,
  CURRENT_SAVE_VERSION,
  DEFAULT_SLOTS_PER_REEL,
  DEFAULT_SPRINGS_MAX,
  DEFAULT_WICK_LEVEL,
  GameMode,
  INITIAL_REELS,
  LEGACY_SAVE_BACKUP_KEY,
  LaneBoatTagInput,
  LaneBoatTagLayout,
  LaneTagSlotBinding,
  LegacyPostCargoPhase,
  LightAllocationResult,
  LinerStatus,
  SkyTagRect,
  MAX_EMBER_VALUE,
  MAX_NUDGE_OFFSET,
  MAX_SPRINGS_MAX,
  MAX_TRUST,
  MAX_WICK_LEVEL,
  MIN_REEL_LENGTH,
  MetaProgression,
  NUM_ROWS,
  NightRecord,
  OCEAN_LINER_LANE_REQ,
  OPTICAL_PARTS,
  OpticalPartId,
  OpticsSolution,
  REMOVE_SLOT_TOOL_COST,
  ReelRing,
  RunRngStreams,
  SPRING_RECOVERY_INTERVAL,
  ScheduledBoatSpawn,
  ShineCommitResult,
  ShopItem,
  SwapAction,
  TurnResolutionBoatInput,
  VictoryResult,
  WORKSHOP_REWARDS,
  WorkshopMode,
  LaneIndex,
  advanceBoatsAndCheckNightEnd,
  allocateLightToBoats,
  applyPartPlacement,
  applySlotSwap,
  applyTurnEndSpringRecovery,
  calcNightClearCoins,
  calcPlannedAdjustSpringCost,
  calcRestockCost,
  calcRetryStipend,
  calcSpringMaxUpgradeCost,
  calcWickUpgradeCost,
  canNudgeColWithFlips,
  canSelectShopItem,
  clearAllSeagulls,
  cloneReelSlot,
  cloneRngStreams,
  commitCargoSelection,
  commitShineIrradiation,
  computeLaneBoatTagLayouts,
  createFourthReel,
  createInitialReels,
  createNightFleet,
  createNightRngStreams,
  createReelSlot,
  createReelsForNight,
  createRunRngStreams,
  createShopRngStream,
  drawCargoOffer,
  drawFromRngStream,
  drawShopItems,
  drawSpinStopIndices,
  drawWorkshopShopItems,
  evaluatePartPlacement,
  evaluateSlotSwap,
  generateRunSeed,
  getBoatActualCount,
  getBoatCoinReward,
  getBoatRemainingLightTotal,
  getBoatSpeed,
  getConvoyNextBoatRemaining,
  getConvoyRemainingBoats,
  getExposedSlot,
  getKeeperTitleKey,
  getMaxWickForNextNight,
  getMirrorSlotKey,
  getNewPlacementPrice,
  getOceanLinerTurnsLeft,
  getReelCompositionSummary,
  getSeagullSpawnCountForTurn,
  getSlotEmberValue,
  getSlotHasSeagull,
  getSlotPartType,
  getVisibleFlippedSlotIds,
  getVisibleIndices,
  hasVisibleFlippableMirror,
  isMirrorPart,
  isValidOpticalPartId,
  markChapterCompleted,
  migrateSavePayload,
  normalizeReelRing,
  recordSwapAction,
  redoSlotSwap,
  removeSlotFromReel,
  resolveWorkshopStateFromSave,
  sanitizeCompletedChapters,
  solveOptics,
  spawnBoatsForTurn,
  spawnSeagullsWithRng,
  toggleMirrorFlip,
  undoSlotSwap,
  updateRecordsOnClear,
  wrapSlot,
} from './gameLogic';
import {
  HELP_CONTENT,
  HelpSectionKey,
  Language,
  PART_TRANSLATIONS,
  SAVE_STORAGE_KEY,
  UI_TEXT,
  detectInitialLanguage,
  formatNightRecordRow,
  getKeeperTitleLabel,
  getNightSubtitle,
  getNightTranslation,
  loadMetaProgression,
  saveMetaProgression,
  formatAssistToggle,
  formatBoatInspectionLine,
  formatBoatNeedsTag,
  formatBoatsLeft,
  formatCargoQueueLabel,
  formatChapterClearBadge,
  formatCoinsBalance,
  formatCompactPartLine,
  formatConvoyTagLines,
  formatDefeatReason,
  formatDynamicAdjustHint,
  formatFailureStipend,
  formatFullPartDetails,
  formatLaneAllocationOrderLine,
  formatLaneAllocationStepRow,
  formatLanePanelHeader,
  formatLinerSummaryLaneRow,
  formatLockAria,
  formatLockButtonLabel,
  formatOceanLinerTurnsLeft,
  formatMatchBadge,
  formatMaxLockTitle,
  formatMirrorFlipAria,
  formatMusicToggle,
  formatNightStartGuideNotice,
  formatNudgeAria,
  formatPartDisplayName,
  formatPlacementBlockedFeedback,
  formatRecoveryLabel,
  formatReelBreakdownRow,
  formatReelBreakdownTitle,
  formatReelHeaderAria,
  formatReelLabel,
  formatReplaceConfirmPrompt,
  formatRetryNightButton,
  formatRetryWorkshopBadge,
  formatSetSailNightButton,
  formatSfxToggle,
  formatShineCost,
  formatShineResultText,
  formatShopInsufficientFeedback,
  formatSpinCost,
  formatSpringsLabel,
  formatStarsAria,
  formatTestSpinAria,
  formatTrustAria,
  formatTurnLabel,
  formatUpgradeConfirmPrompt,
  formatVictorySubtitle,
  formatVoyageRetriesCount,
  formatWorkshopConfirmPlaceShort,
  formatWorkshopConfirmReplaceShort,
  formatWorkshopConfirmUpgradeShort,
  formatWorkshopIdleLastNightLine,
  formatWorkshopNextNight,
  formatWorkshopReelHeader,
  formatWorkshopSelectedShort,
  formatWorkshopSummary,
  formatWorkshopWickSpringsBadge,
  getBoatName,
  getBoatRuleSummary,
  getListBoatName,
  getSeagullArrivedText,
  getSeagullFlewText,
  getSeagullRuleText,
  getShortBoatLabel,
  saveLanguagePreference,
} from './i18n';
import BackgroundMusic from './utils/BackgroundMusic';
import {
  GameState,
  MenuOverlay,
  createFixedStepper,
  drawAsset,
  gameAudio,
  prepareCanvas,
  useAssets,
  useInput,
  useIsMobile,
} from './utils/helper';
import {
  usePlayground,
  usePlaygroundGameLifecycle,
  usePlaygroundResume,
  useRpc,
} from './utils/usePlayground';

const TOTAL_LEVELS = PLAYABLE_FINAL_NIGHT;

// Shared SVG waterline & per-boat normalized lantern/silhouette anchor coordinates (viewBox 240x160)
const BOAT_WATERLINE_NORM_Y = 124 / 160;
const BOAT_SVG_METRICS: Record<
  BoatKind,
  {
    assetKey: string;
    heightConfigKey:
      | 'assetBoatSmallHeight'
      | 'assetBoatConvoyHeight'
      | 'assetBoatMerchantHeight'
      | 'assetBoatFogHeight'
      | 'assetBoatFlagshipHeight'
      | 'assetBoatOceanLinerHeight';
    aspectConfigKey:
      | 'assetBoatSmallAspectRatio'
      | 'assetBoatConvoyAspectRatio'
      | 'assetBoatMerchantAspectRatio'
      | 'assetBoatFogAspectRatio'
      | 'assetBoatFlagshipAspectRatio'
      | 'assetBoatOceanLinerAspectRatio';
    lanternNormX: number;
    lanternNormY: number;
    mastTopNormY: number;
    bodyCenterNormY: number;
    ringRxFactor: number;
    ringRyFactor: number;
  }
> = {
  small: {
    assetKey: 'boat_small',
    heightConfigKey: 'assetBoatSmallHeight',
    aspectConfigKey: 'assetBoatSmallAspectRatio',
    lanternNormX: 198 / 240,
    lanternNormY: 96 / 160,
    mastTopNormY: 36 / 160,
    bodyCenterNormY: 98 / 160,
    ringRxFactor: 0.42,
    ringRyFactor: 0.34,
  },
  convoy: {
    assetKey: 'boat_convoy',
    heightConfigKey: 'assetBoatConvoyHeight',
    aspectConfigKey: 'assetBoatConvoyAspectRatio',
    lanternNormX: 206 / 240,
    lanternNormY: 98 / 160,
    mastTopNormY: 34 / 160,
    bodyCenterNormY: 96 / 160,
    ringRxFactor: 0.48,
    ringRyFactor: 0.38,
  },
  fast: {
    assetKey: 'boat_small',
    heightConfigKey: 'assetBoatSmallHeight',
    aspectConfigKey: 'assetBoatSmallAspectRatio',
    lanternNormX: 198 / 240,
    lanternNormY: 96 / 160,
    mastTopNormY: 36 / 160,
    bodyCenterNormY: 98 / 160,
    ringRxFactor: 0.42,
    ringRyFactor: 0.34,
  },
  merchant: {
    assetKey: 'boat_merchant',
    heightConfigKey: 'assetBoatMerchantHeight',
    aspectConfigKey: 'assetBoatMerchantAspectRatio',
    lanternNormX: 204 / 240,
    lanternNormY: 88 / 160,
    mastTopNormY: 20 / 160,
    bodyCenterNormY: 86 / 160,
    ringRxFactor: 0.45,
    ringRyFactor: 0.4,
  },
  fog: {
    assetKey: 'boat_fog',
    heightConfigKey: 'assetBoatFogHeight',
    aspectConfigKey: 'assetBoatFogAspectRatio',
    lanternNormX: 202 / 240,
    lanternNormY: 90 / 160,
    mastTopNormY: 24 / 160,
    bodyCenterNormY: 88 / 160,
    ringRxFactor: 0.47,
    ringRyFactor: 0.41,
  },
  flagship: {
    assetKey: 'boat_flagship',
    heightConfigKey: 'assetBoatFlagshipHeight',
    aspectConfigKey: 'assetBoatFlagshipAspectRatio',
    lanternNormX: 214 / 240,
    lanternNormY: 78 / 160,
    mastTopNormY: 10 / 160,
    bodyCenterNormY: 82 / 160,
    ringRxFactor: 0.47,
    ringRyFactor: 0.43,
  },
  liner: {
    assetKey: 'boat_ocean_liner',
    heightConfigKey: 'assetBoatOceanLinerHeight',
    aspectConfigKey: 'assetBoatOceanLinerAspectRatio',
    lanternNormX: 153 / 180,
    lanternNormY: 166 / 300,
    mastTopNormY: 24 / 300,
    bodyCenterNormY: 162 / 300,
    ringRxFactor: 0.5,
    ringRyFactor: 0.46,
  },
  twin: {
    assetKey: 'boat_twin',
    heightConfigKey: 'assetBoatTwinHeight' as 'assetBoatOceanLinerHeight',
    aspectConfigKey: 'assetBoatTwinAspectRatio' as 'assetBoatOceanLinerAspectRatio',
    lanternNormX: 155 / 180,
    lanternNormY: 128 / 260,
    mastTopNormY: 24 / 260,
    bodyCenterNormY: 135 / 260,
    ringRxFactor: 0.52,
    ringRyFactor: 0.46,
  },
};

const BGM_NIGHT_URL = 'assets/audio/bgm_night.mp3';
const BGM_DAWN_URL = 'assets/audio/bgm_dawn.mp3';

// Column & row percentage centers inside the 3-reel (10/25/25/25/15) or 4-reel (8/19.5/19.5/19.5/19.5/14) grid
function getMachineColX(col: number, numCols: number): number {
  if (numCols >= 4) {
    if (col < 0) return 5;
    if (col >= numCols) return 93;
    return 8 + col * 19.5 + 9.75;
  }
  if (col < 0) return 7.5;
  if (col >= numCols) return 89.5;
  return 10 + col * 25 + 12.5;
}
const MACHINE_ROW_Y: readonly [number, number, number] = [16.67, 50, 83.33];

// --- Touch Mode Plumbing (active input detection; never gated on useIsMobile) ---
export interface TouchState {
  stickX: number;
  stickY: number;
  stickActive: boolean;
  held: Record<string, boolean>;
  taps: Record<string, number>;
  usingTouch: boolean;
}

const isCoarsePointer = () =>
  typeof window !== 'undefined' &&
  (window.matchMedia?.('(pointer: coarse)').matches ?? false);

const createTouchState = (usingTouch = isCoarsePointer()): TouchState => ({
  stickX: 0,
  stickY: 0,
  stickActive: false,
  held: {},
  taps: {},
  usingTouch,
});

function useTouchMode(touch: React.MutableRefObject<TouchState>): boolean {
  const [showTouchControls, setShowTouchControls] = useState(isCoarsePointer);
  useEffect(() => {
    touch.current.usingTouch = isCoarsePointer();
    let deferredTouch: boolean | null = null;
    let flushTimer = 0;
    const clearDeferred = () => {
      deferredTouch = null;
      if (flushTimer) {
        window.clearTimeout(flushTimer);
        flushTimer = 0;
      }
    };
    const clearActiveTouches = () => {
      Object.assign(touch.current, {
        stickX: 0,
        stickY: 0,
        stickActive: false,
        held: {},
        taps: {},
      });
    };
    const onPointerDown = (e: PointerEvent) => {
      const isTouch = e.pointerType === 'touch' || e.pointerType === 'pen';
      touch.current.usingTouch = isTouch;
      if (!isTouch) clearActiveTouches();
      const inModal = (e.target as Element | null)?.closest?.(
        '[data-playground-modal="true"], [data-overlay-container], dialog, [role="dialog"]',
      );
      if (inModal) {
        if (flushTimer) {
          window.clearTimeout(flushTimer);
          flushTimer = 0;
        }
        deferredTouch = isTouch;
        return;
      }
      clearDeferred();
      setShowTouchControls(isTouch);
    };
    const flushNow = () => {
      if (deferredTouch === null) return;
      const next = deferredTouch;
      clearDeferred();
      if (!next) clearActiveTouches();
      setShowTouchControls(next);
    };
    const scheduleFallbackFlush = () => {
      if (deferredTouch === null) return;
      if (flushTimer) window.clearTimeout(flushTimer);
      flushTimer = window.setTimeout(flushNow, 120);
    };
    const onKeyDown = (e: KeyboardEvent) => {
      const el = e.target as HTMLElement | null;
      if (
        e.isComposing ||
        e.keyCode === 229 ||
        el?.isContentEditable ||
        el?.closest?.('input, textarea, select')
      ) {
        return;
      }
      if (
        e.key === 'Unidentified' ||
        e.key.startsWith('AudioVolume') ||
        e.key.startsWith('Media')
      ) {
        return;
      }
      clearDeferred();
      touch.current.usingTouch = false;
      clearActiveTouches();
      setShowTouchControls(false);
    };
    window.addEventListener('pointerdown', onPointerDown, true);
    window.addEventListener('click', flushNow, false);
    window.addEventListener('pointerup', scheduleFallbackFlush, true);
    window.addEventListener('pointercancel', scheduleFallbackFlush, true);
    window.addEventListener('blur', flushNow);
    window.addEventListener('keydown', onKeyDown, true);
    return () => {
      clearDeferred();
      window.removeEventListener('pointerdown', onPointerDown, true);
      window.removeEventListener('click', flushNow, false);
      window.removeEventListener('pointerup', scheduleFallbackFlush, true);
      window.removeEventListener('pointercancel', scheduleFallbackFlush, true);
      window.removeEventListener('blur', flushNow);
      window.removeEventListener('keydown', onKeyDown, true);
    };
  }, [touch]);
  return showTouchControls;
}

function useTouchReset(
  touch: React.MutableRefObject<TouchState>,
  resetKey?: unknown,
  showTouchControls?: boolean,
  isGameMenuOpen?: boolean,
) {
  useEffect(() => {
    touch.current = createTouchState(touch.current.usingTouch);
  }, [touch, resetKey, isGameMenuOpen]);
  useEffect(() => {
    if (showTouchControls === false) {
      touch.current = createTouchState(touch.current.usingTouch);
    }
  }, [touch, showTouchControls]);
  useEffect(() => {
    const reset = () => {
      touch.current = createTouchState(touch.current.usingTouch);
    };
    const onVisibility = () => {
      if (document.hidden) reset();
    };
    window.addEventListener('blur', reset);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('blur', reset);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [touch]);
}

type TurnPhase =
  | 'READY_TO_SPIN'
  | 'SPINNING'
  | 'ADJUSTING'
  | 'ILLUMINATING'
  | 'CARGO_DELIVERED'
  | 'WORKSHOP';

type PostCargoAction = 'ADVANCE_TURN' | 'CLEAR_NIGHT' | null;
type WorkshopTab = 'parts' | 'tools';
type WorkshopTool = 'none' | 'swap' | 'remove';

interface WorkshopEntrySnapshot {
  coins: number;
  wickLevel: number;
  springsMax: number;
  reels: ReelRing[];
  workshopShopItems: ShopItem[];
  workshopRestockCount: number;
  stopIndices: number[];
  shopStreamState: number;
}

const CoinIcon: React.FC<{size?: number; className?: string}> = ({
  size = 14,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    data-coin-icon="true"
    className={`shrink-0 ${className}`}>
    <circle
      cx="12"
      cy="12"
      r="10"
      fill="#fbbf24"
      stroke="#fef08a"
      strokeWidth="2"
    />
    <circle
      cx="12"
      cy="12"
      r="6.5"
      fill="#d97706"
      stroke="#fde68a"
      strokeWidth="1.2"
    />
    <rect x="10.7" y="8" width="2.6" height="8" rx="1" fill="#fef9c3" />
  </svg>
);

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
}

interface FloatingBanner {
  getText: (lang: Language) => string;
  getSubtext?: (lang: Language) => string;
  life: number;
  maxLife: number;
  color: string;
}

interface CanvasRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface HitRegion {
  id: string;
  rect: CanvasRect;
  onTap: () => void;
}

interface CustomWindow extends Window {
  canHandleBackKey?: boolean;
}

interface SeaLayout {
  w: number;
  h: number;
  lighthouseW: number;
  beamStartX: number;
  conduitH: number;
  reefX: number;
  harborX: number;
  rowY: [number, number, number];
  boatScale: number;
  tagH: number;
  tagFontPx: number;
  graceToX: (grace: number) => number;
}

interface PersistedBoatData {
  id: string;
  kind: BoatKind;
  type?: BoatKind;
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
  speed?: number;
  advanceSteps?: number;
  coinReward?: number;
  deliveredLight: number;
  remainingLight?: number;
  singleShot: boolean;
  spawnOrder?: number;
  uid: string;
}

interface PersistedSaveData {
  v: 1;
  saveVersion: number;
  status: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY';
  phase?: 'title' | 'night' | 'workshop' | 'cargo' | 'defeat' | 'victory';
  defeatReason?: 'liner_timeout' | 'trust_zero';
  nightNumber?: number;
  hasDefeatSave?: boolean;
  hasActiveRun: boolean;
  gameMode?: GameMode;
  level: number;
  score: number;
  stars?: number;
  coins?: number;
  wickLevel?: number;
  maxIrradiationOutput?: number;
  matchCount?: number;
  lastVictoryResult?: VictoryResult | null;
  victoryCommitted?: boolean;
  levelStartScore: number;
  turnPhase: TurnPhase;
  turnIndex?: number;
  turnNumber: number;
  trust: number;
  linerStatus?: LinerStatus;
  linerRescued?: boolean;
  nightTurnCount?: number;
  nightRescued: number;
  nightRescuedCount?: number;
  nightStranded: number;
  nightStrandedBoats?: number;
  strandedBoats?: number;
  totalStrandedBoats?: number;
  nightCoinsEarned?: number;
  nightRecords?: Partial<Record<number, NightRecord | null>>;
  completedChapters?: number[];
  reels: ReelRing[];
  preCandidateReels: ReelRing[];
  spareParts: OpticalPartId[];
  preCandidateSpares: OpticalPartId[];
  seagullSpawnedTurns?: number[];
  announcedBoatTypes?: BoatKind[];
  seenConvoyHint?: boolean;
  seenTwinHint?: boolean;
  seenFogHint?: boolean;
  seenMirrorFlipHint?: boolean;
  pendingCargoOffer?: OpticalPartId[];
  pendingCargoCount?: number;
  postCargoAction?: PostCargoAction;
  pendingBoatAdvance?: boolean;
  legacyPostCargoPhase?: LegacyPostCargoPhase;
  workshopShopItems?: ShopItem[];
  workshopClearedNight?: number;
  workshopRestockCount?: number;
  workshopMode?: WorkshopMode;
  workshopTargetNight?: number;
  fourthReelAdded?: boolean;
  runSeed?: number;
  rngStreams?: RunRngStreams;
  nightRetryCount?: number;
  cargoSeqInAttempt?: number;
  totalRetryCount?: number;
  workshopEntrySnapshot?: Partial<WorkshopEntrySnapshot> | null;
  preNightSnapshot: {
    night: number;
    gameMode?: GameMode;
    runSeed?: number;
    rngStreams?: RunRngStreams;
    nightRetryCount?: number;
    cargoSeqInAttempt?: number;
    score: number;
    stars?: number;
    coins?: number;
    wickLevel?: number;
    linerStatus?: LinerStatus;
    reels: ReelRing[];
    spareParts: OpticalPartId[];
    pendingChoices: OpticalPartId[];
    workshopShopItems?: ShopItem[];
    workshopClearedNight?: number;
    workshopRestockCount?: number;
    seagullSpawnedTurns?: number[];
    announcedBoatTypes?: BoatKind[];
    totalRescued: number;
    totalStranded: number;
    totalStrandedBoats?: number;
    simultaneousRescues: number;
    maxIrradiationOutput?: number;
    matchCount?: number;
    springs?: number;
    springsMax?: number;
    windups: number;
    stopIndices?: number[];
  };
  positions: number[];
  stoppedIndices?: number[];
  settledPositions?: number[];
  nudgeOffsets?: number[];
  deltas?: number[];
  lockedReels?: boolean[];
  locked?: boolean[];
  springs?: number;
  springsMax?: number;
  springRecoveryCounter?: number;
  windups?: number;
  selectedReel: number;
  activeBoats: PersistedBoatData[];
  pendingSpawns?: ScheduledBoatSpawn[];
  queuedBoats?: PersistedBoatData[];
  candidateChoices: OpticalPartId[];
  selectedCandidateIdx: number | null;
  newParts: OpticalPartId[];
  workshopPreviewPos: number[];
  lastNightSummary: {night: number; rescued: number; stranded: number} | null;
  stats: {
    totalRescued: number;
    totalStranded: number;
    totalStrandedBoats?: number;
    simultaneousRescues: number;
    maxIrradiationOutput?: number;
    matchCount?: number;
  };
  totalRescued?: number;
  totalStranded?: number;
  simultaneousRescues?: number;
  failInfo: {
    night: number;
    wreckedIds: string[];
    fallbackNames: string[];
    reason?: 'liner_timeout' | 'trust_zero';
  } | null;
  assistOn: boolean;
  sfxMuted: boolean;
  musicMuted: boolean;
}

function getSeaLayout(
  w: number,
  h: number,
  laneYFractions: readonly [number, number, number] = SEA_LANE_Y_FRACTIONS,
  isCompactLandscape = false,
  isLandscapeSideBySide = true,
): SeaLayout {
  const safeW = Math.max(240, w);
  const safeH = Math.max(160, h);
  const lhGeom = computeLighthouseGeometry(
    safeW,
    safeH,
    laneYFractions,
    isLandscapeSideBySide,
  );
  const lighthouseW = lhGeom.emitterTipX;
  const beamStartX = lhGeom.emitterTipX - 2;
  const reefOffset = Math.round(Math.min(48, Math.max(24, safeW * 0.045)));
  const reefX = lighthouseW + reefOffset;
  const harborX = safeW * 0.925;
  const span = Math.max(80, harborX - reefX);
  const rowY: [number, number, number] = lhGeom.laneY;
  const minLaneGap = Math.max(
    48,
    Math.min(rowY[1] - rowY[0], rowY[2] - rowY[1]),
  );
  const boatScale = Math.max(
    0.5,
    Math.min(1.04, safeH / 340, minLaneGap / 104),
  );
  const tagFontPx = Math.round(
    Math.max(
      18,
      Math.min(
        isCompactLandscape ? 20 : 24,
        minLaneGap * (isCompactLandscape ? 0.26 : 0.292),
      ),
    ),
  );
  const tagH = Math.round(Math.max(24, Math.min(30, tagFontPx + 5)));

  return {
    w: safeW,
    h: safeH,
    lighthouseW,
    beamStartX,
    conduitH: lhGeom.conduitH,
    reefX,
    harborX,
    rowY,
    boatScale,
    tagH,
    tagFontPx,
    graceToX: (grace: number) => {
      if (grace <= 0) return reefX + span * 0.04;
      if (grace < 1) return reefX + span * (0.04 + grace * 0.09);
      if (grace <= 6) return reefX + span * (0.13 + (grace - 1) * 0.13);
      return reefX + span * Math.min(0.86, 0.78 + (grace - 6) * 0.05);
    },
  };
}

function cloneReels(reels: readonly ReelRing[]): ReelRing[] {
  return reels.map((ring) => ring.map(cloneReelSlot));
}

function normalizeReelsArray(cand: unknown): ReelRing[] | null {
  if (!Array.isArray(cand) || cand.length < 3 || cand.length > 4) return null;
  const out: ReelRing[] = [];
  for (const rawRing of cand) {
    const norm = normalizeReelRing(rawRing);
    if (!norm) return null;
    out.push(norm);
  }
  return out;
}

function wrapPositionsForReels(
  rawArr: unknown,
  reels: readonly ReelRing[],
  fallback?: readonly number[],
): number[] {
  const arr = Array.isArray(rawArr) ? rawArr : fallback ?? [];
  return reels.map((ring, col) =>
    wrapSlot(
      Math.trunc(Number(arr[col] ?? fallback?.[col] ?? 0) || 0),
      ring.length,
    ),
  );
}

function normalizeArrayLen<T>(
  arr: readonly T[] | undefined,
  len: number,
  fill: T,
): T[] {
  return Array.from({length: len}, (_, i) => arr?.[i] ?? fill);
}

// Normalized 3-Stage Shine Timeline (total ~920ms):
// Stage 1 (Reels left->right):   0.00 -> 0.42
// Stage 2 (Perimeter Conduits):  0.34 -> 0.58 (overlaps Stage 1 exit & Stage 3 ignition)
// Stage 3 (Lenses -> Sea/Boats): 0.52 -> 1.00
const SHINE_TOTAL_DEFAULT_MS = 920;
const SHINE_STAGE1_END = 0.42;
const SHINE_STAGE2_START = 0.34;
const SHINE_STAGE3_START = 0.52;
const SHINE_SEA_SWEEP_END = 0.94;
const LINER_CASCADE_DURATION_MS = 230;
const LINER_ALL_LIT_HOLD_MS = 250;
const LINER_PARTIAL_SHIMMER_MS = 280;

function getReelColCenterProgress(col: number, numCols: number): number {
  const safeCols = Math.max(1, numCols);
  return 0.045 + ((col + 0.5) / safeCols) * 0.335;
}

function computeCellBoostFlash(
  shineProgress: number,
  col: number,
  numCols: number,
  amplified: boolean,
): number {
  if (!amplified || shineProgress < 0) return 0;
  const center = getReelColCenterProgress(col, numCols);
  const lead = 0.032;
  const trail = 0.115;
  if (shineProgress < center - lead || shineProgress > center + trail) {
    return 0;
  }
  if (shineProgress <= center) {
    return (shineProgress - (center - lead)) / lead;
  }
  return Math.max(0, 1 - Math.pow((shineProgress - center) / trail, 1.35));
}

function clampLogBeamScale(amount: number): number {
  return Math.min(1, Math.log10(Math.max(1, amount)) / 3.3);
}

function buildRoundedOrthogonalPath(
  pts: ReadonlyArray<{x: number; y: number}>,
  radius = 5,
): string {
  if (pts.length < 2) return '';
  // Deduplicate consecutive identical points
  const clean: Array<{x: number; y: number}> = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const prev = clean[clean.length - 1];
    if (Math.hypot(pts[i].x - prev.x, pts[i].y - prev.y) > 0.5) {
      clean.push(pts[i]);
    }
  }
  if (clean.length < 2) return '';
  if (clean.length === 2) {
    return `M ${clean[0].x.toFixed(1)} ${clean[0].y.toFixed(1)} L ${clean[1].x.toFixed(1)} ${clean[1].y.toFixed(1)}`;
  }

  let d = `M ${clean[0].x.toFixed(1)} ${clean[0].y.toFixed(1)}`;
  for (let i = 1; i < clean.length - 1; i++) {
    const prev = clean[i - 1];
    const curr = clean[i];
    const next = clean[i + 1];
    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const len1 = Math.hypot(dx1, dy1);
    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const len2 = Math.hypot(dx2, dy2);
    if (len1 < 0.5 || len2 < 0.5) {
      d += ` L ${curr.x.toFixed(1)} ${curr.y.toFixed(1)}`;
      continue;
    }
    const r = Math.min(radius, len1 * 0.45, len2 * 0.45);
    const sx = curr.x - (dx1 / len1) * r;
    const sy = curr.y - (dy1 / len1) * r;
    const ex = curr.x + (dx2 / len2) * r;
    const ey = curr.y + (dy2 / len2) * r;
    d += ` L ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${curr.x.toFixed(1)} ${curr.y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`;
  }
  const last = clean[clean.length - 1];
  d += ` L ${last.x.toFixed(1)} ${last.y.toFixed(1)}`;
  return d;
}

interface ShineBoatHit {
  boatId: string;
  uid: string;
  kind: BoatKind;
  lane: 0 | 1 | 2;
  x: number;
  laneLightBefore: number;
  delivered: number;
  remainingAfterBoat: number;
  willRescue: boolean;
  absorbedByFog: boolean;
  isLiner: boolean;
  linerLaneFulfilled: boolean;
}

interface LinerShineSnapshot {
  uid: string;
  beforeLinerLights: [number, number, number];
  afterLinerLights: [number, number, number];
  deliveredPerLane: [number, number, number];
  completingDecks: [boolean, boolean, boolean];
  partialHitDecks: [boolean, boolean, boolean];
  completingAllNow: boolean;
  laneHitAtMs: [number | null, number | null, number | null];
}

interface ShineAnimationState {
  elapsedMs: number;
  durationMs: number;
  progress: number; // 0..1 normalized timeline
  optics: OpticsSolution;
  laneOutputs: [number, number, number];
  allocation: LightAllocationResult;
  laneBoatHits: [ShineBoatHit[], ShineBoatHit[], ShineBoatHit[]];
  laneStopX: [number, number, number];
  boatHitAtMs: Record<string, number>;
  linerLaneHitAtMs: Record<
    string,
    [number | null, number | null, number | null]
  >;
  linerSnapshots: Record<string, LinerShineSnapshot>;
  twinSideHitAtMs: Record<string, [number | null, number | null]>;
  surplusTriggered: [boolean, boolean, boolean];
  linerResonanceTriggered: Record<string, boolean>;
  twinResonanceTriggered: Record<string, boolean>;
}

interface SailGlowEffect {
  elapsedMs: number;
  durationMs: number;
  kind: 'hit' | 'rescue' | 'fog';
}

interface TagSettlePulseEffect {
  elapsedMs: number;
  durationMs: number;
  isRescue: boolean;
  isFogAbsorb?: boolean;
}

interface HarborResonanceEffect {
  lane: 0 | 1 | 2;
  elapsedMs: number;
  durationMs: number;
}

interface SurplusPopEffect {
  lane: 0 | 1 | 2;
  amount: number;
  elapsedMs: number;
  durationMs: number;
}

function computeShinePhaseIntensities(
  active: boolean,
  progress: number,
  laneOutputs: readonly [number, number, number],
): {
  outputGlow: [number, number, number];
  conduitGlow: [number, number, number];
  lensGlow: [number, number, number];
} {
  if (!active || progress < 0) {
    return {
      outputGlow: [0, 0, 0],
      conduitGlow: [0, 0, 0],
      lensGlow: [0, 0, 0],
    };
  }

  const p = Math.max(0, Math.min(1, progress));

  // Output Window pulses brightly as Stage 1 arrives (~0.34 -> 0.56) and softly recedes
  let outBase = 0;
  if (p >= SHINE_STAGE2_START && p <= 0.41) {
    outBase = (p - SHINE_STAGE2_START) / (0.41 - SHINE_STAGE2_START);
  } else if (p > 0.41 && p <= 0.52) {
    outBase = 1;
  } else if (p > 0.52 && p <= 0.82) {
    outBase = Math.max(0, 1 - (p - 0.52) / 0.3);
  }

  // Conduit intake socket lights up as Stage 2 pulse arrives at the Lighthouse wall (~0.48 -> 0.78)
  let conduitBase = 0;
  if (p >= 0.46 && p <= 0.55) {
    conduitBase = (p - 0.46) / 0.09;
  } else if (p > 0.55 && p <= 0.66) {
    conduitBase = 1;
  } else if (p > 0.66 && p <= 0.88) {
    conduitBase = Math.max(0, 1 - (p - 0.66) / 0.22);
  }

  // Stage 3 Lighthouse Lens ignites the instant the conduit pulse arrives (~0.52 -> 1.00)
  let lensBase = 0;
  if (p >= SHINE_STAGE3_START && p <= 0.58) {
    lensBase = (p - SHINE_STAGE3_START) / (0.58 - SHINE_STAGE3_START);
  } else if (p > 0.58 && p <= 0.8) {
    lensBase = 1 - 0.18 * ((p - 0.58) / 0.22);
  } else if (p > 0.8) {
    lensBase = Math.max(0, 0.82 * (1 - (p - 0.8) / 0.2));
  }

  const m0 = (laneOutputs[0] ?? 0) > 0 ? 1 : 0;
  const m1 = (laneOutputs[1] ?? 0) > 0 ? 1 : 0;
  const m2 = (laneOutputs[2] ?? 0) > 0 ? 1 : 0;

  return {
    outputGlow: [outBase * m0, outBase * m1, outBase * m2],
    conduitGlow: [conduitBase * m0, conduitBase * m1, conduitBase * m2],
    lensGlow: [lensBase * m0, lensBase * m1, lensBase * m2],
  };
}

function buildShineLaneBoatHits(
  driftingBoats: readonly ActiveBoat[],
  allocation: LightAllocationResult,
  L: SeaLayout,
): [ShineBoatHit[], ShineBoatHit[], ShineBoatHit[]] {
  const byUid = new Map(driftingBoats.map((b) => [b.uid, b]));
  const result: [ShineBoatHit[], ShineBoatHit[], ShineBoatHit[]] = [[], [], []];
  for (const laneIdx of [0, 1, 2] as const) {
    const steps = allocation.laneOrder[laneIdx] ?? [];
    for (const step of steps) {
      const boat = byUid.get(step.uid);
      const x = boat ? boat.x : L.graceToX(step.grace);
      result[laneIdx].push({
        boatId: step.id ?? step.uid,
        uid: step.uid,
        kind: step.kind,
        lane: laneIdx,
        x,
        laneLightBefore: step.laneLightBefore,
        delivered: step.delivered,
        remainingAfterBoat: step.remainingAfterBoat,
        willRescue: step.willRescue,
        absorbedByFog: Boolean(step.absorbedByFog),
        isLiner: step.isLiner,
        linerLaneFulfilled: step.linerLaneFulfilled,
      });
    }
  }
  return result;
}

function computeLaneStopXFromHits(
  outPower: number,
  hits: readonly ShineBoatHit[],
  laneSurplus: number,
  L: SeaLayout,
): number {
  if (outPower <= 0) return L.beamStartX;
  for (const hit of hits) {
    if (hit.laneLightBefore <= 0) break;
    if (hit.absorbedByFog) {
      return hit.x;
    }
    if (hit.remainingAfterBoat <= 0) {
      return hit.x;
    }
  }
  return laneSurplus > 0 ? L.harborX - 10 : L.harborX - 10;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  const radius = Math.max(0, Math.min(r, w / 2, h / 2));
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

export default function App() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const nightBoardRef = useRef<HTMLDivElement>(null);
  const seaWrapRef = useRef<HTMLDivElement>(null);
  const middleRowRef = useRef<HTMLDivElement>(null);
  const reelWrapRef = useRef<HTMLDivElement>(null);
  const reelPanelRef = useRef<HTMLDivElement>(null);
  const reelGridRef = useRef<HTMLDivElement>(null);
  const reelRowRefs = useRef<(HTMLDivElement | null)[]>([null, null, null]);
  const outputWindowWrapRefs = useRef<(HTMLDivElement | null)[]>([
    null,
    null,
    null,
  ]);
  const stepperRef = useRef<ReturnType<typeof createFixedStepper>>();
  const lastCancelRef = useRef(false);
  const isMobile = useIsMobile();

  // Language state (persisted independently in localStorage `tsukikage_lang`)
  const [lang, setLang] = useState<Language>(() => detectInitialLanguage());
  const langRef = useRef(lang);
  langRef.current = lang;

  useLayoutEffect(() => {
    document.title = UI_TEXT[lang].gameTitle;
    if (document.documentElement) {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const selectLanguage = useCallback((nextLang: Language) => {
    setLang(nextLang);
    langRef.current = nextLang;
    saveLanguagePreference(nextLang);
  }, []);

  // Touch state & active-input mode
  const touchRef = useRef(createTouchState());
  const showTouchControls = useTouchMode(touchRef);

  // Load Google Fonts & keyframe animation for Workshop slot flash pulse
  useEffect(() => {
    if (document.getElementById('moonlit-fonts')) return;
    const link = document.createElement('link');
    link.id = 'moonlit-fonts';
    link.rel = 'stylesheet';
    link.href =
      'https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@500;700;800&family=Zen+Maru+Gothic:wght@500;700;900&display=swap';
    document.head.appendChild(link);
  }, []);

  useEffect(() => {
    if (document.getElementById('moonlit-anim-styles')) return;
    const styleEl = document.createElement('style');
    styleEl.id = 'moonlit-anim-styles';
    styleEl.textContent = `
      @keyframes moonlitSlotFlash {
        0% {
          box-shadow: 0 0 0 3px #fef08a, 0 0 22px 6px rgba(254, 240, 138, 0.95);
          filter: brightness(1.65);
          transform: scale(1.06);
        }
        100% {
          box-shadow: 0 0 0 0 rgba(254, 240, 138, 0);
          filter: brightness(1);
          transform: scale(1);
        }
      }
      .animate-slot-flash {
        animation: moonlitSlotFlash 0.65s ease-out 1;
      }
      @keyframes moonlitNudgeUp {
        0% { transform: translateY(14px); opacity: 0.72; }
        100% { transform: translateY(0); opacity: 1; }
      }
      @keyframes moonlitNudgeDown {
        0% { transform: translateY(-14px); opacity: 0.72; }
        100% { transform: translateY(0); opacity: 1; }
      }
      .animate-nudge-up { animation: moonlitNudgeUp 0.16s ease-out; }
      .animate-nudge-down { animation: moonlitNudgeDown 0.16s ease-out; }
      @keyframes moonlitOutputRimPulse {
        0% {
          border: 1.5px solid #fde047;
          box-shadow: 0 0 0 1px rgba(254, 240, 138, 0.72), 0 0 8px 1px rgba(253, 224, 71, 0.55);
          opacity: 0.45;
        }
        22% {
          border: 2px solid #fffbeb;
          box-shadow: 0 0 0 2px #fef08a, 0 0 18px 4px rgba(253, 224, 71, 0.9), inset 0 0 8px rgba(254, 240, 138, 0.36);
          opacity: 1;
        }
        100% {
          border: 1px solid rgba(201, 155, 67, 0);
          box-shadow: 0 0 0 0 rgba(254, 240, 138, 0), 0 0 0 0 rgba(253, 224, 71, 0);
          opacity: 0;
        }
      }
      .animate-output-rim-pulse {
        animation: moonlitOutputRimPulse 0.58s ease-out 1 forwards;
      }
      @keyframes moonlitLensRimPulse {
        0% {
          opacity: 0.35;
        }
        22% {
          opacity: 1;
        }
        100% {
          opacity: 0;
        }
      }
      .animate-lens-rim-pulse {
        animation: moonlitLensRimPulse 0.58s ease-out 1 forwards;
      }
      @keyframes moonlitWorkshopColMoveUp {
        0% {
          transform: translateY(4px);
          filter: brightness(1.16);
        }
        45% {
          transform: translateY(-1.5px);
          filter: brightness(1.1);
        }
        100% {
          transform: translateY(0);
          filter: brightness(1);
        }
      }
      @keyframes moonlitWorkshopColMoveDown {
        0% {
          transform: translateY(-4px);
          filter: brightness(1.16);
        }
        45% {
          transform: translateY(1.5px);
          filter: brightness(1.1);
        }
        100% {
          transform: translateY(0);
          filter: brightness(1);
        }
      }
      @keyframes moonlitWorkshopSweepUp {
        0% {
          opacity: 0.7;
          transform: translateY(14%);
        }
        100% {
          opacity: 0;
          transform: translateY(-14%);
        }
      }
      @keyframes moonlitWorkshopSweepDown {
        0% {
          opacity: 0.7;
          transform: translateY(-14%);
        }
        100% {
          opacity: 0;
          transform: translateY(14%);
        }
      }
      .animate-ws-col-up {
        animation: moonlitWorkshopColMoveUp 0.3s cubic-bezier(0.22, 1, 0.36, 1) 1;
      }
      .animate-ws-col-down {
        animation: moonlitWorkshopColMoveDown 0.3s cubic-bezier(0.22, 1, 0.36, 1) 1;
      }
      .animate-ws-sweep-up {
        animation: moonlitWorkshopSweepUp 0.32s ease-out 1 forwards;
      }
      .animate-ws-sweep-down {
        animation: moonlitWorkshopSweepDown 0.32s ease-out 1 forwards;
      }
      @keyframes moonlitPendingBorder {
        0%, 100% {
          border-color: #fde047;
          box-shadow: 0 0 0 2px rgba(253, 224, 71, 0.55), 0 0 12px rgba(251, 191, 36, 0.65);
        }
        50% {
          border-color: #7dd3fc;
          box-shadow: 0 0 0 2px rgba(125, 211, 252, 0.55), 0 0 10px rgba(56, 189, 248, 0.55);
        }
      }
      .animate-pending-slot {
        animation: moonlitPendingBorder 1.15s ease-in-out infinite;
      }
    `;
    document.head.appendChild(styleEl);
  }, []);

  // Viewport orientation & dimensions
  const [viewportSize, setViewportSize] = useState(() => ({
    w: typeof window !== 'undefined' ? window.innerWidth : 1280,
    h: typeof window !== 'undefined' ? window.innerHeight : 720,
  }));
  useEffect(() => {
    let rafId = 0;
    let settleTimer = 0;
    const onResize = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        rafId = 0;
        const w = window.innerWidth;
        const h = window.innerHeight;
        setViewportSize((prev) =>
          prev.w === w && prev.h === h ? prev : {w, h},
        );
      });
    };
    const onFullscreenChange = () => {
      onResize();
      if (settleTimer) window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(onResize, 120);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (settleTimer) window.clearTimeout(settleTimer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        onFullscreenChange,
      );
    };
  }, []);

  const isPortrait =
    viewportSize.h > viewportSize.w && viewportSize.w < 900;
  const isShortLandscape =
    viewportSize.h <= 460 && viewportSize.w > viewportSize.h;

  // Sea canvas size tracked dynamically via ResizeObserver so zero stretching/letterboxing
  const [seaSize, setSeaSize] = useState({w: 390, h: 280});
  const [reelGridSize, setReelGridSize] = useState({w: 300, h: 180});
  const [conduitGeom, setConduitGeom] = useState<{
    w: number;
    h: number;
    paths: [string, string, string];
  }>({w: 0, h: 0, paths: ['', '', '']});
  const [alignedLaneFractions, setAlignedLaneFractions] = useState<
    readonly [number, number, number]
  >(SEA_LANE_Y_FRACTIONS);
  const activeLaneFractions = isPortrait
    ? SEA_LANE_Y_FRACTIONS
    : alignedLaneFractions;
  const seaLayout = useMemo(
    () =>
      getSeaLayout(
        seaSize.w,
        seaSize.h,
        activeLaneFractions,
        isShortLandscape,
        !isPortrait,
      ),
    [seaSize.w, seaSize.h, activeLaneFractions, isShortLandscape, isPortrait],
  );
  const seaLayoutRef = useRef(seaLayout);
  seaLayoutRef.current = seaLayout;

  // Playground SDK
  const {sdk, isReady} = usePlayground();
  const [exitChat] = useRpc<Record<string, unknown>, void>('ExitChat');
  const {assets, isReady: assetsReady} = useAssets(IMAGE_ASSETS_MANIFEST);

  useEffect(() => {
    gameAudio.setVolume(getConfig('defaultSfxVolume'));
  }, []);

  if (!stepperRef.current) {
    stepperRef.current = createFixedStepper(
      getConfig('stepMs'),
      getConfig('maxSubSteps'),
    );
  }

  // Do not remove: Playground save/resume
  const {initialLevel, initialScore, persistenceEnabled, autoStartPending} =
    usePlaygroundResume({
      isReady,
      assetsReady,
      onAutoStart: () => {
        if (gameStateRef.current.status === 'START') {
          initGame();
        }
      },
    });

  const startLevel = Math.min(Math.max(1, initialLevel), TOTAL_LEVELS);
  const startScore = initialScore;

  const levelStartScoreRef = useRef(startScore);
  const prevLevelRef = useRef(startLevel);
  const runWonRef = useRef(false);
  const hasHydratedSaveRef = useRef(false);

  const [gameState, setGameState] = useState<GameState>({
    status: 'START',
    score: startScore,
    level: startLevel,
  });

  const gameStateRef = useRef(gameState);
  gameStateRef.current = gameState;

  // Menu & Modal States
  const [isGameMenuOpen, setIsGameMenuOpen] = useState(false);
  const [isHowToPlayOpen, setIsHowToPlayOpen] = useState(false);
  const [helpExpandedSections, setHelpExpandedSections] = useState<
    Record<HelpSectionKey, boolean>
  >({boats: false, parts: false, workshop: false});

  const openHowToPlay = useCallback(() => {
    setHelpExpandedSections({boats: false, parts: false, workshop: false});
    setIsHowToPlayOpen(true);
  }, []);

  useEffect(() => {
    if (isHowToPlayOpen) {
      setHelpExpandedSections({boats: false, parts: false, workshop: false});
    }
  }, [isHowToPlayOpen]);
  const [sfxMuted, setSfxMuted] = useState(false);
  const [musicMuted, setMusicMuted] = useState(false);
  const [assistOn, setAssistOn] = useState(false);
  const [hasSavedRunUI, setHasSavedRunUI] = useState(false);

  // CRITICAL: placed after gameState and isGameMenuOpen useState declarations
  useTouchReset(touchRef, gameState.status, showTouchControls, isGameMenuOpen);

  const isGameMenuOpenRef = useRef(isGameMenuOpen);
  isGameMenuOpenRef.current = isGameMenuOpen;
  const isHowToPlayOpenRef = useRef(isHowToPlayOpen);
  isHowToPlayOpenRef.current = isHowToPlayOpen;
  const assistOnRef = useRef(assistOn);
  assistOnRef.current = assistOn;

  // React UI sync mirrors
  const [turnPhaseUI, setTurnPhaseUI] = useState<TurnPhase>('READY_TO_SPIN');
  const [turnNumberUI, setTurnNumberUI] = useState(1);
  const [starsUI, setStarsUI] = useState(0);
  const [coinsUI, setCoinsUI] = useState(0);
  const [wickLevelUI, setWickLevelUI] = useState<number>(DEFAULT_WICK_LEVEL);
  const [trustUI, setTrustUI] = useState<number>(MAX_TRUST);
  const [springsUI, setSpringsUI] = useState<number>(DEFAULT_SPRINGS_MAX);
  const [springsMaxUI, setSpringsMaxUI] = useState<number>(DEFAULT_SPRINGS_MAX);
  const [springRecoveryCounterUI, setSpringRecoveryCounterUI] = useState<number>(0);
  const [pendingNudgeCostUI, setPendingNudgeCostUI] = useState(0);
  const [hasPendingAdjustUI, setHasPendingAdjustUI] = useState(false);
  const [flippedMirrorSlotIdsUI, setFlippedMirrorSlotIdsUI] = useState<
    string[]
  >([]);
  const [remainingBoatsUI, setRemainingBoatsUI] = useState(
    () => getNightCampaignConfig(1).boatSpawns.length,
  );
  const [selectedReelUI, setSelectedReelUI] = useState<number>(0);
  const [nudgeOffsetsUI, setNudgeOffsetsUI] = useState<number[]>([0, 0, 0]);
  const [lockedReelsUI, setLockedReelsUI] = useState<boolean[]>([
    false,
    false,
    false,
  ]);
  const [reelsUI, setReelsUI] = useState<ReelRing[]>(() =>
    cloneReels(INITIAL_REELS),
  );
  const [positionsUI, setPositionsUI] = useState<number[]>([0, 0, 0]);
  const [spinDisplayPosUI, setSpinDisplayPosUI] = useState<number[]>([0, 0, 0]);
  const [colSpinningUI, setColSpinningUI] = useState<boolean[]>([
    false,
    false,
    false,
  ]);
  const [nudgeAnimUI, setNudgeAnimUI] = useState<Array<'up' | 'down' | null>>([
    null,
    null,
    null,
  ]);
  const [nudgeNonceUI, setNudgeNonceUI] = useState<number[]>([0, 0, 0]);
  const [highlightedLanePulsesUI, setHighlightedLanePulsesUI] = useState<
    [number, number, number]
  >([0, 0, 0]);
  const [activeLanePulseUI, setActiveLanePulseUI] = useState<
    [boolean, boolean, boolean]
  >([false, false, false]);
  const lanePulseTimersRef = useRef<
    [number | null, number | null, number | null]
  >([null, null, null]);
  const [fourthReelNoticeUI, setFourthReelNoticeUI] = useState(false);

  const clearLaneRimPulses = useCallback(() => {
    for (let r = 0; r < 3; r++) {
      const tid = lanePulseTimersRef.current[r];
      if (tid !== null) {
        window.clearTimeout(tid);
        lanePulseTimersRef.current[r] = null;
      }
    }
    setActiveLanePulseUI([false, false, false]);
    setHighlightedLanePulsesUI([0, 0, 0]);
  }, []);

  const triggerChangedLaneRimPulses = useCallback(
    (
      prevOutputs: readonly [number, number, number],
      nextOutputs: readonly [number, number, number],
    ) => {
      const changed: [boolean, boolean, boolean] = [
        nextOutputs[0] !== prevOutputs[0],
        nextOutputs[1] !== prevOutputs[1],
        nextOutputs[2] !== prevOutputs[2],
      ];
      if (!changed[0] && !changed[1] && !changed[2]) return;

      setHighlightedLanePulsesUI((prev) => [
        changed[0] ? prev[0] + 1 : prev[0],
        changed[1] ? prev[1] + 1 : prev[1],
        changed[2] ? prev[2] + 1 : prev[2],
      ]);
      setActiveLanePulseUI((prev) => [
        changed[0] ? true : prev[0],
        changed[1] ? true : prev[1],
        changed[2] ? true : prev[2],
      ]);

      for (let r = 0; r < 3; r++) {
        if (!changed[r]) continue;
        const existing = lanePulseTimersRef.current[r];
        if (existing !== null) {
          window.clearTimeout(existing);
        }
        const laneIdx = r;
        lanePulseTimersRef.current[laneIdx] = window.setTimeout(() => {
          lanePulseTimersRef.current[laneIdx] = null;
          setActiveLanePulseUI((prev) => {
            if (!prev[laneIdx]) return prev;
            const next: [boolean, boolean, boolean] = [
              prev[0],
              prev[1],
              prev[2],
            ];
            next[laneIdx] = false;
            return next;
          });
        }, 600);
      }
    },
    [],
  );

  useEffect(() => {
    return () => {
      for (let r = 0; r < 3; r++) {
        const tid = lanePulseTimersRef.current[r];
        if (tid !== null) {
          window.clearTimeout(tid);
          lanePulseTimersRef.current[r] = null;
        }
      }
    };
  }, []);
  const [shineProgressUI, setShineProgressUI] = useState(-1);
  const [laneRescuableUI, setLaneRescuableUI] = useState<
    [boolean, boolean, boolean]
  >([false, false, false]);
  const [solutionUI, setSolutionUI] = useState<OpticsSolution>(() =>
    solveOptics(INITIAL_REELS, [0, 0, 0], DEFAULT_WICK_LEVEL),
  );
  const [allocationUI, setAllocationUI] = useState<LightAllocationResult>(() =>
    allocateLightToBoats([], [0, 0, 0]),
  );
  const [nightNoticeUI, setNightNoticeUI] = useState<{
    getText: (l: Language) => string;
    getSubtext?: (l: Language) => string;
    tone?: 'gold' | 'cyan' | 'rose';
  } | null>(null);
  const [emberGrowthEventsUI, setEmberGrowthEventsUI] = useState<
    Array<{col: number; row: number; from: number; to: number; stamp: number}>
  >([]);
  const [seagullFlewEventsUI, setSeagullFlewEventsUI] = useState<
    Array<{col: number; row: number; stamp: number}>
  >([]);

  const [inspectedMainCellUI, setInspectedMainCellUI] = useState<{
    col: number;
    row: number;
    partId: OpticalPartId;
    emberValue: number;
    hasSeagull: boolean;
  } | null>(null);
  const [inspectedLaneUI, setInspectedLaneUI] = useState<LaneIndex | null>(
    null,
  );

  const [inspectedBoatInfoUI, setInspectedBoatInfoUI] = useState<{
    uid: string;
    id: string;
    kind: BoatKind;
    lane: LaneIndex;
    fallbackName: string;
    remaining: number;
    deliveredLight: number;
    singleShot: boolean;
    reqLight: number;
    convoyUnitLight?: number;
    convoyTotalCount?: number;
    incoming: number;
    canSave: boolean;
    absorbedByFog: boolean;
    grace: number;
    laneRemaining?: [number, number, number];
    laneIncoming?: [number, number, number];
    laneRemainingAfter?: [number, number, number];
    twinLights?: [number, number];
    twinDelivered?: [number, number];
    twinRemainingAfter?: [number, number];
  } | null>(null);

  const [sparePartsUI, setSparePartsUI] = useState<OpticalPartId[]>([]);
  const [inspectedPartUI, setInspectedPartUI] = useState<{
    partId: OpticalPartId;
    emberValue: number;
  } | null>(null);
  const [workshopPreviewPos, setWorkshopPreviewPos] = useState<number[]>([
    0, 0, 0,
  ]);
  const [workshopColumnPulse, setWorkshopColumnPulse] = useState<{
    col: number;
    dir: -1 | 1;
    nonce: number;
  } | null>(null);
  const workshopColumnPulseTimerRef = useRef<number | null>(null);

  const clearWorkshopColumnPulse = useCallback(() => {
    if (workshopColumnPulseTimerRef.current !== null) {
      window.clearTimeout(workshopColumnPulseTimerRef.current);
      workshopColumnPulseTimerRef.current = null;
    }
    setWorkshopColumnPulse(null);
  }, []);

  useEffect(() => {
    return () => {
      if (workshopColumnPulseTimerRef.current !== null) {
        window.clearTimeout(workshopColumnPulseTimerRef.current);
        workshopColumnPulseTimerRef.current = null;
      }
    };
  }, []);

  const [selectedPartPick, setSelectedPartPick] = useState<
    | {source: 'spare'; index: number}
    | {source: 'reel'; col: number; slot: number}
    | null
  >(null);
  const [workshopShopItemsUI, setWorkshopShopItemsUI] = useState<ShopItem[]>([]);
  const [workshopRestockCountUI, setWorkshopRestockCountUI] = useState(0);
  const [workshopTabUI, setWorkshopTabUI] = useState<WorkshopTab>('parts');
  const [activeWorkshopToolUI, setActiveWorkshopToolUI] =
    useState<WorkshopTool>('none');
  const [workshopFeedbackUI, setWorkshopFeedbackUI] = useState<{
    tone: 'info' | 'warn';
    getText: (l: Language) => string;
  } | null>(null);
  const [undoStackUI, setUndoStackUI] = useState<SwapAction[]>([]);
  const [redoStackUI, setRedoStackUI] = useState<SwapAction[]>([]);
  const [breakdownReelColUI, setBreakdownReelColUI] = useState<number | null>(
    null,
  );
  const breakdownReelColRef = useRef(breakdownReelColUI);
  breakdownReelColRef.current = breakdownReelColUI;
  const [selectedShopItemIdUI, setSelectedShopItemIdUI] = useState<
    string | null
  >(null);
  const [pendingShopReplaceUI, setPendingShopReplaceUI] = useState<{
    col: number;
    slot: number;
  } | null>(null);
  const [pendingSailConfirmOpenUI, setPendingSailConfirmOpenUI] =
    useState(false);
  const pendingSailConfirmOpenRef = useRef(pendingSailConfirmOpenUI);
  pendingSailConfirmOpenRef.current = pendingSailConfirmOpenUI;
  const [expandedPartDetailUI, setExpandedPartDetailUI] = useState<{
    partId: OpticalPartId;
    emberValue: number;
  } | null>(null);
  const expandedPartDetailRef = useRef(expandedPartDetailUI);
  expandedPartDetailRef.current = expandedPartDetailUI;
  const workshopCommitGuardRef = useRef<string | null>(null);
  const [pendingCargoOfferUI, setPendingCargoOfferUI] = useState<
    OpticalPartId[]
  >([]);
  const [pendingCargoCountUI, setPendingCargoCountUI] = useState(0);
  const [postCargoActionUI, setPostCargoActionUI] =
    useState<PostCargoAction>(null);
  const [selectedCargoIdxUI, setSelectedCargoIdxUI] = useState<number | null>(
    null,
  );
  const [pendingCargoReplaceUI, setPendingCargoReplaceUI] = useState<{
    col: number;
    slot: number;
  } | null>(null);
  const [cargoFeedbackUI, setCargoFeedbackUI] = useState<{
    tone: 'info' | 'warn';
    getText: (l: Language) => string;
  } | null>(null);
  const [flashSlots, setFlashSlots] = useState<Record<string, number>>({});
  const workshopGridRef = useRef<HTMLDivElement>(null);
  const workshopSlotRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tagSlotBindingsRef = useRef<Map<string, LaneTagSlotBinding>>(new Map());
  const [workshopMatchVisuals, setWorkshopMatchVisuals] = useState<{
    w: number;
    h: number;
    rows: Array<{
      row: number;
      rects: Array<{x: number; y: number; w: number; h: number}>;
      aligned: boolean;
      unionRect: {x: number; y: number; w: number; h: number};
    }>;
  } | null>(null);
  const [linerStatusUI, setLinerStatusUI] = useState<LinerStatus>('before_spawn');
  const [nightRetryCountUI, setNightRetryCountUI] = useState(0);
  const [totalRetryCountUI, setTotalRetryCountUI] = useState(0);
  const [workshopModeUI, setWorkshopModeUI] = useState<WorkshopMode>('dawn');
  const [workshopTargetNightUI, setWorkshopTargetNightUI] = useState(1);
  const [failInfoUI, setFailInfoUI] = useState<{
    night: number;
    wreckedIds: string[];
    fallbackNames: string[];
    reason?: 'liner_timeout' | 'trust_zero';
  } | null>(null);
  const failInfoRef = useRef(failInfoUI);
  failInfoRef.current = failInfoUI;
  const [lastNightSummaryUI, setLastNightSummaryUI] = useState<{
    night: number;
    rescued: number;
    stranded: number;
  } | null>(null);
  const [gameModeUI, setGameModeUI] = useState<GameMode>('normal');
  const [metaUI, setMetaUI] = useState<MetaProgression>(() =>
    loadMetaProgression(),
  );
  const [lastVictoryResultUI, setLastVictoryResultUI] =
    useState<VictoryResult | null>(null);
  const [nightRecordsUI, setNightRecordsUI] = useState<
    Partial<Record<number, NightRecord | null>>
  >({});
  const [completedChaptersUI, setCompletedChaptersUI] = useState<number[]>(
    () => loadMetaProgression().completedChapters ?? [],
  );
  const [statsUI, setStatsUI] = useState({
    totalRescued: 0,
    totalStranded: 0,
    totalStrandedBoats: 0,
    simultaneousRescues: 0,
    maxIrradiationOutput: 0,
    matchCount: 0,
  });

  // High-frequency Mutable Simulation Refs
  const simInitialSeedRef = useRef<number | null>(null);
  if (simInitialSeedRef.current === null) {
    simInitialSeedRef.current = generateRunSeed();
  }
  const simRef = useRef<{
    gameMode: GameMode;
    runSeed: number;
    rngStreams: RunRngStreams;
    turnPhase: TurnPhase;
    turnIndex: number;
    turnNumber: number;
    stars: number;
    coins: number;
    wickLevel: number;
    trust: number;
    linerStatus: LinerStatus;
    nightTurnCount: number;
    nightRescued: number;
    nightStranded: number;
    nightStrandedBoats: number;
    nightCoinsEarned: number;
    nightRecords: Partial<Record<number, NightRecord | null>>;
    completedChapters: number[];
    pendingBoatAdvance: boolean;
    legacyPostCargoPhase: LegacyPostCargoPhase;
    committedPostShine: {
      shine: ShineCommitResult;
      advance: AdvanceBoatsResult | null;
      nextStatus: 'PLAYING' | 'GAME_OVER' | 'VICTORY';
      nextLevel: number;
      nextScore: number;
      victoryResult: VictoryResult | null;
      nextMeta: MetaProgression | null;
      failInfo: {
        night: number;
        wreckedIds: string[];
        fallbackNames: string[];
        reason?: 'liner_timeout' | 'trust_zero';
      } | null;
      nextNightSummary: {
        night: number;
        rescued: number;
        stranded: number;
      } | null;
      workshopEntrySnapshot: WorkshopEntrySnapshot | null;
      preNightSnapshot: {
        night: number;
        gameMode: GameMode;
        runSeed: number;
        rngStreams: RunRngStreams;
        nightRetryCount: number;
        cargoSeqInAttempt: number;
        score: number;
        stars: number;
        coins: number;
        wickLevel: number;
        linerStatus: LinerStatus;
        reels: ReelRing[];
        spareParts: OpticalPartId[];
        pendingChoices: OpticalPartId[];
        workshopShopItems: ShopItem[];
        workshopClearedNight: number;
        workshopRestockCount: number;
        seagullSpawnedTurns: number[];
        announcedBoatTypes: BoatKind[];
        totalRescued: number;
        totalStranded: number;
        totalStrandedBoats?: number;
        simultaneousRescues: number;
        maxIrradiationOutput: number;
        matchCount: number;
        springs: number;
        springsMax: number;
        windups: number;
        stopIndices: number[];
      } | null;
    } | null;
    reels: ReelRing[];
    preCandidateReels: ReelRing[];
    spareParts: OpticalPartId[];
    preCandidateSpares: OpticalPartId[];
    pendingCargoCount: number;
    pendingCargoOffer: OpticalPartId[];
    postCargoAction: PostCargoAction;
    seagullSpawnedTurns: number[];
    announcedBoatTypes: BoatKind[];
    seenConvoyHint: boolean;
    seenTwinHint: boolean;
    seenFogHint: boolean;
    seenMirrorFlipHint: boolean;
    flippedMirrorSlotIds: Set<string>;
    workshopShopItems: ShopItem[];
    workshopClearedNight: number;
    workshopRestockCount: number;
    workshopMode: WorkshopMode;
    workshopTargetNight: number;
    fourthReelAdded: boolean;
    nightRetryCount: number;
    cargoSeqInAttempt: number;
    totalRetryCount: number;
    workshopEntrySnapshot: WorkshopEntrySnapshot | null;
    preNightSnapshot: {
      night: number;
      gameMode: GameMode;
      runSeed: number;
      rngStreams: RunRngStreams;
      nightRetryCount: number;
      cargoSeqInAttempt: number;
      score: number;
      stars: number;
      coins: number;
      wickLevel: number;
      linerStatus: LinerStatus;
      reels: ReelRing[];
      spareParts: OpticalPartId[];
      pendingChoices: OpticalPartId[];
      workshopShopItems: ShopItem[];
      workshopClearedNight: number;
      workshopRestockCount: number;
      seagullSpawnedTurns: number[];
      announcedBoatTypes: BoatKind[];
      totalRescued: number;
      totalStranded: number;
      totalStrandedBoats?: number;
      simultaneousRescues: number;
      maxIrradiationOutput: number;
      matchCount: number;
      springs: number;
      springsMax: number;
      windups: number;
      stopIndices: number[];
    };
    positions: number[];
    stoppedIndices: number[];
    nudgeOffsets: number[];
    locked: boolean[];
    springs: number;
    springsMax: number;
    springRecoveryCounter: number;
    selectedReel: number;
    activeBoats: ActiveBoat[];
    pendingSpawns: ScheduledBoatSpawn[];
    nextSpawnOrder: number;
    spinTimer: number;
    spinColTimers: number[];
    spinTargetPos: number[];
    spinVisualOffset: number[];
    beamProgress: number;
    illuminateResolved: boolean;
    postIlluminateDelay: number;
    shineAnim: ShineAnimationState | null;
    sailGlows: Record<string, SailGlowEffect>;
    twinSailGlows: Record<string, [SailGlowEffect | null, SailGlowEffect | null]>;
    linerLampGlows: Record<string, [number, number, number]>;
    tagSettlePulses: Record<string, TagSettlePulseEffect>;
    harborResonances: HarborResonanceEffect[];
    surplusPops: SurplusPopEffect[];
    particles: Particle[];
    banner: FloatingBanner | null;
    shakeTimer: number;
    shakeIntensity: number;
    timeSec: number;
    totalRescued: number;
    totalStranded: number;
    totalStrandedBoats: number;
    simultaneousRescues: number;
    maxIrradiationOutput: number;
    matchCount: number;
    lastVictoryResult: VictoryResult | null;
    victoryCommitted: boolean;
    solution: OpticsSolution;
    allocation: LightAllocationResult;
    hitRegions: HitRegion[];
    inspectedMainCell: {
      col: number;
      row: number;
      partId: OpticalPartId;
      emberValue: number;
      hasSeagull: boolean;
    } | null;
    inspectedBoatUid: string | null;
    inspectedLane: LaneIndex | null;
  }>({
    gameMode: 'normal',
    runSeed: simInitialSeedRef.current,
    rngStreams: createRunRngStreams(simInitialSeedRef.current, 1, 0),
    turnPhase: 'READY_TO_SPIN',
    turnIndex: 0,
    turnNumber: 1,
    stars: 0,
    coins: 0,
    wickLevel: DEFAULT_WICK_LEVEL,
    trust: MAX_TRUST,
    linerStatus: 'before_spawn',
    nightTurnCount: 0,
    nightRescued: 0,
    nightStranded: 0,
    nightStrandedBoats: 0,
    nightCoinsEarned: 0,
    nightRecords: {},
    completedChapters: loadMetaProgression().completedChapters ?? [],
    pendingBoatAdvance: false,
    legacyPostCargoPhase: null,
    committedPostShine: null,
    reels: cloneReels(INITIAL_REELS),
    preCandidateReels: cloneReels(INITIAL_REELS),
    spareParts: [],
    preCandidateSpares: [],
    pendingCargoCount: 0,
    pendingCargoOffer: [],
    postCargoAction: null,
    seagullSpawnedTurns: [],
    announcedBoatTypes: [],
    seenConvoyHint: false,
    seenTwinHint: false,
    seenFogHint: false,
    seenMirrorFlipHint: false,
    flippedMirrorSlotIds: new Set<string>(),
    workshopShopItems: [],
    workshopClearedNight: 0,
    workshopRestockCount: 0,
    workshopMode: 'dawn',
    workshopTargetNight: 1,
    fourthReelAdded: false,
    nightRetryCount: 0,
    cargoSeqInAttempt: 0,
    totalRetryCount: 0,
    workshopEntrySnapshot: null,
    preNightSnapshot: {
      night: 1,
      gameMode: 'normal',
      runSeed: simInitialSeedRef.current,
      rngStreams: createRunRngStreams(simInitialSeedRef.current, 1, 0),
      nightRetryCount: 0,
      cargoSeqInAttempt: 0,
      score: 0,
      stars: 0,
      coins: 0,
      wickLevel: DEFAULT_WICK_LEVEL,
      linerStatus: 'before_spawn',
      reels: cloneReels(INITIAL_REELS),
      spareParts: [],
      pendingChoices: [],
      workshopShopItems: [],
      workshopClearedNight: 0,
      workshopRestockCount: 0,
      seagullSpawnedTurns: [],
      announcedBoatTypes: [],
      totalRescued: 0,
      totalStranded: 0,
      simultaneousRescues: 0,
      maxIrradiationOutput: 0,
      matchCount: 0,
      springs: DEFAULT_SPRINGS_MAX,
      springsMax: DEFAULT_SPRINGS_MAX,
      windups: DEFAULT_SPRINGS_MAX,
      stopIndices: [0, 0, 0],
    },
    positions: [0, 0, 0],
    stoppedIndices: [0, 0, 0],
    nudgeOffsets: [0, 0, 0],
    locked: [false, false, false],
    springs: DEFAULT_SPRINGS_MAX,
    springsMax: DEFAULT_SPRINGS_MAX,
    springRecoveryCounter: 0,
    selectedReel: 0,
    activeBoats: [],
    pendingSpawns: [],
    nextSpawnOrder: 1,
    spinTimer: 0,
    spinColTimers: [0, 0, 0],
    spinTargetPos: [0, 0, 0],
    spinVisualOffset: [0, 0, 0],
    beamProgress: 0,
    illuminateResolved: false,
    postIlluminateDelay: 0,
    shineAnim: null,
    sailGlows: {},
    twinSailGlows: {},
    linerLampGlows: {},
    tagSettlePulses: {},
    harborResonances: [],
    surplusPops: [],
    particles: [],
    banner: null,
    shakeTimer: 0,
    shakeIntensity: 0,
    timeSec: 0,
    totalRescued: 0,
    totalStranded: 0,
    totalStrandedBoats: 0,
    simultaneousRescues: 0,
    maxIrradiationOutput: 0,
    matchCount: 0,
    lastVictoryResult: null,
    victoryCommitted: false,
    solution: solveOptics(INITIAL_REELS, [0, 0, 0], DEFAULT_WICK_LEVEL),
    allocation: allocateLightToBoats([], [0, 0, 0]),
    hitRegions: [],
    inspectedMainCell: null,
    inspectedBoatUid: null,
    inspectedLane: null,
  });

  // Dynamically size Sea <canvas>, synchronize reel row Y-centers with lighthouse emitters,
  // and measure real DOM anchors for Perimeter Brass Conduits & Reel Optical Beam SVG
  useLayoutEffect(() => {
    const wrap = seaWrapRef.current;
    if (!wrap) return;
    let rafId = 0;
    let fsTimer1 = 0;
    let fsTimer2 = 0;

    const commitMeasure = () => {
      rafId = 0;
      const el = seaWrapRef.current;
      if (!el) return;
      const w = Math.round(el.clientWidth);
      const h = Math.round(el.clientHeight);
      if (w > 10 && h > 10) {
        setSeaSize((prev) => (prev.w === w && prev.h === h ? prev : {w, h}));
      }

      const gridEl = reelGridRef.current;
      if (gridEl) {
        const gw = Math.round(gridEl.clientWidth);
        const gh = Math.round(gridEl.clientHeight);
        if (gw > 10 && gh > 10) {
          setReelGridSize((prev) =>
            prev.w === gw && prev.h === gh ? prev : {w: gw, h: gh},
          );
        }
      }

      const seaRect = el.getBoundingClientRect();
      let effectiveLaneFracs: readonly [number, number, number] =
        SEA_LANE_Y_FRACTIONS;

      if (!isPortrait) {
        const row0 = reelRowRefs.current[0];
        const row1 = reelRowRefs.current[1];
        const row2 = reelRowRefs.current[2];

        if (seaRect.height > 20 && row0 && row1 && row2) {
          const r0 = row0.getBoundingClientRect();
          const r1 = row1.getBoundingClientRect();
          const r2 = row2.getBoundingClientRect();
          const c0 = r0.top + r0.height / 2;
          const c1 = r1.top + r1.height / 2;
          const c2 = r2.top + r2.height / 2;

          const clampFrac = (v: number) => Math.max(0.12, Math.min(0.88, v));
          const f0 = clampFrac((c0 - seaRect.top) / seaRect.height);
          const f1 = clampFrac((c1 - seaRect.top) / seaRect.height);
          const f2 = clampFrac((c2 - seaRect.top) / seaRect.height);

          if (f1 > f0 + 0.08 && f2 > f1 + 0.08) {
            effectiveLaneFracs = [f0, f1, f2];
            setAlignedLaneFractions((prev) =>
              Math.abs(prev[0] - f0) < 0.0005 &&
              Math.abs(prev[1] - f1) < 0.0005 &&
              Math.abs(prev[2] - f2) < 0.0005
                ? prev
                : [f0, f1, f2],
            );
          }
        }
      }

      // Compute exact perimeter brass conduit paths from Output Windows I/II/III to Lighthouse Lenses I/II/III
      const rootEl = nightBoardRef.current;
      const ow0 = outputWindowWrapRefs.current[0];
      const ow1 = outputWindowWrapRefs.current[1];
      const ow2 = outputWindowWrapRefs.current[2];
      if (rootEl && ow0 && ow1 && ow2 && seaRect.width > 20 && seaRect.height > 20) {
        const rootRect = rootEl.getBoundingClientRect();
        const rootW = Math.round(rootRect.width);
        const rootH = Math.round(rootRect.height);
        const seaOffX = seaRect.left - rootRect.left;
        const seaOffY = seaRect.top - rootRect.top;
        const lhGeom = computeLighthouseGeometry(
          seaRect.width,
          seaRect.height,
          effectiveLaneFracs,
          !isPortrait,
        );
        const owRects = [
          ow0.getBoundingClientRect(),
          ow1.getBoundingClientRect(),
          ow2.getBoundingClientRect(),
        ];

        const nextPaths: [string, string, string] = ['', '', ''];
        if (!isPortrait) {
          // Landscape / Desktop: crisp direct brass conduits from Output Windows right into Lighthouse intake sockets
          for (let idx = 0; idx < 3; idx++) {
            const ow = owRects[idx];
            const sx = ow.right - rootRect.left - 1;
            const sy = ow.top + ow.height / 2 - rootRect.top;
            const ex = seaOffX + lhGeom.wallLeftAtY[idx] - 1;
            const ey = seaOffY + lhGeom.laneY[idx];
            if (Math.abs(sy - ey) <= 1.5) {
              nextPaths[idx] = buildRoundedOrthogonalPath(
                [
                  {x: sx, y: sy},
                  {x: ex, y: ey},
                ],
                4,
              );
            } else {
              const mx = (sx + ex) * 0.5;
              nextPaths[idx] = buildRoundedOrthogonalPath(
                [
                  {x: sx, y: sy},
                  {x: mx, y: sy},
                  {x: mx, y: ey},
                  {x: ex, y: ey},
                ],
                5,
              );
            }
          }
        } else {
          // Portrait: planar 0-crossing outer perimeter gutter routing (never overlaps any slot or button!)
          const panelRect = reelPanelRef.current?.getBoundingClientRect();
          const seaBot = seaRect.bottom - rootRect.top;
          const panelTop = panelRect ? panelRect.top - rootRect.top : seaBot + 6;
          const panelRight = panelRect
            ? panelRect.right - rootRect.left
            : rootW - 8;

          const maxRightEdge = rootW - 2.0;
          const rightBase = Math.min(
            maxRightEdge - 5.6,
            Math.max(owRects[0].right - rootRect.left + 2.5, panelRight - 0.5),
          );
          const rightXs: [number, number, number] = [
            rightBase,
            Math.min(maxRightEdge - 2.8, rightBase + 2.8),
            Math.min(maxRightEdge, rightBase + 5.6),
          ];

          // Horizontal channel strictly in the seam gutter between Sea bottom and Reel Machine top border
          const seamMid = Math.max(seaBot + 1.5, (seaBot + panelTop) * 0.5);
          // Lane 2 topmost in seam, Lane 1 middle, Lane 0 bottommost => 100% planar, ZERO pipe crossings!
          const seamYs: [number, number, number] = [
            seamMid + 2.7,
            seamMid,
            Math.max(seaBot - 1.5, seamMid - 2.7),
          ];

          // Left vertical risers strictly inside the left outer edge beside the Lighthouse tower
          const maxLeftX = Math.max(7.2, seaOffX + lhGeom.wallLeftAtY[2] - 4.5);
          const leftXs: [number, number, number] = [
            2.0,
            Math.min(maxLeftX - 2.6, 4.7),
            Math.min(maxLeftX, 7.4),
          ];

          for (let idx = 0; idx < 3; idx++) {
            const ow = owRects[idx];
            const sx = ow.right - rootRect.left - 1;
            const sy = ow.top + ow.height / 2 - rootRect.top;
            const ex = seaOffX + lhGeom.wallLeftAtY[idx] - 1;
            const ey = seaOffY + lhGeom.laneY[idx];
            const rx = rightXs[idx];
            const cy = seamYs[idx];
            const lx = leftXs[idx];
            nextPaths[idx] = buildRoundedOrthogonalPath(
              [
                {x: sx, y: sy},
                {x: rx, y: sy},
                {x: rx, y: cy},
                {x: lx, y: cy},
                {x: lx, y: ey},
                {x: ex, y: ey},
              ],
              4.5,
            );
          }
        }

        setConduitGeom((prev) =>
          prev.w === rootW &&
          prev.h === rootH &&
          prev.paths[0] === nextPaths[0] &&
          prev.paths[1] === nextPaths[1] &&
          prev.paths[2] === nextPaths[2]
            ? prev
            : {w: rootW, h: rootH, paths: nextPaths},
        );
      }
    };

    const scheduleMeasure = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      rafId = requestAnimationFrame(commitMeasure);
    };

    const onFullscreenChange = () => {
      scheduleMeasure();
      if (fsTimer1) window.clearTimeout(fsTimer1);
      if (fsTimer2) window.clearTimeout(fsTimer2);
      fsTimer1 = window.setTimeout(scheduleMeasure, 120);
      fsTimer2 = window.setTimeout(scheduleMeasure, 280);
    };

    commitMeasure();
    const ro =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            scheduleMeasure();
          })
        : null;
    ro?.observe(wrap);
    if (nightBoardRef.current) ro?.observe(nightBoardRef.current);
    if (middleRowRef.current) ro?.observe(middleRowRef.current);
    if (reelWrapRef.current) ro?.observe(reelWrapRef.current);
    if (reelGridRef.current) ro?.observe(reelGridRef.current);
    window.addEventListener('resize', scheduleMeasure);
    window.addEventListener('orientationchange', scheduleMeasure);
    document.addEventListener('fullscreenchange', onFullscreenChange);
    document.addEventListener('webkitfullscreenchange', onFullscreenChange);
    return () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
      if (fsTimer1) window.clearTimeout(fsTimer1);
      if (fsTimer2) window.clearTimeout(fsTimer2);
      ro?.disconnect();
      window.removeEventListener('resize', scheduleMeasure);
      window.removeEventListener('orientationchange', scheduleMeasure);
      document.removeEventListener('fullscreenchange', onFullscreenChange);
      document.removeEventListener(
        'webkitfullscreenchange',
        onFullscreenChange,
      );
    };
  }, [
    assetsReady,
    gameState.status,
    turnPhaseUI === 'WORKSHOP',
    isPortrait,
    isShortLandscape,
    reelsUI.length,
    viewportSize,
  ]);

  // Reposition boats cleanly when Sea container resizes/rotates
  useEffect(() => {
    const s = simRef.current;
    for (const boat of s.activeBoats) {
      boat.y = seaLayout.rowY[boat.lane];
      if (boat.status === 'DRIFTING') {
        boat.targetX = seaLayout.graceToX(boat.grace);
        boat.x = boat.targetX;
      } else if (boat.status === 'RESCUED') {
        boat.x = seaLayout.harborX - 18;
      } else {
        boat.x = seaLayout.reefX;
      }
    }
  }, [seaLayout]);

  const recomputeAllocation = useCallback(() => {
    const s = simRef.current;
    const drifting = s.activeBoats.filter((b) => b.status === 'DRIFTING');
    s.allocation = allocateLightToBoats(drifting, s.solution.laneOutputs);
  }, []);

  const syncUIFromSim = useCallback(() => {
    const s = simRef.current;
    recomputeAllocation();
    const adjustCost = calcPlannedAdjustSpringCost(
      s.reels,
      s.positions,
      s.nudgeOffsets,
      s.flippedMirrorSlotIds,
    );
    if (s.turnPhase === 'ADJUSTING') {
      s.flippedMirrorSlotIds = adjustCost.visibleFlippedSlotIds;
    } else if (s.flippedMirrorSlotIds.size > 0) {
      s.flippedMirrorSlotIds = new Set<string>();
    }
    const pendingAdjustTotal =
      s.turnPhase === 'ADJUSTING' ? adjustCost.totalCost : 0;
    const hasPendingAdjust =
      s.turnPhase === 'ADJUSTING' &&
      (adjustCost.nudgeCost > 0 || adjustCost.visibleFlippedCount > 0);
    setTurnPhaseUI(s.turnPhase);
    setTurnNumberUI(toDisplayTurnNumber(s.turnIndex));
    setStarsUI(s.stars);
    setCoinsUI(s.coins);
    setWickLevelUI(s.wickLevel);
    setTrustUI(s.trust);
    setLinerStatusUI(s.linerStatus);
    setNightRetryCountUI(s.nightRetryCount);
    setTotalRetryCountUI(s.totalRetryCount);
    setWorkshopModeUI(s.workshopMode);
    setWorkshopTargetNightUI(s.workshopTargetNight);
    setSpringsUI(s.springs);
    setSpringsMaxUI(s.springsMax);
    setSpringRecoveryCounterUI(s.springRecoveryCounter);
    setPendingNudgeCostUI(pendingAdjustTotal);
    setHasPendingAdjustUI(hasPendingAdjust);
    setFlippedMirrorSlotIdsUI(
      s.turnPhase === 'ADJUSTING'
        ? Array.from(adjustCost.visibleFlippedSlotIds)
        : [],
    );
    const activeAlive = s.activeBoats
      .filter((b) => b.status === 'DRIFTING')
      .reduce((sum, b) => sum + getBoatActualCount(b), 0);
    const pendingAlive = s.pendingSpawns.reduce(
      (sum, sp) => sum + getBoatActualCount(sp),
      0,
    );
    setRemainingBoatsUI(activeAlive + pendingAlive);
    setSelectedReelUI(s.selectedReel);
    setNudgeOffsetsUI([...s.nudgeOffsets]);
    setLockedReelsUI([...s.locked]);
    setPositionsUI([...s.positions]);
    setSolutionUI(s.solution);
    setAllocationUI(s.allocation);
    setInspectedLaneUI(s.inspectedLane);
    setShineProgressUI(
      s.turnPhase === 'ILLUMINATING' && s.shineAnim
        ? s.shineAnim.progress
        : -1,
    );

    const rescuable: [boolean, boolean, boolean] = [false, false, false];
    if (s.turnPhase === 'ADJUSTING' || s.turnPhase === 'ILLUMINATING') {
      for (const b of s.activeBoats) {
        if (b.status !== 'DRIFTING') continue;
        if (s.allocation.byBoat[b.uid]?.willRescue) {
          if (b.kind === 'liner') {
            rescuable[0] = true;
            rescuable[1] = true;
            rescuable[2] = true;
          } else if (b.kind === 'twin') {
            const tl = b.lanes ?? (b.lane === 1 ? [1, 2] : [0, 1]);
            rescuable[tl[0]] = true;
            rescuable[tl[1]] = true;
          } else {
            rescuable[b.lane] = true;
          }
        }
      }
    }
    setLaneRescuableUI(rescuable);

    setInspectedMainCellUI(
      s.inspectedMainCell ? {...s.inspectedMainCell} : null,
    );

    if (s.inspectedBoatUid) {
      const b = s.activeBoats.find(
        (item) => item.uid === s.inspectedBoatUid && item.status === 'DRIFTING',
      );
      if (b) {
        const alloc = s.allocation.byBoat[b.uid];
        const remaining = getBoatRemainingLightTotal(b);
        const incoming = alloc ? alloc.incomingLight : 0;
        const canSave = s.turnPhase !== 'SPINNING' && Boolean(alloc?.willRescue);
        setInspectedBoatInfoUI({
          uid: b.uid,
          id: b.id,
          kind: b.kind,
          lane: b.lane,
          fallbackName: b.name,
          remaining,
          deliveredLight: b.deliveredLight,
          singleShot: b.singleShot,
          reqLight: b.reqLight,
          convoyUnitLight: b.convoyUnitLight,
          convoyTotalCount: b.convoyTotalCount,
          incoming,
          canSave,
          absorbedByFog: Boolean(alloc?.absorbedByFog),
          grace: b.grace,
          laneRemaining: b.laneRemaining ? [...b.laneRemaining] : undefined,
          laneIncoming: alloc?.laneIncoming
            ? [...alloc.laneIncoming]
            : undefined,
          laneRemainingAfter: alloc?.laneRemainingAfter
            ? [...alloc.laneRemainingAfter]
            : undefined,
          twinLights: b.twinLights ? [...b.twinLights] : undefined,
          twinDelivered: alloc?.twinDelivered
            ? [...alloc.twinDelivered]
            : undefined,
          twinRemainingAfter: alloc?.twinRemainingAfter
            ? [...alloc.twinRemainingAfter]
            : undefined,
        });
      } else {
        s.inspectedBoatUid = null;
        setInspectedBoatInfoUI(null);
      }
    } else {
      setInspectedBoatInfoUI(null);
    }

    setGameModeUI(s.gameMode);
    setStatsUI({
      totalRescued: s.totalRescued,
      totalStranded: s.totalStranded,
      totalStrandedBoats: s.totalStrandedBoats,
      simultaneousRescues: s.simultaneousRescues,
      maxIrradiationOutput: s.maxIrradiationOutput,
      matchCount: s.matchCount,
    });
  }, [recomputeAllocation]);

  const buildBoatFromSpawn = useCallback(
    (
      sp: ScheduledBoatSpawn,
      uid: string,
      spawnFromHarbor = false,
    ): ActiveBoat => {
      const curLayout = seaLayoutRef.current;
      const s = simRef.current;
      const targetX = curLayout.graceToX(sp.grace);
      const kind = sp.kind;
      const speed = sp.speed ?? getBoatSpeed(kind);
      const laneReq: [number, number, number] | undefined =
        kind === 'liner'
          ? [...(sp.laneRequired ?? [OCEAN_LINER_LANE_REQ, OCEAN_LINER_LANE_REQ, OCEAN_LINER_LANE_REQ])]
          : undefined;
      const twinLanes: [LaneIndex, LaneIndex] | undefined =
        kind === 'twin'
          ? sp.lanes
            ? [sp.lanes[0], sp.lanes[1]]
            : sp.lane === 1 || sp.fixedLane === 1
              ? [1, 2]
              : [0, 1]
          : undefined;
      const twinLights: [number, number] | undefined =
        kind === 'twin'
          ? sp.twinLights
            ? [sp.twinLights[0], sp.twinLights[1]]
            : [Math.ceil(sp.reqLight / 2), Math.floor(sp.reqLight / 2)]
          : undefined;
      const totalReq = laneReq
        ? laneReq[0] + laneReq[1] + laneReq[2]
        : twinLights
          ? twinLights[0] + twinLights[1]
          : sp.reqLight;
      const resolvedLane: 0 | 1 | 2 =
        kind === 'liner'
          ? 1
          : twinLanes
            ? twinLanes[0]
            : (sp.lane ?? sp.fixedLane ?? 1);
      return {
        id: sp.id,
        kind,
        name: sp.name,
        lane: resolvedLane,
        lanes: twinLanes,
        reqLight: totalReq,
        convoyUnitLight: sp.convoyUnitLight,
        convoyTotalCount: sp.convoyTotalCount,
        laneRequired: laneReq,
        laneRemaining: laneReq ? [...laneReq] : undefined,
        linerLights: laneReq ? [...laneReq] : undefined,
        twinLights,
        grace: sp.grace,
        maxGrace: sp.maxGrace,
        speed,
        deliveredLight: 0,
        remainingLight: totalReq,
        singleShot: Boolean(
          sp.singleShot || kind === 'flagship' || kind === 'fog',
        ),
        spawnOrder: s.nextSpawnOrder++,
        uid,
        status: 'DRIFTING',
        x: spawnFromHarbor ? curLayout.harborX - 18 : targetX,
        y: curLayout.rowY[resolvedLane],
        targetX,
        lanternLitProgress: 0,
        alpha: 1,
      };
    },
    [],
  );

  // Hydrate mid-run / workshop save data from localStorage on initial mount
  useLayoutEffect(() => {
    if (hasHydratedSaveRef.current) return;
    hasHydratedSaveRef.current = true;

    try {
      const params = new URLSearchParams(window.location.search);
      if (params.has('autoplay') || params.has('reset')) return;
    } catch {
      // ignore
    }

    setMetaUI(loadMetaProgression());

    try {
      const raw = window.localStorage.getItem(SAVE_STORAGE_KEY);
      if (!raw) return;
      const rawParsed = JSON.parse(raw) as Partial<PersistedSaveData> | null;
      if (!rawParsed || typeof rawParsed !== 'object') return;
      const wasLegacySave = rawParsed.saveVersion !== CURRENT_SAVE_VERSION;
      const migratedObj = migrateSavePayload(raw, {
        hasBackup: () =>
          window.localStorage.getItem(LEGACY_SAVE_BACKUP_KEY) !== null,
        writeBackup: (b) => {
          window.localStorage.setItem(LEGACY_SAVE_BACKUP_KEY, b);
        },
      });
      if (!migratedObj) return;
      if (wasLegacySave) {
        try {
          window.localStorage.setItem(
            SAVE_STORAGE_KEY,
            JSON.stringify(migratedObj),
          );
        } catch {
          // Ignore storage quota errors
        }
      }
      const saved = migratedObj as unknown as PersistedSaveData;
      const normalizedSavedReels = saved
        ? normalizeReelsArray(saved.reels)
        : null;
      if (!saved || (saved.v !== 1 && saved.saveVersion !== CURRENT_SAVE_VERSION) || !normalizedSavedReels) {
        return;
      }

      // If host explicitly injected a higher/different boot level with autoStart, let host resume handle it
      if (persistenceEnabled && autoStartPending && saved.level !== startLevel) {
        return;
      }

      setAssistOn(Boolean(saved.assistOn));
      assistOnRef.current = Boolean(saved.assistOn);
      const nextSfxMuted = Boolean(saved.sfxMuted);
      setSfxMuted(nextSfxMuted);
      gameAudio.setMuted(nextSfxMuted);
      setMusicMuted(Boolean(saved.musicMuted));

      const s = simRef.current;
      const savedGameMode: GameMode =
        saved.gameMode === 'rough' ? 'rough' : 'normal';
      s.gameMode = savedGameMode;
      const resolvedWorkshop = resolveWorkshopStateFromSave(
        saved as unknown as Record<string, unknown>,
      );
      const isWorkshopHydrate = resolvedWorkshop.isWorkshop;
      s.reels = isWorkshopHydrate
        ? clearAllSeagulls(cloneReels(normalizedSavedReels))
        : cloneReels(normalizedSavedReels);
      s.fourthReelAdded =
        Boolean(saved.fourthReelAdded) || s.reels.length >= 4;
      const normPreCandidate = normalizeReelsArray(saved.preCandidateReels);
      s.preCandidateReels = normPreCandidate
        ? cloneReels(normPreCandidate)
        : cloneReels(s.reels);
      s.spareParts = [...(saved.spareParts || [])].filter(isValidOpticalPartId);
      s.preCandidateSpares = [
        ...(saved.preCandidateSpares || saved.spareParts || []),
      ].filter(isValidOpticalPartId);

      const savedWickLevel =
        typeof saved.wickLevel === 'number' && Number.isFinite(saved.wickLevel)
          ? Math.max(
              DEFAULT_WICK_LEVEL,
              Math.min(MAX_WICK_LEVEL, Math.trunc(saved.wickLevel)),
            )
          : DEFAULT_WICK_LEVEL;
      const savedSpringsMax =
        typeof saved.springsMax === 'number' && saved.springsMax >= 1
          ? Math.min(MAX_SPRINGS_MAX, Math.trunc(saved.springsMax))
          : DEFAULT_SPRINGS_MAX;
      const rawSprings =
        typeof saved.springs === 'number'
          ? Math.trunc(saved.springs)
          : typeof saved.windups === 'number'
            ? Math.trunc(saved.windups)
            : savedSpringsMax;
      const savedSprings = Math.max(0, Math.min(savedSpringsMax, rawSprings));
      const savedRecoveryCounter =
        typeof saved.springRecoveryCounter === 'number'
          ? Math.max(0, Math.trunc(saved.springRecoveryCounter))
          : 0;

      const restoredStars =
        typeof saved.stars === 'number'
          ? Math.max(0, Math.trunc(saved.stars))
          : 0;
      const restoredCoins =
        typeof saved.coins === 'number'
          ? Math.max(0, Math.trunc(saved.coins))
          : 0;
      s.stars = restoredStars;
      s.coins = restoredCoins;
      s.wickLevel = savedWickLevel;

      const sanitizeShopItems = (rawItems: unknown): ShopItem[] => {
        if (!Array.isArray(rawItems)) return [];
        const out: ShopItem[] = [];
        for (let idx = 0; idx < rawItems.length; idx++) {
          const item = rawItems[idx] as Partial<ShopItem> | null;
          if (!item || !isValidOpticalPartId(item.partType)) continue;
          out.push({
            id:
              typeof item.id === 'string' && item.id.length > 0
                ? item.id
                : `shop_saved_${idx}`,
            partType: item.partType,
            price:
              typeof item.price === 'number' && item.price >= 0
                ? Math.trunc(item.price)
                : 0,
            sold: Boolean(item.sold),
          });
        }
        return out;
      };

      const rawSavedShopItems =
        saved.workshopShopItems ??
        (saved as {shopItems?: unknown}).shopItems;
      const restoredWorkshopItems = sanitizeShopItems(rawSavedShopItems);
      const restoredWorkshopClearedNight =
        resolvedWorkshop.workshopClearedNight;
      const restoredRestockCount =
        typeof saved.workshopRestockCount === 'number'
          ? Math.max(0, Math.trunc(saved.workshopRestockCount))
          : 0;
      const savedNightRetryCount =
        typeof saved.nightRetryCount === 'number' &&
        Number.isFinite(saved.nightRetryCount)
          ? Math.max(0, Math.trunc(saved.nightRetryCount))
          : 0;
      const savedTotalRetryCount =
        typeof saved.totalRetryCount === 'number' &&
        Number.isFinite(saved.totalRetryCount)
          ? Math.max(0, Math.trunc(saved.totalRetryCount))
          : 0;
      const savedMaxIrradiationOutput =
        typeof saved.maxIrradiationOutput === 'number' &&
        Number.isFinite(saved.maxIrradiationOutput)
          ? Math.max(0, Math.trunc(saved.maxIrradiationOutput))
          : typeof saved.stats?.maxIrradiationOutput === 'number' &&
              Number.isFinite(saved.stats.maxIrradiationOutput)
            ? Math.max(0, Math.trunc(saved.stats.maxIrradiationOutput))
            : 0;
      const savedMatchCount =
        typeof saved.matchCount === 'number' &&
        Number.isFinite(saved.matchCount)
          ? Math.max(0, Math.trunc(saved.matchCount))
          : typeof saved.stats?.matchCount === 'number' &&
              Number.isFinite(saved.stats.matchCount)
            ? Math.max(0, Math.trunc(saved.stats.matchCount))
            : 0;
      const savedWorkshopMode: WorkshopMode = resolvedWorkshop.workshopMode;
      const maxHydratedNight =
        isWorkshopHydrate && savedWorkshopMode !== 'retry'
          ? TOTAL_LEVELS + 1
          : TOTAL_LEVELS;
      const savedWorkshopTargetNight = resolvedWorkshop.workshopTargetNight;

      s.nightRetryCount = savedNightRetryCount;
      s.totalRetryCount = savedTotalRetryCount;
      s.maxIrradiationOutput = savedMaxIrradiationOutput;
      s.matchCount = savedMatchCount;
      s.lastVictoryResult =
        saved.lastVictoryResult && saved.lastVictoryResult.evaluated
          ? saved.lastVictoryResult
          : null;
      s.victoryCommitted =
        saved.status === 'VICTORY' || Boolean(saved.victoryCommitted);
      s.workshopMode = savedWorkshopMode;
      s.workshopTargetNight = savedWorkshopTargetNight;

      const hydratedNightNumber = resolvedWorkshop.nightNumber;
      s.runSeed =
        typeof saved.runSeed === 'number' && Number.isFinite(saved.runSeed)
          ? saved.runSeed | 0
          : generateRunSeed();
      s.rngStreams = saved.rngStreams
        ? cloneRngStreams(saved.rngStreams)
        : createRunRngStreams(
            s.runSeed,
            hydratedNightNumber,
            savedNightRetryCount,
          );
      s.cargoSeqInAttempt =
        typeof saved.cargoSeqInAttempt === 'number' &&
        Number.isFinite(saved.cargoSeqInAttempt)
          ? Math.max(0, Math.trunc(saved.cargoSeqInAttempt))
          : 0;

      if (saved.preNightSnapshot) {
        const snapMax =
          typeof saved.preNightSnapshot.springsMax === 'number' &&
          saved.preNightSnapshot.springsMax >= 1
            ? Math.min(
                MAX_SPRINGS_MAX,
                Math.trunc(saved.preNightSnapshot.springsMax),
              )
            : DEFAULT_SPRINGS_MAX;
        const snapWick =
          typeof saved.preNightSnapshot.wickLevel === 'number' &&
          Number.isFinite(saved.preNightSnapshot.wickLevel)
            ? Math.max(
                DEFAULT_WICK_LEVEL,
                Math.min(
                  MAX_WICK_LEVEL,
                  Math.trunc(saved.preNightSnapshot.wickLevel),
                ),
              )
            : DEFAULT_WICK_LEVEL;
        const snapSprings =
          typeof saved.preNightSnapshot.springs === 'number'
            ? Math.max(
                0,
                Math.min(snapMax, Math.trunc(saved.preNightSnapshot.springs)),
              )
            : snapMax;
        const snapStars =
          typeof saved.preNightSnapshot.stars === 'number'
            ? Math.max(0, Math.trunc(saved.preNightSnapshot.stars))
            : restoredStars;
        const snapCoins =
          typeof saved.preNightSnapshot.coins === 'number'
            ? Math.max(0, Math.trunc(saved.preNightSnapshot.coins))
            : restoredCoins;
        const snapMaxOut =
          typeof saved.preNightSnapshot.maxIrradiationOutput === 'number' &&
          Number.isFinite(saved.preNightSnapshot.maxIrradiationOutput)
            ? Math.max(0, Math.trunc(saved.preNightSnapshot.maxIrradiationOutput))
            : 0;
        const snapMatchCount =
          typeof saved.preNightSnapshot.matchCount === 'number' &&
          Number.isFinite(saved.preNightSnapshot.matchCount)
            ? Math.max(0, Math.trunc(saved.preNightSnapshot.matchCount))
            : 0;
        const snapMode: GameMode =
          saved.preNightSnapshot.gameMode === 'rough'
            ? 'rough'
            : saved.preNightSnapshot.gameMode === 'normal'
              ? 'normal'
              : savedGameMode;
        const snapShop = sanitizeShopItems(
          saved.preNightSnapshot.workshopShopItems,
        );
        const normSnapReels = normalizeReelsArray(saved.preNightSnapshot.reels);
        const finalSnapReels = normSnapReels
          ? clearAllSeagulls(normSnapReels)
          : clearAllSeagulls(s.reels);
        const snapNight = Math.min(
          maxHydratedNight,
          Math.max(1, saved.preNightSnapshot.night || hydratedNightNumber),
        );
        const snapRetryCount =
          typeof saved.preNightSnapshot.nightRetryCount === 'number' &&
          Number.isFinite(saved.preNightSnapshot.nightRetryCount)
            ? Math.max(0, Math.trunc(saved.preNightSnapshot.nightRetryCount))
            : s.nightRetryCount;
        const snapSeed =
          typeof saved.preNightSnapshot.runSeed === 'number' &&
          Number.isFinite(saved.preNightSnapshot.runSeed)
            ? saved.preNightSnapshot.runSeed | 0
            : s.runSeed;
        const snapStreams = saved.preNightSnapshot.rngStreams
          ? cloneRngStreams(saved.preNightSnapshot.rngStreams)
          : createRunRngStreams(snapSeed, snapNight, snapRetryCount);
        s.preNightSnapshot = {
          ...saved.preNightSnapshot,
          gameMode: snapMode,
          runSeed: snapSeed,
          rngStreams: snapStreams,
          nightRetryCount: snapRetryCount,
          cargoSeqInAttempt:
            typeof saved.preNightSnapshot.cargoSeqInAttempt === 'number'
              ? Math.max(0, Math.trunc(saved.preNightSnapshot.cargoSeqInAttempt))
              : 0,
          stars: snapStars,
          coins: snapCoins,
          wickLevel: snapWick,
          linerStatus: saved.preNightSnapshot.linerStatus ?? 'before_spawn',
          reels: finalSnapReels,
          spareParts: [...(saved.preNightSnapshot.spareParts || [])].filter(
            isValidOpticalPartId,
          ),
          pendingChoices: [
            ...(saved.preNightSnapshot.pendingChoices || []),
          ].filter(isValidOpticalPartId),
          workshopShopItems:
            snapShop.length > 0
              ? snapShop
              : restoredWorkshopItems.map((it) => ({...it})),
          workshopClearedNight:
            typeof saved.preNightSnapshot.workshopClearedNight === 'number'
              ? saved.preNightSnapshot.workshopClearedNight
              : restoredWorkshopClearedNight,
          workshopRestockCount:
            typeof saved.preNightSnapshot.workshopRestockCount === 'number'
              ? Math.max(
                  0,
                  Math.trunc(saved.preNightSnapshot.workshopRestockCount),
                )
              : 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          maxIrradiationOutput: snapMaxOut,
          matchCount: snapMatchCount,
          springs: snapSprings,
          springsMax: snapMax,
          windups: snapSprings,
          stopIndices: wrapPositionsForReels(
            saved.preNightSnapshot.stopIndices,
            finalSnapReels,
          ),
        };
      } else {
        const fallbackSnapReels = clearAllSeagulls(s.reels);
        s.preNightSnapshot = {
          night: hydratedNightNumber,
          gameMode: savedGameMode,
          runSeed: s.runSeed,
          rngStreams: cloneRngStreams(s.rngStreams),
          nightRetryCount: s.nightRetryCount,
          cargoSeqInAttempt: 0,
          score: saved.levelStartScore ?? saved.score ?? 0,
          stars: restoredStars,
          coins: restoredCoins,
          wickLevel: savedWickLevel,
          linerStatus: 'before_spawn',
          reels: fallbackSnapReels,
          spareParts: [...s.spareParts],
          pendingChoices: [],
          workshopShopItems: restoredWorkshopItems.map((it) => ({...it})),
          workshopClearedNight: restoredWorkshopClearedNight,
          workshopRestockCount: 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          totalRescued: saved.totalRescued ?? saved.stats?.totalRescued ?? 0,
          totalStranded: saved.totalStranded ?? saved.stats?.totalStranded ?? 0,
          totalStrandedBoats:
            saved.totalStrandedBoats ??
            saved.strandedBoats ??
            saved.stats?.totalStrandedBoats ??
            saved.totalStranded ??
            saved.stats?.totalStranded ??
            0,
          simultaneousRescues:
            saved.simultaneousRescues ?? saved.stats?.simultaneousRescues ?? 0,
          maxIrradiationOutput: savedMaxIrradiationOutput,
          matchCount: savedMatchCount,
          springs: savedSpringsMax,
          springsMax: savedSpringsMax,
          windups: savedSpringsMax,
          stopIndices: Array<number>(fallbackSnapReels.length).fill(0),
        };
      }

      const numCols = s.reels.length;
      const zeroPos = Array<number>(numCols).fill(0);

      let restoredPhase: TurnPhase = isWorkshopHydrate
        ? 'WORKSHOP'
        : saved.turnPhase || 'READY_TO_SPIN';
      const rawPos = wrapPositionsForReels(saved.positions, s.reels, zeroPos);
      const restoredStopped = wrapPositionsForReels(
        saved.stoppedIndices ?? saved.settledPositions ?? rawPos,
        s.reels,
        rawPos,
      );
      let restoredOffsets = s.reels.map((_, col) => {
        const rawOff = (saved.nudgeOffsets ?? saved.deltas)?.[col];
        const d = Math.trunc(Number(rawOff) || 0);
        return Math.max(-MAX_NUDGE_OFFSET, Math.min(MAX_NUDGE_OFFSET, d));
      });

      if (restoredPhase === 'SPINNING') {
        restoredPhase = 'ADJUSTING';
        restoredOffsets = Array<number>(numCols).fill(0);
      } else if (restoredPhase === 'ILLUMINATING') {
        restoredPhase = 'READY_TO_SPIN';
        restoredOffsets = Array<number>(numCols).fill(0);
      }

      const restoredPos =
        restoredPhase === 'ADJUSTING'
          ? s.reels.map((ring, col) =>
              wrapSlot(restoredStopped[col] + restoredOffsets[col], ring.length),
            )
          : restoredStopped;

      const rawLocked = saved.lockedReels ?? saved.locked;
      const restoredLocked: boolean[] =
        restoredPhase === 'READY_TO_SPIN' || restoredPhase === 'ADJUSTING'
          ? s.reels.map((_, col) => Boolean(rawLocked?.[col]))
          : Array<boolean>(numCols).fill(false);

      let restoredCargoOffer = (saved.pendingCargoOffer || []).filter(
        isValidOpticalPartId,
      );
      let restoredCargoCount =
        typeof saved.pendingCargoCount === 'number'
          ? Math.max(0, Math.trunc(saved.pendingCargoCount))
          : 0;
      const restoredPostCargo: PostCargoAction =
        saved.postCargoAction === 'CLEAR_NIGHT' ||
        saved.postCargoAction === 'ADVANCE_TURN'
          ? saved.postCargoAction
          : null;

      if (restoredPhase === 'CARGO_DELIVERED') {
        if (restoredCargoCount <= 0) {
          restoredPhase = 'READY_TO_SPIN';
          restoredCargoOffer = [];
        } else if (restoredCargoOffer.length === 0) {
          const fallbackCargoSeq = s.cargoSeqInAttempt;
          const fallbackCargoStream = createShopRngStream(
            s.runSeed,
            hydratedNightNumber,
            500 + s.nightRetryCount * 40 + fallbackCargoSeq,
          );
          s.cargoSeqInAttempt += 1;
          restoredCargoOffer = drawCargoOffer(
            hydratedNightNumber,
            fallbackCargoStream,
            fallbackCargoSeq,
          );
        }
      } else {
        restoredCargoCount = 0;
        restoredCargoOffer = [];
      }

      let finalWorkshopItems = restoredWorkshopItems;
      if (restoredPhase === 'WORKSHOP' && finalWorkshopItems.length === 0) {
        finalWorkshopItems = drawShopItems(
          savedWorkshopMode === 'retry'
            ? savedWorkshopTargetNight
            : Math.max(1, (saved.level || 2) - 1),
          s.rngStreams.shop,
          restoredRestockCount,
        );
      }

      s.turnPhase = restoredPhase;
      s.turnIndex =
        typeof saved.turnIndex === 'number'
          ? Math.max(0, Math.trunc(saved.turnIndex))
          : toInternalTurnIndex(saved.turnNumber || 1);
      s.turnNumber = toDisplayTurnNumber(s.turnIndex);
      s.trust = Math.max(0, Math.min(MAX_TRUST, saved.trust ?? MAX_TRUST));
      s.nightTurnCount =
        typeof saved.nightTurnCount === 'number' &&
        Number.isFinite(saved.nightTurnCount)
          ? Math.max(0, Math.trunc(saved.nightTurnCount))
          : 0;
      s.nightRescued = saved.nightRescued ?? saved.nightRescuedCount ?? 0;
      s.nightStranded = saved.nightStranded || 0;
      s.nightStrandedBoats =
        typeof saved.nightStrandedBoats === 'number' &&
        Number.isFinite(saved.nightStrandedBoats)
          ? Math.max(0, Math.trunc(saved.nightStrandedBoats))
          : s.nightStranded;
      s.nightCoinsEarned =
        typeof saved.nightCoinsEarned === 'number' &&
        Number.isFinite(saved.nightCoinsEarned)
          ? Math.max(0, Math.trunc(saved.nightCoinsEarned))
          : 0;
      s.nightRecords = saved.nightRecords ? {...saved.nightRecords} : {};
      const loadedMeta = loadMetaProgression();
      let mergedChapters = sanitizeCompletedChapters([
        ...(loadedMeta.completedChapters ?? []),
        ...(saved.completedChapters ?? []),
      ]);
      if (
        isWorkshopHydrate &&
        savedWorkshopMode === 'dawn' &&
        isChapterFinalNight(restoredWorkshopClearedNight)
      ) {
        mergedChapters = markChapterCompleted(
          mergedChapters,
          getChapterForNight(restoredWorkshopClearedNight),
        );
      }
      s.completedChapters = mergedChapters;
      setCompletedChaptersUI(mergedChapters);
      s.pendingBoatAdvance =
        restoredPhase === 'CARGO_DELIVERED'
          ? Boolean(saved.pendingBoatAdvance)
          : false;
      s.legacyPostCargoPhase =
        restoredPhase === 'CARGO_DELIVERED'
          ? saved.legacyPostCargoPhase ?? null
          : null;
      s.committedPostShine = null;
      s.positions = restoredPos;
      s.stoppedIndices = restoredStopped;
      s.nudgeOffsets = restoredOffsets;
      s.locked = restoredLocked;
      s.springs = savedSprings;
      s.springsMax = savedSpringsMax;
      s.springRecoveryCounter = savedRecoveryCounter;
      s.selectedReel = saved.selectedReel ?? 0;
      s.totalRescued = saved.totalRescued ?? saved.stats?.totalRescued ?? 0;
      s.totalStranded = saved.totalStranded ?? saved.stats?.totalStranded ?? 0;
      s.totalStrandedBoats =
        saved.totalStrandedBoats ??
        saved.strandedBoats ??
        saved.stats?.totalStrandedBoats ??
        s.totalStranded;
      s.simultaneousRescues =
        saved.simultaneousRescues ?? saved.stats?.simultaneousRescues ?? 0;
      s.seagullSpawnedTurns = Array.isArray(saved.seagullSpawnedTurns)
        ? saved.seagullSpawnedTurns.filter(
            (n) => typeof n === 'number' && Number.isFinite(n),
          )
        : [];
      s.announcedBoatTypes = Array.isArray(saved.announcedBoatTypes)
        ? saved.announcedBoatTypes.filter(
            (k): k is BoatKind =>
              k === 'small' ||
              k === 'convoy' ||
              k === 'merchant' ||
              k === 'fast' ||
              k === 'fog' ||
              k === 'twin' ||
              k === 'flagship' ||
              k === 'liner',
          )
        : [];
      s.seenConvoyHint = Boolean(
        saved.seenConvoyHint || s.announcedBoatTypes.includes('convoy'),
      );
      s.seenTwinHint = Boolean(
        saved.seenTwinHint || s.announcedBoatTypes.includes('twin'),
      );
      s.seenFogHint = Boolean(
        saved.seenFogHint || s.announcedBoatTypes.includes('fog'),
      );
      s.seenMirrorFlipHint = Boolean(saved.seenMirrorFlipHint);
      // Temporary mirror flips are never persisted across reloads before Shine
      s.flippedMirrorSlotIds = new Set<string>();
      s.pendingCargoCount = restoredCargoCount;
      s.pendingCargoOffer = [...restoredCargoOffer];
      s.postCargoAction = restoredPostCargo;
      s.workshopShopItems = finalWorkshopItems.map((it) => ({...it}));
      s.workshopClearedNight = restoredWorkshopClearedNight;
      s.workshopRestockCount = restoredRestockCount;
      setNightRecordsUI({...s.nightRecords});

      const rawEntrySnap = saved.workshopEntrySnapshot;
      const normEntryReels = rawEntrySnap
        ? normalizeReelsArray(rawEntrySnap.reels)
        : null;
      if (
        rawEntrySnap &&
        normEntryReels &&
        Array.isArray(rawEntrySnap.workshopShopItems)
      ) {
        const entryShop = sanitizeShopItems(rawEntrySnap.workshopShopItems);
        const entryStops = wrapPositionsForReels(
          rawEntrySnap.stopIndices,
          normEntryReels,
        );
        const entryWick =
          typeof rawEntrySnap.wickLevel === 'number' &&
          Number.isFinite(rawEntrySnap.wickLevel)
            ? Math.max(
                DEFAULT_WICK_LEVEL,
                Math.min(MAX_WICK_LEVEL, Math.trunc(rawEntrySnap.wickLevel)),
              )
            : savedWickLevel;
        const entrySpringsMax =
          typeof rawEntrySnap.springsMax === 'number' &&
          rawEntrySnap.springsMax >= 1
            ? Math.min(MAX_SPRINGS_MAX, Math.trunc(rawEntrySnap.springsMax))
            : savedSpringsMax;
        s.workshopEntrySnapshot = {
          coins:
            typeof rawEntrySnap.coins === 'number'
              ? Math.max(0, Math.trunc(rawEntrySnap.coins))
              : restoredCoins,
          wickLevel: entryWick,
          springsMax: entrySpringsMax,
          reels: cloneReels(normEntryReels),
          workshopShopItems:
            entryShop.length > 0
              ? entryShop
              : finalWorkshopItems.map((it) => ({...it})),
          workshopRestockCount:
            typeof rawEntrySnap.workshopRestockCount === 'number'
              ? Math.max(0, Math.trunc(rawEntrySnap.workshopRestockCount))
              : 0,
          stopIndices: entryStops,
          shopStreamState:
            typeof rawEntrySnap.shopStreamState === 'number' &&
            Number.isFinite(rawEntrySnap.shopStreamState)
              ? rawEntrySnap.shopStreamState | 0
              : s.rngStreams.shop.state,
        };
      } else if (restoredPhase === 'WORKSHOP') {
        s.workshopEntrySnapshot = {
          coins: restoredCoins,
          wickLevel: savedWickLevel,
          springsMax: savedSpringsMax,
          reels: cloneReels(s.reels),
          workshopShopItems: finalWorkshopItems.map((it) => ({...it})),
          workshopRestockCount: restoredRestockCount,
          stopIndices: Array<number>(s.reels.length).fill(0),
          shopStreamState: s.rngStreams.shop.state,
        };
      } else {
        s.workshopEntrySnapshot = null;
      }

      const curLayout = seaLayoutRef.current;
      let maxOrder = 0;
      const rehydrateBoat = (b: PersistedBoatData, idx: number): ActiveBoat => {
        const order = typeof b.spawnOrder === 'number' ? b.spawnOrder : idx + 1;
        if (order > maxOrder) maxOrder = order;
        const kind = b.type ?? b.kind;
        const speed =
          kind === 'liner' || kind === 'twin'
            ? 0.5
            : typeof b.advanceSteps === 'number'
              ? b.advanceSteps
              : typeof b.speed === 'number'
                ? b.speed
                : getBoatSpeed(kind);
        const cfgLinerReq =
          getNightCampaignConfig(hydratedNightNumber).boatSpawns.find(
            (sp) => sp.type === 'liner',
          )?.requiredLight ?? OCEAN_LINER_LANE_REQ;
        const fallbackLinerLaneReq =
          savedGameMode === 'rough'
            ? Math.round(cfgLinerReq * 1.5)
            : cfgLinerReq;
        const laneRequired: [number, number, number] | undefined =
          kind === 'liner'
            ? Array.isArray(b.laneRequired) && b.laneRequired.length === 3
              ? [
                  Math.max(0, Math.trunc(b.laneRequired[0])),
                  Math.max(0, Math.trunc(b.laneRequired[1])),
                  Math.max(0, Math.trunc(b.laneRequired[2])),
                ]
              : [
                  fallbackLinerLaneReq,
                  fallbackLinerLaneReq,
                  fallbackLinerLaneReq,
                ]
            : undefined;
        const rawSavedLinerRem =
          Array.isArray(b.linerLights) && b.linerLights.length === 3
            ? b.linerLights
            : Array.isArray(b.laneRemaining) && b.laneRemaining.length === 3
              ? b.laneRemaining
              : null;
        const laneRemaining: [number, number, number] | undefined =
          kind === 'liner'
            ? rawSavedLinerRem
              ? [
                  Math.max(0, Math.trunc(rawSavedLinerRem[0])),
                  Math.max(0, Math.trunc(rawSavedLinerRem[1])),
                  Math.max(0, Math.trunc(rawSavedLinerRem[2])),
                ]
              : [...(laneRequired ?? [fallbackLinerLaneReq, fallbackLinerLaneReq, fallbackLinerLaneReq])]
            : undefined;
        const twinLanes: [LaneIndex, LaneIndex] | undefined =
          kind === 'twin'
            ? Array.isArray(b.lanes) && b.lanes.length === 2
              ? b.lanes[0] === 1
                ? [1, 2]
                : [0, 1]
              : b.lane === 1
                ? [1, 2]
                : [0, 1]
            : undefined;
        const twinLights: [number, number] | undefined =
          kind === 'twin'
            ? Array.isArray(b.twinLights) && b.twinLights.length === 2
              ? [
                  Math.max(0, Math.trunc(b.twinLights[0] ?? 0)),
                  Math.max(0, Math.trunc(b.twinLights[1] ?? 0)),
                ]
              : [
                  Math.max(0, Math.ceil((b.remainingLight ?? b.reqLight) / 2)),
                  Math.max(0, Math.floor((b.remainingLight ?? b.reqLight) / 2)),
                ]
            : undefined;
        const totalReq = laneRequired
          ? laneRequired[0] + laneRequired[1] + laneRequired[2]
          : twinLights
            ? Math.max(b.reqLight, twinLights[0] + twinLights[1])
            : b.reqLight;
        const remainingLight = laneRemaining
          ? laneRemaining[0] + laneRemaining[1] + laneRemaining[2]
          : twinLights
            ? twinLights[0] + twinLights[1]
            : typeof b.remainingLight === 'number'
              ? Math.max(0, Math.trunc(b.remainingLight))
              : Math.max(0, totalReq - (b.deliveredLight ?? 0));
        const deliveredLight = Math.max(0, totalReq - remainingLight);
        const effLane =
          kind === 'liner' ? 1 : twinLanes ? twinLanes[0] : b.lane;
        const exactGrace =
          typeof b.grace === 'number' && Number.isFinite(b.grace)
            ? b.grace
            : b.maxGrace;
        return {
          id: b.id,
          kind,
          name: b.name,
          lane: effLane,
          lanes: twinLanes,
          reqLight: totalReq,
          convoyUnitLight:
            kind === 'convoy'
              ? Math.max(
                  1,
                  Math.trunc(
                    b.convoyUnitLight ??
                      Math.round(totalReq / Math.max(1, b.convoyTotalCount ?? 1)),
                  ),
                )
              : b.convoyUnitLight,
          convoyTotalCount: b.convoyTotalCount,
          laneRequired,
          laneRemaining,
          linerLights: laneRemaining ? [...laneRemaining] : undefined,
          twinLights,
          grace: exactGrace,
          maxGrace: b.maxGrace,
          speed,
          deliveredLight,
          remainingLight,
          singleShot: Boolean(
            b.singleShot || kind === 'flagship' || kind === 'fog',
          ),
          spawnOrder: order,
          uid: b.uid,
          status: 'DRIFTING',
          x: curLayout.graceToX(exactGrace),
          y: curLayout.rowY[effLane],
          targetX: curLayout.graceToX(exactGrace),
          lanternLitProgress: 0,
          alpha: 1,
        };
      };

      const allowHydratedLiner = nightHasOceanLiner(hydratedNightNumber);
      const isUnimplementedWorkshop =
        restoredPhase === 'WORKSHOP' && !hasNightConfig(hydratedNightNumber);
      s.activeBoats = isUnimplementedWorkshop
        ? []
        : (saved.activeBoats || [])
            .map(rehydrateBoat)
            .filter((b) => allowHydratedLiner || b.kind !== 'liner');
      s.nextSpawnOrder = maxOrder + 1;
      if (isUnimplementedWorkshop) {
        s.pendingSpawns = [];
      } else if (Array.isArray(saved.pendingSpawns)) {
        s.pendingSpawns = saved.pendingSpawns
          .filter((sp) => allowHydratedLiner || sp.kind !== 'liner')
          .map((sp) => ({
            ...sp,
            speed:
              sp.kind === 'liner'
                ? 0.5
                : typeof sp.speed === 'number'
                  ? sp.speed
                  : getBoatSpeed(sp.kind),
          }));
      } else {
        s.pendingSpawns = (saved.queuedBoats || [])
          .filter((qb) => allowHydratedLiner || (qb.type ?? qb.kind) !== 'liner')
          .map((qb) => {
            const qKind = qb.type ?? qb.kind;
            return {
              spawnTurnIndex: s.turnIndex + 1,
              id: qb.id,
              kind: qKind,
              name: qb.name,
              reqLight: qb.reqLight,
              grace: qb.grace,
              maxGrace: qb.maxGrace,
              speed:
                qKind === 'liner'
                  ? 0.5
                  : typeof qb.advanceSteps === 'number'
                    ? qb.advanceSteps
                    : typeof qb.speed === 'number'
                      ? qb.speed
                      : getBoatSpeed(qKind),
              lane: qb.lane,
              singleShot: Boolean(
                qb.singleShot || qKind === 'flagship' || qKind === 'fog',
              ),
            };
          });
      }

      const validLinerStatus =
        saved.linerRescued === true
          ? ('rescued' as const)
          : saved.linerStatus === 'before_spawn' ||
              saved.linerStatus === 'active' ||
              saved.linerStatus === 'rescued'
            ? saved.linerStatus
            : null;
      if (validLinerStatus) {
        s.linerStatus = validLinerStatus;
      } else if (s.activeBoats.some((b) => b.kind === 'liner')) {
        s.linerStatus = 'active';
      } else if (s.pendingSpawns.some((sp) => sp.kind === 'liner')) {
        s.linerStatus = 'before_spawn';
      } else if (
        nightHasOceanLiner(saved.level || 1) &&
        s.turnIndex >= toInternalTurnIndex(6)
      ) {
        s.linerStatus = 'rescued';
      } else {
        s.linerStatus = 'before_spawn';
      }

      if (s.linerStatus !== 'before_spawn') {
        s.pendingSpawns = s.pendingSpawns.filter((sp) => sp.kind !== 'liner');
      }

      const previewPos = wrapPositionsForReels(
        saved.workshopPreviewPos,
        s.reels,
        zeroPos,
      );
      s.solution = solveOptics(
        s.reels,
        restoredPhase === 'WORKSHOP' ? previewPos : s.positions,
        s.wickLevel,
      );
      if (
        restoredPhase === 'ADJUSTING' &&
        !s.seenMirrorFlipHint &&
        hasVisibleFlippableMirror(s.reels, s.positions)
      ) {
        s.seenMirrorFlipHint = true;
        setNightNoticeUI({
          getText: (l) => UI_TEXT[l].mirrorFlipFirstHint,
          tone: 'cyan',
        });
      }

      levelStartScoreRef.current = saved.levelStartScore ?? saved.score ?? 0;
      prevLevelRef.current = hydratedNightNumber;
      runWonRef.current = saved.status === 'VICTORY';

      setReelsUI(cloneReels(s.reels));
      setSpinDisplayPosUI([...s.positions]);
      setColSpinningUI(Array<boolean>(s.reels.length).fill(false));
      setNudgeAnimUI(Array<'up' | 'down' | null>(s.reels.length).fill(null));
      setNudgeNonceUI(Array<number>(s.reels.length).fill(0));
      setSparePartsUI([...s.spareParts]);
      setWorkshopShopItemsUI(finalWorkshopItems.map((it) => ({...it})));
      setWorkshopRestockCountUI(restoredRestockCount);
      setWorkshopModeUI(savedWorkshopMode);
      setWorkshopTargetNightUI(savedWorkshopTargetNight);
      setNightRetryCountUI(savedNightRetryCount);
      setTotalRetryCountUI(savedTotalRetryCount);
      setGameModeUI(savedGameMode);
      setLastVictoryResultUI(s.lastVictoryResult);
      setWorkshopTabUI('parts');
      setActiveWorkshopToolUI('none');
      setWorkshopFeedbackUI(null);
      setSelectedShopItemIdUI(null);
      setPendingShopReplaceUI(null);
      setPendingCargoCountUI(restoredCargoCount);
      setPendingCargoOfferUI([...restoredCargoOffer]);
      setPostCargoActionUI(restoredPostCargo);
      setSelectedCargoIdxUI(null);
      setPendingCargoReplaceUI(null);
      setCargoFeedbackUI(null);
      setWorkshopPreviewPos(previewPos);
      const hydratedStatus: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY' =
        saved.status === 'GAME_OVER' ||
        (saved.phase === 'defeat' && saved.status !== 'START')
          ? 'GAME_OVER'
          : saved.status || 'START';
      const hydratedNight = hydratedNightNumber;
      const hydratedFailInfo =
        saved.failInfo ??
        (hydratedStatus === 'GAME_OVER' || saved.hasDefeatSave
          ? {
              night: hydratedNight,
              wreckedIds: [],
              fallbackNames: [],
              reason: saved.defeatReason ?? ('trust_zero' as const),
            }
          : null);
      const hydratedHasDefeat =
        hydratedStatus === 'GAME_OVER' ||
        Boolean(saved.hasDefeatSave && hydratedFailInfo !== null);

      setLastNightSummaryUI(saved.lastNightSummary ?? null);
      setFailInfoUI(hydratedFailInfo);
      failInfoRef.current = hydratedFailInfo;
      setHasSavedRunUI(
        Boolean(
          hydratedHasDefeat ||
            (hydratedStatus !== 'VICTORY' &&
              saved.hasActiveRun &&
              (hydratedNight > 1 ||
                saved.turnNumber > 1 ||
                restoredPhase === 'ADJUSTING' ||
                restoredPhase === 'CARGO_DELIVERED' ||
                restoredPhase === 'WORKSHOP' ||
                saved.score > 0 ||
                restoredCoins > 0 ||
                savedNightRetryCount > 0 ||
                savedTotalRetryCount > 0 ||
                savedWickLevel > DEFAULT_WICK_LEVEL ||
                savedSpringsMax > DEFAULT_SPRINGS_MAX ||
                restoredOffsets.some((d) => d !== 0) ||
                restoredLocked.some(Boolean) ||
                savedSprings < savedSpringsMax)),
        ),
      );

      setGameState({
        status: hydratedStatus,
        level: hydratedNight,
        score: saved.score || 0,
      });
      syncUIFromSim();
    } catch {
      // Ignore corrupt save data
    }
  }, [autoStartPending, persistenceEnabled, startLevel, syncUIFromSim]);

  const writeSavePayloadNow = useCallback(
    (overrides?: {
      status?: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY';
      level?: number;
      score?: number;
      levelStartScore?: number;
      turnPhase?: TurnPhase;
      turnIndex?: number;
      trust?: number;
      linerStatus?: LinerStatus;
      coins?: number;
      stars?: number;
      springs?: number;
      springRecoveryCounter?: number;
      reels?: ReelRing[];
      positions?: number[];
      stoppedIndices?: number[];
      nudgeOffsets?: number[];
      locked?: boolean[];
      activeBoats?: TurnResolutionBoatInput[];
      pendingSpawns?: ScheduledBoatSpawn[];
      seagullSpawnedTurns?: number[];
      rngStreams?: RunRngStreams;
      cargoSeqInAttempt?: number;
      nightTurnCount?: number;
      nightRescued?: number;
      nightStranded?: number;
      nightStrandedBoats?: number;
      nightCoinsEarned?: number;
      nightRecords?: Partial<Record<number, NightRecord | null>>;
      completedChapters?: number[];
      pendingBoatAdvance?: boolean;
      legacyPostCargoPhase?: LegacyPostCargoPhase;
      workshopShopItems?: ShopItem[];
      workshopClearedNight?: number;
      workshopRestockCount?: number;
      workshopMode?: WorkshopMode;
      workshopTargetNight?: number;
      workshopEntrySnapshot?: WorkshopEntrySnapshot | null;
      preNightSnapshot?: typeof simRef.current.preNightSnapshot;
      workshopPreviewPos?: number[];
      pendingCargoOffer?: OpticalPartId[];
      pendingCargoCount?: number;
      postCargoAction?: PostCargoAction;
      lastNightSummary?: {night: number; rescued: number; stranded: number} | null;
      stats?: {
        totalRescued: number;
        totalStranded: number;
        totalStrandedBoats?: number;
        simultaneousRescues: number;
        maxIrradiationOutput?: number;
        matchCount?: number;
      };
      lastVictoryResult?: VictoryResult | null;
      victoryCommitted?: boolean;
      failInfo?: {
        night: number;
        wreckedIds: string[];
        fallbackNames: string[];
        reason?: 'liner_timeout' | 'trust_zero';
      } | null;
    }) => {
      const s = simRef.current;
      const curStatus = overrides?.status ?? gameStateRef.current.status;
      const curLevel = overrides?.level ?? gameStateRef.current.level;
      const curScore = overrides?.score ?? gameStateRef.current.score;
      const curLevelStartScore =
        overrides?.levelStartScore ?? levelStartScoreRef.current;
      const curTurnIndex = overrides?.turnIndex ?? s.turnIndex;
      const curTrust = overrides?.trust ?? s.trust;
      const curLinerStatus = overrides?.linerStatus ?? s.linerStatus;
      const curCoins = overrides?.coins ?? s.coins;
      const curStars = overrides?.stars ?? s.stars;
      const curSprings = overrides?.springs ?? s.springs;
      const curRecovery =
        overrides?.springRecoveryCounter ?? s.springRecoveryCounter;
      const curReels = overrides?.reels ?? s.reels;
      const curPositions = overrides?.positions ?? s.positions;
      const curStopped = overrides?.stoppedIndices ?? s.stoppedIndices;
      const curNudges = overrides?.nudgeOffsets ?? s.nudgeOffsets;
      const curLocked = overrides?.locked ?? s.locked;
      const curPendingSpawns = overrides?.pendingSpawns ?? s.pendingSpawns;
      const curSeagullTurns =
        overrides?.seagullSpawnedTurns ?? s.seagullSpawnedTurns;
      const curStreams = overrides?.rngStreams ?? s.rngStreams;
      const curCargoSeq = overrides?.cargoSeqInAttempt ?? s.cargoSeqInAttempt;
      const curNightTurnCount = overrides?.nightTurnCount ?? s.nightTurnCount;
      const curNightRescued = overrides?.nightRescued ?? s.nightRescued;
      const curNightStranded = overrides?.nightStranded ?? s.nightStranded;
      const curNightStrandedBoats =
        overrides?.nightStrandedBoats ?? s.nightStrandedBoats;
      const curNightCoinsEarned =
        overrides?.nightCoinsEarned ?? s.nightCoinsEarned;
      const curNightRecords = overrides?.nightRecords ?? s.nightRecords;
      const curCompletedChapters =
        overrides?.completedChapters ?? s.completedChapters;
      const curPendingBoatAdvance =
        overrides?.pendingBoatAdvance ?? s.pendingBoatAdvance;
      const curLegacyPostCargo =
        overrides && 'legacyPostCargoPhase' in overrides
          ? overrides.legacyPostCargoPhase ?? null
          : s.legacyPostCargoPhase;
      const curShopItems = overrides?.workshopShopItems ?? s.workshopShopItems;
      const curWorkshopClearedNight =
        overrides?.workshopClearedNight ?? s.workshopClearedNight;
      const curWorkshopRestockCount =
        overrides?.workshopRestockCount ?? s.workshopRestockCount;
      const curWorkshopMode = overrides?.workshopMode ?? s.workshopMode;
      const curWorkshopTargetNight =
        overrides?.workshopTargetNight ?? s.workshopTargetNight;
      const curEntrySnap =
        overrides && 'workshopEntrySnapshot' in overrides
          ? overrides.workshopEntrySnapshot ?? null
          : s.workshopEntrySnapshot;
      const curPreNightSnap = overrides?.preNightSnapshot ?? s.preNightSnapshot;
      const curPreviewPos = overrides?.workshopPreviewPos ?? workshopPreviewPos;
      const curCargoOffer =
        overrides?.pendingCargoOffer ?? s.pendingCargoOffer;
      const curCargoCount =
        overrides?.pendingCargoCount ?? s.pendingCargoCount;
      const curPostCargo =
        overrides && 'postCargoAction' in overrides
          ? overrides.postCargoAction ?? null
          : s.postCargoAction;
      const curLastSummary =
        overrides && 'lastNightSummary' in overrides
          ? overrides.lastNightSummary ?? null
          : lastNightSummaryUI;
      const curStats = overrides?.stats ?? {
        totalRescued: s.totalRescued,
        totalStranded: s.totalStranded,
        totalStrandedBoats: s.totalStrandedBoats,
        simultaneousRescues: s.simultaneousRescues,
        maxIrradiationOutput: s.maxIrradiationOutput,
        matchCount: s.matchCount,
      };
      const curTotalStrandedBoats =
        curStats.totalStrandedBoats ?? s.totalStrandedBoats;
      const curVictoryResult =
        overrides && 'lastVictoryResult' in overrides
          ? overrides.lastVictoryResult ?? null
          : s.lastVictoryResult;
      const curVictoryCommitted =
        overrides && 'victoryCommitted' in overrides
          ? Boolean(overrides.victoryCommitted)
          : s.victoryCommitted;
      const curFailInfo =
        overrides && 'failInfo' in overrides
          ? overrides.failInfo ?? null
          : failInfoUI;

      const serializeBoat = (
        b: ActiveBoat | TurnResolutionBoatInput,
      ): PersistedBoatData => ({
        id: b.id,
        kind: b.kind,
        type: b.kind,
        name: b.name,
        lane: b.lane,
        lanes: b.lanes ? [...b.lanes] : undefined,
        reqLight: b.reqLight,
        convoyUnitLight: b.convoyUnitLight,
        convoyTotalCount: b.convoyTotalCount,
        laneRequired: b.laneRequired ? [...b.laneRequired] : undefined,
        laneRemaining: b.laneRemaining ? [...b.laneRemaining] : undefined,
        linerLights:
          b.kind === 'liner'
            ? [
                ...(b.laneRemaining ??
                  b.linerLights ??
                  b.laneRequired ?? [
                    OCEAN_LINER_LANE_REQ,
                    OCEAN_LINER_LANE_REQ,
                    OCEAN_LINER_LANE_REQ,
                  ]),
              ]
            : undefined,
        twinLights: b.twinLights ? [...b.twinLights] : undefined,
        grace: b.grace,
        maxGrace: b.maxGrace,
        speed: b.speed,
        advanceSteps: b.speed,
        coinReward: getBoatCoinReward(b.kind),
        deliveredLight: b.deliveredLight,
        remainingLight: getBoatRemainingLightTotal(b),
        singleShot: b.singleShot,
        spawnOrder: b.spawnOrder,
        uid: b.uid,
      });

      const rawTurnPhase = overrides?.turnPhase ?? s.turnPhase;
      const savedTurnPhase: TurnPhase =
        curStatus === 'GAME_OVER' && rawTurnPhase === 'ILLUMINATING'
          ? 'READY_TO_SPIN'
          : rawTurnPhase;

      const boatsForSave = overrides?.activeBoats
        ? overrides.activeBoats.map(serializeBoat)
        : s.activeBoats
            .filter((b) => b.status === 'DRIFTING')
            .map(serializeBoat);

      const hasDefeatSave =
        curStatus === 'GAME_OVER' ||
        (curStatus === 'START' && curFailInfo !== null);
      const isActiveRun =
        curStatus === 'PLAYING' ||
        (curStatus === 'START' &&
          curFailInfo === null &&
          curTrust > 0 &&
          (boatsForSave.length > 0 ||
            curPendingSpawns.length > 0 ||
            savedTurnPhase === 'CARGO_DELIVERED' ||
            savedTurnPhase === 'WORKSHOP'));

      setHasSavedRunUI(
        Boolean(
          hasDefeatSave ||
            (isActiveRun &&
              (curLevel > 1 ||
                curTurnIndex > 0 ||
                savedTurnPhase === 'ADJUSTING' ||
                savedTurnPhase === 'CARGO_DELIVERED' ||
                savedTurnPhase === 'WORKSHOP' ||
                curScore > 0 ||
                curStars > 0 ||
                curCoins > 0 ||
                s.nightRetryCount > 0 ||
                s.totalRetryCount > 0 ||
                s.wickLevel > DEFAULT_WICK_LEVEL ||
                s.springsMax > DEFAULT_SPRINGS_MAX ||
                curNudges.some((d) => d !== 0) ||
                curLocked.some(Boolean) ||
                curSprings < s.springsMax)),
        ),
      );

      const savedPositions =
        savedTurnPhase === 'SPINNING' ? [...curStopped] : [...curPositions];
      const savedPhase: PersistedSaveData['phase'] =
        curStatus === 'GAME_OVER'
          ? 'defeat'
          : curStatus === 'VICTORY'
            ? 'victory'
            : curStatus === 'START'
              ? 'title'
              : savedTurnPhase === 'WORKSHOP'
                ? 'workshop'
                : savedTurnPhase === 'CARGO_DELIVERED'
                  ? 'cargo'
                  : 'night';

      const payload: PersistedSaveData = {
        v: 1,
        saveVersion: CURRENT_SAVE_VERSION,
        status:
          curStatus === 'GAME_OVER' ||
          curStatus === 'VICTORY' ||
          curStatus === 'PLAYING'
            ? curStatus
            : 'START',
        phase: savedPhase,
        defeatReason: curFailInfo?.reason,
        nightNumber: curLevel,
        hasDefeatSave,
        hasActiveRun: isActiveRun,
        gameMode: s.gameMode,
        level: curLevel,
        score: curScore,
        stars: curStars,
        coins: curCoins,
        wickLevel: s.wickLevel,
        maxIrradiationOutput:
          curStats.maxIrradiationOutput ?? s.maxIrradiationOutput,
        matchCount: curStats.matchCount ?? s.matchCount,
        lastVictoryResult: curVictoryResult,
        victoryCommitted: curVictoryCommitted,
        levelStartScore: curLevelStartScore,
        turnPhase: savedTurnPhase,
        turnIndex: curTurnIndex,
        turnNumber: toDisplayTurnNumber(curTurnIndex),
        trust: curTrust,
        linerStatus: curLinerStatus,
        linerRescued: curLinerStatus === 'rescued',
        nightTurnCount: curNightTurnCount,
        nightRescued: curNightRescued,
        nightRescuedCount: curNightRescued,
        nightStranded: curNightStranded,
        nightStrandedBoats: curNightStrandedBoats,
        strandedBoats: curTotalStrandedBoats,
        totalStrandedBoats: curTotalStrandedBoats,
        nightCoinsEarned: curNightCoinsEarned,
        nightRecords: {...curNightRecords},
        completedChapters: [...curCompletedChapters],
        reels: cloneReels(curReels),
        preCandidateReels: cloneReels(s.preCandidateReels),
        spareParts: [...s.spareParts],
        preCandidateSpares: [...s.preCandidateSpares],
        seagullSpawnedTurns: [...curSeagullTurns],
        announcedBoatTypes: [...s.announcedBoatTypes],
        seenConvoyHint: s.seenConvoyHint,
        seenTwinHint: s.seenTwinHint,
        seenFogHint: s.seenFogHint,
        seenMirrorFlipHint: s.seenMirrorFlipHint,
        pendingCargoOffer: [...curCargoOffer],
        pendingCargoCount: curCargoCount,
        postCargoAction: curPostCargo,
        pendingBoatAdvance: curPendingBoatAdvance,
        legacyPostCargoPhase: curLegacyPostCargo,
        workshopShopItems: curShopItems.map((it) => ({...it})),
        workshopClearedNight: curWorkshopClearedNight,
        workshopRestockCount: curWorkshopRestockCount,
        workshopMode: curWorkshopMode,
        workshopTargetNight: curWorkshopTargetNight,
        fourthReelAdded: s.fourthReelAdded,
        runSeed: s.runSeed,
        rngStreams: cloneRngStreams(curStreams),
        nightRetryCount: s.nightRetryCount,
        cargoSeqInAttempt: curCargoSeq,
        totalRetryCount: s.totalRetryCount,
        workshopEntrySnapshot: curEntrySnap
          ? {
              coins: curEntrySnap.coins,
              wickLevel: curEntrySnap.wickLevel,
              springsMax: curEntrySnap.springsMax,
              reels: cloneReels(curEntrySnap.reels),
              workshopShopItems: curEntrySnap.workshopShopItems.map(
                (it) => ({...it}),
              ),
              workshopRestockCount: curEntrySnap.workshopRestockCount,
              stopIndices: [...curEntrySnap.stopIndices],
              shopStreamState: curEntrySnap.shopStreamState,
            }
          : null,
        preNightSnapshot: {
          ...curPreNightSnap,
          gameMode: curPreNightSnap.gameMode,
          runSeed: curPreNightSnap.runSeed,
          rngStreams: cloneRngStreams(curPreNightSnap.rngStreams),
          nightRetryCount: curPreNightSnap.nightRetryCount,
          cargoSeqInAttempt: curPreNightSnap.cargoSeqInAttempt,
          stars: curPreNightSnap.stars,
          coins: curPreNightSnap.coins,
          wickLevel: curPreNightSnap.wickLevel,
          linerStatus: curPreNightSnap.linerStatus,
          reels: cloneReels(curPreNightSnap.reels),
          spareParts: [...curPreNightSnap.spareParts],
          pendingChoices: [...curPreNightSnap.pendingChoices],
          workshopShopItems: curPreNightSnap.workshopShopItems.map((it) => ({
            ...it,
          })),
          workshopClearedNight: curPreNightSnap.workshopClearedNight,
          workshopRestockCount: curPreNightSnap.workshopRestockCount,
          maxIrradiationOutput: curPreNightSnap.maxIrradiationOutput,
          matchCount: curPreNightSnap.matchCount,
          stopIndices: [...curPreNightSnap.stopIndices],
        },
        positions: savedPositions,
        stoppedIndices: [...curStopped],
        settledPositions: [...curStopped],
        nudgeOffsets: [...curNudges],
        deltas: [...curNudges],
        lockedReels: [...curLocked],
        locked: [...curLocked],
        springs: curSprings,
        springsMax: s.springsMax,
        springRecoveryCounter: curRecovery,
        windups: curSprings,
        selectedReel: s.selectedReel,
        activeBoats: boatsForSave,
        pendingSpawns: curPendingSpawns.map((sp) => ({...sp})),
        candidateChoices: [],
        selectedCandidateIdx: null,
        newParts: [],
        workshopPreviewPos: [...curPreviewPos],
        lastNightSummary: curLastSummary,
        stats: {...curStats},
        totalRescued: curStats.totalRescued,
        totalStranded: curStats.totalStranded,
        simultaneousRescues: curStats.simultaneousRescues,
        failInfo: curFailInfo,
        assistOn,
        sfxMuted,
        musicMuted,
      };

      try {
        window.localStorage.setItem(SAVE_STORAGE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota errors
      }
    },
    [
      assistOn,
      failInfoUI,
      lastNightSummaryUI,
      musicMuted,
      sfxMuted,
      workshopPreviewPos,
    ],
  );

  const writeSavePayloadNowRef = useRef(writeSavePayloadNow);
  writeSavePayloadNowRef.current = writeSavePayloadNow;

  useEffect(() => {
    const flushSave = () => {
      if (!hasHydratedSaveRef.current) return;
      if (
        simRef.current.turnPhase === 'ILLUMINATING' &&
        gameStateRef.current.status === 'PLAYING'
      ) {
        return;
      }
      writeSavePayloadNowRef.current();
    };
    window.addEventListener('beforeunload', flushSave);
    return () => {
      window.removeEventListener('beforeunload', flushSave);
    };
  }, []);

  // Persist save state automatically whenever game progress or settings change
  useEffect(() => {
    if (!hasHydratedSaveRef.current) return;
    if (
      turnPhaseUI === 'ILLUMINATING' &&
      gameState.status !== 'GAME_OVER' &&
      gameState.status !== 'VICTORY'
    ) {
      return;
    }
    writeSavePayloadNow();
  }, [
    writeSavePayloadNow,
    gameState,
    turnPhaseUI,
    turnNumberUI,
    starsUI,
    coinsUI,
    wickLevelUI,
    trustUI,
    linerStatusUI,
    nightRetryCountUI,
    totalRetryCountUI,
    workshopModeUI,
    workshopTargetNightUI,
    springsUI,
    springsMaxUI,
    springRecoveryCounterUI,
    pendingNudgeCostUI,
    reelsUI,
    positionsUI,
    lockedReelsUI,
    nudgeOffsetsUI,
    remainingBoatsUI,
    sparePartsUI,
    workshopShopItemsUI,
    workshopRestockCountUI,
    pendingCargoOfferUI,
    pendingCargoCountUI,
    postCargoActionUI,
    workshopPreviewPos,
    lastNightSummaryUI,
    gameModeUI,
    lastVictoryResultUI,
    statsUI,
    failInfoUI,
    assistOn,
    sfxMuted,
    musicMuted,
  ]);

  const spawnSeagullsForTurn = useCallback(
    (nightNumber: number, turnIndex: number): number => {
      const s = simRef.current;
      const gullTargetCount = getSeagullSpawnCountForTurn(
        nightNumber,
        turnIndex,
      );
      if (
        gullTargetCount <= 0 ||
        s.seagullSpawnedTurns.includes(turnIndex)
      ) {
        return 0;
      }
      s.seagullSpawnedTurns = [...s.seagullSpawnedTurns, turnIndex];
      const gullRes = spawnSeagullsWithRng({
        reels: s.reels,
        positions: s.positions,
        count: gullTargetCount,
        gullStream: s.rngStreams.gull,
      });
      if (gullRes.spawnedCount > 0) {
        s.reels = gullRes.reels;
        setReelsUI(cloneReels(s.reels));
        gameAudio.playErrorBuzz();
      }
      return gullRes.spawnedCount;
    },
    [],
  );

  const setupNight = useCallback(
    (
      nightNum: number,
      openWorkshopFirst: boolean,
      overrideSpringsMax?: number,
    ) => {
      const s = simRef.current;
      const hasConfig = hasNightConfig(nightNum);
      const clampedNight = hasConfig
        ? getNightCampaignConfig(nightNum).nightNumber
        : Math.max(1, Math.trunc(nightNum) || 1);
      const extraGrace = assistOnRef.current ? getConfig('assistExtraGrace') : 0;
      const numCols = s.reels.length;
      const turn0Index = toInternalTurnIndex(1);

      s.turnIndex = turn0Index;
      s.turnNumber = toDisplayTurnNumber(turn0Index);
      s.trust = MAX_TRUST;
      s.nightTurnCount = 0;
      s.nightRescued = 0;
      s.nightStranded = 0;
      s.nightStrandedBoats = 0;
      s.nightCoinsEarned = 0;
      s.pendingBoatAdvance = false;
      s.legacyPostCargoPhase = null;
      s.committedPostShine = null;
      s.locked = Array<boolean>(numCols).fill(false);
      s.nudgeOffsets = Array<number>(numCols).fill(0);
      s.flippedMirrorSlotIds = new Set<string>();
      s.stoppedIndices = Array<number>(numCols).fill(0);
      s.positions = Array<number>(numCols).fill(0);
      s.spinVisualOffset = Array<number>(numCols).fill(0);
      s.particles = [];
      s.beamProgress = 0;
      s.illuminateResolved = false;
      s.postIlluminateDelay = 0.78;
      s.shineAnim = null;
      s.sailGlows = {};
      s.twinSailGlows = {};
      s.linerLampGlows = {};
      s.tagSettlePulses = {};
      s.harborResonances = [];
      s.surplusPops = [];
      s.shakeTimer = 0;
      s.inspectedMainCell = null;
      s.inspectedBoatUid = null;
      s.inspectedLane = null;
      s.nextSpawnOrder = 1;
      s.seagullSpawnedTurns = [];
      s.announcedBoatTypes = [];
      s.reels = clearAllSeagulls(s.reels);
      tagSlotBindingsRef.current.clear();

      const cap =
        overrideSpringsMax ?? (s.springsMax >= 1 ? s.springsMax : DEFAULT_SPRINGS_MAX);
      s.springsMax = cap;
      s.springs = cap;
      s.springRecoveryCounter = 0;
      s.selectedReel = 0;
      s.turnPhase = openWorkshopFirst ? 'WORKSHOP' : 'READY_TO_SPIN';

      if (!openWorkshopFirst) {
        const nightStreams = createNightRngStreams(
          s.runSeed,
          clampedNight,
          s.nightRetryCount,
        );
        s.rngStreams = {
          ...s.rngStreams,
          ...nightStreams,
        };
        s.cargoSeqInAttempt = 0;
      }

      const allSpawns = hasConfig
        ? createNightFleet(clampedNight, s.gameMode, extraGrace)
        : [];
      const rawTurn0Spawns = allSpawns.filter(
        (sp) => sp.spawnTurnIndex <= turn0Index,
      );
      s.pendingSpawns = allSpawns.filter(
        (sp) => sp.spawnTurnIndex > turn0Index,
      );
      const turn0Spawns = openWorkshopFirst
        ? rawTurn0Spawns.map((sp) => ({
            ...sp,
            lane: (sp.kind === 'liner' ? 1 : sp.fixedLane ?? 0) as 0 | 1 | 2,
          }))
        : spawnBoatsForTurn({
            dueSpawns: rawTurn0Spawns,
            laneStream: s.rngStreams.lane,
          });
      s.linerStatus = turn0Spawns.some((sp) => sp.kind === 'liner')
        ? 'active'
        : 'before_spawn';
      s.activeBoats = turn0Spawns.map((sp, i) =>
        buildBoatFromSpawn(sp, `n${clampedNight}_t0_${i}`, false),
      );

      let firstNewKind: BoatKind | null = null;
      let introHintKind: 'convoy' | 'twin' | 'fog' | null = null;
      for (const b of s.activeBoats) {
        if (b.kind === 'convoy' && !s.seenConvoyHint) {
          s.seenConvoyHint = true;
          if (!s.announcedBoatTypes.includes('convoy')) {
            s.announcedBoatTypes.push('convoy');
          }
          if (!openWorkshopFirst && !introHintKind) {
            introHintKind = 'convoy';
          }
        } else if (b.kind === 'twin' && !s.seenTwinHint) {
          s.seenTwinHint = true;
          if (!s.announcedBoatTypes.includes('twin')) {
            s.announcedBoatTypes.push('twin');
          }
          if (!openWorkshopFirst && !introHintKind) {
            introHintKind = 'twin';
          }
        } else if (b.kind === 'fog' && !s.seenFogHint) {
          s.seenFogHint = true;
          if (!s.announcedBoatTypes.includes('fog')) {
            s.announcedBoatTypes.push('fog');
          }
          if (!openWorkshopFirst && !introHintKind) {
            introHintKind = 'fog';
          }
        } else if (
          (b.kind === 'fast' || b.kind === 'liner') &&
          !s.announcedBoatTypes.includes(b.kind)
        ) {
          s.announcedBoatTypes.push(b.kind);
          if (!firstNewKind) firstNewKind = b.kind;
        }
      }

      const gullSpawnedCount = openWorkshopFirst
        ? 0
        : spawnSeagullsForTurn(clampedNight, turn0Index);

      const activeMode = s.gameMode;
      s.banner = null;
      if (openWorkshopFirst) {
        setNightNoticeUI(null);
      } else if (gullSpawnedCount > 0) {
        setNightNoticeUI({
          getText: (l) => getSeagullArrivedText(l, gullSpawnedCount),
          getSubtext: (l) =>
            firstNewKind
              ? getBoatRuleSummary(l, firstNewKind, activeMode, clampedNight)
              : getSeagullRuleText(l),
          tone: 'cyan',
        });
      } else if (introHintKind) {
        const hintKind = introHintKind;
        setNightNoticeUI({
          getText: (l) =>
            formatNightStartGuideNotice(l, clampedNight, activeMode, false),
          getSubtext: (l) =>
            hintKind === 'convoy'
              ? UI_TEXT[l].convoyIntroBanner
              : hintKind === 'twin'
                ? UI_TEXT[l].twinIntroBanner
                : UI_TEXT[l].fogIntroBanner,
          tone: hintKind === 'fog' ? 'cyan' : 'gold',
        });
      } else {
        setNightNoticeUI({
          getText: (l) =>
            formatNightStartGuideNotice(l, clampedNight, activeMode, false),
          getSubtext: (l) =>
            firstNewKind
              ? getBoatRuleSummary(l, firstNewKind, activeMode, clampedNight)
              : getNightSubtitle(l, clampedNight, activeMode),
          tone: 'gold',
        });
      }

      s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
      s.allocation = allocateLightToBoats(
        s.activeBoats,
        s.solution.laneOutputs,
      );

      clearLaneRimPulses();
      setEmberGrowthEventsUI([]);
      setSeagullFlewEventsUI([]);
      setColSpinningUI(Array<boolean>(numCols).fill(false));
      setNudgeAnimUI(Array<'up' | 'down' | null>(numCols).fill(null));
      setNudgeNonceUI(Array<number>(numCols).fill(0));
      setSpinDisplayPosUI([...s.positions]);
      setReelsUI(cloneReels(s.reels));
      setUndoStackUI([]);
      setRedoStackUI([]);
      setBreakdownReelColUI(null);
      if (openWorkshopFirst) {
        setFourthReelNoticeUI(false);
        s.preCandidateReels = cloneReels(s.reels);
        s.preCandidateSpares = [...s.spareParts];
        setSparePartsUI([...s.spareParts]);
        setWorkshopPreviewPos(Array<number>(numCols).fill(0));
        clearWorkshopColumnPulse();
        setSelectedPartPick(null);
        setSelectedShopItemIdUI(null);
        setPendingShopReplaceUI(null);
        setPendingSailConfirmOpenUI(false);
        setExpandedPartDetailUI(null);
        setActiveWorkshopToolUI('none');
        setWorkshopFeedbackUI(null);
        setWorkshopTabUI('parts');
        setFlashSlots({});
        setInspectedPartUI(null);
      }
      syncUIFromSim();
    },
    [
      buildBoatFromSpawn,
      clearLaneRimPulses,
      clearWorkshopColumnPulse,
      spawnSeagullsForTurn,
      syncUIFromSim,
    ],
  );

  // Sync Playground level / save state
  useEffect(() => {
    if (gameState.level !== prevLevelRef.current) {
      prevLevelRef.current = gameState.level;
      levelStartScoreRef.current = gameStateRef.current.score;
    }
  }, [gameState.level]);

  useEffect(() => {
    if (gameState.status === 'VICTORY') {
      runWonRef.current = true;
    }
  }, [gameState.status]);

  useEffect(() => {
    const canHandleBackKey = gameState.status !== 'START';
    (window as CustomWindow).canHandleBackKey = canHandleBackKey;
    if (window.parent && window.parent !== window) {
      window.parent.postMessage(
        {
          type: 'PLAYGROUND_CAN_HANDLE_BACK_KEY',
          value: canHandleBackKey,
        },
        '*',
      );
    }
  }, [gameState.status]);

  useEffect(() => {
    if (gameState.status === 'GAME_OVER') {
      gameAudio.playDefeatMotif();
    } else if (gameState.status === 'VICTORY') {
      gameAudio.playVictoryFanfare();
    }
  }, [gameState.status]);

  const startRun = useCallback(
    (
      level: number,
      score: number,
      fromFailureRetry = false,
      overrideGameMode?: GameMode,
    ) => {
      const clampedLevel = Math.min(Math.max(1, level), TOTAL_LEVELS);
      let effectiveScore = score;
      let nightSpringsMax = DEFAULT_SPRINGS_MAX;
      runWonRef.current = false;

      const s = simRef.current;
      if (overrideGameMode) {
        s.gameMode = overrideGameMode;
      } else if (clampedLevel === 1 && !fromFailureRetry) {
        s.gameMode = 'normal';
      }
      s.lastVictoryResult = null;
      s.victoryCommitted = false;
      setLastVictoryResultUI(null);
      s.pendingCargoCount = 0;
      s.pendingCargoOffer = [];
      s.postCargoAction = null;
      setPendingCargoCountUI(0);
      setPendingCargoOfferUI([]);
      setPostCargoActionUI(null);
      setSelectedCargoIdxUI(null);
      setPendingCargoReplaceUI(null);
      setCargoFeedbackUI(null);
      setSelectedShopItemIdUI(null);
      setPendingShopReplaceUI(null);
      setActiveWorkshopToolUI('none');
      setWorkshopFeedbackUI(null);
      setUndoStackUI([]);
      setRedoStackUI([]);
      setBreakdownReelColUI(null);
      setWorkshopTabUI('parts');
      setEmberGrowthEventsUI([]);
      setSeagullFlewEventsUI([]);
      setFourthReelNoticeUI(false);

      if (clampedLevel === 1) {
        if (!fromFailureRetry) {
          s.runSeed = generateRunSeed();
          s.nightRetryCount = 0;
          s.totalRetryCount = 0;
          s.seenConvoyHint = false;
          s.seenTwinHint = false;
          s.seenFogHint = false;
          s.seenMirrorFlipHint = false;
          s.flippedMirrorSlotIds = new Set<string>();
          s.nightRecords = {};
          setNightRecordsUI({});
          s.workshopMode = 'dawn';
          s.workshopTargetNight = 1;
        }
        const snap1 =
          fromFailureRetry && s.preNightSnapshot.night === 1
            ? s.preNightSnapshot
            : null;
        if (snap1 && !overrideGameMode) {
          s.gameMode = snap1.gameMode ?? s.gameMode;
        }
        if (snap1 && typeof snap1.runSeed === 'number' && Number.isFinite(snap1.runSeed)) {
          s.runSeed = snap1.runSeed | 0;
        } else if (!Number.isFinite(s.runSeed)) {
          s.runSeed = generateRunSeed();
        }
        s.cargoSeqInAttempt = 0;
        s.rngStreams = createRunRngStreams(
          s.runSeed,
          1,
          s.nightRetryCount,
          1,
          0,
        );
        const normSnap1 = snap1 ? normalizeReelsArray(snap1.reels) : null;
        const initialOrRetriedReels = normSnap1
          ? clearAllSeagulls(cloneReels(normSnap1))
          : createInitialReels();
        const stopIdx1 = snap1
          ? wrapPositionsForReels(snap1.stopIndices, initialOrRetriedReels)
          : Array<number>(initialOrRetriedReels.length).fill(0);
        effectiveScore = snap1 ? snap1.score : 0;
        s.stars = snap1 ? snap1.stars : 0;
        s.coins = snap1 ? snap1.coins : 0;
        s.wickLevel = snap1
          ? snap1.wickLevel ?? DEFAULT_WICK_LEVEL
          : DEFAULT_WICK_LEVEL;
        s.reels = cloneReels(initialOrRetriedReels);
        s.fourthReelAdded = s.reels.length >= 4;
        s.preCandidateReels = cloneReels(initialOrRetriedReels);
        s.spareParts = snap1 ? [...snap1.spareParts] : [];
        s.preCandidateSpares = [...s.spareParts];
        s.workshopShopItems = [];
        s.workshopClearedNight = 0;
        s.workshopRestockCount = 0;
        s.workshopEntrySnapshot = null;
        s.totalRescued = snap1 ? snap1.totalRescued : 0;
        s.totalStranded = snap1 ? snap1.totalStranded : 0;
        s.totalStrandedBoats = snap1
          ? (snap1.totalStrandedBoats ?? snap1.totalStranded)
          : 0;
        s.simultaneousRescues = snap1 ? snap1.simultaneousRescues : 0;
        s.maxIrradiationOutput = snap1 ? snap1.maxIrradiationOutput ?? 0 : 0;
        s.matchCount = snap1 ? snap1.matchCount ?? 0 : 0;
        nightSpringsMax = snap1
          ? snap1.springsMax || DEFAULT_SPRINGS_MAX
          : DEFAULT_SPRINGS_MAX;
        s.preNightSnapshot = {
          night: 1,
          gameMode: s.gameMode,
          runSeed: s.runSeed,
          rngStreams: cloneRngStreams(s.rngStreams),
          nightRetryCount: s.nightRetryCount,
          cargoSeqInAttempt: 0,
          score: effectiveScore,
          stars: s.stars,
          coins: s.coins,
          wickLevel: s.wickLevel,
          linerStatus: 'before_spawn',
          reels: cloneReels(initialOrRetriedReels),
          spareParts: [...s.spareParts],
          pendingChoices: [],
          workshopShopItems: [],
          workshopClearedNight: 0,
          workshopRestockCount: 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          totalRescued: s.totalRescued,
          totalStranded: s.totalStranded,
          simultaneousRescues: s.simultaneousRescues,
          maxIrradiationOutput: s.maxIrradiationOutput,
          matchCount: s.matchCount,
          springs: nightSpringsMax,
          springsMax: nightSpringsMax,
          windups: nightSpringsMax,
          stopIndices: [...stopIdx1],
        };
        setGameModeUI(s.gameMode);
        setCoinsUI(s.coins);
        setWickLevelUI(s.wickLevel);
        setWorkshopShopItemsUI([]);
        setWorkshopRestockCountUI(0);
        setWorkshopModeUI(s.workshopMode);
        setWorkshopTargetNightUI(s.workshopTargetNight);
        setNightRetryCountUI(s.nightRetryCount);
        setTotalRetryCountUI(s.totalRetryCount);
        setLastNightSummaryUI(null);
      } else if (s.preNightSnapshot.night === clampedLevel) {
        if (!overrideGameMode && s.preNightSnapshot.gameMode) {
          s.gameMode = s.preNightSnapshot.gameMode;
        }
        if (
          typeof s.preNightSnapshot.runSeed === 'number' &&
          Number.isFinite(s.preNightSnapshot.runSeed)
        ) {
          s.runSeed = s.preNightSnapshot.runSeed | 0;
        }
        s.nightRetryCount =
          s.preNightSnapshot.nightRetryCount ?? s.nightRetryCount;
        s.cargoSeqInAttempt = 0;
        const clearedNightForShop =
          s.preNightSnapshot.workshopClearedNight || Math.max(1, clampedLevel - 1);
        s.rngStreams = s.preNightSnapshot.rngStreams
          ? cloneRngStreams(s.preNightSnapshot.rngStreams)
          : createRunRngStreams(
              s.runSeed,
              clampedLevel,
              s.nightRetryCount,
              clearedNightForShop,
              0,
            );
        effectiveScore = s.preNightSnapshot.score;
        s.stars = s.preNightSnapshot.stars ?? 0;
        s.coins = s.preNightSnapshot.coins ?? 0;
        s.wickLevel = s.preNightSnapshot.wickLevel ?? DEFAULT_WICK_LEVEL;
        s.reels = clearAllSeagulls(cloneReels(s.preNightSnapshot.reels));
        s.fourthReelAdded = s.reels.length >= 4;
        s.preCandidateReels = cloneReels(s.reels);
        s.spareParts = [...s.preNightSnapshot.spareParts];
        s.preCandidateSpares = [...s.preNightSnapshot.spareParts];
        const restoredShop =
          s.preNightSnapshot.workshopShopItems &&
          s.preNightSnapshot.workshopShopItems.length > 0
            ? s.preNightSnapshot.workshopShopItems.map((it) => ({...it}))
            : drawWorkshopShopItems(
                clearedNightForShop,
                s.rngStreams.shop,
                s.preNightSnapshot.workshopRestockCount ?? 0,
              );
        s.workshopMode = 'dawn';
        s.workshopTargetNight = clampedLevel;
        s.workshopShopItems = restoredShop.map((it) => ({...it}));
        s.workshopClearedNight = clearedNightForShop;
        s.workshopRestockCount = s.preNightSnapshot.workshopRestockCount ?? 0;
        setWorkshopModeUI('dawn');
        setWorkshopTargetNightUI(clampedLevel);
        nightSpringsMax = s.preNightSnapshot.springsMax || DEFAULT_SPRINGS_MAX;
        const snapStops = wrapPositionsForReels(
          s.preNightSnapshot.stopIndices,
          s.reels,
        );
        s.workshopEntrySnapshot = {
          coins: s.coins,
          wickLevel: s.wickLevel,
          springsMax: nightSpringsMax,
          reels: cloneReels(s.reels),
          workshopShopItems: restoredShop.map((it) => ({...it})),
          workshopRestockCount: s.workshopRestockCount,
          stopIndices: [...snapStops],
          shopStreamState: s.rngStreams.shop.state,
        };
        s.totalRescued = s.preNightSnapshot.totalRescued;
        s.totalStranded = s.preNightSnapshot.totalStranded;
        s.totalStrandedBoats =
          s.preNightSnapshot.totalStrandedBoats ??
          s.preNightSnapshot.totalStranded;
        s.simultaneousRescues = s.preNightSnapshot.simultaneousRescues;
        s.maxIrradiationOutput = s.preNightSnapshot.maxIrradiationOutput ?? 0;
        s.matchCount = s.preNightSnapshot.matchCount ?? 0;
        setGameModeUI(s.gameMode);
        setCoinsUI(s.coins);
        setWickLevelUI(s.wickLevel);
        setWorkshopShopItemsUI(restoredShop.map((it) => ({...it})));
        setWorkshopRestockCountUI(s.workshopRestockCount);
        setLastNightSummaryUI(null);
      } else {
        if (!fromFailureRetry) {
          s.runSeed = generateRunSeed();
          s.nightRetryCount = 0;
          s.totalRetryCount = 0;
          s.nightRecords = {};
          setNightRecordsUI({});
        }
        s.cargoSeqInAttempt = 0;
        s.workshopMode = 'dawn';
        s.workshopTargetNight = clampedLevel;
        const clearedNight = Math.max(1, clampedLevel - 1);
        s.rngStreams = createRunRngStreams(
          s.runSeed,
          clampedLevel,
          s.nightRetryCount,
          clearedNight,
          0,
        );
        const rebuiltReels = createReelsForNight(clampedLevel);
        const spares: OpticalPartId[] = ['flame2'];
        for (let n = 2; n < clampedLevel; n++) {
          const rw = WORKSHOP_REWARDS[n];
          if (rw) spares.push(...rw);
        }
        const drawnShop = drawWorkshopShopItems(
          clearedNight,
          s.rngStreams.shop,
          0,
        );
        s.stars = 0;
        s.coins = 0;
        s.wickLevel = DEFAULT_WICK_LEVEL;
        s.reels = rebuiltReels;
        s.fourthReelAdded = s.reels.length >= 4;
        s.preCandidateReels = cloneReels(rebuiltReels);
        s.spareParts = spares;
        s.preCandidateSpares = [...spares];
        s.workshopShopItems = drawnShop.map((it) => ({...it}));
        s.workshopClearedNight = clearedNight;
        s.workshopRestockCount = 0;
        nightSpringsMax = DEFAULT_SPRINGS_MAX;
        const zeroStops = Array<number>(rebuiltReels.length).fill(0);
        s.workshopEntrySnapshot = {
          coins: 0,
          wickLevel: DEFAULT_WICK_LEVEL,
          springsMax: nightSpringsMax,
          reels: cloneReels(rebuiltReels),
          workshopShopItems: drawnShop.map((it) => ({...it})),
          workshopRestockCount: 0,
          stopIndices: [...zeroStops],
          shopStreamState: s.rngStreams.shop.state,
        };
        s.totalRescued = 0;
        s.totalStranded = 0;
        s.totalStrandedBoats = 0;
        s.simultaneousRescues = 0;
        s.maxIrradiationOutput = 0;
        s.matchCount = 0;
        s.preNightSnapshot = {
          night: clampedLevel,
          gameMode: s.gameMode,
          runSeed: s.runSeed,
          rngStreams: cloneRngStreams(s.rngStreams),
          nightRetryCount: s.nightRetryCount,
          cargoSeqInAttempt: 0,
          score: effectiveScore,
          stars: 0,
          coins: 0,
          wickLevel: DEFAULT_WICK_LEVEL,
          linerStatus: 'before_spawn',
          reels: cloneReels(rebuiltReels),
          spareParts: [...spares],
          pendingChoices: [],
          workshopShopItems: drawnShop.map((it) => ({...it})),
          workshopClearedNight: clearedNight,
          workshopRestockCount: 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          totalRescued: 0,
          totalStranded: 0,
          simultaneousRescues: 0,
          maxIrradiationOutput: 0,
          matchCount: 0,
          springs: nightSpringsMax,
          springsMax: nightSpringsMax,
          windups: nightSpringsMax,
          stopIndices: [...zeroStops],
        };
        setGameModeUI(s.gameMode);
        setCoinsUI(0);
        setWickLevelUI(DEFAULT_WICK_LEVEL);
        setWorkshopShopItemsUI(drawnShop.map((it) => ({...it})));
        setWorkshopRestockCountUI(0);
        setWorkshopModeUI('dawn');
        setWorkshopTargetNightUI(clampedLevel);
        setNightRetryCountUI(0);
        setTotalRetryCountUI(0);
        setLastNightSummaryUI(null);
      }

      levelStartScoreRef.current = effectiveScore;
      prevLevelRef.current = clampedLevel;

      failInfoRef.current = null;
      setFailInfoUI(null);
      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);

      const shouldOpenWorkshop =
        clampedLevel > 1 &&
        (fromFailureRetry ||
          s.workshopShopItems.length > 0 ||
          s.spareParts.length > 0 ||
          s.preNightSnapshot.pendingChoices.length > 0);
      setupNight(clampedLevel, shouldOpenWorkshop, nightSpringsMax);
      if (!shouldOpenWorkshop && s.preNightSnapshot.night === clampedLevel) {
        const snapStops = wrapPositionsForReels(
          s.preNightSnapshot.stopIndices,
          s.reels,
        );
        s.positions = [...snapStops];
        s.stoppedIndices = [...snapStops];
        s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
        setSpinDisplayPosUI([...snapStops]);
        syncUIFromSim();
      }

      setGameState({
        status: 'PLAYING',
        level: clampedLevel,
        score: effectiveScore,
      });

      if (sdk) {
        sdk.startGame();
      }
    },
    [sdk, setupNight],
  );

  const resumeSavedRun = useCallback(() => {
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setGameState((prev) => ({...prev, status: 'PLAYING'}));
    if (sdk) {
      sdk.startGame();
    }
  }, [sdk]);

  const initGame = useCallback(() => {
    const wasGameOver = gameStateRef.current.status === 'GAME_OVER';
    if (gameStateRef.current.status === 'START' && failInfoRef.current !== null) {
      setIsGameMenuOpen(false);
      setIsHowToPlayOpen(false);
      setGameState((prev) => ({...prev, status: 'GAME_OVER'}));
      return;
    }
    if (persistenceEnabled && !runWonRef.current) {
      startRun(
        gameStateRef.current.level,
        levelStartScoreRef.current,
        wasGameOver,
      );
    } else if (wasGameOver) {
      startRun(
        gameStateRef.current.level,
        levelStartScoreRef.current,
        true,
      );
    } else if (
      gameStateRef.current.status === 'START' &&
      hasSavedRunUI &&
      (simRef.current.activeBoats.length > 0 ||
        simRef.current.pendingSpawns.length > 0 ||
        simRef.current.turnPhase === 'CARGO_DELIVERED' ||
        simRef.current.turnPhase === 'WORKSHOP')
    ) {
      resumeSavedRun();
    } else {
      startRun(1, 0, false);
    }
  }, [startRun, persistenceEnabled, hasSavedRunUI, resumeSavedRun]);

  const enterRetryWorkshop = useCallback(() => {
    const s = simRef.current;
    const nightNum = Math.min(
      TOTAL_LEVELS,
      Math.max(1, gameStateRef.current.level),
    );
    const snap = s.preNightSnapshot;
    const normSnapReels = normalizeReelsArray(snap.reels);
    const baseReels = normSnapReels
      ? clearAllSeagulls(cloneReels(normSnapReels))
      : createReelsForNight(nightNum);
    const restoredStopIndices = wrapPositionsForReels(
      snap.stopIndices,
      baseReels,
    );
    const restoredWick = Math.max(
      DEFAULT_WICK_LEVEL,
      Math.min(MAX_WICK_LEVEL, snap.wickLevel || DEFAULT_WICK_LEVEL),
    );
    const restoredSpringsMax = Math.max(
      DEFAULT_SPRINGS_MAX,
      Math.min(MAX_SPRINGS_MAX, snap.springsMax || DEFAULT_SPRINGS_MAX),
    );
    const restoredScore = snap.score ?? 0;
    const restoredStars = snap.stars ?? 0;
    const baseCoins = snap.coins ?? 0;

    // 1) Restore baseline state from preNightSnapshot (reverting failed attempt)
    s.gameMode = snap.gameMode ?? s.gameMode;
    s.reels = cloneReels(baseReels);
    s.fourthReelAdded = s.reels.length >= 4;
    s.preCandidateReels = cloneReels(baseReels);
    s.spareParts = [...(snap.spareParts || [])].filter(isValidOpticalPartId);
    s.preCandidateSpares = [...s.spareParts];
    s.wickLevel = restoredWick;
    s.springsMax = restoredSpringsMax;
    s.springs = restoredSpringsMax;
    s.springRecoveryCounter = 0;
    s.stars = restoredStars;
    s.totalRescued = snap.totalRescued ?? 0;
    s.totalStranded = snap.totalStranded ?? 0;
    s.totalStrandedBoats = snap.totalStrandedBoats ?? snap.totalStranded ?? 0;
    s.simultaneousRescues = snap.simultaneousRescues ?? 0;
    s.maxIrradiationOutput = snap.maxIrradiationOutput ?? 0;
    s.matchCount = snap.matchCount ?? 0;
    s.lastVictoryResult = null;
    setLastVictoryResultUI(null);
    setGameModeUI(s.gameMode);
    levelStartScoreRef.current = restoredScore;
    prevLevelRef.current = nightNum;

    // 2) Add progressive stipend ONCE & 3) Increment retry counters by 1
    const stipend = calcRetryStipend(s.nightRetryCount);
    s.coins = baseCoins + stipend;
    s.nightRetryCount += 1;
    s.totalRetryCount += 1;
    s.cargoSeqInAttempt = 0;

    // 4) Configure Retry Workshop & 5) Draw 4 fresh shop items for nightNumber via isolated shop stream
    s.workshopMode = 'retry';
    s.workshopTargetNight = nightNum;
    s.workshopClearedNight = Math.max(0, nightNum - 1);
    s.workshopRestockCount = 0;
    const retryNightStreams = createNightRngStreams(
      s.runSeed,
      nightNum,
      s.nightRetryCount,
    );
    const retryShopStream = createShopRngStream(
      s.runSeed,
      nightNum,
      100 + s.nightRetryCount,
    );
    s.rngStreams = {
      ...retryNightStreams,
      shop: retryShopStream,
    };
    const freshShop = drawShopItems(nightNum, s.rngStreams.shop, 0);
    s.workshopShopItems = freshShop.map((it) => ({...it}));

    // 6) Capture workshopEntrySnapshot immediately AFTER stipend, retry counts, and 4 shop items
    s.workshopEntrySnapshot = {
      coins: s.coins,
      wickLevel: s.wickLevel,
      springsMax: s.springsMax,
      reels: cloneReels(s.reels),
      workshopShopItems: freshShop.map((it) => ({...it})),
      workshopRestockCount: 0,
      stopIndices: [...restoredStopIndices],
      shopStreamState: s.rngStreams.shop.state,
    };

    // Reset transient night state cleanly for Workshop
    s.turnPhase = 'WORKSHOP';
    s.turnIndex = 0;
    s.turnNumber = 1;
    s.trust = MAX_TRUST;
    s.linerStatus = 'before_spawn';
    s.nightTurnCount = 0;
    s.nightRescued = 0;
    s.nightStranded = 0;
    s.nightStrandedBoats = 0;
    s.nightCoinsEarned = 0;
    s.pendingBoatAdvance = false;
    s.legacyPostCargoPhase = null;
    s.committedPostShine = null;
    s.pendingSpawns = [];
    s.seagullSpawnedTurns = [];
    s.announcedBoatTypes = [];
    s.pendingCargoCount = 0;
    s.pendingCargoOffer = [];
    s.postCargoAction = null;
    s.positions = [...restoredStopIndices];
    s.stoppedIndices = [...restoredStopIndices];
    s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
    s.flippedMirrorSlotIds = new Set<string>();
    s.locked = Array<boolean>(s.reels.length).fill(false);
    s.particles = [];
    s.beamProgress = 0;
    s.illuminateResolved = false;
    s.shineAnim = null;
    s.sailGlows = {};
    s.twinSailGlows = {};
    s.linerLampGlows = {};
    s.tagSettlePulses = {};
    s.harborResonances = [];
    s.surplusPops = [];
    s.banner = null;
    s.shakeTimer = 0;
    s.inspectedMainCell = null;
    s.inspectedBoatUid = null;
    s.inspectedLane = null;
    setNightNoticeUI(null);
    tagSlotBindingsRef.current.clear();
    s.solution = solveOptics(s.reels, restoredStopIndices, s.wickLevel);
    s.allocation = allocateLightToBoats([], s.solution.laneOutputs);

    failInfoRef.current = null;
    setFailInfoUI(null);
    setLastNightSummaryUI(null);
    setIsGameMenuOpen(false);
    setIsHowToPlayOpen(false);
    setPendingCargoCountUI(0);
    setPendingCargoOfferUI([]);
    setPostCargoActionUI(null);
    setSelectedCargoIdxUI(null);
    setPendingCargoReplaceUI(null);
    setCargoFeedbackUI(null);
    clearLaneRimPulses();
    setFourthReelNoticeUI(false);
    setEmberGrowthEventsUI([]);
    setSeagullFlewEventsUI([]);
    setColSpinningUI(Array<boolean>(s.reels.length).fill(false));
    setNudgeAnimUI(Array<'up' | 'down' | null>(s.reels.length).fill(null));
    setNudgeNonceUI(Array<number>(s.reels.length).fill(0));
    setReelsUI(cloneReels(s.reels));
    setSparePartsUI([...s.spareParts]);
    setWorkshopPreviewPos([...restoredStopIndices]);
    setSpinDisplayPosUI([...restoredStopIndices]);
    setWorkshopShopItemsUI(freshShop.map((it) => ({...it})));
    setWorkshopRestockCountUI(0);
    setWorkshopModeUI('retry');
    setWorkshopTargetNightUI(nightNum);
    setNightRetryCountUI(s.nightRetryCount);
    setTotalRetryCountUI(s.totalRetryCount);
    setSelectedPartPick(null);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setPendingSailConfirmOpenUI(false);
    setExpandedPartDetailUI(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI(null);
    setUndoStackUI([]);
    setRedoStackUI([]);
    setBreakdownReelColUI(null);
    setWorkshopTabUI('parts');
    setFlashSlots({});
    setInspectedPartUI(null);

    syncUIFromSim();
    setGameState({
      status: 'PLAYING',
      level: nightNum,
      score: restoredScore,
    });

    // 7) Immediately persist to localStorage so reload never duplicates stipend/retries
    writeSavePayloadNow({
      status: 'PLAYING',
      level: nightNum,
      score: restoredScore,
      workshopShopItems: freshShop.map((it) => ({...it})),
      workshopPreviewPos: [...restoredStopIndices],
      pendingCargoOffer: [],
      pendingCargoCount: 0,
      postCargoAction: null,
      lastNightSummary: null,
      stats: {
        totalRescued: s.totalRescued,
        totalStranded: s.totalStranded,
        simultaneousRescues: s.simultaneousRescues,
        maxIrradiationOutput: s.maxIrradiationOutput,
        matchCount: s.matchCount,
      },
      lastVictoryResult: null,
      failInfo: null,
    });

    if (sdk) {
      sdk.startGame();
    }
  }, [clearLaneRimPulses, sdk, syncUIFromSim, writeSavePayloadNow]);

  const resetGame = useCallback(() => {
    startRun(1, 0, false, 'normal');
  }, [startRun]);

  const startRoughSeas = useCallback(() => {
    startRun(1, 0, false, 'rough');
  }, [startRun]);

  usePlaygroundGameLifecycle(gameState, sdk);

  const hasAutoplayed = useRef(false);
  useEffect(() => {
    if (
      !hasAutoplayed.current &&
      new URLSearchParams(window.location.search).has('autoplay')
    ) {
      hasAutoplayed.current = true;
      initGame();
    }
  }, [initGame]);

  const inputRef = useInput(canvasRef, true, {
    width: seaSize.w,
    height: seaSize.h,
  });

  // --- Gameplay Actions ---
  const nudgeReel = useCallback(
    (col: number, dir: 1 | -1) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase !== 'ADJUSTING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.selectedReel = col;
      const nudgeCheck = canNudgeColWithFlips({
        reels: s.reels,
        stoppedIndices: s.stoppedIndices,
        nudgeOffsets: s.nudgeOffsets,
        flippedSlotIds: s.flippedMirrorSlotIds,
        col,
        dir,
        springs: s.springs,
      });

      if (!nudgeCheck.allowed) {
        gameAudio.playErrorBuzz();
        if (nudgeCheck.reason === 'insufficient_springs') {
          setNightNoticeUI({
            getText: (l) => UI_TEXT[l].bannerNoSpringsTitle,
            getSubtext: (l) => UI_TEXT[l].bannerNoSpringsSub,
            tone: 'rose',
          });
          syncUIFromSim();
        }
        return;
      }

      setNightNoticeUI(null);
      const prevOutputs: [number, number, number] = [
        s.solution.laneOutputs[0],
        s.solution.laneOutputs[1],
        s.solution.laneOutputs[2],
      ];
      s.nudgeOffsets[col] = nudgeCheck.nextOffset;
      s.positions[col] = nudgeCheck.nextPositions[col];
      s.flippedMirrorSlotIds = nudgeCheck.remainingFlippedSlotIds;
      s.solution = solveOptics(
        s.reels,
        s.positions,
        s.wickLevel,
        s.flippedMirrorSlotIds,
      );
      if (s.inspectedMainCell && s.inspectedMainCell.col === col) {
        s.inspectedMainCell.partId =
          s.solution.visibleParts[s.inspectedMainCell.row][col];
        s.inspectedMainCell.emberValue =
          s.solution.visibleEmberValues[s.inspectedMainCell.row][col];
        s.inspectedMainCell.hasSeagull =
          s.solution.visibleSeagulls[s.inspectedMainCell.row][col];
      }
      if (
        !s.seenMirrorFlipHint &&
        hasVisibleFlippableMirror(s.reels, s.positions)
      ) {
        s.seenMirrorFlipHint = true;
        setNightNoticeUI({
          getText: (l) => UI_TEXT[l].mirrorFlipFirstHint,
          tone: 'cyan',
        });
      }
      setSpinDisplayPosUI([...s.positions]);
      setNudgeAnimUI((prev) => {
        const next = normalizeArrayLen(prev, s.reels.length, null);
        next[col] = dir > 0 ? 'up' : 'down';
        return next;
      });
      setNudgeNonceUI((prev) => {
        const next = normalizeArrayLen(prev, s.reels.length, 0);
        next[col] += 1;
        return next;
      });
      triggerChangedLaneRimPulses(prevOutputs, s.solution.laneOutputs);
      gameAudio.playCrispClick();
      syncUIFromSim();
      writeSavePayloadNow();
    },
    [syncUIFromSim, triggerChangedLaneRimPulses, writeSavePayloadNow],
  );

  const toggleMirrorFlipAtCell = useCallback(
    (col: number, row: number) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase !== 'ADJUSTING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.selectedReel = col;
      const res = toggleMirrorFlip({
        reels: s.reels,
        positions: s.positions,
        nudgeOffsets: s.nudgeOffsets,
        flippedSlotIds: s.flippedMirrorSlotIds,
        col,
        row,
        springs: s.springs,
      });

      if (!res.accepted) {
        if (res.reason === 'insufficient_springs') {
          gameAudio.playErrorBuzz();
          setNightNoticeUI({
            getText: (l) => UI_TEXT[l].bannerNoSpringsTitle,
            getSubtext: (l) => UI_TEXT[l].bannerNoSpringsForFlipSub,
            tone: 'rose',
          });
          syncUIFromSim();
        }
        return;
      }

      setNightNoticeUI(null);
      s.inspectedMainCell = null;
      const prevOutputs: [number, number, number] = [
        s.solution.laneOutputs[0],
        s.solution.laneOutputs[1],
        s.solution.laneOutputs[2],
      ];
      s.flippedMirrorSlotIds = res.nextFlippedSlotIds;
      s.solution = solveOptics(
        s.reels,
        s.positions,
        s.wickLevel,
        s.flippedMirrorSlotIds,
      );
      triggerChangedLaneRimPulses(prevOutputs, s.solution.laneOutputs);
      if (res.isNowFlipped) {
        gameAudio.playConfirmSelect();
      } else {
        gameAudio.playCrispClick();
      }
      syncUIFromSim();
    },
    [syncUIFromSim, triggerChangedLaneRimPulses],
  );

  const resetAllNudges = useCallback(() => {
    const s = simRef.current;
    if (s.turnPhase !== 'ADJUSTING') return;
    const prevOutputs: [number, number, number] = [
      s.solution.laneOutputs[0],
      s.solution.laneOutputs[1],
      s.solution.laneOutputs[2],
    ];
    s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
    s.flippedMirrorSlotIds = new Set<string>();
    s.positions = [...s.stoppedIndices];
    s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
    setSpinDisplayPosUI([...s.positions]);
    if (s.inspectedMainCell) {
      const {col, row} = s.inspectedMainCell;
      s.inspectedMainCell.partId = s.solution.visibleParts[row][col];
      s.inspectedMainCell.emberValue = s.solution.visibleEmberValues[row][col];
      s.inspectedMainCell.hasSeagull = s.solution.visibleSeagulls[row][col];
    }
    triggerChangedLaneRimPulses(prevOutputs, s.solution.laneOutputs);
    gameAudio.playCrispClick();
    syncUIFromSim();
    writeSavePayloadNow();
  }, [syncUIFromSim, triggerChangedLaneRimPulses, writeSavePayloadNow]);

  const inspectMainCell = useCallback(
    (col: number, row: number) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.selectedReel = col;
      s.inspectedBoatUid = null;
      s.inspectedLane = null;
      const slot = getExposedSlot(s.reels[col], s.positions[col], row);
      const partId = getSlotPartType(slot);
      const emberValue = getSlotEmberValue(slot);
      const hasSeagull = getSlotHasSeagull(slot);
      if (
        s.inspectedMainCell &&
        s.inspectedMainCell.col === col &&
        s.inspectedMainCell.row === row
      ) {
        s.inspectedMainCell = null;
      } else {
        s.inspectedMainCell = {col, row, partId, emberValue, hasSeagull};
      }
      gameAudio.playCrispClick();
      syncUIFromSim();
    },
    [syncUIFromSim],
  );

  const inspectBoat = useCallback(
    (uid: string, preferredLane?: LaneIndex) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.inspectedMainCell = null;
      if (
        s.inspectedBoatUid === uid &&
        (preferredLane === undefined || s.inspectedLane === preferredLane)
      ) {
        s.inspectedBoatUid = null;
        s.inspectedLane = null;
      } else {
        s.inspectedBoatUid = uid;
        const tappedBoat = s.activeBoats.find((b) => b.uid === uid);
        if (preferredLane !== undefined) {
          s.inspectedLane = preferredLane;
        } else if (tappedBoat?.kind === 'liner') {
          const contested = ([0, 1, 2] as const).find(
            (l) => (s.allocation.laneOrder[l]?.length ?? 0) >= 2,
          );
          s.inspectedLane = contested ?? 1;
        } else if (tappedBoat) {
          s.inspectedLane = tappedBoat.lane;
        } else {
          s.inspectedLane = null;
        }
      }
      gameAudio.playCrispClick();
      syncUIFromSim();
    },
    [syncUIFromSim],
  );

  const inspectLane = useCallback(
    (lane: LaneIndex) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.inspectedMainCell = null;
      s.inspectedBoatUid = null;
      s.inspectedLane = s.inspectedLane === lane ? null : lane;
      gameAudio.playCrispClick();
      syncUIFromSim();
    },
    [syncUIFromSim],
  );

  const clearInspection = useCallback(() => {
    const s = simRef.current;
    s.inspectedMainCell = null;
    s.inspectedBoatUid = null;
    s.inspectedLane = null;
    gameAudio.playCrispClick();
    syncUIFromSim();
  }, [syncUIFromSim]);

  const selectLaneTab = useCallback(
    (lane: LaneIndex) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING'
      ) {
        return;
      }
      s.inspectedMainCell = null;
      s.inspectedLane = lane;
      if (s.inspectedBoatUid) {
        const curBoat = s.activeBoats.find(
          (b) => b.uid === s.inspectedBoatUid && b.status === 'DRIFTING',
        );
        const staysOnLane =
          curBoat &&
          (curBoat.kind === 'liner' ||
            (curBoat.kind === 'twin'
              ? (curBoat.lanes ?? (curBoat.lane === 1 ? [1, 2] : [0, 1])).includes(
                  lane,
                )
              : curBoat.lane === lane));
        if (!staysOnLane) {
          s.inspectedBoatUid = null;
        }
      }
      gameAudio.playCrispClick();
      syncUIFromSim();
    },
    [syncUIFromSim],
  );

  const selectBoatFromList = useCallback(
    (uid: string, lane: LaneIndex) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING'
      ) {
        return;
      }
      s.inspectedMainCell = null;
      s.inspectedLane = lane;
      s.inspectedBoatUid = s.inspectedBoatUid === uid ? null : uid;
      gameAudio.playCrispClick();
      syncUIFromSim();
    },
    [syncUIFromSim],
  );

  const openLaneDetailsFromGuide = useCallback(() => {
    const s = simRef.current;
    if (
      gameStateRef.current.status !== 'PLAYING' ||
      s.turnPhase === 'WORKSHOP' ||
      s.turnPhase === 'SPINNING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current
    ) {
      return;
    }
    if (s.inspectedLane !== null || s.inspectedBoatUid !== null) {
      clearInspection();
      return;
    }
    s.inspectedMainCell = null;
    s.inspectedBoatUid = null;
    const multiBoatLane = ([0, 1, 2] as const).find(
      (l) => (s.allocation.laneOrder[l]?.length ?? 0) >= 2,
    );
    const anyBoatLane = ([0, 1, 2] as const).find(
      (l) => (s.allocation.laneOrder[l]?.length ?? 0) >= 1,
    );
    s.inspectedLane = multiBoatLane ?? anyBoatLane ?? 0;
    gameAudio.playCrispClick();
    syncUIFromSim();
  }, [clearInspection, syncUIFromSim]);

  const handleEmptySeaLaneTap = useCallback(
    (lane: LaneIndex) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'SPINNING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      if (
        s.inspectedBoatUid !== null ||
        s.inspectedLane !== null ||
        s.inspectedMainCell !== null
      ) {
        clearInspection();
        return;
      }
      inspectLane(lane);
    },
    [clearInspection, inspectLane],
  );

  const toggleLockReel = useCallback(
    (col: number) => {
      const s = simRef.current;
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      s.selectedReel = col;
      if (s.turnPhase !== 'READY_TO_SPIN') {
        gameAudio.playHoverMicroTone();
        setNightNoticeUI({
          getText: (l) => UI_TEXT[l].bannerLockPhaseTitle,
          tone: 'cyan',
        });
        syncUIFromSim();
        return;
      }
      if (!s.locked[col]) {
        const lockCount = s.locked.filter(Boolean).length;
        const maxLocks = Math.max(1, s.reels.length - 1);
        if (lockCount >= maxLocks) {
          gameAudio.playErrorBuzz();
          setNightNoticeUI({
            getText: (l) => formatMaxLockTitle(l, maxLocks),
            getSubtext: (l) => UI_TEXT[l].bannerMaxLockSub,
            tone: 'rose',
          });
          syncUIFromSim();
          return;
        }
        if (lockCount + 1 > s.springs) {
          gameAudio.playErrorBuzz();
          setNightNoticeUI({
            getText: (l) => UI_TEXT[l].bannerNoSpringsForLockTitle,
            getSubtext: (l) => UI_TEXT[l].bannerNoSpringsForLockSub,
            tone: 'rose',
          });
          syncUIFromSim();
          return;
        }
      }
      s.locked[col] = !s.locked[col];
      gameAudio.playConfirmSelect();
      syncUIFromSim();
      writeSavePayloadNow();
    },
    [syncUIFromSim, writeSavePayloadNow],
  );

  const completeSpinImmediately = useCallback(() => {
    const s = simRef.current;
    if (s.turnPhase !== 'SPINNING') return;
    clearLaneRimPulses();
    s.positions = [...s.stoppedIndices];
    s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
    s.flippedMirrorSlotIds = new Set<string>();
    s.turnPhase = 'ADJUSTING';
    s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
    if (
      !s.seenMirrorFlipHint &&
      hasVisibleFlippableMirror(s.reels, s.positions)
    ) {
      s.seenMirrorFlipHint = true;
      setNightNoticeUI({
        getText: (l) => UI_TEXT[l].mirrorFlipFirstHint,
        tone: 'cyan',
      });
    }
    setSpinDisplayPosUI([...s.positions]);
    setColSpinningUI(Array<boolean>(s.reels.length).fill(false));
    gameAudio.playCrispClick();
    syncUIFromSim();
    writeSavePayloadNow();
  }, [clearLaneRimPulses, syncUIFromSim, writeSavePayloadNow]);

  const triggerSpin = useCallback(() => {
    const s = simRef.current;
    if (
      gameStateRef.current.status !== 'PLAYING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current
    ) {
      return;
    }
    if (s.turnPhase === 'SPINNING') {
      completeSpinImmediately();
      return;
    }
    if (s.turnPhase !== 'READY_TO_SPIN') {
      return;
    }
    clearLaneRimPulses();
    setEmberGrowthEventsUI([]);
    setFourthReelNoticeUI(false);
    setNightNoticeUI(null);
    s.banner = null;

    const numCols = s.reels.length;
    const lockCount = s.locked.filter(Boolean).length;
    if (lockCount >= numCols || lockCount > s.springs) {
      gameAudio.playErrorBuzz();
      return;
    }

    // Deduct pre-spin lock cost immediately when Spin is pressed
    s.springs = Math.max(0, s.springs - lockCount);

    // Determine final stopped indices uniformly across ALL reel.slots.length positions
    // Locked reels NEVER consume the spin RNG stream.
    const nextStops = drawSpinStopIndices({
      reels: s.reels,
      currentPositions: s.positions,
      locked: s.locked,
      spinStream: s.rngStreams.spin,
    });
    for (let c = 0; c < numCols; c++) {
      s.stoppedIndices[c] = nextStops[c];
      s.spinTargetPos[c] = nextStops[c];
    }

    s.nudgeOffsets = Array<number>(numCols).fill(0);
    s.flippedMirrorSlotIds = new Set<string>();
    s.turnPhase = 'SPINNING';
    s.spinTimer = 0;
    const totalDur = getConfig('reelSpinDurationSec');
    s.spinColTimers = s.locked.map((isLocked, c) =>
      isLocked
        ? 0
        : totalDur * (0.55 + (0.45 * c) / Math.max(1, numCols - 1)),
    );
    s.inspectedMainCell = null;
    s.inspectedBoatUid = null;
    s.inspectedLane = null;
    setColSpinningUI(s.locked.map((isLocked) => !isLocked));
    gameAudio.playConfirmSelect();
    syncUIFromSim();
  }, [clearLaneRimPulses, completeSpinImmediately, syncUIFromSim]);

  const triggerIlluminate = useCallback(() => {
    const s = simRef.current;
    if (
      gameStateRef.current.status !== 'PLAYING' ||
      s.turnPhase !== 'ADJUSTING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current
    ) {
      return;
    }

    clearLaneRimPulses();
    const curNight = gameStateRef.current.level;
    const curScore = gameStateRef.current.score;
    const drifting = s.activeBoats.filter((b) => b.status === 'DRIFTING');
    const driftingInputs: TurnResolutionBoatInput[] = drifting.map((b) => {
      const linerRem = b.laneRemaining ?? b.linerLights;
      return {
        uid: b.uid,
        id: b.id,
        kind: b.kind,
        name: b.name,
        lane: b.lane,
        lanes: b.lanes ? [...b.lanes] : undefined,
        reqLight: b.reqLight,
        convoyUnitLight: b.convoyUnitLight,
        convoyTotalCount: b.convoyTotalCount,
        laneRequired: b.laneRequired ? [...b.laneRequired] : undefined,
        laneRemaining: linerRem ? [...linerRem] : undefined,
        linerLights: linerRem ? [...linerRem] : undefined,
        twinLights: b.twinLights ? [...b.twinLights] : undefined,
        grace: b.grace,
        maxGrace: b.maxGrace,
        speed: b.speed,
        deliveredLight: b.deliveredLight,
        remainingLight: b.remainingLight,
        singleShot: b.singleShot,
        spawnOrder: b.spawnOrder,
      };
    });

    const committedFlippedSlotIds = getVisibleFlippedSlotIds(
      s.reels,
      s.positions,
      s.flippedMirrorSlotIds,
    );

    // Step ①: Commit irradiation IMMEDIATELY on Shine press (before ~0.84s beam animation finishes!)
    const shineRes = commitShineIrradiation({
      nightNumber: curNight,
      gameMode: s.gameMode,
      reels: s.reels,
      positions: s.positions,
      wickLevel: s.wickLevel,
      springs: s.springs,
      springsMax: s.springsMax,
      nudgeOffsets: s.nudgeOffsets,
      flippedSlotIds: committedFlippedSlotIds,
      boats: driftingInputs,
      trust: s.trust,
      linerStatus: s.linerStatus,
      coins: s.coins,
      stars: s.stars,
      score: curScore,
      maxIrradiationOutput: s.maxIrradiationOutput,
      matchCount: s.matchCount,
      nightTurnCount: s.nightTurnCount,
      nightRescued: s.nightRescued,
      nightCoinsEarned: s.nightCoinsEarned,
      runSeed: s.runSeed,
      nightRetryCount: s.nightRetryCount,
      cargoSeqInAttempt: s.cargoSeqInAttempt,
      baseRescueScore: getConfig('baseRescueScore'),
      simultaneousBonusScore: getConfig('simultaneousBonusScore'),
    });

    // Clear temporary mirror flips immediately once Shine commits (committed orientation stays frozen in shineAnim.optics during beam animation)
    s.flippedMirrorSlotIds = new Set<string>();

    const zeroOffsets = Array<number>(s.reels.length).fill(0);
    const zeroLocks = Array<boolean>(s.reels.length).fill(false);

    if (shineRes.rescuedCargoCount > 0) {
      // Cargo Ship(s) rescued: keep unrescued boats at pre-advance grace, save CARGO_CHOICE immediately!
      s.committedPostShine = {
        shine: shineRes,
        advance: null,
        nextStatus: 'PLAYING',
        nextLevel: curNight,
        nextScore: shineRes.nextScore,
        victoryResult: null,
        nextMeta: null,
        failInfo: null,
        nextNightSummary: null,
        workshopEntrySnapshot: null,
        preNightSnapshot: null,
      };
      writeSavePayloadNow({
        status: 'PLAYING',
        level: curNight,
        score: shineRes.nextScore,
        turnPhase: 'CARGO_DELIVERED',
        turnIndex: s.turnIndex,
        trust: s.trust,
        linerStatus: shineRes.nextLinerStatus,
        coins: shineRes.nextCoins,
        stars: shineRes.nextStars,
        springs: shineRes.nextSprings,
        springRecoveryCounter: s.springRecoveryCounter,
        reels: shineRes.nextReels,
        positions: [...s.positions],
        stoppedIndices: [...s.positions],
        nudgeOffsets: zeroOffsets,
        locked: zeroLocks,
        activeBoats: shineRes.remainingDriftingBoats,
        pendingSpawns: s.pendingSpawns,
        seagullSpawnedTurns: s.seagullSpawnedTurns,
        rngStreams: s.rngStreams,
        cargoSeqInAttempt: shineRes.nextCargoSeqInAttempt,
        nightTurnCount: shineRes.nextNightTurnCount,
        nightRescued: shineRes.nextNightRescued,
        nightStranded: s.nightStranded,
        nightCoinsEarned: shineRes.nextNightCoinsEarned,
        nightRecords: s.nightRecords,
        pendingCargoOffer: shineRes.cargoChoices,
        pendingCargoCount: shineRes.pendingCargoCount,
        postCargoAction: null,
        pendingBoatAdvance: true,
        legacyPostCargoPhase: null,
        stats: {
          totalRescued: s.totalRescued + shineRes.rescuedThisTurn,
          totalStranded: s.totalStranded,
          totalStrandedBoats: s.totalStrandedBoats,
          simultaneousRescues:
            s.simultaneousRescues + (shineRes.rescuedGroupCount >= 2 ? 1 : 0),
          maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
          matchCount: shineRes.nextMatchCount,
        },
      });
    } else {
      // 0 Cargo Ships rescued: execute Step ③ immediately and save BEFORE animation finishes!
      const nextTotalRescued = s.totalRescued + shineRes.rescuedThisTurn;
      const nextSimRescues =
        s.simultaneousRescues + (shineRes.rescuedGroupCount >= 2 ? 1 : 0);
      const advRes = advanceBoatsAndCheckNightEnd({
        nightNumber: curNight,
        gameMode: s.gameMode,
        turnIndex: s.turnIndex,
        boats: shineRes.remainingDriftingBoats,
        pendingSpawns: s.pendingSpawns,
        linerStatus: shineRes.nextLinerStatus,
        trust: s.trust,
        coins: shineRes.nextCoins,
        stars: shineRes.nextStars,
        score: shineRes.nextScore,
        springs: shineRes.nextSprings,
        springsMax: s.springsMax,
        springRecoveryCounter: s.springRecoveryCounter,
        reels: shineRes.nextReels,
        positions: s.positions,
        seagullSpawnedTurns: s.seagullSpawnedTurns,
        runSeed: s.runSeed,
        rngStreams: s.rngStreams,
        nightTurnCount: shineRes.nextNightTurnCount,
        nightRescued: shineRes.nextNightRescued,
        nightStranded: s.nightStranded,
        nightStrandedBoats: s.nightStrandedBoats,
        nightCoinsEarned: shineRes.nextNightCoinsEarned,
        totalRescued: nextTotalRescued,
        totalStranded: s.totalStranded,
        totalStrandedBoats: s.totalStrandedBoats,
        maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
        matchCount: shineRes.nextMatchCount,
        totalRetryCount: s.totalRetryCount,
        pendingBoatAdvance: true,
        legacyPostCargoPhase: null,
        nightRecords: s.nightRecords,
        completedChapters: s.completedChapters,
      });

      if (advRes.outcome === 'GAME_OVER') {
        const failInfo = {
          night: curNight,
          wreckedIds: advRes.wreckedBoats.map((w) => w.id),
          fallbackNames: advRes.wreckedBoats.map((w) => w.name),
          reason: advRes.failReason ?? ('trust_zero' as const),
        };
        const summary = {
          night: curNight,
          rescued: shineRes.nextNightRescued,
          stranded: advRes.nextNightStranded,
        };
        s.committedPostShine = {
          shine: shineRes,
          advance: advRes,
          nextStatus: 'GAME_OVER',
          nextLevel: curNight,
          nextScore: advRes.nextScore,
          victoryResult: null,
          nextMeta: null,
          failInfo,
          nextNightSummary: summary,
          workshopEntrySnapshot: null,
          preNightSnapshot: null,
        };
        writeSavePayloadNow({
          status: 'GAME_OVER',
          level: curNight,
          score: advRes.nextScore,
          turnPhase: 'READY_TO_SPIN',
          turnIndex: advRes.nextTurnIndex,
          trust: advRes.nextTrust,
          linerStatus: advRes.nextLinerStatus,
          coins: advRes.nextCoins,
          stars: shineRes.nextStars,
          springs: advRes.nextSprings,
          springRecoveryCounter: advRes.nextSpringRecoveryCounter,
          reels: advRes.nextReels,
          positions: [...s.positions],
          stoppedIndices: [...s.positions],
          nudgeOffsets: zeroOffsets,
          locked: zeroLocks,
          activeBoats: advRes.survivingBoats,
          pendingSpawns: advRes.remainingPendingSpawns,
          seagullSpawnedTurns: advRes.nextSeagullSpawnedTurns,
          rngStreams: advRes.rngStreams,
          cargoSeqInAttempt: shineRes.nextCargoSeqInAttempt,
          nightTurnCount: shineRes.nextNightTurnCount,
          nightRescued: shineRes.nextNightRescued,
          nightStranded: advRes.nextNightStranded,
          nightStrandedBoats: advRes.nextNightStrandedBoats,
          nightCoinsEarned: advRes.nextNightCoinsEarned,
          nightRecords: advRes.nextNightRecords,
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          lastNightSummary: summary,
          failInfo,
          stats: {
            totalRescued: nextTotalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: nextSimRescues,
            maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
            matchCount: shineRes.nextMatchCount,
          },
        });
      } else if (advRes.outcome === 'VICTORY') {
        const currentMeta = loadMetaProgression();
        const mergedChaptersOnVictory = sanitizeCompletedChapters([
          ...(currentMeta.completedChapters ?? []),
          ...advRes.nextCompletedChapters,
        ]);
        let nextMeta: MetaProgression = {
          ...currentMeta,
          completedChapters: mergedChaptersOnVictory,
        };
        let isNewBest = false;
        let newlyUnlockedRoughSeas = false;
        if (!s.victoryCommitted) {
          const candidate: BestRecord = {
            stranded: advRes.nextTotalStranded,
            stars: shineRes.nextStars,
            maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
            achievedAt: Date.now(),
          };
          const recUpdate = updateRecordsOnClear(
            nextMeta,
            s.gameMode,
            candidate,
          );
          nextMeta = recUpdate.meta;
          isNewBest = recUpdate.isNewBest;
          newlyUnlockedRoughSeas = recUpdate.newlyUnlockedRoughSeas;
          saveMetaProgression(nextMeta);
          setMetaUI(nextMeta);
          s.victoryCommitted = true;
        }
        s.completedChapters = mergedChaptersOnVictory;
        setCompletedChaptersUI(mergedChaptersOnVictory);
        s.nightRecords = {...advRes.nextNightRecords};
        setNightRecordsUI({...s.nightRecords});

        const victoryRes: VictoryResult = s.lastVictoryResult ?? {
          evaluated: true,
          gameMode: s.gameMode,
          totalRescued: nextTotalRescued,
          totalStranded: advRes.nextTotalStranded,
          stars: shineRes.nextStars,
          maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
          matchCount: shineRes.nextMatchCount,
          totalRetryCount: s.totalRetryCount,
          keeperTitleKey: getKeeperTitleKey(advRes.nextTotalStranded),
          isNewBest,
          newlyUnlockedRoughSeas,
        };
        const summary = {
          night: curNight,
          rescued: shineRes.nextNightRescued,
          stranded: advRes.nextNightStranded,
        };
        s.committedPostShine = {
          shine: shineRes,
          advance: advRes,
          nextStatus: 'VICTORY',
          nextLevel: curNight,
          nextScore: advRes.nextScore,
          victoryResult: victoryRes,
          nextMeta,
          failInfo: null,
          nextNightSummary: summary,
          workshopEntrySnapshot: null,
          preNightSnapshot: null,
        };
        writeSavePayloadNow({
          status: 'VICTORY',
          level: curNight,
          score: advRes.nextScore,
          turnPhase: 'READY_TO_SPIN',
          turnIndex: advRes.nextTurnIndex,
          trust: advRes.nextTrust,
          linerStatus: advRes.nextLinerStatus,
          coins: advRes.nextCoins,
          stars: shineRes.nextStars,
          springs: advRes.nextSprings,
          springRecoveryCounter: advRes.nextSpringRecoveryCounter,
          reels: advRes.nextReels,
          positions: [...s.positions],
          stoppedIndices: [...s.positions],
          nudgeOffsets: zeroOffsets,
          locked: zeroLocks,
          activeBoats: [],
          pendingSpawns: [],
          seagullSpawnedTurns: [],
          rngStreams: advRes.rngStreams,
          cargoSeqInAttempt: shineRes.nextCargoSeqInAttempt,
          nightTurnCount: shineRes.nextNightTurnCount,
          nightRescued: shineRes.nextNightRescued,
          nightStranded: advRes.nextNightStranded,
          nightCoinsEarned: advRes.nextNightCoinsEarned,
          nightRecords: advRes.nextNightRecords,
          completedChapters: mergedChaptersOnVictory,
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          lastVictoryResult: victoryRes,
          victoryCommitted: true,
          lastNightSummary: summary,
          stats: {
            totalRescued: nextTotalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: nextSimRescues,
            maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
            matchCount: shineRes.nextMatchCount,
          },
        });
      } else if (advRes.outcome === 'DAWN_WORKSHOP') {
        const nextNight = advRes.nextNight;
        const zeroStops = Array<number>(advRes.nextReels.length).fill(0);
        const entrySnap: WorkshopEntrySnapshot = {
          coins: advRes.nextCoins,
          wickLevel: s.wickLevel,
          springsMax: s.springsMax,
          reels: cloneReels(advRes.nextReels),
          workshopShopItems: advRes.shopItems.map((it) => ({...it})),
          workshopRestockCount: 0,
          stopIndices: [...zeroStops],
          shopStreamState: advRes.rngStreams.shop.state,
        };
        const nextPreSnap = {
          night: nextNight,
          gameMode: s.gameMode,
          runSeed: s.runSeed,
          rngStreams: {
            ...createNightRngStreams(s.runSeed, nextNight, 0),
            shop: {state: advRes.rngStreams.shop.state},
          },
          nightRetryCount: 0,
          cargoSeqInAttempt: 0,
          score: advRes.nextScore,
          stars: shineRes.nextStars,
          coins: advRes.nextCoins,
          wickLevel: s.wickLevel,
          linerStatus: 'before_spawn' as LinerStatus,
          reels: cloneReels(advRes.nextReels),
          spareParts: [...s.spareParts],
          pendingChoices: [],
          workshopShopItems: advRes.shopItems.map((it) => ({...it})),
          workshopClearedNight: curNight,
          workshopRestockCount: 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          totalRescued: nextTotalRescued,
          totalStranded: advRes.nextTotalStranded,
          totalStrandedBoats: advRes.nextTotalStrandedBoats,
          simultaneousRescues: nextSimRescues,
          maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
          matchCount: shineRes.nextMatchCount,
          springs: s.springsMax,
          springsMax: s.springsMax,
          windups: s.springsMax,
          stopIndices: [...zeroStops],
        };
        const summary = {
          night: curNight,
          rescued: shineRes.nextNightRescued,
          stranded: advRes.nextNightStranded,
        };
        const extraGrace = assistOnRef.current
          ? getConfig('assistExtraGrace')
          : 0;
        const nextNightFleet = hasNightConfig(nextNight)
          ? createNightFleet(nextNight, s.gameMode, extraGrace)
          : [];
        const nextTurn0Spawns: TurnResolutionBoatInput[] = nextNightFleet
          .filter((sp) => sp.spawnTurnIndex <= 0)
          .map((sp, i) => ({
            uid: `n${nextNight}_t0_${i}`,
            id: sp.id,
            kind: sp.kind,
            name: sp.name,
            lane: (sp.kind === 'liner' ? 1 : sp.fixedLane ?? 0) as 0 | 1 | 2,
            lanes: sp.lanes
              ? ([sp.lanes[0], sp.lanes[1]] as [LaneIndex, LaneIndex])
              : undefined,
            reqLight: sp.reqLight,
            convoyUnitLight: sp.convoyUnitLight,
            convoyTotalCount: sp.convoyTotalCount,
            laneRequired: sp.laneRequired,
            laneRemaining: sp.laneRequired
              ? ([...sp.laneRequired] as [number, number, number])
              : undefined,
            twinLights: sp.twinLights
              ? ([...sp.twinLights] as [number, number])
              : undefined,
            grace: sp.grace,
            maxGrace: sp.maxGrace,
            speed: sp.speed,
            deliveredLight: 0,
            remainingLight: sp.reqLight,
            singleShot: Boolean(sp.singleShot),
            spawnOrder: i + 1,
          }));
        const nextPending = nextNightFleet.filter((sp) => sp.spawnTurnIndex > 0);
        const latestMeta = loadMetaProgression();
        const mergedChaptersOnDawn = sanitizeCompletedChapters([
          ...(latestMeta.completedChapters ?? []),
          ...advRes.nextCompletedChapters,
        ]);
        const nextDawnMeta: MetaProgression = {
          ...latestMeta,
          completedChapters: mergedChaptersOnDawn,
        };
        saveMetaProgression(nextDawnMeta);
        setMetaUI(nextDawnMeta);
        s.completedChapters = mergedChaptersOnDawn;
        setCompletedChaptersUI(mergedChaptersOnDawn);

        s.committedPostShine = {
          shine: shineRes,
          advance: advRes,
          nextStatus: 'PLAYING',
          nextLevel: nextNight,
          nextScore: advRes.nextScore,
          victoryResult: null,
          nextMeta: nextDawnMeta,
          failInfo: null,
          nextNightSummary: summary,
          workshopEntrySnapshot: entrySnap,
          preNightSnapshot: nextPreSnap,
        };
        writeSavePayloadNow({
          status: 'PLAYING',
          level: nextNight,
          score: advRes.nextScore,
          levelStartScore: advRes.nextScore,
          turnPhase: 'WORKSHOP',
          turnIndex: 0,
          trust: MAX_TRUST,
          linerStatus: 'before_spawn',
          coins: advRes.nextCoins,
          stars: shineRes.nextStars,
          springs: s.springsMax,
          springRecoveryCounter: 0,
          reels: advRes.nextReels,
          positions: zeroStops,
          stoppedIndices: zeroStops,
          nudgeOffsets: zeroOffsets,
          locked: zeroLocks,
          activeBoats: nextTurn0Spawns,
          pendingSpawns: nextPending,
          seagullSpawnedTurns: [],
          rngStreams: advRes.rngStreams,
          cargoSeqInAttempt: 0,
          nightTurnCount: 0,
          nightRescued: 0,
          nightStranded: 0,
          nightStrandedBoats: 0,
          nightCoinsEarned: 0,
          nightRecords: advRes.nextNightRecords,
          completedChapters: mergedChaptersOnDawn,
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          workshopShopItems: advRes.shopItems,
          workshopClearedNight: curNight,
          workshopRestockCount: 0,
          workshopMode: 'dawn',
          workshopTargetNight: nextNight,
          workshopEntrySnapshot: entrySnap,
          preNightSnapshot: nextPreSnap,
          lastNightSummary: summary,
          stats: {
            totalRescued: nextTotalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: nextSimRescues,
            maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
            matchCount: shineRes.nextMatchCount,
          },
        });
      } else {
        // NEXT_TURN
        const spawnedInputs: TurnResolutionBoatInput[] =
          advRes.dueSpawnsResolved.map((sp, i) => ({
            uid: `n${curNight}_t${advRes.nextTurnIndex}_${s.nextSpawnOrder + i}_${i}`,
            id: sp.id,
            kind: sp.kind,
            name: sp.name,
            lane: sp.lane,
            lanes: sp.lanes ? [...sp.lanes] : undefined,
            reqLight: sp.reqLight,
            convoyUnitLight: sp.convoyUnitLight,
            convoyTotalCount: sp.convoyTotalCount,
            laneRequired: sp.laneRequired ? [...sp.laneRequired] : undefined,
            laneRemaining: sp.laneRequired ? [...sp.laneRequired] : undefined,
            linerLights: sp.laneRequired ? [...sp.laneRequired] : undefined,
            twinLights: sp.twinLights
              ? ([...sp.twinLights] as [number, number])
              : undefined,
            grace: sp.grace,
            maxGrace: sp.maxGrace,
            speed: sp.speed,
            deliveredLight: 0,
            remainingLight: sp.reqLight,
            singleShot: Boolean(
              sp.singleShot || sp.kind === 'flagship' || sp.kind === 'fog',
            ),
            spawnOrder: s.nextSpawnOrder + i,
          }));
        const nextTurnBoats = [...advRes.survivingBoats, ...spawnedInputs];
        s.committedPostShine = {
          shine: shineRes,
          advance: advRes,
          nextStatus: 'PLAYING',
          nextLevel: curNight,
          nextScore: advRes.nextScore,
          victoryResult: null,
          nextMeta: null,
          failInfo: null,
          nextNightSummary: null,
          workshopEntrySnapshot: null,
          preNightSnapshot: null,
        };
        writeSavePayloadNow({
          status: 'PLAYING',
          level: curNight,
          score: advRes.nextScore,
          turnPhase: 'READY_TO_SPIN',
          turnIndex: advRes.nextTurnIndex,
          trust: advRes.nextTrust,
          linerStatus: advRes.nextLinerStatus,
          coins: advRes.nextCoins,
          stars: shineRes.nextStars,
          springs: advRes.nextSprings,
          springRecoveryCounter: advRes.nextSpringRecoveryCounter,
          reels: advRes.nextReels,
          positions: [...s.positions],
          stoppedIndices: [...s.positions],
          nudgeOffsets: zeroOffsets,
          locked: zeroLocks,
          activeBoats: nextTurnBoats,
          pendingSpawns: advRes.remainingPendingSpawns,
          seagullSpawnedTurns: advRes.nextSeagullSpawnedTurns,
          rngStreams: advRes.rngStreams,
          cargoSeqInAttempt: shineRes.nextCargoSeqInAttempt,
          nightTurnCount: shineRes.nextNightTurnCount,
          nightRescued: shineRes.nextNightRescued,
          nightStranded: advRes.nextNightStranded,
          nightStrandedBoats: advRes.nextNightStrandedBoats,
          nightCoinsEarned: advRes.nextNightCoinsEarned,
          nightRecords: advRes.nextNightRecords,
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          stats: {
            totalRescued: nextTotalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: nextSimRescues,
            maxIrradiationOutput: shineRes.nextMaxIrradiationOutput,
            matchCount: shineRes.nextMatchCount,
          },
        });
      }
    }

    // Visually start the ~0.84s Shine beam animation against frozen pre-commit snapshot
    s.springs = Math.max(0, s.springs - shineRes.spentSprings);
    s.nudgeOffsets = zeroOffsets;
    s.stoppedIndices = [...s.positions];
    s.solution = shineRes.solution;
    s.allocation = shineRes.allocation;
    const L = seaLayoutRef.current;
    const laneOutputs: [number, number, number] = [
      s.solution.laneOutputs[0],
      s.solution.laneOutputs[1],
      s.solution.laneOutputs[2],
    ];
    const configuredDurationMs = Math.max(
      840,
      Math.min(
        1040,
        Math.round(
          (getConfig('beamScanDurationSec') / 0.72) * SHINE_TOTAL_DEFAULT_MS,
        ),
      ),
    );
    const laneBoatHits = buildShineLaneBoatHits(
      drifting,
      shineRes.allocation,
      L,
    );
    const linerSnapshots: Record<string, LinerShineSnapshot> = {};
    for (const b of drifting) {
      if (b.kind !== 'liner') continue;
      const alloc = shineRes.allocation.byBoat[b.uid];
      const baseRem =
        b.laneRemaining ??
        b.linerLights ??
        b.laneRequired ?? [
          OCEAN_LINER_LANE_REQ,
          OCEAN_LINER_LANE_REQ,
          OCEAN_LINER_LANE_REQ,
        ];
      const before: [number, number, number] = [
        Math.max(0, baseRem[0] ?? 0),
        Math.max(0, baseRem[1] ?? 0),
        Math.max(0, baseRem[2] ?? 0),
      ];
      const after: [number, number, number] = [
        Math.max(0, alloc?.laneRemainingAfter?.[0] ?? before[0]),
        Math.max(0, alloc?.laneRemainingAfter?.[1] ?? before[1]),
        Math.max(0, alloc?.laneRemainingAfter?.[2] ?? before[2]),
      ];
      const delivered: [number, number, number] = [
        Math.max(0, alloc?.laneIncoming?.[0] ?? 0),
        Math.max(0, alloc?.laneIncoming?.[1] ?? 0),
        Math.max(0, alloc?.laneIncoming?.[2] ?? 0),
      ];
      const completingDecks: [boolean, boolean, boolean] = [
        before[0] > 0 && after[0] <= 0,
        before[1] > 0 && after[1] <= 0,
        before[2] > 0 && after[2] <= 0,
      ];
      const partialHitDecks: [boolean, boolean, boolean] = [
        delivered[0] > 0 && after[0] > 0,
        delivered[1] > 0 && after[1] > 0,
        delivered[2] > 0 && after[2] > 0,
      ];
      const completingAllNow =
        (before[0] > 0 || before[1] > 0 || before[2] > 0) &&
        after[0] <= 0 &&
        after[1] <= 0 &&
        after[2] <= 0;
      linerSnapshots[b.uid] = {
        uid: b.uid,
        beforeLinerLights: before,
        afterLinerLights: after,
        deliveredPerLane: delivered,
        completingDecks,
        partialHitDecks,
        completingAllNow,
        laneHitAtMs: [null, null, null],
      };
    }
    s.shineAnim = {
      elapsedMs: 0,
      durationMs: configuredDurationMs,
      progress: 0,
      optics: shineRes.solution,
      laneOutputs,
      allocation: shineRes.allocation,
      laneBoatHits,
      laneStopX: [
        computeLaneStopXFromHits(
          laneOutputs[0],
          laneBoatHits[0],
          shineRes.allocation.laneSurplus[0] ?? 0,
          L,
        ),
        computeLaneStopXFromHits(
          laneOutputs[1],
          laneBoatHits[1],
          shineRes.allocation.laneSurplus[1] ?? 0,
          L,
        ),
        computeLaneStopXFromHits(
          laneOutputs[2],
          laneBoatHits[2],
          shineRes.allocation.laneSurplus[2] ?? 0,
          L,
        ),
      ],
      boatHitAtMs: {},
      linerLaneHitAtMs: {},
      linerSnapshots,
      twinSideHitAtMs: {},
      surplusTriggered: [false, false, false],
      linerResonanceTriggered: {},
      twinResonanceTriggered: {},
    };
    s.turnPhase = 'ILLUMINATING';
    s.beamProgress = 0;
    s.illuminateResolved = false;
    s.postIlluminateDelay = 0.78;
    s.inspectedMainCell = null;
    s.inspectedBoatUid = null;
    s.inspectedLane = null;
    setNightNoticeUI(null);
    gameAudio.playConfirmSelect();
    syncUIFromSim();
  }, [clearLaneRimPulses, syncUIFromSim, writeSavePayloadNow]);

  // Keyboard shortcuts (active every frame on every device)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current
      ) {
        return;
      }
      const s = simRef.current;
      if (s.turnPhase === 'WORKSHOP' || s.turnPhase === 'CARGO_DELIVERED') return;

      if (e.key === '1' || e.key === '2' || e.key === '3' || e.key === '4') {
        const idx = Number(e.key) - 1;
        if (idx < s.reels.length) {
          s.selectedReel = idx;
          gameAudio.playHoverMicroTone();
          syncUIFromSim();
        }
      } else if (e.key === 'ArrowLeft' || e.key === 'a' || e.key === 'A') {
        const len = Math.max(1, s.reels.length);
        s.selectedReel = (s.selectedReel + len - 1) % len;
        gameAudio.playHoverMicroTone();
        syncUIFromSim();
      } else if (e.key === 'ArrowRight' || e.key === 'd' || e.key === 'D') {
        const len = Math.max(1, s.reels.length);
        s.selectedReel = (s.selectedReel + 1) % len;
        gameAudio.playHoverMicroTone();
        syncUIFromSim();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        if (s.turnPhase === 'ADJUSTING') {
          e.preventDefault();
          nudgeReel(s.selectedReel, 1);
        }
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        if (s.turnPhase === 'ADJUSTING') {
          e.preventDefault();
          nudgeReel(s.selectedReel, -1);
        }
      } else if (
        e.key === 'l' ||
        e.key === 'L' ||
        e.key === 'f' ||
        e.key === 'F'
      ) {
        toggleLockReel(s.selectedReel);
      } else if (e.key === 'r' || e.key === 'R') {
        resetAllNudges();
      } else if (e.key === ' ' || e.key === 'Enter') {
        const activeEl = document.activeElement;
        if (
          activeEl instanceof HTMLElement &&
          activeEl.tagName === 'BUTTON'
        ) {
          return;
        }
        e.preventDefault();
        if (s.turnPhase === 'READY_TO_SPIN' || s.turnPhase === 'SPINNING') {
          triggerSpin();
        } else if (s.turnPhase === 'ADJUSTING') {
          triggerIlluminate();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    nudgeReel,
    resetAllNudges,
    syncUIFromSim,
    toggleLockReel,
    triggerIlluminate,
    triggerSpin,
  ]);

  // Direct tap handler on Sea canvas for boats
  const handleCanvasPointerDown = useCallback(
    (e: React.PointerEvent<HTMLCanvasElement>) => {
      const canvas = canvasRef.current;
      const s = simRef.current;
      if (
        !canvas ||
        gameStateRef.current.status !== 'PLAYING' ||
        isGameMenuOpenRef.current ||
        isHowToPlayOpenRef.current ||
        s.turnPhase === 'WORKSHOP' ||
        s.turnPhase === 'CARGO_DELIVERED'
      ) {
        return;
      }
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const px = ((e.clientX - rect.left) * seaLayoutRef.current.w) / rect.width;
      const py = ((e.clientY - rect.top) * seaLayoutRef.current.h) / rect.height;
      for (let i = s.hitRegions.length - 1; i >= 0; i--) {
        const hr = s.hitRegions[i];
        if (
          px >= hr.rect.x &&
          px <= hr.rect.x + hr.rect.w &&
          py >= hr.rect.y &&
          py <= hr.rect.y + hr.rect.h
        ) {
          hr.onTap();
          break;
        }
      }
    },
    [],
  );

  // Helper to trigger single bright flash pulse ONLY on changed slot(s)
  const triggerSlotFlash = useCallback((keys: string[]) => {
    const stamp = Date.now();
    const map: Record<string, number> = {};
    keys.forEach((k) => {
      map[k] = stamp;
    });
    setFlashSlots(map);
    window.setTimeout(() => {
      setFlashSlots((prev) => {
        const next = {...prev};
        keys.forEach((k) => {
          if (next[k] === stamp) delete next[k];
        });
        return next;
      });
    }, 680);
  }, []);

  // Dawn Workshop Interactions
  const handleWorkshopSelectSpare = (spareIndex: number) => {
    const s = simRef.current;
    const partId = s.spareParts[spareIndex];
    if (partId) setInspectedPartUI({partId, emberValue: 1});
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);

    if (!selectedPartPick) {
      setSelectedPartPick({source: 'spare', index: spareIndex});
      gameAudio.playCrispClick();
      return;
    }
    if (
      selectedPartPick.source === 'spare' &&
      selectedPartPick.index === spareIndex
    ) {
      setSelectedPartPick(null);
      return;
    }
    if (selectedPartPick.source === 'spare') {
      setSelectedPartPick({source: 'spare', index: spareIndex});
      gameAudio.playCrispClick();
      return;
    }
    const {col, slot} = selectedPartPick;
    const nextReels = cloneReels(s.reels);
    const nextSpares = [...s.spareParts];
    const oldSlot = nextReels[col][slot];
    nextReels[col][slot] = createReelSlot(nextSpares[spareIndex], 1);
    nextSpares[spareIndex] = getSlotPartType(oldSlot);
    s.reels = nextReels;
    s.spareParts = nextSpares;
    s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
    setReelsUI(cloneReels(nextReels));
    setSparePartsUI(nextSpares);
    setSelectedPartPick(null);
    triggerSlotFlash([`reel-${col}-${slot}`, `spare-${spareIndex}`]);
    gameAudio.playConfirmSelect();
  };

  const handleWorkshopSelectReelSlot = (col: number, slot: number) => {
    const s = simRef.current;
    const tappedSlot = s.reels[col][slot];
    const tappedPart = getSlotPartType(tappedSlot);
    const tappedEmberVal = getSlotEmberValue(tappedSlot);
    setInspectedPartUI({partId: tappedPart, emberValue: tappedEmberVal});

    // 1. Shop Item Installation / Stacking Upgrade Mode (unified evaluator)
    if (selectedShopItemIdUI !== null) {
      const shopIdx = s.workshopShopItems.findIndex(
        (it) => it.id === selectedShopItemIdUI,
      );
      const shopItem = shopIdx >= 0 ? s.workshopShopItems[shopIdx] : undefined;
      if (
        !shopItem ||
        shopItem.sold ||
        workshopCommitGuardRef.current === shopItem.id
      ) {
        setSelectedShopItemIdUI(null);
        setPendingShopReplaceUI(null);
        gameAudio.playErrorBuzz();
        return;
      }

      const evalRes = evaluatePartPlacement({
        source: 'workshop',
        partType: shopItem.partType,
        targetCol: col,
        targetSlotIdx: slot,
        reels: s.reels,
        coins: s.coins,
      });

      if (!evalRes.canPlace) {
        setPendingShopReplaceUI(null);
        setWorkshopFeedbackUI({
          tone: 'warn',
          getText: (l) =>
            formatPlacementBlockedFeedback(l, {
              reason:
                evalRes.reason === 'ok'
                  ? 'insufficient_coins'
                  : evalRes.reason,
              partType: shopItem.partType,
              beforePartType: evalRes.beforePartType,
              afterPartType: evalRes.afterPartType,
              actualPrice: evalRes.actualPrice,
              intendedAction: evalRes.intendedAction,
            }),
        });
        gameAudio.playErrorBuzz();
        return;
      }

      const isConfirmedSlot =
        pendingShopReplaceUI !== null &&
        pendingShopReplaceUI.col === col &&
        pendingShopReplaceUI.slot === slot;

      if (!isConfirmedSlot) {
        setPendingShopReplaceUI({col, slot});
        setWorkshopFeedbackUI(null);
        gameAudio.playCrispClick();
        return;
      }

      // Atomic commit guard: prevents rapid double-taps from ever charging coins twice
      workshopCommitGuardRef.current = shopItem.id;
      const applied = applyPartPlacement({
        source: 'workshop',
        partType: shopItem.partType,
        targetCol: col,
        targetSlotIdx: slot,
        reels: s.reels,
        coins: s.coins,
      });
      if (!applied.applied) {
        workshopCommitGuardRef.current = null;
        setPendingShopReplaceUI(null);
        gameAudio.playErrorBuzz();
        return;
      }

      s.coins = applied.coins;
      s.workshopShopItems = s.workshopShopItems.map((it) =>
        it.id === shopItem.id ? {...it, sold: true} : it,
      );
      s.reels = applied.reels;
      s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
      workshopCommitGuardRef.current = null;

      const placedSlot = s.reels[col][slot];
      setCoinsUI(s.coins);
      setWorkshopShopItemsUI(s.workshopShopItems.map((it) => ({...it})));
      setReelsUI(cloneReels(s.reels));
      setSelectedShopItemIdUI(null);
      setPendingShopReplaceUI(null);
      setPendingSailConfirmOpenUI(false);
      setSelectedPartPick(null);
      setWorkshopFeedbackUI(null);
      setUndoStackUI([]);
      setRedoStackUI([]);
      setInspectedPartUI({
        partId: getSlotPartType(placedSlot),
        emberValue: getSlotEmberValue(placedSlot),
      });
      triggerSlotFlash([`reel-${col}-${slot}`]);
      gameAudio.playCoinPickup();
      writeSavePayloadNow();
      return;
    }

    // 2. Tool: Remove Slot (4 Coins, minimum 5 slots per reel)
    if (activeWorkshopToolUI === 'remove') {
      if (s.coins < REMOVE_SLOT_TOOL_COST) {
        setWorkshopFeedbackUI({
          tone: 'warn',
          getText: (l) => UI_TEXT[l].toolRemoveNeedCoin,
        });
        gameAudio.playErrorBuzz();
        return;
      }
      const removed = removeSlotFromReel(
        s.reels[col],
        slot,
        workshopPreviewPos[col],
      );
      if (!removed) {
        setWorkshopFeedbackUI({
          tone: 'warn',
          getText: (l) => UI_TEXT[l].toolRemoveMinError,
        });
        gameAudio.playErrorBuzz();
        return;
      }

      s.coins = Math.max(0, s.coins - REMOVE_SLOT_TOOL_COST);
      const nextReels = cloneReels(s.reels);
      nextReels[col] = removed.ring;
      s.reels = nextReels;
      const nextPreviewPos = normalizeArrayLen(
        workshopPreviewPos,
        nextReels.length,
        0,
      );
      nextPreviewPos[col] = removed.stopIndex;
      s.positions[col] = removed.stopIndex;
      s.stoppedIndices[col] = removed.stopIndex;
      s.solution = solveOptics(s.reels, nextPreviewPos, s.wickLevel);

      setCoinsUI(s.coins);
      setReelsUI(cloneReels(nextReels));
      setWorkshopPreviewPos(nextPreviewPos);
      setSpinDisplayPosUI([...nextPreviewPos]);
      setActiveWorkshopToolUI('none');
      setSelectedPartPick(null);
      setWorkshopFeedbackUI(null);
      setUndoStackUI([]);
      setRedoStackUI([]);
      gameAudio.playCoinPickup();
      writeSavePayloadNow({workshopPreviewPos: nextPreviewPos});
      return;
    }

    // 3. Free Swap (0 Coins): tap any 2 reel slots (same or different reels, subject to per-reel cap of 4)
    if (selectedPartPick?.source === 'spare') {
      const nextReels = cloneReels(s.reels);
      const nextSpares = [...s.spareParts];
      const oldSlot = nextReels[col][slot];
      const incomingPart = nextSpares[selectedPartPick.index];
      nextReels[col][slot] = createReelSlot(incomingPart, 1);
      nextSpares[selectedPartPick.index] = getSlotPartType(oldSlot);
      s.spareParts = nextSpares;
      s.reels = nextReels;
      s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
      setSparePartsUI(nextSpares);
      setReelsUI(cloneReels(nextReels));
      setSelectedPartPick(null);
      setInspectedPartUI({partId: incomingPart, emberValue: 1});
      triggerSlotFlash([
        `reel-${col}-${slot}`,
        `spare-${selectedPartPick.index}`,
      ]);
      gameAudio.playConfirmSelect();
      return;
    }

    if (!selectedPartPick) {
      setSelectedPartPick({source: 'reel', col, slot});
      setWorkshopFeedbackUI(null);
      gameAudio.playCrispClick();
      return;
    }

    if (
      selectedPartPick.source === 'reel' &&
      selectedPartPick.col === col &&
      selectedPartPick.slot === slot
    ) {
      setSelectedPartPick(null);
      setWorkshopFeedbackUI(null);
      gameAudio.playCrispClick();
      return;
    }

    const swapRes = applySlotSwap(
      s.reels,
      {col: selectedPartPick.col, slotIdx: selectedPartPick.slot},
      {col, slotIdx: slot},
    );
    if (!swapRes.applied) {
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) => UI_TEXT[l].workshopSwapReelCapError,
      });
      gameAudio.playErrorBuzz();
      return;
    }

    const recorded = recordSwapAction(undoStackUI, {
      from: {col: selectedPartPick.col, slotIdx: selectedPartPick.slot},
      to: {col, slotIdx: slot},
    });
    s.reels = swapRes.reels;
    s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
    setReelsUI(cloneReels(swapRes.reels));
    setUndoStackUI(recorded.undoStack);
    setRedoStackUI(recorded.redoStack);
    setSelectedPartPick(null);
    setWorkshopFeedbackUI(null);
    setActiveWorkshopToolUI('none');
    triggerSlotFlash([
      `reel-${col}-${slot}`,
      `reel-${selectedPartPick.col}-${selectedPartPick.slot}`,
    ]);
    gameAudio.playConfirmSelect();
    writeSavePayloadNow();
  };

  const handleWorkshopTestSpinCol = (col: number, dir: -1 | 1) => {
    const next = normalizeArrayLen(
      workshopPreviewPos,
      simRef.current.reels.length,
      0,
    );
    const len = Math.max(MIN_REEL_LENGTH, simRef.current.reels[col].length);
    next[col] = wrapSlot(next[col] + dir, len);
    setWorkshopPreviewPos(next);
    simRef.current.solution = solveOptics(
      simRef.current.reels,
      next,
      simRef.current.wickLevel,
    );
    setWorkshopColumnPulse((prev) => ({
      col,
      dir,
      nonce: (prev?.nonce ?? 0) + 1,
    }));
    if (workshopColumnPulseTimerRef.current !== null) {
      window.clearTimeout(workshopColumnPulseTimerRef.current);
    }
    workshopColumnPulseTimerRef.current = window.setTimeout(() => {
      workshopColumnPulseTimerRef.current = null;
      setWorkshopColumnPulse(null);
    }, 320);
    gameAudio.playCrispClick();
  };

  const handleWorkshopRandomTestSpin = () => {
    clearWorkshopColumnPulse();
    const next = simRef.current.reels.map((ring, col) => {
      const len = Math.max(MIN_REEL_LENGTH, ring.length);
      return wrapSlot(
        (workshopPreviewPos[col] ?? 0) +
          1 +
          Math.floor(Math.random() * (len - 1)),
        len,
      );
    });
    setWorkshopPreviewPos(next);
    simRef.current.solution = solveOptics(
      simRef.current.reels,
      next,
      simRef.current.wickLevel,
    );
    gameAudio.playCrispClick();
  };

  const handleWorkshopSelectShopItem = (itemId: string) => {
    const item = workshopShopItemsUI.find((it) => it.id === itemId);
    if (!item || item.sold) {
      gameAudio.playErrorBuzz();
      return;
    }
    const selectable = canSelectShopItem(item.partType, reelsUI, coinsUI);
    if (!selectable) {
      const newPrice = getNewPlacementPrice(item.partType, reelsUI);
      setSelectedShopItemIdUI(null);
      setPendingShopReplaceUI(null);
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) =>
          formatShopInsufficientFeedback(l, item.partType, newPrice),
      });
      gameAudio.playErrorBuzz();
      return;
    }
    setSelectedPartPick(null);
    setPendingShopReplaceUI(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI(null);

    if (selectedShopItemIdUI === itemId) {
      setSelectedShopItemIdUI(null);
      gameAudio.playCrispClick();
      return;
    }
    setSelectedShopItemIdUI(itemId);
    setInspectedPartUI({partId: item.partType, emberValue: 1});
    gameAudio.playCrispClick();
  };

  const handleWorkshopCancelShopSelection = () => {
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setPendingSailConfirmOpenUI(false);
    setSelectedPartPick(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI(null);
    setInspectedPartUI(null);
    gameAudio.playCrispClick();
  };

  const handleWorkshopToggleTool = (tool: 'swap' | 'remove') => {
    const s = simRef.current;
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setSelectedPartPick(null);

    if (tool === 'swap') {
      setWorkshopFeedbackUI(null);
      setActiveWorkshopToolUI((prev) => (prev === 'swap' ? 'none' : 'swap'));
      gameAudio.playCrispClick();
      return;
    }

    if (s.coins < REMOVE_SLOT_TOOL_COST) {
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) => UI_TEXT[l].toolRemoveNeedCoin,
      });
      gameAudio.playErrorBuzz();
      return;
    }
    if (!s.reels.some((r) => r.length > MIN_REEL_LENGTH)) {
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) => UI_TEXT[l].toolRemoveMinError,
      });
      gameAudio.playErrorBuzz();
      return;
    }
    setWorkshopFeedbackUI(null);
    setActiveWorkshopToolUI((prev) => (prev === 'remove' ? 'none' : 'remove'));
    gameAudio.playCrispClick();
  };

  const handleWorkshopRestock = () => {
    const s = simRef.current;
    const cost = calcRestockCost(s.workshopRestockCount);
    if (s.coins < cost) {
      gameAudio.playErrorBuzz();
      return;
    }
    s.coins = Math.max(0, s.coins - cost);
    s.workshopRestockCount += 1;
    const poolNight =
      s.workshopMode === 'retry'
        ? s.workshopTargetNight || gameStateRef.current.level
        : s.workshopClearedNight || Math.max(1, gameStateRef.current.level - 1);
    const freshItems = drawShopItems(
      poolNight,
      s.rngStreams.shop,
      s.workshopRestockCount,
    );
    s.workshopShopItems = freshItems.map((it) => ({...it}));

    setCoinsUI(s.coins);
    setWorkshopRestockCountUI(s.workshopRestockCount);
    setWorkshopShopItemsUI(freshItems.map((it) => ({...it})));
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setSelectedPartPick(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI({
      tone: 'info',
      getText: (l) => UI_TEXT[l].toolRestockDone,
    });
    gameAudio.playCoinPickup();
    writeSavePayloadNow({
      workshopShopItems: freshItems.map((it) => ({...it})),
    });
  };

  const handleWorkshopUpgradeWick = () => {
    const s = simRef.current;
    const targetNight = s.workshopTargetNight || gameStateRef.current.level;
    const maxWickForWorkshop = getMaxWickForNextNight(targetNight);
    const cost = calcWickUpgradeCost(s.wickLevel, targetNight);
    if (cost === null || s.coins < cost) {
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) => UI_TEXT[l].toolUpgradeWickNeedCoin,
      });
      gameAudio.playErrorBuzz();
      return;
    }

    s.coins = Math.max(0, s.coins - cost);
    s.wickLevel = Math.min(maxWickForWorkshop, s.wickLevel + 1);
    s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);

    setCoinsUI(s.coins);
    setWickLevelUI(s.wickLevel);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setSelectedPartPick(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI({
      tone: 'info',
      getText: (l) => UI_TEXT[l].toolUpgradeWickDone,
    });
    gameAudio.playPowerupChime();
    writeSavePayloadNow();
  };

  const handleWorkshopUpgradeSprings = () => {
    const s = simRef.current;
    const cost = calcSpringMaxUpgradeCost(s.springsMax);
    if (cost === null || s.coins < cost) {
      setWorkshopFeedbackUI({
        tone: 'warn',
        getText: (l) => UI_TEXT[l].toolUpgradeSpringsNeedCoin,
      });
      gameAudio.playErrorBuzz();
      return;
    }

    s.coins = Math.max(0, s.coins - cost);
    s.springsMax = Math.min(MAX_SPRINGS_MAX, s.springsMax + 1);
    s.springs = s.springsMax;

    setCoinsUI(s.coins);
    setSpringsMaxUI(s.springsMax);
    setSpringsUI(s.springs);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setSelectedPartPick(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI({
      tone: 'info',
      getText: (l) => UI_TEXT[l].toolUpgradeSpringsDone,
    });
    gameAudio.playPowerupChime();
    writeSavePayloadNow();
  };

  const handleWorkshopReset = () => {
    const s = simRef.current;
    const snap = s.workshopEntrySnapshot;
    if (!snap) return;

    s.coins = snap.coins;
    s.wickLevel = snap.wickLevel;
    s.springsMax = snap.springsMax;
    s.springs = snap.springsMax;
    s.reels = cloneReels(snap.reels);
    s.workshopShopItems = snap.workshopShopItems.map((it) => ({...it}));
    s.workshopRestockCount = snap.workshopRestockCount;
    if (
      typeof snap.shopStreamState === 'number' &&
      Number.isFinite(snap.shopStreamState)
    ) {
      s.rngStreams.shop = {state: snap.shopStreamState | 0};
    }
    const resetPos = s.reels.map((ring, col) =>
      wrapSlot(snap.stopIndices[col] ?? 0, ring.length),
    );
    s.positions = [...resetPos];
    s.stoppedIndices = [...resetPos];
    s.solution = solveOptics(s.reels, resetPos, s.wickLevel);

    setCoinsUI(s.coins);
    setWickLevelUI(s.wickLevel);
    setSpringsMaxUI(s.springsMax);
    setSpringsUI(s.springs);
    setReelsUI(cloneReels(s.reels));
    setWorkshopShopItemsUI(s.workshopShopItems.map((it) => ({...it})));
    setWorkshopRestockCountUI(s.workshopRestockCount);
    setWorkshopPreviewPos(resetPos);
    clearWorkshopColumnPulse();
    setSpinDisplayPosUI(resetPos);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setSelectedPartPick(null);
    setActiveWorkshopToolUI('none');
    setInspectedPartUI(null);
    setUndoStackUI([]);
    setRedoStackUI([]);
    setBreakdownReelColUI(null);
    setWorkshopFeedbackUI({
      tone: 'info',
      getText: (l) => UI_TEXT[l].resetWorkshopDone,
    });
    gameAudio.playConfirmSelect();
    writeSavePayloadNow({workshopPreviewPos: resetPos});
  };

  const handleWorkshopUndo = () => {
    const s = simRef.current;
    const res = undoSlotSwap(s.reels, undoStackUI, redoStackUI);
    if (!res.applied) return;
    s.reels = res.reels;
    s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
    setReelsUI(cloneReels(res.reels));
    setUndoStackUI(res.undoStack);
    setRedoStackUI(res.redoStack);
    setSelectedPartPick(null);
    setPendingShopReplaceUI(null);
    setWorkshopFeedbackUI(null);
    if (res.action) {
      triggerSlotFlash([
        `reel-${res.action.from.col}-${res.action.from.slotIdx}`,
        `reel-${res.action.to.col}-${res.action.to.slotIdx}`,
      ]);
    }
    gameAudio.playConfirmSelect();
    writeSavePayloadNow();
  };

  const handleWorkshopRedo = () => {
    const s = simRef.current;
    const res = redoSlotSwap(s.reels, undoStackUI, redoStackUI);
    if (!res.applied) return;
    s.reels = res.reels;
    s.solution = solveOptics(s.reels, workshopPreviewPos, s.wickLevel);
    setReelsUI(cloneReels(res.reels));
    setUndoStackUI(res.undoStack);
    setRedoStackUI(res.redoStack);
    setSelectedPartPick(null);
    setPendingShopReplaceUI(null);
    setWorkshopFeedbackUI(null);
    if (res.action) {
      triggerSlotFlash([
        `reel-${res.action.from.col}-${res.action.from.slotIdx}`,
        `reel-${res.action.to.col}-${res.action.to.slotIdx}`,
      ]);
    }
    gameAudio.playConfirmSelect();
    writeSavePayloadNow();
  };

  const completeNightClear = useCallback(() => {
    const s = simRef.current;
    const curNight = gameStateRef.current.level;
    if (shouldClearIntoVictory(curNight) && s.victoryCommitted) {
      setGameState((prev) => ({...prev, status: 'VICTORY'}));
      return;
    }
    s.reels = clearAllSeagulls(s.reels);
    s.seagullSpawnedTurns = [];
    s.announcedBoatTypes = [];
    const clearCoins = calcNightClearCoins(s.trust);
    s.coins += clearCoins;
    setCoinsUI(s.coins);
    if (isChapterFinalNight(curNight)) {
      const ch = getChapterForNight(curNight);
      const latestMeta = loadMetaProgression();
      const merged = markChapterCompleted(
        sanitizeCompletedChapters([
          ...(latestMeta.completedChapters ?? []),
          ...s.completedChapters,
        ]),
        ch,
      );
      s.completedChapters = merged;
      setCompletedChaptersUI(merged);
      const nextMeta: MetaProgression = {
        ...latestMeta,
        completedChapters: merged,
      };
      saveMetaProgression(nextMeta);
      setMetaUI(nextMeta);
    }

    const clearBonus = 200 * curNight;
    const nextScore = gameStateRef.current.score + clearBonus;
    setLastNightSummaryUI({
      night: curNight,
      rescued: s.nightRescued,
      stranded: s.nightStranded,
    });

    if (shouldClearIntoVictory(curNight)) {
      if (s.victoryCommitted) {
        setGameState((prev) => ({...prev, status: 'VICTORY'}));
        return;
      }
      const candidate: BestRecord = {
        stranded: s.totalStranded,
        stars: s.stars,
        maxIrradiationOutput: s.maxIrradiationOutput,
        achievedAt: Date.now(),
      };
      const currentMeta = loadMetaProgression();
      const {
        meta: nextMeta,
        isNewBest,
        newlyUnlockedRoughSeas,
      } = updateRecordsOnClear(currentMeta, s.gameMode, candidate);
      saveMetaProgression(nextMeta);
      setMetaUI(nextMeta);

      const victoryRes: VictoryResult = {
        evaluated: true,
        gameMode: s.gameMode,
        totalRescued: s.totalRescued,
        totalStranded: s.totalStranded,
        stars: s.stars,
        maxIrradiationOutput: s.maxIrradiationOutput,
        matchCount: s.matchCount,
        totalRetryCount: s.totalRetryCount,
        keeperTitleKey: getKeeperTitleKey(s.totalStranded),
        isNewBest,
        newlyUnlockedRoughSeas,
      };
      s.turnPhase = 'READY_TO_SPIN';
      s.lastVictoryResult = victoryRes;
      s.victoryCommitted = true;
      setLastVictoryResultUI(victoryRes);

      const summary = {
        night: curNight,
        rescued: s.nightRescued,
        stranded: s.nightStranded,
      };
      setGameState((prev) => ({
        ...prev,
        score: nextScore,
        status: 'VICTORY',
      }));
      syncUIFromSim();
      writeSavePayloadNow({
        status: 'VICTORY',
        level: curNight,
        score: nextScore,
        completedChapters: s.completedChapters,
        lastVictoryResult: victoryRes,
        victoryCommitted: true,
        lastNightSummary: summary,
        stats: {
          totalRescued: s.totalRescued,
          totalStranded: s.totalStranded,
          simultaneousRescues: s.simultaneousRescues,
          maxIrradiationOutput: s.maxIrradiationOutput,
          matchCount: s.matchCount,
        },
      });
      return;
    }

    gameAudio.playLevelUpStinger();
    const nextNight = curNight + 1;
    s.rngStreams.shop = createShopRngStream(s.runSeed, curNight, 0);
    const shopItems = drawShopItems(curNight, s.rngStreams.shop, 0);
    s.workshopMode = 'dawn';
    s.workshopTargetNight = nextNight;
    s.nightRetryCount = 0;
    s.cargoSeqInAttempt = 0;
    s.workshopShopItems = shopItems.map((it) => ({...it}));
    s.workshopClearedNight = curNight;
    s.workshopRestockCount = 0;
    const nextSpringsMax = s.springsMax;
    const zeroStops = Array<number>(s.reels.length).fill(0);
    s.workshopEntrySnapshot = {
      coins: s.coins,
      wickLevel: s.wickLevel,
      springsMax: nextSpringsMax,
      reels: cloneReels(s.reels),
      workshopShopItems: shopItems.map((it) => ({...it})),
      workshopRestockCount: 0,
      stopIndices: [...zeroStops],
      shopStreamState: s.rngStreams.shop.state,
    };
    setWorkshopModeUI('dawn');
    setWorkshopTargetNightUI(nextNight);
    setNightRetryCountUI(0);
    setWorkshopShopItemsUI(shopItems.map((it) => ({...it})));
    setWorkshopRestockCountUI(0);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI(null);
    setWorkshopTabUI('parts');

    s.preNightSnapshot = {
      night: nextNight,
      gameMode: s.gameMode,
      runSeed: s.runSeed,
      rngStreams: {
        ...createNightRngStreams(s.runSeed, nextNight, 0),
        shop: {state: s.rngStreams.shop.state},
      },
      nightRetryCount: 0,
      cargoSeqInAttempt: 0,
      score: nextScore,
      stars: s.stars,
      coins: s.coins,
      wickLevel: s.wickLevel,
      linerStatus: 'before_spawn',
      reels: cloneReels(s.reels),
      spareParts: [...s.spareParts],
      pendingChoices: [],
      workshopShopItems: shopItems.map((it) => ({...it})),
      workshopClearedNight: curNight,
      workshopRestockCount: 0,
      seagullSpawnedTurns: [],
      announcedBoatTypes: [],
      totalRescued: s.totalRescued,
      totalStranded: s.totalStranded,
      simultaneousRescues: s.simultaneousRescues,
      maxIrradiationOutput: s.maxIrradiationOutput,
      matchCount: s.matchCount,
      springs: nextSpringsMax,
      springsMax: nextSpringsMax,
      windups: nextSpringsMax,
      stopIndices: [...zeroStops],
    };
    levelStartScoreRef.current = nextScore;

    setGameState((prev) => ({
      ...prev,
      level: nextNight,
      score: nextScore,
    }));
    setupNight(nextNight, true, nextSpringsMax);
  }, [setupNight, syncUIFromSim, writeSavePayloadNow]);

  const advanceToNextTurn = useCallback(() => {
    const s = simRef.current;
    const curNight = gameStateRef.current.level;
    const nextTurnIndex = s.turnIndex + 1;
    s.turnIndex = nextTurnIndex;
    s.turnNumber = toDisplayTurnNumber(nextTurnIndex);

    const dueSpawns: ScheduledBoatSpawn[] = [];
    const remainingSpawns: ScheduledBoatSpawn[] = [];
    for (const sp of s.pendingSpawns) {
      if (sp.kind === 'liner' && s.linerStatus !== 'before_spawn') {
        continue;
      }
      if (sp.spawnTurnIndex <= nextTurnIndex) {
        if (
          sp.kind === 'liner' &&
          (s.linerStatus !== 'before_spawn' ||
            s.activeBoats.some((b) => b.kind === 'liner'))
        ) {
          continue;
        }
        dueSpawns.push(sp);
      } else {
        remainingSpawns.push(sp);
      }
    }
    s.pendingSpawns = remainingSpawns;
    const resolvedDueSpawns = spawnBoatsForTurn({
      dueSpawns,
      laneStream: s.rngStreams.lane,
    });
    for (let i = 0; i < resolvedDueSpawns.length; i++) {
      const sp = resolvedDueSpawns[i];
      if (sp.kind === 'liner') {
        s.linerStatus = 'active';
      }
      const uid = `n${curNight}_t${nextTurnIndex}_${s.nextSpawnOrder}_${i}`;
      s.activeBoats.push(buildBoatFromSpawn(sp, uid, true));
    }
    if (s.linerStatus !== 'before_spawn') {
      s.pendingSpawns = s.pendingSpawns.filter((sp) => sp.kind !== 'liner');
    }

    let newlyAnnouncedKind: BoatKind | null = null;
    for (const sp of dueSpawns) {
      if (sp.kind === 'convoy' && !s.seenConvoyHint) {
        s.seenConvoyHint = true;
        if (!s.announcedBoatTypes.includes('convoy')) {
          s.announcedBoatTypes.push('convoy');
        }
        if (!newlyAnnouncedKind) newlyAnnouncedKind = 'convoy';
      } else if (sp.kind === 'twin' && !s.seenTwinHint) {
        s.seenTwinHint = true;
        if (!s.announcedBoatTypes.includes('twin')) {
          s.announcedBoatTypes.push('twin');
        }
        if (!newlyAnnouncedKind) newlyAnnouncedKind = 'twin';
      } else if (sp.kind === 'fog' && !s.seenFogHint) {
        s.seenFogHint = true;
        if (!s.announcedBoatTypes.includes('fog')) {
          s.announcedBoatTypes.push('fog');
        }
        if (!newlyAnnouncedKind) newlyAnnouncedKind = 'fog';
      } else if (
        (sp.kind === 'fast' || sp.kind === 'liner') &&
        !s.announcedBoatTypes.includes(sp.kind)
      ) {
        s.announcedBoatTypes.push(sp.kind);
        if (!newlyAnnouncedKind) newlyAnnouncedKind = sp.kind;
      }
    }

    const seagullSpawnedCount = spawnSeagullsForTurn(curNight, nextTurnIndex);

    if (seagullSpawnedCount > 0 && newlyAnnouncedKind) {
      const annKind = newlyAnnouncedKind;
      const gCount = seagullSpawnedCount;
      setNightNoticeUI({
        getText: (l) => getSeagullArrivedText(l, gCount),
        getSubtext: (l) => getBoatRuleSummary(l, annKind),
        tone: 'cyan',
      });
    } else if (seagullSpawnedCount > 0) {
      const gCount = seagullSpawnedCount;
      setNightNoticeUI({
        getText: (l) => getSeagullArrivedText(l, gCount),
        getSubtext: (l) => getSeagullRuleText(l),
        tone: 'cyan',
      });
    } else if (newlyAnnouncedKind) {
      const annKind = newlyAnnouncedKind;
      const activeMode = s.gameMode;
      setNightNoticeUI({
        getText: (l) => getBoatRuleSummary(l, annKind, activeMode, curNight),
        tone: 'gold',
      });
    }

    clearLaneRimPulses();
    setFourthReelNoticeUI(false);
    const recovered = applyTurnEndSpringRecovery(
      s.springs,
      s.springsMax,
      s.springRecoveryCounter,
    );
    s.springs = recovered.springs;
    s.springRecoveryCounter = recovered.springRecoveryCounter;
    s.locked = Array<boolean>(s.reels.length).fill(false);
    s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
    s.flippedMirrorSlotIds = new Set<string>();
    s.stoppedIndices = [...s.positions];
    s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
    s.turnPhase = 'READY_TO_SPIN';
    s.beamProgress = 0;
    syncUIFromSim();
    const rawSaveStatus = gameStateRef.current.status;
    const normalizedSaveStatus: 'START' | 'PLAYING' | 'GAME_OVER' | 'VICTORY' =
      rawSaveStatus === 'GAME_OVER' ||
      rawSaveStatus === 'VICTORY' ||
      rawSaveStatus === 'PLAYING'
        ? rawSaveStatus
        : 'START';
    writeSavePayloadNow({
      status: normalizedSaveStatus,
      level: curNight,
      score: gameStateRef.current.score,
      pendingCargoOffer: [],
      pendingCargoCount: 0,
      postCargoAction: null,
    });
  }, [
    buildBoatFromSpawn,
    clearLaneRimPulses,
    spawnSeagullsForTurn,
    syncUIFromSim,
    writeSavePayloadNow,
  ]);

  const finishPostCargoStep = useCallback(
    (cargoResult: ReturnType<typeof commitCargoSelection>) => {
      const s = simRef.current;
      s.reels = cargoResult.reels;
      s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
      setReelsUI(cloneReels(s.reels));

      if (!cargoResult.shouldAdvanceBoats) {
        s.pendingCargoCount = cargoResult.pendingCargoCount;
        s.pendingCargoOffer = [...cargoResult.cargoChoices];
        s.cargoSeqInAttempt = cargoResult.cargoSeqInAttempt;
        s.pendingBoatAdvance = cargoResult.pendingBoatAdvance;
        setPendingCargoCountUI(cargoResult.pendingCargoCount);
        setPendingCargoOfferUI([...cargoResult.cargoChoices]);
        setSelectedCargoIdxUI(null);
        setPendingCargoReplaceUI(null);
        syncUIFromSim();
        writeSavePayloadNow({
          reels: s.reels,
          pendingCargoOffer: [...cargoResult.cargoChoices],
          pendingCargoCount: cargoResult.pendingCargoCount,
          cargoSeqInAttempt: cargoResult.cargoSeqInAttempt,
          pendingBoatAdvance: cargoResult.pendingBoatAdvance,
        });
        return;
      }

      // All Cargo Ship choices completed -> execute Step ③ (advanceBoatsAndCheckNightEnd)
      const curNight = gameStateRef.current.level;
      const drifting = s.activeBoats.filter((b) => b.status === 'DRIFTING');
      const driftingInputs: TurnResolutionBoatInput[] = drifting.map((b) => {
        const linerRem = b.laneRemaining ?? b.linerLights;
        return {
          uid: b.uid,
          id: b.id,
          kind: b.kind,
          name: b.name,
          lane: b.lane,
          lanes: b.lanes ? [...b.lanes] : undefined,
          reqLight: b.reqLight,
          convoyUnitLight: b.convoyUnitLight,
          convoyTotalCount: b.convoyTotalCount,
          laneRequired: b.laneRequired ? [...b.laneRequired] : undefined,
          laneRemaining: linerRem ? [...linerRem] : undefined,
          linerLights: linerRem ? [...linerRem] : undefined,
          twinLights: b.twinLights ? [...b.twinLights] : undefined,
          grace: b.grace,
          maxGrace: b.maxGrace,
          speed: b.speed,
          deliveredLight: b.deliveredLight,
          remainingLight: b.remainingLight,
          singleShot: b.singleShot,
          spawnOrder: b.spawnOrder,
        };
      });

      const advRes = advanceBoatsAndCheckNightEnd({
        nightNumber: curNight,
        gameMode: s.gameMode,
        turnIndex: s.turnIndex,
        boats: driftingInputs,
        pendingSpawns: s.pendingSpawns,
        linerStatus: s.linerStatus,
        trust: s.trust,
        coins: s.coins,
        stars: s.stars,
        score: gameStateRef.current.score,
        springs: s.springs,
        springsMax: s.springsMax,
        springRecoveryCounter: s.springRecoveryCounter,
        reels: s.reels,
        positions: s.positions,
        seagullSpawnedTurns: s.seagullSpawnedTurns,
        runSeed: s.runSeed,
        rngStreams: s.rngStreams,
        nightTurnCount: s.nightTurnCount,
        nightRescued: s.nightRescued,
        nightStranded: s.nightStranded,
        nightStrandedBoats: s.nightStrandedBoats,
        nightCoinsEarned: s.nightCoinsEarned,
        totalRescued: s.totalRescued,
        totalStranded: s.totalStranded,
        totalStrandedBoats: s.totalStrandedBoats,
        maxIrradiationOutput: s.maxIrradiationOutput,
        matchCount: s.matchCount,
        totalRetryCount: s.totalRetryCount,
        pendingBoatAdvance: s.pendingBoatAdvance,
        legacyPostCargoPhase: s.legacyPostCargoPhase,
        nightRecords: s.nightRecords,
        completedChapters: s.completedChapters,
      });

      s.pendingCargoCount = 0;
      s.pendingCargoOffer = [];
      s.postCargoAction = null;
      s.pendingBoatAdvance = false;
      s.legacyPostCargoPhase = null;
      s.rngStreams = cloneRngStreams(advRes.rngStreams);
      s.nightRecords = {...advRes.nextNightRecords};
      setNightRecordsUI({...s.nightRecords});
      setPendingCargoCountUI(0);
      setPendingCargoOfferUI([]);
      setPostCargoActionUI(null);
      setSelectedCargoIdxUI(null);
      setPendingCargoReplaceUI(null);

      if (advRes.outcome === 'GAME_OVER') {
        s.trust = advRes.nextTrust;
        s.nightStranded = advRes.nextNightStranded;
        s.totalStranded = advRes.nextTotalStranded;
        s.nightStrandedBoats = advRes.nextNightStrandedBoats;
        s.totalStrandedBoats = advRes.nextTotalStrandedBoats;
        s.activeBoats = [];
        s.turnPhase = 'READY_TO_SPIN';
        const summary = {
          night: curNight,
          rescued: s.nightRescued,
          stranded: advRes.nextNightStranded,
        };
        const nextFailInfo = {
          night: curNight,
          wreckedIds: advRes.wreckedBoats.map((w) => w.id),
          fallbackNames: advRes.wreckedBoats.map((w) => w.name),
          reason: advRes.failReason ?? ('trust_zero' as const),
        };
        failInfoRef.current = nextFailInfo;
        setLastNightSummaryUI(summary);
        setFailInfoUI(nextFailInfo);
        syncUIFromSim();
        setGameState((prev) => ({...prev, status: 'GAME_OVER'}));
        writeSavePayloadNow({
          status: 'GAME_OVER',
          level: curNight,
          score: advRes.nextScore,
          turnPhase: 'READY_TO_SPIN',
          trust: advRes.nextTrust,
          activeBoats: [],
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          nightStranded: advRes.nextNightStranded,
          nightStrandedBoats: advRes.nextNightStrandedBoats,
          nightRecords: advRes.nextNightRecords,
          lastNightSummary: summary,
          failInfo: nextFailInfo,
          stats: {
            totalRescued: s.totalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: s.simultaneousRescues,
            maxIrradiationOutput: s.maxIrradiationOutput,
            matchCount: s.matchCount,
          },
        });
        return;
      }

      if (advRes.outcome === 'VICTORY') {
        s.trust = advRes.nextTrust;
        s.nightStranded = advRes.nextNightStranded;
        s.totalStranded = advRes.nextTotalStranded;
        s.nightStrandedBoats = advRes.nextNightStrandedBoats;
        s.totalStrandedBoats = advRes.nextTotalStrandedBoats;
        s.reels = cloneReels(advRes.nextReels);
        s.coins = advRes.nextCoins;
        s.nightCoinsEarned = advRes.nextNightCoinsEarned;
        s.activeBoats = [];
        s.pendingSpawns = [];
        s.seagullSpawnedTurns = [];
        s.announcedBoatTypes = [];
        s.turnPhase = 'READY_TO_SPIN';
        setReelsUI(cloneReels(s.reels));
        setCoinsUI(s.coins);

        const currentMeta = loadMetaProgression();
        const mergedChaptersOnVictory = sanitizeCompletedChapters([
          ...(currentMeta.completedChapters ?? []),
          ...advRes.nextCompletedChapters,
        ]);
        let nextMeta: MetaProgression = {
          ...currentMeta,
          completedChapters: mergedChaptersOnVictory,
        };
        let isNewBest = false;
        let newlyUnlockedRoughSeas = false;
        if (!s.victoryCommitted) {
          const candidate: BestRecord = {
            stranded: advRes.nextTotalStranded,
            stars: s.stars,
            maxIrradiationOutput: s.maxIrradiationOutput,
            achievedAt: Date.now(),
          };
          const recUpdate = updateRecordsOnClear(
            nextMeta,
            s.gameMode,
            candidate,
          );
          nextMeta = recUpdate.meta;
          isNewBest = recUpdate.isNewBest;
          newlyUnlockedRoughSeas = recUpdate.newlyUnlockedRoughSeas;
          saveMetaProgression(nextMeta);
          setMetaUI(nextMeta);
          s.victoryCommitted = true;
        }
        s.completedChapters = mergedChaptersOnVictory;
        setCompletedChaptersUI(mergedChaptersOnVictory);

        const victoryRes: VictoryResult = s.lastVictoryResult ?? {
          evaluated: true,
          gameMode: s.gameMode,
          totalRescued: s.totalRescued,
          totalStranded: advRes.nextTotalStranded,
          stars: s.stars,
          maxIrradiationOutput: s.maxIrradiationOutput,
          matchCount: s.matchCount,
          totalRetryCount: s.totalRetryCount,
          keeperTitleKey: getKeeperTitleKey(advRes.nextTotalStranded),
          isNewBest,
          newlyUnlockedRoughSeas,
        };
        s.lastVictoryResult = victoryRes;
        setLastVictoryResultUI(victoryRes);
        const summary = {
          night: curNight,
          rescued: s.nightRescued,
          stranded: advRes.nextNightStranded,
        };
        setLastNightSummaryUI(summary);
        setGameState((prev) => ({
          ...prev,
          score: advRes.nextScore,
          status: 'VICTORY',
        }));
        syncUIFromSim();
        writeSavePayloadNow({
          status: 'VICTORY',
          level: curNight,
          score: advRes.nextScore,
          turnPhase: 'READY_TO_SPIN',
          coins: s.coins,
          reels: s.reels,
          activeBoats: [],
          pendingSpawns: [],
          pendingCargoOffer: [],
          pendingCargoCount: 0,
          postCargoAction: null,
          pendingBoatAdvance: false,
          legacyPostCargoPhase: null,
          nightRecords: advRes.nextNightRecords,
          completedChapters: mergedChaptersOnVictory,
          lastVictoryResult: victoryRes,
          victoryCommitted: true,
          lastNightSummary: summary,
          stats: {
            totalRescued: s.totalRescued,
            totalStranded: advRes.nextTotalStranded,
            totalStrandedBoats: advRes.nextTotalStrandedBoats,
            simultaneousRescues: s.simultaneousRescues,
            maxIrradiationOutput: s.maxIrradiationOutput,
            matchCount: s.matchCount,
          },
        });
        return;
      }

      if (advRes.outcome === 'DAWN_WORKSHOP') {
        s.trust = advRes.nextTrust;
        s.nightStranded = advRes.nextNightStranded;
        s.totalStranded = advRes.nextTotalStranded;
        s.nightStrandedBoats = advRes.nextNightStrandedBoats;
        s.totalStrandedBoats = advRes.nextTotalStrandedBoats;
        s.reels = cloneReels(advRes.nextReels);
        s.coins = advRes.nextCoins;
        s.seagullSpawnedTurns = [];
        s.announcedBoatTypes = [];
        setReelsUI(cloneReels(s.reels));
        setCoinsUI(s.coins);
        const summary = {
          night: curNight,
          rescued: s.nightRescued,
          stranded: advRes.nextNightStranded,
        };
        setLastNightSummaryUI(summary);
        gameAudio.playLevelUpStinger();

        const nextNight = advRes.nextNight;
        s.workshopMode = 'dawn';
        s.workshopTargetNight = nextNight;
        s.nightRetryCount = 0;
        s.cargoSeqInAttempt = 0;
        s.workshopShopItems = advRes.shopItems.map((it) => ({...it}));
        s.workshopClearedNight = curNight;
        s.workshopRestockCount = 0;
        const latestMeta = loadMetaProgression();
        const mergedChaptersOnDawn = sanitizeCompletedChapters([
          ...(latestMeta.completedChapters ?? []),
          ...advRes.nextCompletedChapters,
        ]);
        const nextDawnMeta: MetaProgression = {
          ...latestMeta,
          completedChapters: mergedChaptersOnDawn,
        };
        saveMetaProgression(nextDawnMeta);
        setMetaUI(nextDawnMeta);
        s.completedChapters = mergedChaptersOnDawn;
        setCompletedChaptersUI(mergedChaptersOnDawn);
        const zeroStops = Array<number>(s.reels.length).fill(0);
        s.workshopEntrySnapshot = {
          coins: s.coins,
          wickLevel: s.wickLevel,
          springsMax: s.springsMax,
          reels: cloneReels(s.reels),
          workshopShopItems: advRes.shopItems.map((it) => ({...it})),
          workshopRestockCount: 0,
          stopIndices: [...zeroStops],
          shopStreamState: advRes.rngStreams.shop.state,
        };
        setWorkshopModeUI('dawn');
        setWorkshopTargetNightUI(nextNight);
        setNightRetryCountUI(0);
        setWorkshopShopItemsUI(advRes.shopItems.map((it) => ({...it})));
        setWorkshopRestockCountUI(0);
        setSelectedShopItemIdUI(null);
        setPendingShopReplaceUI(null);
        setActiveWorkshopToolUI('none');
        setWorkshopFeedbackUI(null);
        setWorkshopTabUI('parts');

        s.preNightSnapshot = {
          night: nextNight,
          gameMode: s.gameMode,
          runSeed: s.runSeed,
          rngStreams: {
            ...createNightRngStreams(s.runSeed, nextNight, 0),
            shop: {state: advRes.rngStreams.shop.state},
          },
          nightRetryCount: 0,
          cargoSeqInAttempt: 0,
          score: advRes.nextScore,
          stars: s.stars,
          coins: s.coins,
          wickLevel: s.wickLevel,
          linerStatus: 'before_spawn',
          reels: cloneReels(s.reels),
          spareParts: [...s.spareParts],
          pendingChoices: [],
          workshopShopItems: advRes.shopItems.map((it) => ({...it})),
          workshopClearedNight: curNight,
          workshopRestockCount: 0,
          seagullSpawnedTurns: [],
          announcedBoatTypes: [],
          totalRescued: s.totalRescued,
          totalStranded: advRes.nextTotalStranded,
          totalStrandedBoats: advRes.nextTotalStrandedBoats,
          simultaneousRescues: s.simultaneousRescues,
          maxIrradiationOutput: s.maxIrradiationOutput,
          matchCount: s.matchCount,
          springs: s.springsMax,
          springsMax: s.springsMax,
          windups: s.springsMax,
          stopIndices: [...zeroStops],
        };
        levelStartScoreRef.current = advRes.nextScore;
        setGameState((prev) => ({
          ...prev,
          level: nextNight,
          score: advRes.nextScore,
        }));
        setupNight(nextNight, true, s.springsMax);
        writeSavePayloadNow({
          status: 'PLAYING',
          level: nextNight,
          score: advRes.nextScore,
          levelStartScore: advRes.nextScore,
          turnPhase: 'WORKSHOP',
          lastNightSummary: summary,
          nightRecords: advRes.nextNightRecords,
          completedChapters: mergedChaptersOnDawn,
        });
        return;
      }

      // NEXT_TURN
      const boatByUid = new Map(s.activeBoats.map((b) => [b.uid, b]));
      const nextActiveBoats: ActiveBoat[] = [];
      for (const sb of advRes.survivingBoats) {
        const existing = boatByUid.get(sb.uid);
        if (existing) {
          existing.status = 'DRIFTING';
          existing.grace = sb.grace;
          existing.remainingLight = sb.remainingLight;
          existing.deliveredLight = sb.deliveredLight;
          if (sb.laneRemaining) {
            existing.laneRemaining = [...sb.laneRemaining];
            existing.linerLights = [...sb.laneRemaining];
          }
          if (sb.twinLights) existing.twinLights = [...sb.twinLights];
          existing.targetX = seaLayoutRef.current.graceToX(sb.grace);
          nextActiveBoats.push(existing);
        }
      }
      let cargoPostNewKind: BoatKind | null = null;
      for (let i = 0; i < advRes.dueSpawnsResolved.length; i++) {
        const sp = advRes.dueSpawnsResolved[i];
        const uid = `n${curNight}_t${advRes.nextTurnIndex}_${s.nextSpawnOrder}_${i}`;
        nextActiveBoats.push(buildBoatFromSpawn(sp, uid, true));
        if (sp.kind === 'convoy' && !s.seenConvoyHint) {
          s.seenConvoyHint = true;
          if (!s.announcedBoatTypes.includes('convoy')) {
            s.announcedBoatTypes.push('convoy');
          }
          if (!cargoPostNewKind) cargoPostNewKind = 'convoy';
        } else if (sp.kind === 'twin' && !s.seenTwinHint) {
          s.seenTwinHint = true;
          if (!s.announcedBoatTypes.includes('twin')) {
            s.announcedBoatTypes.push('twin');
          }
          if (!cargoPostNewKind) cargoPostNewKind = 'twin';
        } else if (sp.kind === 'fog' && !s.seenFogHint) {
          s.seenFogHint = true;
          if (!s.announcedBoatTypes.includes('fog')) {
            s.announcedBoatTypes.push('fog');
          }
          if (!cargoPostNewKind) cargoPostNewKind = 'fog';
        } else if (
          (sp.kind === 'fast' || sp.kind === 'liner') &&
          !s.announcedBoatTypes.includes(sp.kind)
        ) {
          s.announcedBoatTypes.push(sp.kind);
          if (!cargoPostNewKind) cargoPostNewKind = sp.kind;
        }
      }
      if (cargoPostNewKind && advRes.seagullSpawnedCount === 0) {
        const annKind = cargoPostNewKind;
        const activeMode = s.gameMode;
        setNightNoticeUI({
          getText: (l) =>
            getBoatRuleSummary(l, annKind, activeMode, curNight),
          tone: annKind === 'fog' ? 'cyan' : 'gold',
        });
      }

      s.activeBoats = nextActiveBoats;
      s.pendingSpawns = advRes.remainingPendingSpawns;
      s.turnIndex = advRes.nextTurnIndex;
      s.turnNumber = toDisplayTurnNumber(advRes.nextTurnIndex);
      s.trust = advRes.nextTrust;
      s.linerStatus = advRes.nextLinerStatus;
      s.nightStranded = advRes.nextNightStranded;
      s.totalStranded = advRes.nextTotalStranded;
      s.nightStrandedBoats = advRes.nextNightStrandedBoats;
      s.totalStrandedBoats = advRes.nextTotalStrandedBoats;
      s.reels = cloneReels(advRes.nextReels);
      s.seagullSpawnedTurns = [...advRes.nextSeagullSpawnedTurns];
      s.springs = advRes.nextSprings;
      s.springRecoveryCounter = advRes.nextSpringRecoveryCounter;
      s.locked = Array<boolean>(s.reels.length).fill(false);
      s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
      s.flippedMirrorSlotIds = new Set<string>();
      s.stoppedIndices = [...s.positions];
      s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
      s.turnPhase = 'READY_TO_SPIN';
      s.beamProgress = 0;

      if (advRes.seagullSpawnedCount > 0) {
        gameAudio.playErrorBuzz();
        const gCount = advRes.seagullSpawnedCount;
        setNightNoticeUI({
          getText: (l) => getSeagullArrivedText(l, gCount),
          getSubtext: (l) => getSeagullRuleText(l),
          tone: 'cyan',
        });
      } else if (advRes.wreckedBoats.length > 0) {
        s.shakeTimer = 0.28;
        s.shakeIntensity = 4;
        gameAudio.playErrorBuzz();
      }
      setReelsUI(cloneReels(s.reels));
      clearLaneRimPulses();
      setFourthReelNoticeUI(false);
      syncUIFromSim();
      writeSavePayloadNow({
        status: 'PLAYING',
        level: curNight,
        score: gameStateRef.current.score,
        turnPhase: 'READY_TO_SPIN',
        pendingCargoOffer: [],
        pendingCargoCount: 0,
        postCargoAction: null,
        pendingBoatAdvance: false,
        legacyPostCargoPhase: null,
      });
    },
    [
      buildBoatFromSpawn,
      clearLaneRimPulses,
      setupNight,
      syncUIFromSim,
      writeSavePayloadNow,
    ],
  );

  const handleCargoSelectOffer = (idx: number) => {
    if (idx < 0 || idx >= pendingCargoOfferUI.length) return;
    setPendingCargoReplaceUI(null);
    setCargoFeedbackUI(null);
    setSelectedCargoIdxUI((prev) => (prev === idx ? null : idx));
    gameAudio.playCrispClick();
  };

  const handleCargoTapSlot = (col: number, slot: number) => {
    if (selectedCargoIdxUI === null) {
      gameAudio.playHoverMicroTone();
      return;
    }
    const chosenPart = pendingCargoOfferUI[selectedCargoIdxUI];
    if (!chosenPart) return;
    const s = simRef.current;
    const evalRes = evaluatePartPlacement({
      source: 'cargo',
      partType: chosenPart,
      targetCol: col,
      targetSlotIdx: slot,
      reels: s.reels,
      coins: s.coins,
    });

    if (!evalRes.canPlace) {
      setPendingCargoReplaceUI(null);
      setCargoFeedbackUI({
        tone: 'warn',
        getText: (l) =>
          formatPlacementBlockedFeedback(l, {
            reason:
              evalRes.reason === 'ok' ? 'reel_cap' : evalRes.reason,
            partType: chosenPart,
            beforePartType: evalRes.beforePartType,
            afterPartType: evalRes.afterPartType,
            actualPrice: 0,
            intendedAction: evalRes.intendedAction,
          }),
      });
      gameAudio.playErrorBuzz();
      return;
    }

    const isConfirmedNonGlass =
      pendingCargoReplaceUI !== null &&
      pendingCargoReplaceUI.col === col &&
      pendingCargoReplaceUI.slot === slot;

    if (evalRes.actionType !== 'place' && !isConfirmedNonGlass) {
      setPendingCargoReplaceUI({col, slot});
      setCargoFeedbackUI(null);
      gameAudio.playCrispClick();
      return;
    }

    const cargoRes = commitCargoSelection({
      nightNumber: gameStateRef.current.level,
      reels: s.reels,
      coins: s.coins,
      runSeed: s.runSeed,
      nightRetryCount: s.nightRetryCount,
      cargoSeqInAttempt: s.cargoSeqInAttempt,
      pendingCargoCount: s.pendingCargoCount,
      cargoChoices: s.pendingCargoOffer,
      pendingBoatAdvance: s.pendingBoatAdvance,
      selection: {
        action: 'install',
        offerIndex: selectedCargoIdxUI,
        targetCol: col,
        targetSlotIdx: slot,
      },
    });
    if (!cargoRes.accepted) {
      setPendingCargoReplaceUI(null);
      gameAudio.playErrorBuzz();
      return;
    }

    setCargoFeedbackUI(null);
    triggerSlotFlash([`cargo-reel-${col}-${slot}`]);
    gameAudio.playConfirmSelect();
    finishPostCargoStep(cargoRes);
  };

  const handleCargoSkip = () => {
    const s = simRef.current;
    const cargoRes = commitCargoSelection({
      nightNumber: gameStateRef.current.level,
      reels: s.reels,
      coins: s.coins,
      runSeed: s.runSeed,
      nightRetryCount: s.nightRetryCount,
      cargoSeqInAttempt: s.cargoSeqInAttempt,
      pendingCargoCount: s.pendingCargoCount,
      cargoChoices: s.pendingCargoOffer,
      pendingBoatAdvance: s.pendingBoatAdvance,
      selection: {action: 'skip'},
    });
    setCargoFeedbackUI(null);
    gameAudio.playCrispClick();
    finishPostCargoStep(cargoRes);
  };

  const handleWorkshopLaunchNextNight = () => {
    const s = simRef.current;
    const isRetryLaunch = s.workshopMode === 'retry';
    const nightNum = isRetryLaunch
      ? Math.min(
          TOTAL_LEVELS,
          Math.max(1, s.workshopTargetNight || gameStateRef.current.level),
        )
      : Math.max(1, s.workshopTargetNight || gameStateRef.current.level);
    if (!isRetryLaunch && !hasNightConfig(nightNum)) {
      gameAudio.playHoverMicroTone();
      return;
    }
    let addedFourthReel = false;

    // Append the 4th reel ONCE for free when departing Dawn Workshop for Night 5+
    const targetReelCount = getNightReelCount(nightNum);
    if (!isRetryLaunch && !s.fourthReelAdded && s.reels.length < targetReelCount) {
      while (s.reels.length < targetReelCount) {
        s.reels = [...cloneReels(s.reels), createFourthReel()];
      }
      s.fourthReelAdded = true;
      addedFourthReel = true;
    } else if (s.reels.length >= 4) {
      s.fourthReelAdded = true;
    }

    if (!isRetryLaunch) {
      s.nightRetryCount = 0;
    }

    const numCols = s.reels.length;
    const launchPositions = s.reels.map((ring, col) =>
      addedFourthReel && col === 3
        ? 0
        : wrapSlot(workshopPreviewPos[col] ?? 0, ring.length),
    );

    // Update preNightSnapshot to the CURRENT Workshop state BEFORE starting the night
    s.preCandidateReels = cloneReels(s.reels);
    s.preCandidateSpares = [...s.spareParts];
    s.preNightSnapshot = {
      night: nightNum,
      gameMode: s.gameMode,
      runSeed: s.runSeed,
      rngStreams: {
        ...createNightRngStreams(s.runSeed, nightNum, s.nightRetryCount),
        shop: {state: s.rngStreams.shop.state},
      },
      nightRetryCount: s.nightRetryCount,
      cargoSeqInAttempt: 0,
      score: gameStateRef.current.score,
      stars: s.stars,
      coins: s.coins,
      wickLevel: s.wickLevel,
      linerStatus: 'before_spawn',
      reels: clearAllSeagulls(cloneReels(s.reels)),
      spareParts: [...s.spareParts],
      pendingChoices: [],
      workshopShopItems: s.workshopShopItems.map((it) => ({...it})),
      workshopClearedNight: s.workshopClearedNight,
      workshopRestockCount: s.workshopRestockCount,
      seagullSpawnedTurns: [],
      announcedBoatTypes: [],
      totalRescued: s.totalRescued,
      totalStranded: s.totalStranded,
      totalStrandedBoats: s.totalStrandedBoats,
      simultaneousRescues: s.simultaneousRescues,
      maxIrradiationOutput: s.maxIrradiationOutput,
      matchCount: s.matchCount,
      springs: s.springsMax,
      springsMax: s.springsMax,
      windups: s.springsMax,
      stopIndices: [...launchPositions],
    };
    s.workshopEntrySnapshot = null;
    s.workshopMode = 'dawn';
    levelStartScoreRef.current = gameStateRef.current.score;

    // Start night cleanly from Turn 1 with Trust 3, full Springs, fresh fleet & lanes, no seagulls
    setGameState((prev) =>
      prev.level === nightNum ? prev : {...prev, level: nightNum},
    );
    setupNight(nightNum, false, s.springsMax);
    s.positions = [...launchPositions];
    s.stoppedIndices = [...launchPositions];
    s.solution = solveOptics(s.reels, s.positions, s.wickLevel);

    if (addedFourthReel) {
      const launchMode = s.gameMode;
      setNightNoticeUI({
        getText: (l) =>
          formatNightStartGuideNotice(l, nightNum, launchMode, true),
        getSubtext: (l) => getNightSubtitle(l, nightNum, launchMode),
        tone: 'gold',
      });
    }

    setFourthReelNoticeUI(addedFourthReel);
    setWorkshopModeUI('dawn');
    setNightRetryCountUI(s.nightRetryCount);
    setReelsUI(cloneReels(s.reels));
    setWorkshopPreviewPos(launchPositions);
    clearWorkshopColumnPulse();
    setSpinDisplayPosUI([...launchPositions]);
    setColSpinningUI(Array<boolean>(numCols).fill(false));
    setNudgeAnimUI(Array<'up' | 'down' | null>(numCols).fill(null));
    setNudgeNonceUI(Array<number>(numCols).fill(0));
    setSelectedPartPick(null);
    setSelectedShopItemIdUI(null);
    setPendingShopReplaceUI(null);
    setPendingSailConfirmOpenUI(false);
    setExpandedPartDetailUI(null);
    setActiveWorkshopToolUI('none');
    setWorkshopFeedbackUI(null);
    gameAudio.playConfirmSelect();
    syncUIFromSim();
    writeSavePayloadNow();
  };

  const handleWorkshopRequestDeparture = () => {
    if (pendingShopReplaceUI !== null && selectedShopItemIdUI !== null) {
      gameAudio.playCrispClick();
      setPendingSailConfirmOpenUI(true);
      return;
    }
    handleWorkshopLaunchNextNight();
  };

  const workshopPreviewSolution = useMemo(
    () => solveOptics(reelsUI, workshopPreviewPos, wickLevelUI),
    [reelsUI, workshopPreviewPos, wickLevelUI],
  );

  useLayoutEffect(() => {
    if (
      gameState.status !== 'PLAYING' ||
      turnPhaseUI !== 'WORKSHOP' ||
      workshopPreviewSolution.matchedRows.length === 0
    ) {
      setWorkshopMatchVisuals(null);
      return;
    }
    const gridEl = workshopGridRef.current;
    if (!gridEl) {
      setWorkshopMatchVisuals(null);
      return;
    }
    const gridRect = gridEl.getBoundingClientRect();
    if (gridRect.width <= 0 || gridRect.height <= 0) {
      setWorkshopMatchVisuals(null);
      return;
    }
    const rows: Array<{
      row: number;
      rects: Array<{x: number; y: number; w: number; h: number}>;
      aligned: boolean;
      unionRect: {x: number; y: number; w: number; h: number};
    }> = [];
    for (const mRow of workshopPreviewSolution.matchedRows) {
      const rects: Array<{x: number; y: number; w: number; h: number}> = [];
      for (let col = 0; col < reelsUI.length; col++) {
        const slotIdx = wrapSlot(
          (workshopPreviewPos[col] ?? 0) + mRow,
          reelsUI[col].length,
        );
        const btn = workshopSlotRefs.current[`${col}-${slotIdx}`];
        if (!btn) continue;
        const br = btn.getBoundingClientRect();
        rects.push({
          x: br.left - gridRect.left,
          y: br.top - gridRect.top,
          w: br.width,
          h: br.height,
        });
      }
      if (rects.length === reelsUI.length && rects.length > 0) {
        const minY = Math.min(...rects.map((r) => r.y));
        const maxY = Math.max(...rects.map((r) => r.y));
        const aligned = maxY - minY <= 4;
        const minX = Math.min(...rects.map((r) => r.x));
        const maxRight = Math.max(...rects.map((r) => r.x + r.w));
        const maxBottom = Math.max(...rects.map((r) => r.y + r.h));
        rows.push({
          row: mRow,
          rects,
          aligned,
          unionRect: {
            x: minX,
            y: minY,
            w: maxRight - minX,
            h: maxBottom - minY,
          },
        });
      }
    }
    setWorkshopMatchVisuals({
      w: gridRect.width,
      h: gridRect.height,
      rows,
    });
  }, [
    gameState.status,
    turnPhaseUI,
    workshopPreviewSolution,
    workshopPreviewPos,
    reelsUI,
    viewportSize,
    lang,
  ]);

  // --- Main Fixed-Step Update ---
  const update = (dt: number) => {
    const s = simRef.current;
    const L = seaLayoutRef.current;
    s.timeSec += dt;

    if (
      gameStateRef.current.status !== 'PLAYING' ||
      isGameMenuOpenRef.current ||
      isHowToPlayOpenRef.current
    ) {
      return;
    }

    if (s.shakeTimer > 0) {
      s.shakeTimer = Math.max(0, s.shakeTimer - dt);
    }
    if (s.banner) {
      s.banner.life -= dt;
      if (s.banner.life <= 0) s.banner = null;
    }

    const dtMs = dt * 1000;
    for (const uid of Object.keys(s.sailGlows)) {
      const g = s.sailGlows[uid];
      g.elapsedMs += dtMs;
      if (g.elapsedMs >= g.durationMs) {
        delete s.sailGlows[uid];
      }
    }
    for (const uid of Object.keys(s.twinSailGlows)) {
      const pair = s.twinSailGlows[uid];
      for (const si of [0, 1] as const) {
        const g = pair[si];
        if (g) {
          g.elapsedMs += dtMs;
          if (g.elapsedMs >= g.durationMs) {
            pair[si] = null;
          }
        }
      }
      if (!pair[0] && !pair[1]) {
        delete s.twinSailGlows[uid];
      }
    }
    for (const uid of Object.keys(s.linerLampGlows)) {
      const arr = s.linerLampGlows[uid];
      arr[0] = Math.max(0, arr[0] - dtMs);
      arr[1] = Math.max(0, arr[1] - dtMs);
      arr[2] = Math.max(0, arr[2] - dtMs);
      if (arr[0] <= 0 && arr[1] <= 0 && arr[2] <= 0) {
        delete s.linerLampGlows[uid];
      }
    }
    for (const key of Object.keys(s.tagSettlePulses)) {
      const tp = s.tagSettlePulses[key];
      tp.elapsedMs += dtMs;
      if (tp.elapsedMs >= tp.durationMs) {
        delete s.tagSettlePulses[key];
      }
    }
    for (let i = s.harborResonances.length - 1; i >= 0; i--) {
      s.harborResonances[i].elapsedMs += dtMs;
      if (s.harborResonances[i].elapsedMs >= s.harborResonances[i].durationMs) {
        s.harborResonances.splice(i, 1);
      }
    }
    for (let i = s.surplusPops.length - 1; i >= 0; i--) {
      s.surplusPops[i].elapsedMs += dtMs;
      if (s.surplusPops[i].elapsedMs >= s.surplusPops[i].durationMs) {
        s.surplusPops.splice(i, 1);
      }
    }

    for (let i = s.particles.length - 1; i >= 0; i--) {
      const p = s.particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        s.particles.splice(i, 1);
      }
    }

    for (const boat of s.activeBoats) {
      boat.y = L.rowY[boat.lane];
      if (boat.status === 'DRIFTING') {
        boat.targetX = L.graceToX(boat.grace);
        boat.x += (boat.targetX - boat.x) * Math.min(1, 7 * dt);
      } else if (boat.status === 'RESCUED') {
        boat.lanternLitProgress = Math.min(
          1,
          boat.lanternLitProgress + dt * 2.5,
        );
        boat.x += (L.harborX - 10 - boat.x) * Math.min(1, 2.6 * dt);
        if (boat.x > L.harborX - 42) {
          boat.alpha = Math.max(0, boat.alpha - dt * 1.8);
        }
      } else if (boat.status === 'WRECKED') {
        boat.x += (L.reefX - boat.x) * Math.min(1, 5 * dt);
        boat.alpha = Math.max(0, boat.alpha - dt * 1.4);
      }
    }

    // SPINNING
    if (s.turnPhase === 'SPINNING') {
      const prevTimer = s.spinTimer;
      s.spinTimer += dt;
      let allDone = true;
      let tickChanged = false;
      const numCols = s.reels.length;
      const nextDisplay = [...s.positions];
      const nextSpinningFlags = Array<boolean>(numCols).fill(false);

      for (let c = 0; c < numCols; c++) {
        if (!s.locked[c] && s.spinTimer < s.spinColTimers[c]) {
          allDone = false;
          nextSpinningFlags[c] = true;
          const stepNow = Math.floor(s.spinTimer * 12);
          const stepPrev = Math.floor(prevTimer * 12);
          nextDisplay[c] = wrapSlot(
            s.positions[c] + stepNow,
            s.reels[c].length,
          );
          if (stepPrev !== stepNow) {
            tickChanged = true;
            gameAudio.playHoverMicroTone();
          }
        } else {
          if (prevTimer < s.spinColTimers[c] && !s.locked[c]) {
            s.positions[c] = s.spinTargetPos[c];
            s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
            nextDisplay[c] = s.positions[c];
            tickChanged = true;
            gameAudio.playCrispClick();
          } else {
            nextDisplay[c] = s.positions[c];
          }
        }
      }

      if (tickChanged) {
        setSpinDisplayPosUI(nextDisplay);
        setColSpinningUI(nextSpinningFlags);
      }

      if (allDone) {
        s.positions = [...s.stoppedIndices];
        s.nudgeOffsets = Array<number>(numCols).fill(0);
        s.flippedMirrorSlotIds = new Set<string>();
        s.turnPhase = 'ADJUSTING';
        s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
        if (
          !s.seenMirrorFlipHint &&
          hasVisibleFlippableMirror(s.reels, s.positions)
        ) {
          s.seenMirrorFlipHint = true;
          setNightNoticeUI({
            getText: (l) => UI_TEXT[l].mirrorFlipFirstHint,
            tone: 'cyan',
          });
        }
        setSpinDisplayPosUI([...s.positions]);
        setColSpinningUI(Array<boolean>(numCols).fill(false));
        syncUIFromSim();
        writeSavePayloadNowRef.current();
      }
      return;
    }

    // ILLUMINATING (3-Stage Data-Driven Shine Sequence: Reels -> Perimeter Conduits -> Lenses -> Sea Beam & Boats)
    if (s.turnPhase === 'ILLUMINATING') {
      if (!s.illuminateResolved) {
        const anim = s.shineAnim;
        if (!anim) {
          const driftingNow = s.activeBoats.filter(
            (b) => b.status === 'DRIFTING',
          );
          const fallbackAlloc = allocateLightToBoats(
            driftingNow,
            s.solution.laneOutputs,
          );
          const outs: [number, number, number] = [
            s.solution.laneOutputs[0],
            s.solution.laneOutputs[1],
            s.solution.laneOutputs[2],
          ];
          const hits = buildShineLaneBoatHits(driftingNow, fallbackAlloc, L);
          s.shineAnim = {
            elapsedMs: 0,
            durationMs: SHINE_TOTAL_DEFAULT_MS,
            progress: 0,
            optics: s.solution,
            laneOutputs: outs,
            allocation: fallbackAlloc,
            laneBoatHits: hits,
            laneStopX: [
              computeLaneStopXFromHits(
                outs[0],
                hits[0],
                fallbackAlloc.laneSurplus[0] ?? 0,
                L,
              ),
              computeLaneStopXFromHits(
                outs[1],
                hits[1],
                fallbackAlloc.laneSurplus[1] ?? 0,
                L,
              ),
              computeLaneStopXFromHits(
                outs[2],
                hits[2],
                fallbackAlloc.laneSurplus[2] ?? 0,
                L,
              ),
            ],
            boatHitAtMs: {},
            linerLaneHitAtMs: {},
            linerSnapshots: {},
            twinSideHitAtMs: {},
            surplusTriggered: [false, false, false],
            linerResonanceTriggered: {},
            twinResonanceTriggered: {},
          };
          return;
        }

        anim.elapsedMs += dtMs;
        anim.progress = Math.max(
          0,
          Math.min(1, anim.elapsedMs / Math.max(1, anim.durationMs)),
        );
        s.beamProgress = anim.progress;
        setShineProgressUI(anim.progress);

        const driftingNow = s.activeBoats.filter(
          (b) => b.status === 'DRIFTING',
        );
        const driftingByUid = new Map(driftingNow.map((b) => [b.uid, b]));
        for (const laneIdx of [0, 1, 2] as const) {
          for (const hit of anim.laneBoatHits[laneIdx]) {
            const liveBoat = driftingByUid.get(hit.uid);
            if (liveBoat) {
              hit.x = liveBoat.x;
            }
          }
        }
        anim.laneStopX = [
          computeLaneStopXFromHits(
            anim.laneOutputs[0],
            anim.laneBoatHits[0],
            anim.allocation.laneSurplus[0] ?? 0,
            L,
          ),
          computeLaneStopXFromHits(
            anim.laneOutputs[1],
            anim.laneBoatHits[1],
            anim.allocation.laneSurplus[1] ?? 0,
            L,
          ),
          computeLaneStopXFromHits(
            anim.laneOutputs[2],
            anim.laneBoatHits[2],
            anim.allocation.laneSurplus[2] ?? 0,
            L,
          ),
        ];

        const seaTravelT = Math.max(
          0,
          Math.min(
            1,
            (anim.progress - SHINE_STAGE3_START) /
              (SHINE_SEA_SWEEP_END - SHINE_STAGE3_START),
          ),
        );
        const seaEase = 1 - Math.pow(1 - seaTravelT, 1.55);
        const rawBeamFrontX =
          L.beamStartX + seaEase * (L.harborX - 10 - L.beamStartX);

        const triggerBoatImpact = (
          boat: ActiveBoat,
          laneIdx: 0 | 1 | 2,
          atMs: number,
        ) => {
          const alloc = anim.allocation.byBoat[boat.uid];
          if (!alloc) return;

          if (boat.kind === 'liner') {
            const snap = anim.linerSnapshots[boat.uid];
            const laneInc =
              snap?.deliveredPerLane[laneIdx] ??
              alloc.laneIncoming?.[laneIdx] ??
              0;
            // Case B: 0 light delivered to this deck -> ZERO reaction
            if (laneInc <= 0) return;
            let hits = anim.linerLaneHitAtMs[boat.uid];
            if (!hits) {
              hits = [null, null, null];
              anim.linerLaneHitAtMs[boat.uid] = hits;
            }
            if (hits[laneIdx] !== null) return;
            hits[laneIdx] = atMs;
            if (snap && snap.laneHitAtMs[laneIdx] === null) {
              snap.laneHitAtMs[laneIdx] = atMs;
            }
            // Case A: deck was already fulfilled before this Shine -> stays steadily lit with no redundant hit flash
            if (snap && snap.beforeLinerLights[laneIdx] <= 0) {
              return;
            }
            const isCompletingDeck =
              snap?.completingDecks[laneIdx] ??
              (alloc.laneRemainingAfter?.[laneIdx] ?? 1) === 0;
            if (isCompletingDeck) {
              // Case D: Deck fulfilled on THIS Shine -> bow lantern lights up & left-to-right cabin cascade begins!
              if (!s.linerLampGlows[boat.uid]) {
                s.linerLampGlows[boat.uid] = [0, 0, 0];
              }
              s.linerLampGlows[boat.uid][laneIdx] = 480;
              s.tagSettlePulses[`${boat.uid}_${laneIdx}`] = {
                elapsedMs: 0,
                durationMs: 280,
                isRescue: true,
              };
              for (let k = 0; k < 6; k++) {
                const ang = (Math.PI * 2 * k) / 6 + Math.random() * 0.4;
                const spd = 22 + Math.random() * 34;
                s.particles.push({
                  x: boat.x,
                  y: L.rowY[laneIdx],
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  life: 0.38,
                  maxLife: 0.38,
                  size: 2.0 + Math.random() * 1.8,
                  color: '#fef08a',
                });
              }
            } else {
              // Case C: Partial light (delivered > 0, still > 0 remaining) -> subtle left-edge shimmer only, cabin windows stay dark!
              s.tagSettlePulses[`${boat.uid}_${laneIdx}`] = {
                elapsedMs: 0,
                durationMs: 240,
                isRescue: false,
              };
              const lDy = Math.max(40, (L.rowY[2] - L.rowY[0]) / 2);
              const lDrawW =
                lDy * (300 / 90) * getConfig('assetBoatOceanLinerAspectRatio');
              const entryEdgeX = boat.x - lDrawW * 0.34;
              for (let k = 0; k < 3; k++) {
                const ang = Math.PI + (k - 1) * 0.55;
                const spd = 14 + Math.random() * 16;
                s.particles.push({
                  x: entryEdgeX,
                  y: L.rowY[laneIdx],
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  life: 0.24,
                  maxLife: 0.24,
                  size: 1.5 + Math.random() * 1.1,
                  color: '#fef3c7',
                });
              }
            }
            if (alloc.willRescue && !anim.linerResonanceTriggered[boat.uid]) {
              const allCompletingHit = ([0, 1, 2] as const).every((l) =>
                snap?.completingDecks[l] ? hits[l] !== null : true,
              );
              if (allCompletingHit) {
                anim.linerResonanceTriggered[boat.uid] = true;
                for (const rl of [0, 1, 2] as const) {
                  s.harborResonances.push({
                    lane: rl,
                    elapsedMs: 0,
                    durationMs: 420,
                  });
                }
              }
            }
            return;
          }

          if (boat.kind === 'twin') {
            const twinLanes = boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]);
            const sideIdx: 0 | 1 | -1 =
              twinLanes[0] === laneIdx ? 0 : twinLanes[1] === laneIdx ? 1 : -1;
            if (sideIdx === -1) return;
            const sideInc = alloc.twinDelivered?.[sideIdx] ?? 0;
            if (sideInc <= 0) return;
            let hits = anim.twinSideHitAtMs[boat.uid];
            if (!hits) {
              hits = [null, null];
              anim.twinSideHitAtMs[boat.uid] = hits;
            }
            if (hits[sideIdx] !== null) return;
            hits[sideIdx] = atMs;
            if (!s.twinSailGlows[boat.uid]) {
              s.twinSailGlows[boat.uid] = [null, null];
            }
            const sideNowLit = (alloc.twinRemainingAfter?.[sideIdx] ?? 1) === 0;
            s.twinSailGlows[boat.uid][sideIdx] = {
              elapsedMs: 0,
              durationMs: alloc.willRescue ? 560 : 420,
              kind: alloc.willRescue ? 'rescue' : 'hit',
            };
            s.tagSettlePulses[`${boat.uid}_side${sideIdx}`] = {
              elapsedMs: 0,
              durationMs: 280,
              isRescue: sideNowLit,
            };
            for (let k = 0; k < 6; k++) {
              const ang = (Math.PI * 2 * k) / 6 + 0.25;
              const spd = 22 + Math.random() * 34;
              s.particles.push({
                x: boat.x,
                y: L.rowY[laneIdx] - 10 * L.boatScale,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 0.38,
                maxLife: 0.38,
                size: 2.0 + Math.random() * 1.8,
                color: '#fef08a',
              });
            }
            if (alloc.willRescue && !anim.twinResonanceTriggered[boat.uid]) {
              const bothActiveSidesHit = ([0, 1] as const).every(
                (si) =>
                  (alloc.twinDelivered?.[si] ?? 0) === 0 || hits[si] !== null,
              );
              if (bothActiveSidesHit) {
                anim.twinResonanceTriggered[boat.uid] = true;
                s.harborResonances.push(
                  {lane: twinLanes[0], elapsedMs: 0, durationMs: 380},
                  {lane: twinLanes[1], elapsedMs: 0, durationMs: 380},
                );
              }
            }
            return;
          }

          const receivesLight =
            alloc.incomingLight > 0 ||
            Boolean(alloc.absorbedByFog) ||
            alloc.willRescue;
          if (!receivesLight || anim.boatHitAtMs[boat.uid] !== undefined) {
            return;
          }
          anim.boatHitAtMs[boat.uid] = atMs;

          if (alloc.absorbedByFog) {
            s.sailGlows[boat.uid] = {
              elapsedMs: 0,
              durationMs: 520,
              kind: 'fog',
            };
            s.tagSettlePulses[boat.uid] = {
              elapsedMs: 0,
              durationMs: 360,
              isRescue: false,
              isFogAbsorb: true,
            };
            for (let k = 0; k < 8; k++) {
              const ang = (Math.PI * 2 * k) / 8 + 0.2;
              const spd = 16 + Math.random() * 26;
              s.particles.push({
                x: boat.x,
                y: boat.y - 5 * L.boatScale,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd * 0.72,
                life: 0.45,
                maxLife: 0.45,
                size: 2.3 + Math.random() * 2.2,
                color: k % 2 === 0 ? '#bae6fd' : '#cbd5e1',
              });
            }
          } else if (alloc.willRescue) {
            s.sailGlows[boat.uid] = {
              elapsedMs: 0,
              durationMs: 560,
              kind: 'rescue',
            };
            s.tagSettlePulses[boat.uid] = {
              elapsedMs: 0,
              durationMs: 280,
              isRescue: true,
            };
            s.harborResonances.push({
              lane: boat.lane,
              elapsedMs: 0,
              durationMs: 380,
            });
            for (let k = 0; k < 8; k++) {
              const ang = (Math.PI * 2 * k) / 8;
              const spd = 28 + Math.random() * 44;
              s.particles.push({
                x: boat.x,
                y: boat.y - 10 * L.boatScale,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: 0.45,
                maxLife: 0.45,
                size: 2.2 + Math.random() * 2.0,
                color: '#fef08a',
              });
            }
          } else {
            const convoyPartialRescue =
              boat.kind === 'convoy' && (alloc.convoyRescuedCount ?? 0) > 0;
            s.sailGlows[boat.uid] = {
              elapsedMs: 0,
              durationMs: convoyPartialRescue ? 500 : 420,
              kind: convoyPartialRescue ? 'rescue' : 'hit',
            };
            s.tagSettlePulses[boat.uid] = {
              elapsedMs: 0,
              durationMs: 260,
              isRescue: convoyPartialRescue,
            };
            const pCount = convoyPartialRescue ? 7 : 5;
            for (let k = 0; k < pCount; k++) {
              const ang = (Math.PI * 2 * k) / pCount + 0.3;
              const spd = (convoyPartialRescue ? 24 : 20) + Math.random() * 30;
              s.particles.push({
                x: boat.x,
                y: boat.y - 10 * L.boatScale,
                vx: Math.cos(ang) * spd,
                vy: Math.sin(ang) * spd,
                life: convoyPartialRescue ? 0.42 : 0.34,
                maxLife: convoyPartialRescue ? 0.42 : 0.34,
                size: 1.9 + Math.random() * 1.6,
                color: convoyPartialRescue ? '#fef08a' : '#fde68a',
              });
            }
          }
        };

        if (seaTravelT > 0) {
          for (const laneIdx of [0, 1, 2] as const) {
            if (anim.laneOutputs[laneIdx] <= 0) continue;
            const laneTipX = Math.min(rawBeamFrontX, anim.laneStopX[laneIdx]);

            if (
              seaTravelT < 0.98 &&
              rawBeamFrontX < anim.laneStopX[laneIdx] - 2 &&
              Math.random() < 0.38
            ) {
              s.particles.push({
                x: laneTipX,
                y: L.rowY[laneIdx] + (Math.random() - 0.5) * 14,
                vx: 25 + Math.random() * 42,
                vy: (Math.random() - 0.5) * 18,
                life: 0.32,
                maxLife: 0.32,
                size: 1.9 + Math.random() * 2.0,
                color: '#fde68a',
              });
            }

            for (const boat of driftingNow) {
              if (boat.kind === 'twin') {
                const tl = boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]);
                if (tl[0] !== laneIdx && tl[1] !== laneIdx) continue;
              } else if (boat.kind !== 'liner' && boat.lane !== laneIdx) {
                continue;
              }
              let triggerX = boat.x - 4;
              if (boat.kind === 'liner') {
                const linerDy = Math.max(40, (L.rowY[2] - L.rowY[0]) / 2);
                const linerDrawW =
                  linerDy *
                  (300 / 90) *
                  getConfig('assetBoatOceanLinerAspectRatio');
                let prevFrontX = L.beamStartX;
                for (const h of anim.laneBoatHits[laneIdx]) {
                  if (h.uid === boat.uid) break;
                  prevFrontX = Math.max(prevFrontX, h.x);
                }
                triggerX = Math.min(
                  boat.x - 4,
                  Math.max(prevFrontX + 4, boat.x - linerDrawW * 0.34),
                );
              }
              if (laneTipX >= triggerX) {
                triggerBoatImpact(boat, laneIdx, anim.elapsedMs);
              }
            }

            const laneSurplusAmt = anim.allocation.laneSurplus[laneIdx] ?? 0;
            if (
              laneSurplusAmt > 0 &&
              !anim.surplusTriggered[laneIdx] &&
              laneTipX >= L.harborX - 18
            ) {
              anim.surplusTriggered[laneIdx] = true;
              s.surplusPops.push({
                lane: laneIdx,
                amount: laneSurplusAmt,
                elapsedMs: 0,
                durationMs: 820,
              });
              const count = Math.min(8, 3 + laneSurplusAmt);
              for (let k = 0; k < count; k++) {
                const ang = (Math.PI * 2 * k) / count;
                const spd = 22 + Math.random() * 38;
                s.particles.push({
                  x: L.harborX - 12,
                  y: L.rowY[laneIdx] - 8 * L.boatScale,
                  vx: Math.cos(ang) * spd,
                  vy: Math.sin(ang) * spd,
                  life: 0.52,
                  maxLife: 0.52,
                  size: 2.2 + Math.random() * 1.8,
                  color: '#fde047',
                });
              }
            }
          }
        }

        if (anim.elapsedMs >= anim.durationMs) {
          // Ensure any remaining impacts / surplus pops fire cleanly on schedule
          for (const laneIdx of [0, 1, 2] as const) {
            if (anim.laneOutputs[laneIdx] <= 0) continue;
            for (const boat of driftingNow) {
              if (boat.kind === 'twin') {
                const tl = boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]);
                if (tl[0] !== laneIdx && tl[1] !== laneIdx) continue;
              } else if (boat.kind !== 'liner' && boat.lane !== laneIdx) {
                continue;
              }
              triggerBoatImpact(boat, laneIdx, anim.elapsedMs);
            }
            const laneSurplusAmt = anim.allocation.laneSurplus[laneIdx] ?? 0;
            if (laneSurplusAmt > 0 && !anim.surplusTriggered[laneIdx]) {
              anim.surplusTriggered[laneIdx] = true;
              s.surplusPops.push({
                lane: laneIdx,
                amount: laneSurplusAmt,
                elapsedMs: 0,
                durationMs: 820,
              });
            }
          }

          // Hold briefly if an Ocean Liner deck is finishing its L->R cabin cascade, partial shimmer, or showcasing all 3 lit decks
          let effectiveFinishMs = anim.durationMs;
          for (const snap of Object.values(anim.linerSnapshots)) {
            let maxCompleteHit = -1;
            let maxPartialHit = -1;
            for (const l of [0, 1, 2] as const) {
              if (snap.completingDecks[l] && snap.laneHitAtMs[l] !== null) {
                maxCompleteHit = Math.max(maxCompleteHit, snap.laneHitAtMs[l]!);
              } else if (
                snap.partialHitDecks[l] &&
                snap.laneHitAtMs[l] !== null
              ) {
                maxPartialHit = Math.max(maxPartialHit, snap.laneHitAtMs[l]!);
              }
            }
            if (maxCompleteHit >= 0) {
              const cascadeEndMs = maxCompleteHit + LINER_CASCADE_DURATION_MS;
              effectiveFinishMs = Math.max(
                effectiveFinishMs,
                snap.completingAllNow
                  ? cascadeEndMs + LINER_ALL_LIT_HOLD_MS
                  : cascadeEndMs + 50,
              );
            }
            if (maxPartialHit >= 0) {
              effectiveFinishMs = Math.max(
                effectiveFinishMs,
                maxPartialHit + 140,
              );
            }
          }

          if (anim.elapsedMs < effectiveFinishMs) {
            return;
          }

          s.illuminateResolved = true;
          s.shineAnim = null;
          setShineProgressUI(-1);

          const cp = s.committedPostShine;
          if (!cp) {
            s.turnPhase = 'READY_TO_SPIN';
            syncUIFromSim();
            return;
          }
          const shineRes = cp.shine;
          const advRes = cp.advance;

          s.maxIrradiationOutput = shineRes.nextMaxIrradiationOutput;
          s.matchCount = shineRes.nextMatchCount;
          s.linerStatus = shineRes.nextLinerStatus;
          s.coins = shineRes.nextCoins;
          s.stars = shineRes.nextStars;
          s.springs = shineRes.nextSprings;
          s.nightTurnCount = shineRes.nextNightTurnCount;
          s.nightRescued = shineRes.nextNightRescued;
          s.nightCoinsEarned = shineRes.nextNightCoinsEarned;
          s.totalRescued += shineRes.rescuedThisTurn;
          if (shineRes.rescuedGroupCount >= 2) {
            s.simultaneousRescues += 1;
          }
          if (advRes) {
            s.trust = advRes.nextTrust;
            s.nightStranded = advRes.nextNightStranded;
            s.totalStranded = advRes.nextTotalStranded;
            s.nightStrandedBoats = advRes.nextNightStrandedBoats;
            s.totalStrandedBoats = advRes.nextTotalStrandedBoats;
          }

          const boatByUid = new Map(s.activeBoats.map((b) => [b.uid, b]));
          const rescuedUids = new Set(shineRes.rescuedBoats.map((r) => r.uid));
          const wreckedUids = new Set(
            (advRes?.wreckedBoats ?? []).map((w) => w.uid),
          );
          const survivingByUid = new Map(
            (advRes?.survivingBoats ?? shineRes.remainingDriftingBoats).map(
              (b) => [b.uid, b],
            ),
          );

          for (const boat of s.activeBoats) {
            if (boat.status !== 'DRIFTING') continue;
            if (rescuedUids.has(boat.uid)) {
              boat.status = 'RESCUED';
              boat.remainingLight = 0;
              boat.deliveredLight = boat.reqLight;
              if (boat.laneRemaining) boat.laneRemaining = [0, 0, 0];
              if (boat.twinLights) boat.twinLights = [0, 0];
              if (boat.linerLights) boat.linerLights = [0, 0, 0];
              const sparkYs =
                boat.kind === 'liner'
                  ? [L.rowY[0], L.rowY[1], L.rowY[2]]
                  : boat.kind === 'twin'
                    ? [
                        L.rowY[(boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]))[0]],
                        L.rowY[(boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]))[1]],
                      ]
                    : [boat.y - 10];
              for (const sy of sparkYs) {
                for (let k = 0; k < 12; k++) {
                  const ang = (Math.PI * 2 * k) / 12;
                  const spd = 40 + Math.random() * 65;
                  s.particles.push({
                    x: boat.x,
                    y: sy,
                    vx: Math.cos(ang) * spd,
                    vy: Math.sin(ang) * spd,
                    life: 0.65,
                    maxLife: 0.65,
                    size: 2.6 + Math.random() * 2.6,
                    color: '#fef08a',
                  });
                }
              }
            } else if (wreckedUids.has(boat.uid)) {
              boat.status = 'WRECKED';
              boat.grace = 0;
              boat.targetX = L.graceToX(0);
            } else {
              const updated = survivingByUid.get(boat.uid);
              if (updated) {
                boat.grace = updated.grace;
                boat.remainingLight = updated.remainingLight;
                boat.deliveredLight = updated.deliveredLight;
                if (updated.laneRemaining) {
                  boat.laneRemaining = [...updated.laneRemaining];
                  boat.linerLights = [...updated.laneRemaining];
                }
                if (updated.twinLights) {
                  boat.twinLights = [...updated.twinLights];
                }
                boat.targetX = L.graceToX(boat.grace);
              }
            }
          }

          const linerWasRescuedNow = shineRes.rescuedBoats.some(
            (r) => r.kind === 'liner',
          );
          s.postIlluminateDelay = linerWasRescuedNow
            ? 0.92
            : shineRes.rescuedBoats.length > 0 ||
                (advRes?.wreckedBoats.length ?? 0) > 0
              ? 0.78
              : 0.42;

          s.reels = cloneReels(shineRes.nextReels);
          if (
            shineRes.emberGrowths.length > 0 ||
            shineRes.clearedSeagulls.length > 0
          ) {
            setReelsUI(cloneReels(s.reels));
          }
          if (shineRes.emberGrowths.length > 0) {
            const growthStamp = Date.now();
            const grewList = shineRes.emberGrowths.map((g) => ({
              ...g,
              stamp: growthStamp,
            }));
            setEmberGrowthEventsUI(grewList);
            window.setTimeout(() => {
              setEmberGrowthEventsUI((prev) =>
                prev.filter((ev) => ev.stamp !== growthStamp),
              );
            }, 2200);
          }
          if (shineRes.clearedSeagulls.length > 0) {
            const flewStamp = Date.now();
            const flewList = shineRes.clearedSeagulls.map((f) => ({
              ...f,
              stamp: flewStamp,
            }));
            setSeagullFlewEventsUI(flewList);
            window.setTimeout(() => {
              setSeagullFlewEventsUI((prev) =>
                prev.filter((ev) => ev.stamp !== flewStamp),
              );
            }, 2200);
          }

          setCoinsUI(s.coins);
          if (shineRes.earnedScore > 0) {
            setGameState((prev) => ({
              ...prev,
              score: shineRes.nextScore,
            }));
          }

          if (advRes?.outcome === 'GAME_OVER') {
            s.pendingCargoCount = 0;
            s.shakeTimer = 0.45;
            s.shakeIntensity = 7;
            s.nightRecords = {...advRes.nextNightRecords};
            setNightRecordsUI({...s.nightRecords});
            s.committedPostShine = null;
            s.turnPhase = 'READY_TO_SPIN';
            failInfoRef.current = cp.failInfo;
            setLastNightSummaryUI(cp.nextNightSummary);
            setFailInfoUI(cp.failInfo);
            syncUIFromSim();
            setGameState((prev) => ({
              ...prev,
              score: cp.nextScore,
              status: 'GAME_OVER',
            }));
            return;
          }

          const actualRescued = shineRes.actualRescuedBoats;
          const rescuedGroups = shineRes.rescuedGroups;
          const wreckedSnapshot = (advRes?.wreckedBoats ?? []).map((w) => ({
            id: w.id,
            name: w.name,
          }));
          const trustAfter = s.trust;
          const earned = shineRes.earnedScore;
          const earnedCoins = shineRes.earnedCoins;
          const earnedStars = shineRes.earnedStars;
          const matchMult = shineRes.solution.matchMultiplier;
          const springBonuses = shineRes.springBonuses;
          const coinSuffixJa = earnedCoins > 0 ? `・貨幣+${earnedCoins}` : '';
          const coinSuffixEn =
            earnedCoins > 0 ? ` · +${earnedCoins} Coins` : '';
          const starSuffixJa = earnedStars > 0 ? `・★+${earnedStars}` : '';
          const starSuffixEn = earnedStars > 0 ? ` · +★${earnedStars}` : '';

          if (wreckedSnapshot.length > 0) {
            s.shakeTimer = 0.32;
            s.shakeIntensity = 5;
            gameAudio.playErrorBuzz();
            setNightNoticeUI({
              getText: (l) => {
                const wLabel =
                  wreckedSnapshot.length === 1
                    ? l === 'ja'
                      ? `${getBoatName(wreckedSnapshot[0].id, l, wreckedSnapshot[0].name)} が座礁…`
                      : `${getBoatName(wreckedSnapshot[0].id, l, wreckedSnapshot[0].name)} ran aground…`
                    : l === 'ja'
                      ? `${wreckedSnapshot.length}隻が座礁…`
                      : `${wreckedSnapshot.length} boats ran aground…`;
                if (actualRescued > 0) {
                  const rescueHeadline = formatShineResultText(
                    l,
                    actualRescued,
                    rescuedGroups,
                  );
                  return l === 'ja'
                    ? `${rescueHeadline} ／ ${wLabel}`
                    : `${rescueHeadline} / ${wLabel}`;
                }
                return wLabel;
              },
              getSubtext: (l) =>
                l === 'ja'
                  ? `信頼 ${trustAfter}/${MAX_TRUST}${springBonuses.matchBonus > 0 ? '・ゾロ目 ゼンマイ+1' : ''}${coinSuffixJa}${starSuffixJa}`
                  : `Trust ${trustAfter}/${MAX_TRUST}${springBonuses.matchBonus > 0 ? ' · Match +1 Spring' : ''}${coinSuffixEn}${starSuffixEn}`,
              tone: 'rose',
            });
          } else if (actualRescued > 0 && rescuedGroups >= 2) {
            const simBonus = getConfig('simultaneousBonusScore');
            const totalSimBonus = simBonus * (rescuedGroups - 1);
            s.shakeTimer = 0.25;
            s.shakeIntensity = 3.5;
            gameAudio.playPowerupChime();
            setNightNoticeUI({
              getText: (l) =>
                formatShineResultText(l, actualRescued, rescuedGroups),
              getSubtext: (l) =>
                l === 'ja'
                  ? `ボーナス +${totalSimBonus}点${springBonuses.matchBonus > 0 ? `・${formatMatchBadge(l, matchMult)}（ゼンマイ+1）` : ''}${coinSuffixJa}${starSuffixJa}`
                  : `Bonus +${totalSimBonus} pts${springBonuses.matchBonus > 0 ? ` · ${formatMatchBadge(l, matchMult)} (+1 Spring)` : ''}${coinSuffixEn}${starSuffixEn}`,
              tone: 'gold',
            });
          } else if (actualRescued > 0 && rescuedGroups === 1) {
            s.shakeTimer = 0.14;
            s.shakeIntensity = 2;
            gameAudio.playCoinPickup();
            setNightNoticeUI({
              getText: (l) => formatShineResultText(l, actualRescued, 1),
              getSubtext: (l) =>
                springBonuses.matchBonus > 0
                  ? l === 'ja'
                    ? `+${earned} 点・${formatMatchBadge(l, matchMult)}（ゼンマイ +1）${coinSuffixJa}${starSuffixJa}`
                    : `+${earned} pts · ${formatMatchBadge(l, matchMult)} (+1 Spring)${coinSuffixEn}${starSuffixEn}`
                  : l === 'ja'
                    ? `+${earned} 点${coinSuffixJa}${starSuffixJa}`
                    : `+${earned} pts${coinSuffixEn}${starSuffixEn}`,
              tone: 'gold',
            });
          } else if (actualRescued > 0) {
            s.shakeTimer = 0.12;
            s.shakeIntensity = 1.6;
            gameAudio.playCoinPickup();
            setNightNoticeUI({
              getText: (l) => formatShineResultText(l, actualRescued, 0),
              getSubtext: (l) =>
                l === 'ja'
                  ? `最後の1隻まで導くと貨幣+3${springBonuses.matchBonus > 0 ? '・ゾロ目 ゼンマイ+1' : ''}${starSuffixJa}`
                  : `Rescue the last boat for +3 Coins${springBonuses.matchBonus > 0 ? ' · Match +1 Spring' : ''}${starSuffixEn}`,
              tone: 'gold',
            });
          } else if (springBonuses.matchBonus > 0) {
            gameAudio.playPowerupChime();
            setNightNoticeUI({
              getText: (l) => `${formatMatchBadge(l, matchMult)}！`,
              getSubtext: (l) =>
                l === 'ja'
                  ? `ゼンマイ +1 回復${starSuffixJa}`
                  : `+1 Spring recovered${starSuffixEn}`,
              tone: 'gold',
            });
          } else if (shineRes.clearedSeagulls.length > 0) {
            gameAudio.playPowerupChime();
            setNightNoticeUI({
              getText: (l) => getSeagullFlewText(l),
              getSubtext:
                earnedStars > 0
                  ? (l) =>
                      l === 'ja'
                        ? `余剰の光 +★${earnedStars}（累計 ★${s.stars}）`
                        : `Leftover Light +★${earnedStars} (Total ★${s.stars})`
                  : undefined,
              tone: 'cyan',
            });
          } else if (earnedStars > 0) {
            gameAudio.playCoinPickup();
            setNightNoticeUI({
              getText: (l) =>
                l === 'ja'
                  ? `余剰の光が星に！ +★${earnedStars}`
                  : `Leftover Light! +★${earnedStars}`,
              getSubtext: (l) =>
                l === 'ja'
                  ? `累計 ★${s.stars}`
                  : `Total ★${s.stars}`,
              tone: 'gold',
            });
          } else {
            gameAudio.playHoverMicroTone();
          }

          void boatByUid;
          syncUIFromSim();
        }
      } else {
        s.postIlluminateDelay -= dt;
        if (s.postIlluminateDelay <= 0) {
          s.activeBoats = s.activeBoats.filter((b) => b.status === 'DRIFTING');
          const cp = s.committedPostShine;
          s.committedPostShine = null;
          if (!cp) {
            s.turnPhase = 'READY_TO_SPIN';
            syncUIFromSim();
            return;
          }

          // Case 1: Cargo Ship(s) rescued -> open CARGO_CHOICE modal (boats remain at pre-advance grace!)
          if (cp.shine.rescuedCargoCount > 0) {
            s.flippedMirrorSlotIds = new Set<string>();
            s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
            s.pendingCargoCount = cp.shine.pendingCargoCount;
            s.pendingCargoOffer = [...cp.shine.cargoChoices];
            s.cargoSeqInAttempt = cp.shine.nextCargoSeqInAttempt;
            s.pendingBoatAdvance = true;
            s.legacyPostCargoPhase = null;
            s.postCargoAction = null;
            s.turnPhase = 'CARGO_DELIVERED';
            setPendingCargoCountUI(s.pendingCargoCount);
            setPendingCargoOfferUI([...s.pendingCargoOffer]);
            setPostCargoActionUI(null);
            setSelectedCargoIdxUI(null);
            setPendingCargoReplaceUI(null);
            gameAudio.playPowerupChime();
            syncUIFromSim();
            return;
          }

          const advRes = cp.advance;
          if (!advRes) {
            s.turnPhase = 'READY_TO_SPIN';
            syncUIFromSim();
            return;
          }

          s.rngStreams = cloneRngStreams(advRes.rngStreams);
          s.nightRecords = {...advRes.nextNightRecords};
          setNightRecordsUI({...s.nightRecords});
          s.pendingBoatAdvance = false;
          s.legacyPostCargoPhase = null;

          if (advRes.outcome === 'VICTORY') {
            s.reels = cloneReels(advRes.nextReels);
            s.coins = advRes.nextCoins;
            s.nightCoinsEarned = advRes.nextNightCoinsEarned;
            s.completedChapters = sanitizeCompletedChapters([
              ...s.completedChapters,
              ...advRes.nextCompletedChapters,
            ]);
            setCompletedChaptersUI([...s.completedChapters]);
            s.nightRecords = {...advRes.nextNightRecords};
            setNightRecordsUI({...s.nightRecords});
            s.seagullSpawnedTurns = [];
            s.announcedBoatTypes = [];
            s.activeBoats = [];
            s.pendingSpawns = [];
            s.turnPhase = 'READY_TO_SPIN';
            s.lastVictoryResult = cp.victoryResult;
            s.victoryCommitted = true;
            setReelsUI(cloneReels(s.reels));
            setCoinsUI(s.coins);
            setLastVictoryResultUI(cp.victoryResult);
            setLastNightSummaryUI(cp.nextNightSummary);
            setGameState((prev) => ({
              ...prev,
              score: cp.nextScore,
              status: 'VICTORY',
            }));
            syncUIFromSim();
            return;
          }

          if (advRes.outcome === 'DAWN_WORKSHOP') {
            s.reels = cloneReels(advRes.nextReels);
            s.coins = advRes.nextCoins;
            s.seagullSpawnedTurns = [];
            s.announcedBoatTypes = [];
            setReelsUI(cloneReels(s.reels));
            setCoinsUI(s.coins);
            setLastNightSummaryUI(cp.nextNightSummary);
            gameAudio.playLevelUpStinger();

            const nextNight = advRes.nextNight;
            s.workshopMode = 'dawn';
            s.workshopTargetNight = nextNight;
            s.nightRetryCount = 0;
            s.cargoSeqInAttempt = 0;
            s.workshopShopItems = advRes.shopItems.map((it) => ({...it}));
            s.workshopClearedNight = gameStateRef.current.level;
            s.workshopRestockCount = 0;
            s.workshopEntrySnapshot = cp.workshopEntrySnapshot;
            if (cp.preNightSnapshot) {
              s.preNightSnapshot = cp.preNightSnapshot;
            }
            levelStartScoreRef.current = cp.nextScore;
            setWorkshopModeUI('dawn');
            setWorkshopTargetNightUI(nextNight);
            setNightRetryCountUI(0);
            setWorkshopShopItemsUI(advRes.shopItems.map((it) => ({...it})));
            setWorkshopRestockCountUI(0);
            setSelectedShopItemIdUI(null);
            setPendingShopReplaceUI(null);
            setActiveWorkshopToolUI('none');
            setWorkshopFeedbackUI(null);
            setWorkshopTabUI('parts');
            setGameState((prev) => ({
              ...prev,
              level: nextNight,
              score: cp.nextScore,
            }));
            setupNight(nextNight, true, s.springsMax);
            return;
          }

          // NEXT_TURN: spawn due boats from harbor, apply seagulls & spring recovery
          const curNight = gameStateRef.current.level;
          s.turnIndex = advRes.nextTurnIndex;
          s.turnNumber = toDisplayTurnNumber(advRes.nextTurnIndex);
          s.pendingSpawns = advRes.remainingPendingSpawns;
          s.linerStatus = advRes.nextLinerStatus;
          for (let i = 0; i < advRes.dueSpawnsResolved.length; i++) {
            const sp = advRes.dueSpawnsResolved[i];
            const uid = `n${curNight}_t${advRes.nextTurnIndex}_${s.nextSpawnOrder}_${i}`;
            s.activeBoats.push(buildBoatFromSpawn(sp, uid, true));
          }
          let newlyAnnouncedKind: BoatKind | null = null;
          for (const sp of advRes.dueSpawnsResolved) {
            if (sp.kind === 'convoy' && !s.seenConvoyHint) {
              s.seenConvoyHint = true;
              if (!s.announcedBoatTypes.includes('convoy')) {
                s.announcedBoatTypes.push('convoy');
              }
              if (!newlyAnnouncedKind) newlyAnnouncedKind = 'convoy';
            } else if (sp.kind === 'twin' && !s.seenTwinHint) {
              s.seenTwinHint = true;
              if (!s.announcedBoatTypes.includes('twin')) {
                s.announcedBoatTypes.push('twin');
              }
              if (!newlyAnnouncedKind) newlyAnnouncedKind = 'twin';
            } else if (sp.kind === 'fog' && !s.seenFogHint) {
              s.seenFogHint = true;
              if (!s.announcedBoatTypes.includes('fog')) {
                s.announcedBoatTypes.push('fog');
              }
              if (!newlyAnnouncedKind) newlyAnnouncedKind = 'fog';
            } else if (
              (sp.kind === 'fast' || sp.kind === 'liner') &&
              !s.announcedBoatTypes.includes(sp.kind)
            ) {
              s.announcedBoatTypes.push(sp.kind);
              if (!newlyAnnouncedKind) newlyAnnouncedKind = sp.kind;
            }
          }
          s.reels = cloneReels(advRes.nextReels);
          s.seagullSpawnedTurns = [...advRes.nextSeagullSpawnedTurns];
          s.springs = advRes.nextSprings;
          s.springRecoveryCounter = advRes.nextSpringRecoveryCounter;
          s.locked = Array<boolean>(s.reels.length).fill(false);
          s.nudgeOffsets = Array<number>(s.reels.length).fill(0);
          s.flippedMirrorSlotIds = new Set<string>();
          s.stoppedIndices = [...s.positions];
          s.solution = solveOptics(s.reels, s.positions, s.wickLevel);
          s.turnPhase = 'READY_TO_SPIN';
          s.beamProgress = 0;

          if (advRes.seagullSpawnedCount > 0) {
            gameAudio.playErrorBuzz();
            const gCount = advRes.seagullSpawnedCount;
            if (newlyAnnouncedKind) {
              const annKind = newlyAnnouncedKind;
              setNightNoticeUI({
                getText: (l) => getSeagullArrivedText(l, gCount),
                getSubtext: (l) => getBoatRuleSummary(l, annKind),
                tone: 'cyan',
              });
            } else {
              setNightNoticeUI({
                getText: (l) => getSeagullArrivedText(l, gCount),
                getSubtext: (l) => getSeagullRuleText(l),
                tone: 'cyan',
              });
            }
          } else if (newlyAnnouncedKind) {
            const annKind = newlyAnnouncedKind;
            const activeMode = s.gameMode;
            setNightNoticeUI({
              getText: (l) =>
                getBoatRuleSummary(l, annKind, activeMode, curNight),
              tone: 'gold',
            });
          }

          setReelsUI(cloneReels(s.reels));
          clearLaneRimPulses();
          setFourthReelNoticeUI(false);
          syncUIFromSim();
        }
      }
    }
  };

  // --- Sea Area Canvas Draw ---
  const draw = (ctx: CanvasRenderingContext2D) => {
    const L = seaLayoutRef.current;
    const curLang = langRef.current;
    prepareCanvas(ctx, L.w, L.h);
    ctx.clearRect(0, 0, L.w, L.h);

    const s = simRef.current;
    if (s.turnPhase === 'WORKSHOP') {
      return;
    }

    ctx.save();
    if (s.shakeTimer > 0) {
      const dx = (Math.random() - 0.5) * 2 * s.shakeIntensity;
      const dy = (Math.random() - 0.5) * 2 * s.shakeIntensity;
      ctx.translate(dx, dy);
    }

    // 1. Night Sky & Continuous Sea Gradient (muted slate-teal horizon -> deep indigo foreground)
    const skyH = Math.max(
      22,
      Math.min(Math.round(L.rowY[0] * 0.44), Math.round(L.h * 0.145)),
    );
    const seaStartX = L.beamStartX;
    const laneWaterlineOffset = 16 * L.boatScale;

    const skyGrad = ctx.createLinearGradient(0, 0, 0, skyH);
    skyGrad.addColorStop(0, '#050c18');
    skyGrad.addColorStop(0.65, '#0b1a2e');
    skyGrad.addColorStop(1, '#122a3c');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, L.w, skyH);

    // Subtle distant stars in upper sky (well away from right HUD badge)
    ctx.save();
    ctx.fillStyle = 'rgba(226, 232, 240, 0.36)';
    const starFracs: ReadonlyArray<readonly [number, number, number]> = [
      [0.28, 0.34, 1.0],
      [0.42, 0.56, 0.85],
      [0.54, 0.28, 1.1],
      [0.77, 0.62, 0.9],
    ];
    for (const [fx, fy, sr] of starFracs) {
      const sx = L.lighthouseW + (L.w - L.lighthouseW) * fx;
      const sy = skyH * fy;
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0, sr), 0, Math.PI * 2);
      ctx.fill();
    }

    // Small quiet crescent moon on the upper right-of-center sky
    const moonX = L.lighthouseW + (L.harborX - L.lighthouseW) * 0.68;
    const moonY = skyH * 0.5;
    const moonR = Math.max(3.8, Math.min(6.2, skyH * 0.22));
    const moonHalo = ctx.createRadialGradient(
      moonX,
      moonY,
      1,
      moonX,
      moonY,
      Math.max(4, moonR * 3.4),
    );
    moonHalo.addColorStop(0, 'rgba(219, 234, 254, 0.18)');
    moonHalo.addColorStop(1, 'rgba(147, 197, 253, 0)');
    ctx.fillStyle = moonHalo;
    ctx.beginPath();
    ctx.arc(moonX, moonY, Math.max(0, moonR * 3.4), 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(226, 238, 250, 0.78)';
    ctx.beginPath();
    ctx.arc(moonX, moonY, Math.max(0, moonR), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#0d1f33';
    ctx.beginPath();
    ctx.arc(
      moonX + moonR * 0.42,
      moonY - moonR * 0.16,
      Math.max(0, moonR * 0.88),
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();

    // One continuous body of water from horizon down to foreground
    const seaGrad = ctx.createLinearGradient(0, skyH, 0, L.h);
    seaGrad.addColorStop(0, '#163646');
    seaGrad.addColorStop(0.28, '#112a3d');
    seaGrad.addColorStop(0.64, '#0c1e34');
    seaGrad.addColorStop(1, '#081326');
    ctx.fillStyle = seaGrad;
    ctx.fillRect(0, skyH, L.w, L.h - skyH);

    // Soft horizon mist seam (subdued, no glare)
    ctx.fillStyle = 'rgba(130, 182, 200, 0.14)';
    ctx.fillRect(0, skyH - 1, L.w, 2);

    // Moon Reflection on Water: several thin, short horizontal shimmer strokes stacked gently
    // (no vertical pillar, quieter than boat sails, leaving open breathing space in middle of sea)
    ctx.save();
    ctx.lineCap = 'round';
    const seaDepth = Math.max(40, L.h - skyH);
    const moonRipples: ReadonlyArray<
      readonly [number, number, number, number]
    > = [
      [0.06, 10, 0.13, 1.0],
      [0.14, 15, 0.16, 1.15],
      [0.24, 12, 0.12, 1.0],
      [0.36, 19, 0.14, 1.2],
      [0.49, 14, 0.11, 1.1],
      [0.64, 21, 0.1, 1.2],
      [0.79, 15, 0.08, 1.1],
    ];
    for (let mi = 0; mi < moonRipples.length; mi++) {
      const [depthFrac, halfLen, alpha, lw] = moonRipples[mi];
      const ry = skyH + seaDepth * depthFrac;
      const swayX = Math.sin(s.timeSec * 0.85 + mi * 1.4) * 2.5;
      const offsetX = ((mi % 3) - 1) * 3.5 + swayX;
      ctx.strokeStyle = `rgba(182, 214, 236, ${alpha})`;
      ctx.lineWidth = lw;
      ctx.beginPath();
      ctx.moveTo(moonX + offsetX - halfLen, ry);
      ctx.lineTo(moonX + offsetX + halfLen, ry);
      ctx.stroke();
    }
    ctx.restore();

    // Atmospheric Sea Fog / Mist / Storm rendered strictly BEHIND buoys, reefs, beams, boats, and numeral tags
    const curNightNum = gameStateRef.current.level;
    if (
      curNightNum === 8 ||
      curNightNum === 12 ||
      curNightNum === 15 ||
      curNightNum === 19 ||
      curNightNum === 20
    ) {
      ctx.save();
      const stormSpanW = Math.max(60, L.w - L.beamStartX);
      const seaSpanH = Math.max(40, L.h - skyH);
      // Subtle brooding storm cloud haze near horizon
      const stormCloud = ctx.createLinearGradient(0, 0, 0, skyH + 26);
      stormCloud.addColorStop(0, 'rgba(15, 23, 42, 0.42)');
      stormCloud.addColorStop(0.7, 'rgba(30, 50, 74, 0.16)');
      stormCloud.addColorStop(1, 'rgba(30, 50, 74, 0)');
      ctx.fillStyle = stormCloud;
      ctx.fillRect(L.beamStartX, 0, stormSpanW, skyH + 26);

      // Subtle animated diagonal storm rain streaks (low opacity, behind boats & tags)
      ctx.strokeStyle = 'rgba(186, 214, 238, 0.085)';
      ctx.lineWidth = 0.9;
      ctx.lineCap = 'round';
      for (let ri = 0; ri < 18; ri++) {
        const phase = (s.timeSec * 0.9 + ri * 0.19) % 1;
        const rx =
          L.beamStartX +
          ((ri * 0.173 + 0.05) % 0.94) * stormSpanW -
          phase * 18;
        const ry = skyH * 0.2 + phase * seaSpanH * 0.88;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 5, ry + 11);
        ctx.stroke();
      }

      // Subtle storm swell arcs strictly behind boats/lanes
      ctx.strokeStyle = 'rgba(148, 198, 224, 0.11)';
      ctx.lineWidth = 1.1;
      for (let wi = 0; wi < 4; wi++) {
        const wy = skyH + seaSpanH * (0.22 + wi * 0.21);
        const wx =
          L.beamStartX +
          stormSpanW * (0.16 + ((wi * 0.23) % 0.65)) +
          Math.sin(s.timeSec * 1.1 + wi * 1.6) * 8;
        ctx.beginPath();
        ctx.moveTo(wx - 20, wy);
        ctx.quadraticCurveTo(wx, wy - 3.2, wx + 20, wy);
        ctx.stroke();
      }
      ctx.restore();
    } else if (
      curNightNum === 3 ||
      curNightNum === 6 ||
      curNightNum === 7 ||
      curNightNum === 11 ||
      curNightNum === 14 ||
      curNightNum === 17
    ) {
      ctx.save();
      const fogSpanW = Math.max(60, L.w - L.beamStartX);
      const isDenseFog = curNightNum === 7;
      const isThinMist =
        curNightNum === 6 ||
        curNightNum === 11 ||
        curNightNum === 14 ||
        curNightNum === 17;

      // Soft horizon mist band
      const mistH = isDenseFog ? Math.max(36, (L.h - skyH) * 0.22) : 28;
      const mistBand = ctx.createLinearGradient(0, skyH, 0, skyH + mistH);
      mistBand.addColorStop(
        0,
        isDenseFog
          ? 'rgba(196, 222, 238, 0.13)'
          : isThinMist
            ? 'rgba(186, 220, 238, 0.08)'
            : 'rgba(186, 220, 238, 0.065)',
      );
      mistBand.addColorStop(1, 'rgba(186, 220, 238, 0)');
      ctx.fillStyle = mistBand;
      ctx.fillRect(L.beamStartX, skyH, fogSpanW, mistH);

      if (isDenseFog) {
        // Night 7 Dense Fog: translucent layered sea fog wisps across the water (strictly behind boats & tags)
        const seaSpanH = Math.max(40, L.h - skyH);
        const fogLayers: ReadonlyArray<
          readonly [number, number, number, number, number, number]
        > = [
          [0.24, 0.16, 0.26, 11, 0.34, 0.085],
          [0.64, 0.32, 0.29, 13, 0.28, 0.095],
          [0.42, 0.56, 0.32, 14, 0.22, 0.085],
          [0.74, 0.78, 0.27, 12, 0.31, 0.075],
          [0.28, 0.89, 0.25, 10, 0.25, 0.065],
        ];
        for (let fi = 0; fi < fogLayers.length; fi++) {
          const [fx, fy, rxFrac, ryPx, speed, alpha] = fogLayers[fi];
          const driftX = Math.sin(s.timeSec * speed + fi * 1.7) * 16;
          const cxFog = L.beamStartX + fogSpanW * fx + driftX;
          const cyFog = skyH + seaSpanH * fy;
          const rxFog = Math.max(16, fogSpanW * rxFrac);
          const ryFog = Math.max(6, ryPx * L.boatScale);
          const wispGrad = ctx.createRadialGradient(
            cxFog,
            cyFog,
            Math.max(1, ryFog * 0.2),
            cxFog,
            cyFog,
            rxFog,
          );
          wispGrad.addColorStop(0, `rgba(206, 228, 244, ${alpha})`);
          wispGrad.addColorStop(0.65, `rgba(180, 210, 232, ${alpha * 0.45})`);
          wispGrad.addColorStop(1, 'rgba(180, 210, 232, 0)');
          ctx.fillStyle = wispGrad;
          ctx.beginPath();
          ctx.ellipse(cxFog, cyFog, rxFog, ryFog, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        const drift = Math.sin(s.timeSec * 0.45) * 14;
        ctx.fillStyle = isThinMist
          ? 'rgba(203, 229, 245, 0.06)'
          : 'rgba(196, 222, 238, 0.05)';
        ctx.beginPath();
        ctx.ellipse(
          L.lighthouseW + (L.harborX - L.lighthouseW) * 0.38 + drift,
          skyH + 9,
          Math.max(10, (L.harborX - L.lighthouseW) * 0.28),
          6,
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        if (
          curNightNum === 11 ||
          curNightNum === 14 ||
          curNightNum === 17
        ) {
          const seaSpanH = Math.max(40, L.h - skyH);
          const mistWisps: ReadonlyArray<
            readonly [number, number, number, number, number]
          > = [
            [0.32, 0.28, 0.22, 9, 0.055],
            [0.66, 0.54, 0.24, 10, 0.05],
            [0.44, 0.78, 0.21, 9, 0.045],
          ];
          for (let wi = 0; wi < mistWisps.length; wi++) {
            const [fx, fy, rxFrac, ryPx, alpha] = mistWisps[wi];
            const wDrift = Math.sin(s.timeSec * 0.32 + wi * 2.1) * 12;
            const cxMist = L.beamStartX + fogSpanW * fx + wDrift;
            const cyMist = skyH + seaSpanH * fy;
            const rxMist = Math.max(14, fogSpanW * rxFrac);
            const ryMist = Math.max(5, ryPx * L.boatScale);
            const wGrad = ctx.createRadialGradient(
              cxMist,
              cyMist,
              1,
              cxMist,
              cyMist,
              rxMist,
            );
            wGrad.addColorStop(0, `rgba(203, 229, 245, ${alpha})`);
            wGrad.addColorStop(1, 'rgba(180, 210, 232, 0)');
            ctx.fillStyle = wGrad;
            ctx.beginPath();
            ctx.ellipse(cxMist, cyMist, rxMist, ryMist, 0, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
      ctx.restore();
    } else if (curNightNum === 16) {
      // Night 16 Starfall Calm: subtle distant shooting stars & gentle starlight sparkles on calm water (strictly behind boats & tags)
      ctx.save();
      const calmSpanW = Math.max(60, L.w - L.beamStartX);
      const seaSpanH = Math.max(40, L.h - skyH);
      const starPoints: ReadonlyArray<readonly [number, number, number]> = [
        [0.18, 0.25, 0.9],
        [0.36, 0.62, 0.85],
        [0.62, 0.22, 1.0],
        [0.84, 0.45, 0.85],
      ];
      for (let si = 0; si < starPoints.length; si++) {
        const [fx, fy, sr] = starPoints[si];
        const twinkle = 0.22 + 0.16 * Math.sin(s.timeSec * 1.8 + si * 2.1);
        ctx.fillStyle = `rgba(224, 242, 254, ${twinkle.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(
          L.beamStartX + calmSpanW * fx,
          skyH * fy,
          Math.max(0, sr),
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.lineCap = 'round';
      for (let wi = 0; wi < 5; wi++) {
        const twinkle = 0.08 + 0.07 * Math.sin(s.timeSec * 1.4 + wi * 1.9);
        const wx = L.beamStartX + calmSpanW * (0.14 + wi * 0.18);
        const wy = skyH + seaSpanH * (0.18 + ((wi * 0.23) % 0.68));
        ctx.strokeStyle = `rgba(191, 219, 254, ${twinkle.toFixed(2)})`;
        ctx.lineWidth = 1.0;
        ctx.beginPath();
        ctx.moveTo(wx - 7, wy);
        ctx.lineTo(wx + 7, wy);
        ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Three Continuous Sea Lanes Aligned to Lighthouse Lenses (Faint Broken Wave Streaks + Tiny Buoys)
    const laneSpanStart = L.reefX + 24 * L.boatScale;
    const laneSpanEnd = L.harborX - 24 * L.boatScale;
    const laneSpan = Math.max(40, laneSpanEnd - laneSpanStart);
    const buoyFracs: readonly number[] = [0.23, 0.51, 0.78];

    for (let r = 0; r < NUM_ROWS; r++) {
      const ly = L.rowY[r];
      const buoyXs = buoyFracs.map((t) => laneSpanStart + laneSpan * t);

      // Faint broken wave streaks along the lane center (leaving gaps around buoys)
      ctx.save();
      ctx.lineCap = 'round';
      const streakStart = seaStartX + 4;
      const streakEnd = L.harborX - 18 * L.boatScale;
      const dashLen = 14;
      const gapLen = 13;
      const step = dashLen + gapLen;
      ctx.strokeStyle = 'rgba(136, 184, 208, 0.17)';
      ctx.lineWidth = 1.1;
      for (let x = streakStart; x < streakEnd; x += step) {
        const segStart = x;
        const segEnd = Math.min(streakEnd, x + dashLen);
        const segMid = (segStart + segEnd) * 0.5;
        if (buoyXs.some((bx) => Math.abs(segMid - bx) < 11)) {
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(segStart, ly);
        ctx.lineTo(segEnd, ly);
        ctx.stroke();
      }

      // Secondary quieter broken wave ripple slightly below axis
      ctx.strokeStyle = 'rgba(116, 166, 194, 0.10)';
      ctx.lineWidth = 0.9;
      for (let x = streakStart + 18; x < streakEnd - 12; x += 36) {
        const segStart = x;
        const segEnd = Math.min(streakEnd, x + 11);
        const segMid = (segStart + segEnd) * 0.5;
        if (buoyXs.some((bx) => Math.abs(segMid - bx) < 10)) {
          continue;
        }
        ctx.beginPath();
        ctx.moveTo(segStart, ly + 5 * L.boatScale);
        ctx.lineTo(segEnd, ly + 5 * L.boatScale);
        ctx.stroke();
      }

      // Small, understated buoys spaced cleanly along the lane axis
      for (let bi = 0; bi < buoyXs.length; bi++) {
        const bx = buoyXs[bi];
        const buoyBob = Math.sin(s.timeSec * 1.65 + r * 1.9 + bi * 2.3) * 0.7;
        const by = ly + buoyBob;
        const bScale = Math.max(0.75, Math.min(1.05, L.boatScale));

        // Tiny pale base ripple under buoy
        ctx.strokeStyle = 'rgba(148, 194, 218, 0.19)';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(bx - 5.2 * bScale, by + 2.2 * bScale);
        ctx.lineTo(bx + 5.2 * bScale, by + 2.2 * bScale);
        ctx.stroke();

        // Dark slate-teal float base
        ctx.fillStyle = '#1b2e42';
        ctx.strokeStyle = '#36506a';
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(
          bx,
          by + 1.0 * bScale,
          Math.max(0, 3.6 * bScale),
          Math.max(0, 1.6 * bScale),
          0,
          0,
          Math.PI * 2,
        );
        ctx.fill();
        ctx.stroke();

        // Slender buoy mast
        ctx.strokeStyle = '#405a74';
        ctx.lineWidth = 1.2 * bScale;
        ctx.beginPath();
        ctx.moveTo(bx, by + 0.5 * bScale);
        ctx.lineTo(bx, by - 4.2 * bScale);
        ctx.stroke();

        // Subtle dim ochre tip (noticeably darker than harbor lantern & sails)
        ctx.fillStyle = 'rgba(214, 165, 86, 0.45)';
        ctx.beginPath();
        ctx.arc(bx, by - 4.5 * bScale, Math.max(0, 1.2 * bScale), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // 3. Reefs (Dark Blue-Gray Silhouette + 1-2 Thin Pale Waterline Ripples) & Harbors (1 Small Amber Light)
    for (let r = 0; r < NUM_ROWS; r++) {
      const ly = L.rowY[r];
      const laneHasActiveBoat = s.activeBoats.some((b) => {
        if (b.status !== 'DRIFTING') return false;
        if (b.kind === 'liner') return true;
        if (b.kind === 'twin') {
          const tl = b.lanes ?? (b.lane === 1 ? [1, 2] : [0, 1]);
          return tl[0] === r || tl[1] === r;
        }
        return b.lane === r;
      });
      const urgentBoat = s.activeBoats.find((b) => {
        if (b.status !== 'DRIFTING') return false;
        const onLane =
          b.kind === 'liner'
            ? true
            : b.kind === 'twin'
              ? (b.lanes ?? (b.lane === 1 ? [1, 2] : [0, 1])).includes(
                  r as LaneIndex,
                )
              : b.lane === r;
        return onLane && (b.grace <= 1 || (b.kind === 'fast' && b.grace <= 2));
      });

      const reefBaseY = ly + 7 * L.boatScale;
      const reefScale = L.boatScale * 0.92;

      if (urgentBoat) {
        const pulse = 0.38 + 0.28 * Math.sin(s.timeSec * 5.5);
        const warnR = Math.max(8, 34 * L.boatScale);
        const warnY = reefBaseY - 12 * reefScale;
        const warnGrad = ctx.createRadialGradient(
          L.reefX,
          warnY,
          4,
          L.reefX,
          warnY,
          warnR,
        );
        warnGrad.addColorStop(0, `rgba(255, 85, 70, ${pulse})`);
        warnGrad.addColorStop(1, 'rgba(255, 85, 70, 0)');
        ctx.fillStyle = warnGrad;
        ctx.beginPath();
        ctx.arc(L.reefX, warnY, Math.max(0, warnR), 0, Math.PI * 2);
        ctx.fill();
      }

      // Reef: dark blue-gray silhouette lifted slightly above waterline + 1-2 thin pale ripples at base
      ctx.save();
      ctx.globalAlpha = laneHasActiveBoat ? 0.88 : 0.52;
      const rx = L.reefX;
      ctx.fillStyle = '#182636';
      ctx.strokeStyle = '#0d1622';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(rx - 18 * reefScale, reefBaseY);
      ctx.lineTo(rx - 11 * reefScale, reefBaseY - 19 * reefScale);
      ctx.lineTo(rx - 4 * reefScale, reefBaseY - 9 * reefScale);
      ctx.lineTo(rx + 2 * reefScale, reefBaseY - 28 * reefScale);
      ctx.lineTo(rx + 9 * reefScale, reefBaseY - 13 * reefScale);
      ctx.lineTo(rx + 14 * reefScale, reefBaseY - 18 * reefScale);
      ctx.lineTo(rx + 20 * reefScale, reefBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle cool dark blue-gray facet on left side of main crag
      ctx.fillStyle = '#25384d';
      ctx.beginPath();
      ctx.moveTo(rx - 4 * reefScale, reefBaseY - 1 * reefScale);
      ctx.lineTo(rx + 2 * reefScale, reefBaseY - 28 * reefScale);
      ctx.lineTo(rx + 2 * reefScale, reefBaseY - 1 * reefScale);
      ctx.closePath();
      ctx.fill();

      // 2 thin pale waterline ripples at reef base
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(164, 204, 228, 0.28)';
      ctx.lineWidth = 1.05;
      ctx.beginPath();
      ctx.moveTo(rx - 21 * reefScale, reefBaseY + 1 * reefScale);
      ctx.quadraticCurveTo(
        rx,
        reefBaseY + 2.8 * reefScale,
        rx + 23 * reefScale,
        reefBaseY + 1 * reefScale,
      );
      ctx.stroke();

      ctx.strokeStyle = 'rgba(140, 184, 210, 0.14)';
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(rx - 14 * reefScale, reefBaseY + 4.2 * reefScale);
      ctx.lineTo(rx + 16 * reefScale, reefBaseY + 4.2 * reefScale);
      ctx.stroke();
      ctx.restore();

      // Harbor: quiet dark stone quay + a single small warm amber lantern light
      ctx.save();
      ctx.globalAlpha = laneHasActiveBoat ? 0.88 : 0.54;
      const hx = L.harborX;
      const harborBaseY = ly + 9 * L.boatScale;
      const hScale = L.boatScale * 0.92;

      // Quiet stone breakwater silhouette
      ctx.fillStyle = '#182534';
      ctx.strokeStyle = '#0d1622';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(hx - 20 * hScale, harborBaseY);
      ctx.lineTo(hx - 20 * hScale, harborBaseY - 10 * hScale);
      ctx.lineTo(hx + 2 * hScale, harborBaseY - 10 * hScale);
      ctx.lineTo(hx + 4 * hScale, harborBaseY - 17 * hScale);
      ctx.lineTo(hx + 16 * hScale, harborBaseY - 17 * hScale);
      ctx.lineTo(hx + 18 * hScale, harborBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle stone top coping rim
      ctx.strokeStyle = '#33485f';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(hx - 20 * hScale, harborBaseY - 10 * hScale);
      ctx.lineTo(hx + 2 * hScale, harborBaseY - 10 * hScale);
      ctx.stroke();

      // Thin calm harbor base ripple
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(154, 194, 218, 0.2)';
      ctx.lineWidth = 0.95;
      ctx.beginPath();
      ctx.moveTo(hx - 23 * hScale, harborBaseY + 1.5 * hScale);
      ctx.lineTo(hx + 20 * hScale, harborBaseY + 1.5 * hScale);
      ctx.stroke();

      // Single small warm amber lantern light (+ brief warm-gold resonance pulse when a rescued boat answers home)
      let resAmt = 0;
      let resProg = 0;
      for (const hr of s.harborResonances) {
        if (hr.lane !== r) continue;
        const t = Math.max(0, Math.min(1, hr.elapsedMs / hr.durationMs));
        const bell =
          t < 0.24
            ? t / 0.24
            : t < 0.52
              ? 1
              : Math.max(0, 1 - (t - 0.52) / 0.48);
        if (bell > resAmt) {
          resAmt = bell;
          resProg = t;
        }
      }

      const lampX = hx + 10 * hScale;
      const lampY = harborBaseY - 21 * hScale;
      const lampGlowR = Math.max(
        6,
        (15 + 22 * resAmt) * L.boatScale,
      );
      if (resAmt > 0.02) {
        ctx.globalAlpha = 1;
      }
      const harbGlow = ctx.createRadialGradient(
        lampX,
        lampY,
        1,
        lampX,
        lampY,
        lampGlowR,
      );
      harbGlow.addColorStop(
        0,
        resAmt > 0.02
          ? `rgba(254, 240, 138, ${(0.4 + 0.56 * resAmt).toFixed(2)})`
          : laneHasActiveBoat
            ? 'rgba(245, 158, 11, 0.34)'
            : 'rgba(245, 158, 11, 0.2)',
      );
      if (resAmt > 0.02) {
        harbGlow.addColorStop(
          0.48,
          `rgba(245, 158, 11, ${(0.45 * resAmt).toFixed(2)})`,
        );
      }
      harbGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
      ctx.fillStyle = harbGlow;
      ctx.beginPath();
      ctx.arc(lampX, lampY, Math.max(0, lampGlowR), 0, Math.PI * 2);
      ctx.fill();

      if (resAmt > 0.04) {
        const ringR = Math.max(0, (4 + 19 * resProg) * L.boatScale);
        ctx.strokeStyle = `rgba(254, 240, 138, ${(0.72 * resAmt).toFixed(2)})`;
        ctx.lineWidth = Math.max(1.0, (2.1 - 0.9 * resProg) * L.boatScale);
        ctx.beginPath();
        ctx.arc(lampX, lampY, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = resAmt > 0.2 ? '#fde047' : '#f59e0b';
      ctx.beginPath();
      ctx.arc(
        lampX,
        lampY,
        Math.max(0, (2.3 + 1.5 * resAmt) * hScale),
        0,
        Math.PI * 2,
      );
      ctx.fill();

      ctx.fillStyle = resAmt > 0.2 ? '#ffffff' : '#fef3c7';
      ctx.beginPath();
      ctx.arc(
        lampX,
        lampY,
        Math.max(0, (1.05 + 0.9 * resAmt) * hScale),
        0,
        Math.PI * 2,
      );
      ctx.fill();
      ctx.restore();
    }

    // 4. Seaward Beams: Pure-White Core + Soft Golden Outer Bloom, Clamped Log Scaling, Exact Per-Boat Stopping (STRICTLY BEHIND boats & numeral tags!)
    const nozzleOriginX = L.beamStartX;
    const activeShineAnim =
      s.turnPhase === 'ILLUMINATING' ? s.shineAnim : null;
    const isAdjustingPreview = s.turnPhase === 'ADJUSTING';
    const isIlluminatingBeam =
      activeShineAnim !== null &&
      activeShineAnim.progress >= SHINE_STAGE3_START;
    const seaTravelT =
      activeShineAnim !== null
        ? Math.max(
            0,
            Math.min(
              1,
              (activeShineAnim.progress - SHINE_STAGE3_START) /
                (SHINE_SEA_SWEEP_END - SHINE_STAGE3_START),
            ),
          )
        : 0;
    const seaEase = 1 - Math.pow(1 - seaTravelT, 1.55);
    const rawBeamFrontX =
      nozzleOriginX + seaEase * (L.harborX - 10 - nozzleOriginX);
    const shineBeamFadeAlpha =
      activeShineAnim === null
        ? 1
        : activeShineAnim.progress <= 0.88
          ? 1
          : Math.max(0, 1 - (activeShineAnim.progress - 0.88) / 0.12);

    if ((isAdjustingPreview || isIlluminatingBeam) && shineBeamFadeAlpha > 0.01) {
      const allocSource = activeShineAnim
        ? activeShineAnim.allocation
        : s.allocation;
      const outputsSource = activeShineAnim
        ? activeShineAnim.laneOutputs
        : s.solution.laneOutputs;
      const boatByUid = new Map(
        s.activeBoats
          .filter((b) => b.status === 'DRIFTING')
          .map((b) => [b.uid, b]),
      );

      for (let r = 0; r < NUM_ROWS; r++) {
        const laneIdx = r as 0 | 1 | 2;
        const ly = L.rowY[laneIdx];
        const outPower = outputsSource[laneIdx];
        if (outPower <= 0) {
          continue;
        }

        const laneMaxX = isIlluminatingBeam
          ? Math.min(
              rawBeamFrontX,
              activeShineAnim?.laneStopX[laneIdx] ?? L.harborX - 10,
            )
          : L.harborX - 10;

        const drawBeamSegment = (
          xStart: number,
          xEnd: number,
          segPower: number,
          isExcessSegment: boolean,
        ) => {
          const clampedEnd = Math.min(xEnd, laneMaxX);
          if (clampedEnd <= xStart + 2 || segPower <= 0) return;

          // Clamped logarithmic scaling so 1 leftover light renders as a delicate slender ray
          // while 500–2000+ light looks impressively bright yet stays strictly bounded for legibility
          const logScale = clampLogBeamScale(segPower);
          const scale = L.boatScale;

          ctx.save();
          if (isIlluminatingBeam) {
            ctx.globalAlpha = shineBeamFadeAlpha;
          }

          // Layer A: Soft warm-gold outer bloom/feather cone
          const outerStartHalf = isIlluminatingBeam
            ? (3.2 + logScale * 7.6) * scale
            : (2.2 + logScale * 4.8) * scale;
          const outerEndHalf = isIlluminatingBeam
            ? (4.4 + logScale * 10.2) * scale
            : (3.2 + logScale * 7.2) * scale;

          const bloomGrad = ctx.createLinearGradient(
            xStart,
            ly - outerEndHalf,
            xStart,
            ly + outerEndHalf,
          );
          if (isIlluminatingBeam) {
            const peakA = (isExcessSegment ? 0.34 : 0.44) + logScale * 0.16;
            const midA = peakA * 0.48;
            bloomGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
            bloomGrad.addColorStop(0.24, `rgba(251, 191, 36, ${midA.toFixed(2)})`);
            bloomGrad.addColorStop(0.5, `rgba(254, 240, 138, ${peakA.toFixed(2)})`);
            bloomGrad.addColorStop(0.76, `rgba(251, 191, 36, ${midA.toFixed(2)})`);
            bloomGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          } else {
            const peakA = (isExcessSegment ? 0.14 : 0.21) + logScale * 0.08;
            bloomGrad.addColorStop(0, 'rgba(245, 158, 11, 0)');
            bloomGrad.addColorStop(0.5, `rgba(253, 224, 71, ${peakA.toFixed(2)})`);
            bloomGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          }
          ctx.fillStyle = bloomGrad;
          ctx.beginPath();
          ctx.moveTo(xStart, ly - outerStartHalf);
          ctx.lineTo(clampedEnd, ly - outerEndHalf);
          ctx.lineTo(clampedEnd, ly + outerEndHalf);
          ctx.lineTo(xStart, ly + outerStartHalf);
          ctx.closePath();
          ctx.fill();

          // Layer B: Soft golden mid halo stroke
          ctx.lineCap = 'round';
          ctx.strokeStyle = isIlluminatingBeam
            ? `rgba(254, 240, 138, ${(isExcessSegment ? 0.62 : 0.78).toFixed(2)})`
            : `rgba(253, 224, 71, ${(isExcessSegment ? 0.2 : 0.3).toFixed(2)})`;
          ctx.lineWidth = isIlluminatingBeam
            ? (2.4 + logScale * 4.4) * Math.min(1.12, scale)
            : (1.5 + logScale * 2.2) * Math.min(1.1, scale);
          ctx.beginPath();
          ctx.moveTo(xStart, ly);
          ctx.lineTo(clampedEnd, ly);
          ctx.stroke();

          // Layer C: Crisp pure-white inner core
          ctx.strokeStyle = isIlluminatingBeam
            ? isExcessSegment
              ? 'rgba(255, 254, 245, 0.92)'
              : 'rgba(255, 255, 255, 0.98)'
            : isExcessSegment
              ? 'rgba(255, 251, 235, 0.28)'
              : 'rgba(255, 251, 235, 0.42)';
          ctx.lineWidth = isIlluminatingBeam
            ? (1.15 + logScale * 2.75) * Math.min(1.12, scale)
            : (0.85 + logScale * 1.2) * Math.min(1.1, scale);
          ctx.beginPath();
          ctx.moveTo(xStart, ly);
          ctx.lineTo(clampedEnd, ly);
          ctx.stroke();

          ctx.restore();
        };

        let curX = nozzleOriginX;
        let remPower = outPower;
        let activeHeadPower = outPower;
        let passedBoat = false;
        const laneSteps = allocSource.laneOrder[laneIdx] ?? [];

        for (const step of laneSteps) {
          if (remPower <= 0) break;
          const liveBoat = boatByUid.get(step.uid);
          const bx = liveBoat ? liveBoat.x : L.graceToX(step.grace);
          if (laneMaxX >= curX) {
            activeHeadPower = remPower;
          }
          drawBeamSegment(curX, bx, remPower, passedBoat);
          if (step.absorbedByFog) {
            remPower = 0;
            break;
          }
          remPower = Math.max(0, step.remainingAfterBoat);
          curX = bx;
          passedBoat = true;
          if (remPower <= 0) {
            break;
          }
        }

        if (remPower > 0) {
          if (laneMaxX >= curX) {
            activeHeadPower = remPower;
          }
          drawBeamSegment(curX, L.harborX - 10, remPower, passedBoat);
        }

        // Luminous white-gold moving beam-head spark while beam is actively sweeping
        if (
          isIlluminatingBeam &&
          seaTravelT > 0.01 &&
          seaTravelT < 0.99 &&
          rawBeamFrontX <= (activeShineAnim?.laneStopX[laneIdx] ?? L.harborX - 10) + 2
        ) {
          const headX = Math.max(nozzleOriginX + 2, laneMaxX);
          const headScale = clampLogBeamScale(Math.max(1, activeHeadPower));
          const headR = Math.max(5.5, (8.5 + headScale * 5.5) * L.boatScale);
          ctx.save();
          ctx.globalAlpha = shineBeamFadeAlpha;
          const headGrad = ctx.createRadialGradient(
            headX,
            ly,
            1,
            headX,
            ly,
            headR,
          );
          headGrad.addColorStop(0, 'rgba(255, 255, 255, 0.98)');
          headGrad.addColorStop(0.42, 'rgba(254, 240, 138, 0.65)');
          headGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = headGrad;
          ctx.beginPath();
          ctx.arc(headX, ly, headR, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 4. Boats + Localized Non-Overlapping Status Tags (sorted back-to-front so front boats sit clearly in front)
    const newHitRegions: HitRegion[] = [];
    const canEdit =
      gameStateRef.current.status === 'PLAYING' &&
      !isGameMenuOpenRef.current &&
      !isHowToPlayOpenRef.current;

    // Background sea-lane tap targets (lowest priority; overridden by specific boat/tag hit regions pushed later)
    if (canEdit && s.turnPhase !== 'SPINNING') {
      const mid01 = (L.rowY[0] + L.rowY[1]) * 0.5;
      const mid12 = (L.rowY[1] + L.rowY[2]) * 0.5;
      const laneBands: readonly [number, number][] = [
        [0, mid01],
        [mid01, mid12],
        [mid12, L.h],
      ];
      for (const laneIdx of [0, 1, 2] as const) {
        const [topY, botY] = laneBands[laneIdx];
        newHitRegions.push({
          id: `sea_lane_${laneIdx}`,
          rect: {
            x: L.lighthouseW,
            y: topY,
            w: Math.max(40, L.w - L.lighthouseW),
            h: Math.max(24, botY - topY),
          },
          onTap: () => handleEmptySeaLaneTap(laneIdx),
        });
      }
    }

    interface PendingBoatTag {
      boat: ActiveBoat;
      tagKey: string;
      lane: 0 | 1 | 2;
      bx: number;
      by: number;
      drawW: number;
      drawH: number;
      mastTopY: number;
      anchorY: number;
      hullAnchorY: number;
      preferredTopY: number;
      innerHeight: number;
      borderWidth: number;
      mode: 'single' | 'transition' | 'multiline';
      tagText: string;
      beforeText?: string;
      afterText?: string;
      separatorText?: string;
      line1Text?: string;
      line2Text?: string;
      line1FontPx?: number;
      line2FontPx?: number;
      fontPx: number;
      arrowFontPx?: number;
      compactText?: string;
      compactFontPx?: number;
      canSave: boolean; // focused luminous gold rescue highlight (strictly boats returning home!)
      previewRescue?: boolean;
      previewPartial?: boolean; // ADJUSTING partial hit preview (calm navy pill, no rescue glow)
      isFogInsufficient?: boolean;
      convoyRescuingPreview?: boolean;
      settlePulseKey?: string;
      absorbedByFog?: boolean;
      isInspected: boolean;
      isLinerBadge?: boolean;
      isLinerPartialLit?: boolean;
      isTwinSideCleared?: boolean;
    }

    const computeTagTypography = (
      mode: 'single' | 'transition',
      singleText: string,
      beforeText: string,
      afterText: string,
      baseFontPx: number,
      basePillH: number,
    ) => {
      if (mode === 'single') {
        const fontPx =
          singleText.length >= 6
            ? Math.min(baseFontPx, 13.5)
            : singleText.length === 5
              ? Math.min(baseFontPx, 14.5)
              : singleText.length === 4
                ? Math.min(baseFontPx, 16)
                : singleText.length === 3
                  ? Math.min(baseFontPx, 18)
                  : baseFontPx;
        return {
          fontPx,
          arrowFontPx: fontPx,
          innerHeight: Math.max(22, basePillH - 2),
        };
      }
      const totalChars = beforeText.length + afterText.length;
      const ratio =
        totalChars >= 9
          ? 0.48
          : totalChars >= 7
            ? 0.53
            : totalChars >= 6
              ? 0.56
              : totalChars >= 5
                ? 0.6
                : totalChars === 4
                  ? 0.68
                  : 0.74;
      const fontPx = Math.max(
        totalChars >= 8 ? 10.5 : totalChars >= 6 ? 11.5 : 12,
        Math.round(baseFontPx * ratio),
      );
      const arrowFontPx = Math.max(9.5, Math.round(fontPx * 0.84));
      return {
        fontPx,
        arrowFontPx,
        innerHeight: Math.max(22, basePillH - 2),
      };
    };

    const activeAllocForTags = activeShineAnim
      ? activeShineAnim.allocation
      : s.allocation;
    const pendingDriftingTags: PendingBoatTag[] = [];
    let activeLinerHullBounds: SkyTagRect | null = null;
    let pendingLinerCrownPill: {
      label: string;
      fontPx: number;
      tagX: number;
      tagY: number;
      tagW: number;
      pillH: number;
      alpha: number;
    } | null = null;
    let pendingLinerTurnsPill: {
      uid: string;
      bx: number;
      drawTopY: number;
      drawW: number;
      linerTurnsLeft: number;
      linerUrgent: boolean;
      canSave: boolean;
      crownRect?: SkyTagRect;
      alpha: number;
    } | null = null;
    const orderedBoats = s.activeBoats
      .slice()
      .sort(
        (a, b) =>
          (a.kind === 'liner' ? 0 : 1) - (b.kind === 'liner' ? 0 : 1) ||
          b.grace - a.grace ||
          b.spawnOrder - a.spawnOrder,
      );

    for (const boat of orderedBoats) {
      if (boat.alpha <= 0.01) continue;

      if (boat.kind === 'liner') {
        const bobY = Math.sin(s.timeSec * 1.8 + boat.spawnOrder * 0.7) * 1.8;
        const bx = boat.x;
        const dy = Math.max(40, (L.rowY[2] - L.rowY[0]) / 2);
        const drawH = dy * (300 / 90);
        const drawW = drawH * getConfig('assetBoatOceanLinerAspectRatio');
        const drawTopY = L.rowY[0] + bobY - (76 / 300) * drawH;
        if (boat.status === 'DRIFTING') {
          activeLinerHullBounds = {
            left: bx - drawW * 0.44,
            top: drawTopY + drawH * 0.08,
            right: bx + drawW * 0.44,
            bottom: drawTopY + drawH * 0.94,
          };
        }
        const isFlipped =
          boat.status === 'DRIFTING' || boat.status === 'WRECKED';
        const alloc = activeAllocForTags.byBoat[boat.uid];
        const canSave =
          boat.status === 'DRIFTING' &&
          (isAdjustingPreview || activeShineAnim !== null) &&
          Boolean(alloc?.willRescue);
        const isUrgentBoat =
          boat.status === 'DRIFTING' && boat.grace <= 1;
        const isInspected = s.inspectedBoatUid === boat.uid;

        ctx.save();
        ctx.globalAlpha = boat.alpha;

        // Danger aura across full 3-lane hull if grace === 1
        if (isUrgentBoat) {
          const pulse = 0.58 + 0.42 * Math.sin(s.timeSec * 6.5);
          const midY = L.rowY[1] + bobY;
          const ringRx = Math.max(0, drawW * 0.56 + pulse * 3);
          const ringRy = Math.max(0, drawH * 0.47 + pulse * 3);
          ctx.strokeStyle = `rgba(255, 72, 66, ${0.75 + 0.25 * pulse})`;
          ctx.lineWidth = 3.2;
          ctx.beginPath();
          ctx.ellipse(bx, midY, ringRx, ringRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (isInspected && boat.status === 'DRIFTING') {
          const selPulse = 0.72 + 0.28 * Math.sin(s.timeSec * 5.2);
          const midSelY = L.rowY[1] + bobY;
          const rxSel = Math.max(0, drawW * 0.58);
          const rySel = Math.max(0, drawH * 0.49);
          ctx.save();
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 14 * selPulse;
          ctx.strokeStyle = `rgba(34, 211, 238, ${(0.45 * selPulse).toFixed(2)})`;
          ctx.lineWidth = 6;
          ctx.beginPath();
          ctx.ellipse(bx, midSelY, rxSel + 2.5, rySel + 2.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#a5f3fc';
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.ellipse(bx, midSelY, rxSel, rySel, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Unified grand 3-lane Ocean Liner SVG hull
        ctx.save();
        ctx.translate(bx, 0);
        if (boat.status === 'DRIFTING') {
          ctx.scale(-1, 1);
        } else if (boat.status === 'WRECKED') {
          ctx.scale(-1, 1);
          ctx.rotate(-0.14);
        }
        drawAsset(
          ctx,
          assets['boat_ocean_liner'],
          -drawW / 2,
          drawTopY,
          drawW,
          drawH,
          (fctx) => {
            fctx.fillStyle = '#1e293b';
            fctx.fillRect(-drawW * 0.4, drawTopY + drawH * 0.15, drawW * 0.8, drawH * 0.78);
          },
        );
        ctx.restore();

        // Dynamic per-deck cabin window illumination & promenade deck reflections
        // (NEVER pre-lights unfulfilled decks during preview; cascades left->right on committed beam hit!)
        const laneRemTuple =
          boat.laneRemaining ??
          boat.linerLights ??
          boat.laneRequired ?? [
            OCEAN_LINER_LANE_REQ,
            OCEAN_LINER_LANE_REQ,
            OCEAN_LINER_LANE_REQ,
          ];
        const linerSnap = activeShineAnim?.linerSnapshots[boat.uid] ?? null;
        const deckVisualStates: [
          OceanLinerDeckVisualState,
          OceanLinerDeckVisualState,
          OceanLinerDeckVisualState,
        ] = ([0, 1, 2] as const).map((lane): OceanLinerDeckVisualState => {
          if (boat.status === 'RESCUED') {
            return {cascadeProgress: 1, partialShimmerProgress: 0};
          }
          if (linerSnap && activeShineAnim) {
            if (linerSnap.beforeLinerLights[lane] <= 0) {
              // Case A: Already fulfilled before this Shine -> stays steadily lit
              return {cascadeProgress: 1, partialShimmerProgress: 0};
            }
            const hitAt = linerSnap.laneHitAtMs[lane];
            if (linerSnap.completingDecks[lane]) {
              // Case D: Fulfilled on THIS Shine -> dark until beam hits hull, then L->R cascade
              if (hitAt === null) {
                return {cascadeProgress: 0, partialShimmerProgress: 0};
              }
              const cProg = Math.max(
                0,
                Math.min(
                  1,
                  (activeShineAnim.elapsedMs - hitAt) /
                    LINER_CASCADE_DURATION_MS,
                ),
              );
              return {
                cascadeProgress: cProg,
                partialShimmerProgress: 0,
                justCompleted: cProg >= 0.98,
              };
            }
            if (linerSnap.partialHitDecks[lane]) {
              // Case C: Partial light -> brief subtle left-edge impact shimmer, cabin windows stay dark
              if (hitAt === null) {
                return {cascadeProgress: 0, partialShimmerProgress: 0};
              }
              const sProg =
                (activeShineAnim.elapsedMs - hitAt) / LINER_PARTIAL_SHIMMER_MS;
              return {
                cascadeProgress: 0,
                partialShimmerProgress: sProg > 0 && sProg < 1 ? sProg : 0,
              };
            }
            // Case B: delivered === 0 -> ZERO reaction
            return {cascadeProgress: 0, partialShimmerProgress: 0};
          }
          // READY_TO_SPIN, SPINNING, ADJUSTING: strictly reflect already-fulfilled decks only!
          const remNow = Math.max(0, laneRemTuple[lane] ?? 0);
          return {
            cascadeProgress: remNow <= 0 ? 1 : 0,
            partialShimmerProgress: 0,
          };
        }) as [
          OceanLinerDeckVisualState,
          OceanLinerDeckVisualState,
          OceanLinerDeckVisualState,
        ];

        const allThreeDecksLitNow =
          deckVisualStates[0].cascadeProgress >= 0.99 &&
          deckVisualStates[1].cascadeProgress >= 0.99 &&
          deckVisualStates[2].cascadeProgress >= 0.99;
        let allLitAuraIntensity = 0;
        if (boat.status === 'RESCUED') {
          allLitAuraIntensity = 0.72;
        } else if (
          allThreeDecksLitNow &&
          linerSnap?.completingAllNow &&
          activeShineAnim
        ) {
          let maxCompleteHit = 0;
          for (const l of [0, 1, 2] as const) {
            if (linerSnap.completingDecks[l] && linerSnap.laneHitAtMs[l] !== null) {
              maxCompleteHit = Math.max(maxCompleteHit, linerSnap.laneHitAtMs[l]!);
            }
          }
          const holdElapsed = Math.max(
            0,
            activeShineAnim.elapsedMs -
              (maxCompleteHit + LINER_CASCADE_DURATION_MS),
          );
          const holdT = Math.min(1, holdElapsed / LINER_ALL_LIT_HOLD_MS);
          allLitAuraIntensity = 0.58 + 0.42 * Math.sin(holdT * Math.PI * 0.75);
        }

        drawOceanLinerCabinDecks(ctx, {
          bx,
          drawTopY,
          drawW,
          drawH,
          isFlipped,
          tiltRad: boat.status === 'WRECKED' ? -0.14 : 0,
          timeSec: s.timeSec,
          alpha: boat.alpha,
          decks: deckVisualStates,
          allLitAuraIntensity,
        });

        // 3 distinct bow hull lamps aligned vertically with Top, Middle, and Bottom sea lanes
        const lampNormXs: [number, number, number] = [
          149 / 180,
          156 / 180,
          155 / 180,
        ];
        for (let r = 0; r < NUM_ROWS; r++) {
          const lane = r as 0 | 1 | 2;
          const lampX =
            bx + (lampNormXs[lane] - 0.5) * drawW * (isFlipped ? -1 : 1);
          const lampY = L.rowY[lane] + bobY;
          const remBefore = Math.max(0, laneRemTuple[lane] ?? 0);
          const remAfter = Math.max(
            0,
            alloc?.laneRemainingAfter?.[lane] ?? remBefore,
          );
          const incLane = alloc?.laneIncoming?.[lane] ?? 0;
          const laneHitByBeam =
            activeShineAnim !== null &&
            (activeShineAnim.linerLaneHitAtMs[boat.uid]?.[lane] ?? null) !==
              null;
          const lampBloomRem = s.linerLampGlows[boat.uid]?.[lane] ?? 0;
          const lampBloomAmt =
            lampBloomRem > 0
              ? Math.sin(Math.min(1, lampBloomRem / 480) * Math.PI)
              : 0;
          const isPreviewActive =
            isAdjustingPreview || (activeShineAnim !== null && !laneHitByBeam);
          const isAlreadyLit =
            remBefore === 0 || boat.status === 'RESCUED';
          const isSettledLitNow = laneHitByBeam && remAfter === 0;
          const isDeckCurrentlyLit =
            deckVisualStates[lane].cascadeProgress > 0.05;

          if (isDeckCurrentlyLit) {
            const breathe = 0.92 + 0.08 * Math.sin(s.timeSec * 2.1 + lane);
            const pulse =
              lampBloomAmt > 0
                ? 0.94 + 0.16 * lampBloomAmt
                : breathe;
            const glowR = Math.max(10, (24 + 10 * lampBloomAmt) * L.boatScale);
            const g = ctx.createRadialGradient(
              lampX,
              lampY,
              2,
              lampX,
              lampY,
              glowR,
            );
            g.addColorStop(0, `rgba(255, 250, 224, ${Math.min(1, 0.96 * pulse)})`);
            g.addColorStop(0.45, `rgba(251, 191, 36, ${0.68 * pulse})`);
            g.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = g;
            ctx.beginPath();
            ctx.arc(lampX, lampY, glowR, 0, Math.PI * 2);
            ctx.fill();

            if (isSettledLitNow && lampBloomAmt > 0.02) {
              const achProg = 1 - Math.max(0, Math.min(1, lampBloomRem / 480));
              const achR = Math.max(6, (8 + 18 * achProg) * L.boatScale);
              ctx.strokeStyle = `rgba(255, 249, 226, ${(0.88 * (1 - achProg * 0.72)).toFixed(2)})`;
              ctx.lineWidth = Math.max(1.3, (2.4 - 1.1 * achProg) * L.boatScale);
              ctx.beginPath();
              ctx.arc(lampX, lampY, achR, 0, Math.PI * 2);
              ctx.stroke();
            }
          }

          // Crisp brass-rimmed bow lamp orb strictly reflecting actual lit state (no preview pre-lighting)
          const orbR = Math.max(3.5, (4.8 + 1.2 * lampBloomAmt) * L.boatScale);
          ctx.beginPath();
          ctx.arc(lampX, lampY, orbR, 0, Math.PI * 2);
          ctx.fillStyle = isDeckCurrentlyLit ? '#fff9e2' : '#465f78';
          ctx.fill();
          ctx.lineWidth = 1.5;
          ctx.strokeStyle = isDeckCurrentlyLit ? '#fbbf24' : '#9c7a3d';
          ctx.stroke();

          if (boat.status === 'DRIFTING') {
            const sym = LANE_SYMBOLS[lane];
            let mode: 'single' | 'transition' = 'single';
            let tagText = `${sym} ${remBefore}`;
            let beforeText = '';
            let afterText = '';
            let laneClearedFlag = false;
            let previewPartial = false;

            if (isAlreadyLit) {
              tagText = `${sym} ✓`;
              laneClearedFlag = true;
            } else if (laneHitByBeam) {
              if (remAfter === 0) {
                tagText = `${sym} ✓`;
                laneClearedFlag = true;
              } else {
                tagText = `${sym} ${remAfter}`;
              }
            } else if (isPreviewActive && incLane > 0) {
              if (remAfter === 0) {
                tagText = `${sym} ✓`;
                laneClearedFlag = true;
              } else if (remAfter < remBefore) {
                mode = 'transition';
                beforeText = `${sym} ${remBefore}`;
                afterText = `${remAfter}`;
                tagText = `${sym} ${remBefore}→${remAfter}`;
                previewPartial = true;
              }
            }

            const compactText = laneClearedFlag
              ? `${sym} ✓`
              : `${sym} ${remBefore}`;
            const basePillH = Math.max(22, Math.min(26, L.tagH - 1));
            const typo = computeTagTypography(
              mode,
              tagText,
              beforeText,
              afterText,
              L.tagFontPx,
              basePillH,
            );
            const compactTypo = computeTagTypography(
              'single',
              compactText,
              '',
              '',
              L.tagFontPx,
              basePillH,
            );
            const borderWidth = 2;
            const outerH = typo.innerHeight + borderWidth * 2;
            const preferredTopY = Math.max(
              4,
              Math.min(L.h - outerH - 4, lampY - outerH / 2),
            );

            pendingDriftingTags.push({
              boat,
              tagKey: `${boat.id}_lane${lane}`,
              lane,
              bx,
              by: lampY,
              drawW,
              drawH,
              mastTopY: lampY - outerH * 0.5,
              anchorY: lampY + 2,
              hullAnchorY: lampY + 6,
              preferredTopY,
              innerHeight: typo.innerHeight,
              borderWidth,
              mode,
              tagText,
              beforeText,
              afterText,
              fontPx: typo.fontPx,
              arrowFontPx: typo.arrowFontPx,
              compactText,
              compactFontPx: compactTypo.fontPx,
              canSave: Boolean(canSave && laneClearedFlag),
              previewRescue: false,
              previewPartial,
              settlePulseKey: `${boat.uid}_${lane}`,
              isInspected,
              isLinerBadge: true,
              isLinerPartialLit: laneClearedFlag,
            });
          }
        }

        // Top Ready-for-Rescue / Rescued crown pill for the Ocean Liner (deferred above all boats & behind deadline pill)
        let linerCrownRect: SkyTagRect | undefined;
        if (
          (boat.status === 'DRIFTING' && canSave) ||
          (boat.status === 'RESCUED' && boat.alpha > 0.15)
        ) {
          const crownLabel =
            boat.status === 'RESCUED'
              ? UI_TEXT[curLang].rescuedCanvas
              : UI_TEXT[curLang].readyForRescue;
          const fontPx = Math.max(10, L.tagFontPx - 1);
          const pillH = Math.max(19, L.tagH - 2);
          ctx.font = `900 ${fontPx}px "Zen Maru Gothic", sans-serif`;
          const textW = ctx.measureText(crownLabel).width;
          const tagW = Math.max(60, textW + 16);
          const tagX = Math.max(
            L.lighthouseW + 4,
            Math.min(L.w - tagW - 4, bx - tagW / 2),
          );
          const tagY = Math.max(4, drawTopY + 2);
          linerCrownRect = {
            left: tagX - 2,
            top: tagY - 2,
            right: tagX + tagW + 2,
            bottom: tagY + pillH + 2,
          };
          pendingLinerCrownPill = {
            label: crownLabel,
            fontPx,
            tagX,
            tagY,
            tagW,
            pillH,
            alpha: boat.alpha,
          };
        }

        // Ocean Liner remaining turns pill (rendered after lane tags to guarantee 0px overlap)
        if (boat.status === 'DRIFTING') {
          const linerTurnsLeft = getOceanLinerTurnsLeft(boat.grace);
          pendingLinerTurnsPill = {
            uid: boat.uid,
            bx,
            drawTopY,
            drawW,
            linerTurnsLeft,
            linerUrgent: linerTurnsLeft <= 2,
            canSave,
            crownRect: linerCrownRect,
            alpha: boat.alpha,
          };
        }

        // Tap hit regions split by lane covering the entire 3-lane Ocean Liner hull
        if (canEdit && boat.status === 'DRIFTING' && s.turnPhase !== 'SPINNING') {
          const mid01 = (L.rowY[0] + L.rowY[1]) * 0.5;
          const mid12 = (L.rowY[1] + L.rowY[2]) * 0.5;
          const linerBands: readonly [number, number][] = [
            [Math.max(0, drawTopY), mid01],
            [mid01, mid12],
            [mid12, Math.min(L.h, drawTopY + drawH)],
          ];
          for (const laneIdx of [0, 1, 2] as const) {
            const [y0, y1] = linerBands[laneIdx];
            if (y1 > y0 + 2) {
              newHitRegions.push({
                id: `boat_${boat.uid}_hull_${laneIdx}`,
                rect: {
                  x: Math.max(L.lighthouseW, bx - drawW / 2 - 4),
                  y: y0,
                  w: Math.max(36, drawW + 8),
                  h: y1 - y0,
                },
                onTap: () => inspectBoat(boat.uid, laneIdx),
              });
            }
          }
        }

        ctx.restore();
        continue;
      }

      if (boat.kind === 'twin') {
        const twinLanes: [LaneIndex, LaneIndex] =
          boat.lanes ?? (boat.lane === 1 ? [1, 2] : [0, 1]);
        const laneY0 = L.rowY[twinLanes[0]];
        const laneY1 = L.rowY[twinLanes[1]];
        const dy = Math.max(36, laneY1 - laneY0);
        const drawH = dy * (260 / 120);
        const drawW = drawH * getConfig('assetBoatTwinAspectRatio');
        const bobY = Math.sin(s.timeSec * 2.0 + boat.spawnOrder * 0.7) * 2.0;
        const bx = boat.x;
        const drawTopY = laneY0 + bobY - (75 / 260) * drawH;
        const midY = (laneY0 + laneY1) * 0.5 + bobY;
        const isFlipped =
          boat.status === 'DRIFTING' || boat.status === 'WRECKED';
        const alloc = activeAllocForTags.byBoat[boat.uid];
        const canSave =
          boat.status === 'DRIFTING' &&
          (isAdjustingPreview || activeShineAnim !== null) &&
          Boolean(alloc?.willRescue);
        const isUrgentBoat =
          boat.status === 'DRIFTING' && boat.grace <= 1;
        const isInspected = s.inspectedBoatUid === boat.uid;

        const twinRemTuple: [number, number] = boat.twinLights
          ? [boat.twinLights[0], boat.twinLights[1]]
          : [Math.ceil(boat.remainingLight / 2), Math.floor(boat.remainingLight / 2)];
        const sideGlows = s.twinSailGlows[boat.uid];
        const sideGlowAmts: [number, number] = [0, 0];
        for (const si of [0, 1] as const) {
          const sg = sideGlows?.[si];
          if (sg) {
            const gt = Math.max(
              0,
              Math.min(1, sg.elapsedMs / Math.max(1, sg.durationMs)),
            );
            sideGlowAmts[si] =
              gt < 0.22
                ? gt / 0.22
                : Math.max(0, 1 - Math.pow((gt - 0.22) / 0.78, 1.35));
          }
        }

        ctx.save();
        ctx.globalAlpha = boat.alpha;

        // Danger aura across both lanes if grace <= 1
        if (isUrgentBoat) {
          const pulse = 0.58 + 0.42 * Math.sin(s.timeSec * 6.5);
          const ringRx = Math.max(0, drawW * 0.55 + pulse * 3);
          const ringRy = Math.max(0, drawH * 0.48 + pulse * 3);
          ctx.strokeStyle = `rgba(255, 72, 66, ${0.75 + 0.25 * pulse})`;
          ctx.lineWidth = 3.0;
          ctx.beginPath();
          ctx.ellipse(bx, midY, ringRx, ringRy, 0, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (isInspected && boat.status === 'DRIFTING') {
          const selPulse = 0.72 + 0.28 * Math.sin(s.timeSec * 5.2);
          const rxSel = Math.max(0, drawW * 0.57);
          const rySel = Math.max(0, drawH * 0.49);
          ctx.save();
          ctx.shadowColor = '#22d3ee';
          ctx.shadowBlur = 13 * selPulse;
          ctx.strokeStyle = `rgba(34, 211, 238, ${(0.45 * selPulse).toFixed(2)})`;
          ctx.lineWidth = 5.5;
          ctx.beginPath();
          ctx.ellipse(bx, midY, rxSel + 2.5, rySel + 2.5, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = '#a5f3fc';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.ellipse(bx, midY, rxSel, rySel, 0, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        }

        // Per-side sail illumination halos behind the SVG (both during preview & Shine impact)
        for (const si of [0, 1] as const) {
          const laneY = si === 0 ? laneY0 : laneY1;
          const sailY = laneY + bobY - (25 / 260) * drawH;
          const incSide = alloc?.twinDelivered?.[si] ?? 0;
          const remBefore = Math.max(0, twinRemTuple[si]);
          const sideHitByBeam =
            activeShineAnim !== null &&
            (activeShineAnim.twinSideHitAtMs[boat.uid]?.[si] ?? null) !== null;
          const isSidePreview =
            boat.status === 'DRIFTING' &&
            (isAdjustingPreview || (activeShineAnim !== null && !sideHitByBeam));
          const shineAmt = sideGlowAmts[si];
          const previewHalo =
            isSidePreview && incSide > 0
              ? (alloc?.twinRemainingAfter?.[si] ?? remBefore) === 0
                ? 0.5
                : 0.32
              : boat.status === 'RESCUED'
                ? 0.55
                : 0;
          const haloStrength = Math.max(shineAmt, previewHalo);
          if (haloStrength > 0.02) {
            const haloR = Math.max(10, drawW * (canSave ? 0.38 : 0.32));
            const sailHalo = ctx.createRadialGradient(
              bx,
              sailY,
              2,
              bx,
              sailY,
              haloR,
            );
            sailHalo.addColorStop(
              0,
              `rgba(255, 250, 208, ${(0.52 * haloStrength).toFixed(2)})`,
            );
            sailHalo.addColorStop(
              0.55,
              `rgba(253, 224, 71, ${(0.28 * haloStrength).toFixed(2)})`,
            );
            sailHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = sailHalo;
            ctx.beginPath();
            ctx.arc(bx, sailY, haloR, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Editable dual-hull cross-deck Twin Ship SVG
        ctx.save();
        ctx.translate(bx, 0);
        if (boat.status === 'DRIFTING') {
          ctx.scale(-1, 1);
        } else if (boat.status === 'WRECKED') {
          ctx.scale(-1, 1);
          ctx.rotate(-0.14);
        }
        drawAsset(
          ctx,
          assets['boat_twin'],
          -drawW / 2,
          drawTopY,
          drawW,
          drawH,
          (fctx) => {
            fctx.fillStyle = '#8b522a';
            fctx.fillRect(-drawW * 0.38, drawTopY + drawH * 0.22, drawW * 0.76, drawH * 0.14);
            fctx.fillRect(-drawW * 0.38, drawTopY + drawH * 0.68, drawW * 0.76, drawH * 0.14);
            fctx.fillRect(-drawW * 0.18, drawTopY + drawH * 0.34, drawW * 0.36, drawH * 0.36);
          },
        );
        ctx.restore();

        // Soft per-side golden sail wash & bow lantern glow + push per-side badge
        const lanternNormYBySide: [number, number] = [68 / 260, 188 / 260];
        for (const si of [0, 1] as const) {
          const lane = twinLanes[si];
          const laneY = si === 0 ? laneY0 : laneY1;
          const sailY = laneY + bobY - (25 / 260) * drawH;
          const sailTopY = laneY + bobY - (51 / 260) * drawH;
          const remBefore = Math.max(0, twinRemTuple[si]);
          const remAfter = Math.max(
            0,
            alloc?.twinRemainingAfter?.[si] ?? remBefore,
          );
          const incSide = alloc?.twinDelivered?.[si] ?? 0;
          const sideHitByBeam =
            activeShineAnim !== null &&
            (activeShineAnim.twinSideHitAtMs[boat.uid]?.[si] ?? null) !== null;
          const isPreviewActive =
            isAdjustingPreview || (activeShineAnim !== null && !sideHitByBeam);
          const isAlreadyLit =
            remBefore === 0 || boat.status === 'RESCUED';
          const isSettledLitNow = sideHitByBeam && remAfter === 0;
          const willLightNow =
            !isAlreadyLit && remAfter === 0 && isPreviewActive;
          const shineAmt = sideGlowAmts[si];
          const washStrength = Math.max(
            shineAmt,
            isPreviewActive && incSide > 0 ? 0.35 : 0,
            boat.status === 'RESCUED' ? 0.45 : 0,
          );

          if (washStrength > 0.02) {
            const washR = Math.max(8, drawW * 0.26);
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            const sailWash = ctx.createRadialGradient(
              bx,
              sailY,
              1,
              bx,
              sailY,
              washR,
            );
            sailWash.addColorStop(
              0,
              `rgba(255, 248, 204, ${(0.5 * washStrength).toFixed(2)})`,
            );
            sailWash.addColorStop(
              0.55,
              `rgba(253, 224, 71, ${(0.24 * washStrength).toFixed(2)})`,
            );
            sailWash.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = sailWash;
            ctx.beginPath();
            ctx.arc(bx, sailY, washR, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          // Bow lantern glow for this hull
          const lanternX =
            bx + (155 / 180 - 0.5) * drawW * (isFlipped ? -1 : 1);
          const lanternY = drawTopY + lanternNormYBySide[si] * drawH;
          if (isAlreadyLit || isSettledLitNow || willLightNow) {
            const pulse = 0.85 + 0.15 * Math.sin(s.timeSec * 5.0 + si);
            const glowR = Math.max(8, 20 * L.boatScale * pulse);
            const lg = ctx.createRadialGradient(
              lanternX,
              lanternY,
              1,
              lanternX,
              lanternY,
              glowR,
            );
            lg.addColorStop(0, `rgba(255, 255, 232, ${0.96 * pulse})`);
            lg.addColorStop(0.45, `rgba(253, 224, 71, ${0.65 * pulse})`);
            lg.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.fillStyle = lg;
            ctx.beginPath();
            ctx.arc(lanternX, lanternY, glowR, 0, Math.PI * 2);
            ctx.fill();
          } else if (remBefore < boat.reqLight / 2 && remBefore > 0) {
            const partialR = Math.max(6, 13 * L.boatScale);
            const pg = ctx.createRadialGradient(
              lanternX,
              lanternY,
              1,
              lanternX,
              lanternY,
              partialR,
            );
            pg.addColorStop(0, 'rgba(253, 224, 71, 0.42)');
            pg.addColorStop(1, 'rgba(251, 191, 36, 0)');
            ctx.fillStyle = pg;
            ctx.beginPath();
            ctx.arc(lanternX, lanternY, partialR, 0, Math.PI * 2);
            ctx.fill();
          }

          if (boat.status === 'DRIFTING') {
            let mode: 'single' | 'transition' = 'single';
            let tagText = `${remBefore}`;
            let beforeText = '';
            let afterText = '';
            let sideClearedFlag = false;
            let previewPartial = false;

            if (isAlreadyLit) {
              tagText = '✓';
              sideClearedFlag = true;
            } else if (sideHitByBeam) {
              if (remAfter === 0) {
                tagText = '✓';
                sideClearedFlag = true;
              } else {
                tagText = `${remAfter}`;
              }
            } else if (isPreviewActive && incSide > 0) {
              if (remAfter === 0) {
                tagText = '✓';
                sideClearedFlag = true;
              } else if (remAfter < remBefore) {
                mode = 'transition';
                beforeText = `${remBefore}`;
                afterText = `${remAfter}`;
                tagText = `${remBefore}→${remAfter}`;
                previewPartial = true;
              }
            }

            const compactText = sideClearedFlag ? '✓' : `${remBefore}`;
            const typo = computeTagTypography(
              mode,
              tagText,
              beforeText,
              afterText,
              L.tagFontPx,
              L.tagH,
            );
            const compactTypo = computeTagTypography(
              'single',
              compactText,
              '',
              '',
              L.tagFontPx,
              L.tagH,
            );
            const borderWidth = 2;
            const outerH = typo.innerHeight + borderWidth * 2;
            const preferredTopY = sailTopY - outerH - 2;

            pendingDriftingTags.push({
              boat,
              tagKey: `${boat.id}_side${si}`,
              lane,
              bx,
              by: laneY + bobY,
              drawW,
              drawH,
              mastTopY: sailTopY,
              anchorY: sailTopY + 5 * L.boatScale,
              hullAnchorY: laneY + bobY + laneWaterlineOffset - 1 * L.boatScale,
              preferredTopY,
              innerHeight: typo.innerHeight,
              borderWidth,
              mode,
              tagText,
              beforeText,
              afterText,
              fontPx: typo.fontPx,
              arrowFontPx: typo.arrowFontPx,
              compactText,
              compactFontPx: compactTypo.fontPx,
              canSave: Boolean(canSave && sideClearedFlag),
              previewRescue: false,
              previewPartial,
              settlePulseKey: `${boat.uid}_side${si}`,
              isInspected,
              isTwinSideCleared: sideClearedFlag,
            });
          }
        }

        // Top Ready-for-Rescue / Rescued pill when both sails are filled / rescued
        if (
          (boat.status === 'DRIFTING' && canSave) ||
          (boat.status === 'RESCUED' && boat.alpha > 0.15)
        ) {
          const crownLabel =
            boat.status === 'RESCUED'
              ? UI_TEXT[curLang].rescuedCanvas
              : UI_TEXT[curLang].readyForRescue;
          const fontPx = Math.max(10, L.tagFontPx - 2);
          const pillH = Math.max(19, L.tagH - 3);
          ctx.font = `900 ${fontPx}px "Zen Maru Gothic", sans-serif`;
          const textW = ctx.measureText(crownLabel).width;
          const tagW = Math.max(58, textW + 14);
          const tagX = Math.max(
            L.lighthouseW + 4,
            Math.min(L.w - tagW - 4, bx - tagW / 2),
          );
          const tagY = Math.max(4, midY - pillH / 2);
          ctx.save();
          ctx.shadowColor = '#fde047';
          ctx.shadowBlur = 10;
          drawRoundedRect(ctx, tagX, tagY, tagW, pillH, 9);
          ctx.fillStyle = '#ca8a04';
          ctx.fill();
          ctx.restore();
          ctx.lineWidth = 2;
          ctx.strokeStyle = '#fef08a';
          ctx.stroke();
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillStyle = '#fffbeb';
          ctx.fillText(crownLabel, tagX + tagW / 2, tagY + pillH / 2 + 0.5);
        }

        // Tap hit region covering the entire 2-lane Twin Ship
        if (canEdit && boat.status === 'DRIFTING' && s.turnPhase !== 'SPINNING') {
          newHitRegions.push({
            id: `boat_${boat.uid}`,
            rect: {
              x: Math.max(L.lighthouseW, bx - drawW / 2 - 4),
              y: Math.max(0, drawTopY),
              w: Math.max(36, drawW + 8),
              h: Math.min(L.h, drawH),
            },
            onTap: () => inspectBoat(boat.uid),
          });
        }

        ctx.restore();
        continue;
      }

      const bobY = Math.sin(s.timeSec * 2.3 + boat.lane * 1.7 + boat.spawnOrder * 0.7) * 2.2;
      const bx = boat.x;
      const by = boat.y + bobY;

      const metrics = BOAT_SVG_METRICS[boat.kind];
      const drawH = getConfig(metrics.heightConfigKey) * L.boatScale * 0.9;
      const drawW = drawH * getConfig(metrics.aspectConfigKey);
      const drawTopLocalY = laneWaterlineOffset - drawH * BOAT_WATERLINE_NORM_Y;

      const isFlipped = boat.status === 'DRIFTING' || boat.status === 'WRECKED';
      const lanternWorldX =
        bx + (metrics.lanternNormX - 0.5) * drawW * (isFlipped ? -1 : 1);
      const lanternWorldY = by + drawTopLocalY + metrics.lanternNormY * drawH;
      const ringCenterY = by + drawTopLocalY + metrics.bodyCenterNormY * drawH;

      const alloc = activeAllocForTags.byBoat[boat.uid];
      const remaining = Math.max(0, boat.remainingLight);
      const hitByBeam =
        activeShineAnim !== null &&
        activeShineAnim.boatHitAtMs[boat.uid] !== undefined;
      const isPreviewPhaseForBoat =
        boat.status === 'DRIFTING' &&
        (isAdjustingPreview || (activeShineAnim !== null && !hitByBeam));
      const willRescueThisBoat = Boolean(alloc?.willRescue);
      const canSave =
        boat.status === 'DRIFTING' &&
        (isPreviewPhaseForBoat || hitByBeam) &&
        willRescueThisBoat;
      const absorbedByFog =
        boat.status === 'DRIFTING' &&
        (isPreviewPhaseForBoat || hitByBeam) &&
        Boolean(alloc?.absorbedByFog);
      const isUrgentBoat =
        boat.status === 'DRIFTING' &&
        (boat.grace <= 1 || (boat.kind === 'fast' && boat.grace <= 2));
      const isInspected = s.inspectedBoatUid === boat.uid;

      const sailGlow = s.sailGlows[boat.uid];
      let sailGlowAmt = 0;
      if (sailGlow) {
        const gt = Math.max(
          0,
          Math.min(1, sailGlow.elapsedMs / Math.max(1, sailGlow.durationMs)),
        );
        sailGlowAmt =
          gt < 0.22
            ? gt / 0.22
            : Math.max(0, 1 - Math.pow((gt - 0.22) / 0.78, 1.35));
      }
      const sailCenterNormY =
        (metrics.mastTopNormY + metrics.bodyCenterNormY) * 0.52;
      const sailWorldY = by + drawTopLocalY + sailCenterNormY * drawH;

      ctx.save();
      ctx.globalAlpha = boat.alpha;

      // Double wake trail (二重の航跡) behind Fast Boats so 2x speed is obvious at a glance
      if (boat.kind === 'fast' && boat.status === 'DRIFTING') {
        const wakeY = by + laneWaterlineOffset - 2 * L.boatScale;
        const wakeLen = 36 * L.boatScale;
        const waveShift = ((s.timeSec * 28) % 14) * L.boatScale;
        ctx.save();
        ctx.lineCap = 'round';
        for (const offsetRow of [-4.5 * L.boatScale, 2.5 * L.boatScale]) {
          const wy = wakeY + offsetRow;
          const wakeGrad = ctx.createLinearGradient(
            bx + drawW * 0.28,
            wy,
            bx + drawW * 0.28 + wakeLen,
            wy,
          );
          wakeGrad.addColorStop(0, 'rgba(125, 211, 252, 0.92)');
          wakeGrad.addColorStop(0.5, 'rgba(56, 189, 248, 0.52)');
          wakeGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
          ctx.strokeStyle = wakeGrad;
          ctx.lineWidth = 2.6 * L.boatScale;
          ctx.beginPath();
          ctx.moveTo(bx + drawW * 0.26, wy);
          ctx.lineTo(bx + drawW * 0.26 + wakeLen, wy + offsetRow * 0.35);
          ctx.stroke();
        }
        // Twin speed chevron crests trailing the stern
        ctx.strokeStyle = 'rgba(224, 242, 254, 0.85)';
        ctx.lineWidth = 1.8 * L.boatScale;
        for (let ci = 0; ci < 2; ci++) {
          const cx = bx + drawW * 0.36 + ci * 13 * L.boatScale + waveShift * 0.45;
          ctx.beginPath();
          ctx.moveTo(cx - 4 * L.boatScale, wakeY - 5 * L.boatScale);
          ctx.lineTo(cx, wakeY - 1 * L.boatScale);
          ctx.lineTo(cx - 4 * L.boatScale, wakeY + 3 * L.boatScale);
          ctx.stroke();
        }
        ctx.restore();
      }

      // Layered drifting silver-teal mist clouds behind Fog Boat's sail & rigging (strictly behind numeral tags)
      if (boat.kind === 'fog' && (boat.status === 'DRIFTING' || boat.status === 'RESCUED')) {
        drawFogBoatMistBack(ctx, {
          cx: bx,
          sailCenterY: sailWorldY,
          hullBottomY: by + laneWaterlineOffset,
          drawW,
          drawH,
          boatScale: L.boatScale,
          timeSec: s.timeSec,
          seedOffset: boat.spawnOrder * 1.37,
          absorbedPreview: absorbedByFog,
          willRescue: canSave || boat.status === 'RESCUED',
        });
      }

      // Red danger ring when stranding is imminent
      if (isUrgentBoat) {
        const pulse = 0.58 + 0.42 * Math.sin(s.timeSec * 6.5);
        const ringRx = Math.max(0, drawW * metrics.ringRxFactor + pulse * 3);
        const ringRy = Math.max(0, drawH * metrics.ringRyFactor + pulse * 2.5);

        const dangerAura = ctx.createRadialGradient(
          bx,
          ringCenterY,
          Math.max(0, drawW * 0.1),
          bx,
          ringCenterY,
          Math.max(1, ringRx * 1.15),
        );
        dangerAura.addColorStop(0, `rgba(239, 68, 68, ${0.3 * pulse})`);
        dangerAura.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = dangerAura;
        ctx.beginPath();
        ctx.arc(bx, ringCenterY, Math.max(0, ringRx * 1.15), 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 72, 66, ${0.7 + 0.3 * pulse})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(bx, ringCenterY, ringRx, ringRy, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Inspected boat unmistakable selection halo + crisp cyan-white ring
      if (isInspected && boat.status === 'DRIFTING') {
        const selPulse = 0.72 + 0.28 * Math.sin(s.timeSec * 5.2);
        const rxSel = Math.max(0, drawW * (metrics.ringRxFactor + 0.06));
        const rySel = Math.max(0, drawH * (metrics.ringRyFactor + 0.06));
        ctx.save();
        const selAura = ctx.createRadialGradient(
          bx,
          ringCenterY,
          Math.max(1, rxSel * 0.25),
          bx,
          ringCenterY,
          Math.max(2, rxSel * 1.25),
        );
        selAura.addColorStop(0, `rgba(34, 211, 238, ${(0.32 * selPulse).toFixed(2)})`);
        selAura.addColorStop(1, 'rgba(34, 211, 238, 0)');
        ctx.fillStyle = selAura;
        ctx.beginPath();
        ctx.ellipse(bx, ringCenterY, rxSel * 1.25, rySel * 1.25, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.shadowColor = '#22d3ee';
        ctx.shadowBlur = 12 * selPulse;
        ctx.strokeStyle = `rgba(34, 211, 238, ${(0.55 * selPulse).toFixed(2)})`;
        ctx.lineWidth = 5.0;
        ctx.beginPath();
        ctx.ellipse(bx, ringCenterY, rxSel + 2, rySel + 2, 0, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = '#a5f3fc';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.ellipse(bx, ringCenterY, rxSel, rySel, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      // Lit lantern glow
      if (canSave || boat.status === 'RESCUED') {
        const pulse = 0.8 + 0.2 * Math.sin(s.timeSec * 5.0);
        const glowR = Math.max(1, drawW * 0.42);
        const lanternGlow = ctx.createRadialGradient(
          lanternWorldX,
          lanternWorldY,
          2,
          lanternWorldX,
          lanternWorldY,
          glowR,
        );
        lanternGlow.addColorStop(0, `rgba(255, 253, 210, ${0.95 * pulse})`);
        lanternGlow.addColorStop(0.35, `rgba(253, 224, 71, ${0.65 * pulse})`);
        lanternGlow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = lanternGlow;
        ctx.beginPath();
        ctx.arc(lanternWorldX, lanternWorldY, glowR, 0, Math.PI * 2);
        ctx.fill();
      } else if (
        boat.status === 'DRIFTING' &&
        !boat.singleShot &&
        boat.deliveredLight > 0
      ) {
        const ratio = Math.min(1, boat.deliveredLight / boat.reqLight);
        const partialR = Math.max(1, 20 * L.boatScale + ratio * 14);
        const partialGlow = ctx.createRadialGradient(
          lanternWorldX,
          lanternWorldY,
          2,
          lanternWorldX,
          lanternWorldY,
          partialR,
        );
        partialGlow.addColorStop(
          0,
          `rgba(253, 224, 71, ${0.36 + ratio * 0.32})`,
        );
        partialGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = partialGlow;
        ctx.beginPath();
        ctx.arc(lanternWorldX, lanternWorldY, partialR, 0, Math.PI * 2);
        ctx.fill();
      }

      // Soft Sail Illumination halo behind sail (warm gold on hit/rescue, misty cyan absorption puff on fog absorb)
      if (sailGlow && sailGlowAmt > 0.02) {
        if (sailGlow.kind === 'fog') {
          drawFogAbsorptionPuff(ctx, {
            cx: bx,
            cy: ringCenterY,
            drawW,
            drawH,
            boatScale: L.boatScale,
            progress: sailGlow.elapsedMs / Math.max(1, sailGlow.durationMs),
          });
        } else {
          const isResGlow = sailGlow.kind === 'rescue';
          const haloR = Math.max(
            10,
            drawW * (isResGlow ? 0.48 : 0.41),
          );
          const sailHalo = ctx.createRadialGradient(
            bx,
            sailWorldY,
            2,
            bx,
            sailWorldY,
            haloR,
          );
          sailHalo.addColorStop(
            0,
            `rgba(255, 250, 208, ${((isResGlow ? 0.56 : 0.42) * sailGlowAmt).toFixed(2)})`,
          );
          sailHalo.addColorStop(
            0.52,
            `rgba(253, 224, 71, ${((isResGlow ? 0.3 : 0.22) * sailGlowAmt).toFixed(2)})`,
          );
          sailHalo.addColorStop(1, 'rgba(245, 158, 11, 0)');
          ctx.fillStyle = sailHalo;
          ctx.beginPath();
          ctx.arc(bx, sailWorldY, haloR, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Boat SVG Sprite
      ctx.save();
      ctx.translate(bx, by);
      if (boat.status === 'DRIFTING') {
        ctx.scale(-1, 1);
      } else if (boat.status === 'WRECKED') {
        ctx.scale(-1, 1);
        ctx.rotate(-0.22);
      }
      drawAsset(
        ctx,
        assets[metrics.assetKey],
        -drawW / 2,
        drawTopLocalY,
        drawW,
        drawH,
        (fctx) => {
          fctx.fillStyle = '#b45309';
          fctx.fillRect(-drawW / 2, drawTopLocalY + drawH * 0.5, drawW, drawH * 0.3);
        },
      );
      ctx.restore();

      // Layered drifting silver-teal mist clouds/wisps curling in front of Fog Boat's lower hull (behind numeral tags)
      if (boat.kind === 'fog' && (boat.status === 'DRIFTING' || boat.status === 'RESCUED')) {
        drawFogBoatMistFront(ctx, {
          cx: bx,
          sailCenterY: sailWorldY,
          hullBottomY: by + laneWaterlineOffset,
          drawW,
          drawH,
          boatScale: L.boatScale,
          timeSec: s.timeSec,
          seedOffset: boat.spawnOrder * 1.37,
          absorbedPreview: absorbedByFog,
          willRescue: canSave || boat.status === 'RESCUED',
        });
      }

      // Soft warm golden radiance gently brightening the sail canvas itself (strictly below & behind tags!)
      // For Fog Boats on breakthrough (willRescue / rescue bloom), warm golden light cuts cleanly through the mist!
      if (sailGlow && sailGlowAmt > 0.02 && sailGlow.kind !== 'fog') {
        const isResGlow = sailGlow.kind === 'rescue';
        const isFogBreakthrough = boat.kind === 'fog' && isResGlow;
        const washR = Math.max(
          8,
          drawW * (isFogBreakthrough ? 0.46 : isResGlow ? 0.35 : 0.3),
        );
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const sailWash = ctx.createRadialGradient(
          bx,
          sailWorldY,
          1,
          bx,
          sailWorldY,
          washR,
        );
        sailWash.addColorStop(
          0,
          `rgba(255, 248, 204, ${((isFogBreakthrough ? 0.68 : isResGlow ? 0.52 : 0.38) * sailGlowAmt).toFixed(2)})`,
        );
        sailWash.addColorStop(
          0.55,
          `rgba(253, 224, 71, ${((isFogBreakthrough ? 0.36 : isResGlow ? 0.24 : 0.16) * sailGlowAmt).toFixed(2)})`,
        );
        sailWash.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = sailWash;
        ctx.beginPath();
        ctx.arc(bx, sailWorldY, washR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (
        boat.kind === 'fog' &&
        boat.status === 'DRIFTING' &&
        canSave &&
        !hitByBeam
      ) {
        // Preview golden light cutting through mist when incoming light >= threshold
        const washR = Math.max(8, drawW * 0.36);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        const sailWash = ctx.createRadialGradient(
          bx,
          sailWorldY,
          1,
          bx,
          sailWorldY,
          washR,
        );
        sailWash.addColorStop(0, 'rgba(254, 243, 199, 0.34)');
        sailWash.addColorStop(0.6, 'rgba(253, 224, 71, 0.16)');
        sailWash.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = sailWash;
        ctx.beginPath();
        ctx.arc(bx, sailWorldY, washR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Bright lit lantern spark over bow lantern
      if (canSave || boat.status === 'RESCUED') {
        const pulse = 0.85 + 0.15 * Math.sin(s.timeSec * 5.0);
        const sparkR = Math.max(0, 10 * L.boatScale * pulse);
        const coreGlow = ctx.createRadialGradient(
          lanternWorldX,
          lanternWorldY,
          1,
          lanternWorldX,
          lanternWorldY,
          Math.max(1, sparkR),
        );
        coreGlow.addColorStop(0, 'rgba(255, 255, 235, 0.98)');
        coreGlow.addColorStop(0.45, 'rgba(253, 224, 71, 0.72)');
        coreGlow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = coreGlow;
        ctx.beginPath();
        ctx.arc(lanternWorldX, lanternWorldY, sparkR, 0, Math.PI * 2);
        ctx.fill();
      }

      if (boat.status === 'DRIFTING') {
        if (boat.kind === 'convoy') {
          const unitLight = Math.max(
            1,
            Math.trunc(boat.convoyUnitLight ?? boat.reqLight) || 1,
          );
          const remCount = getConvoyRemainingBoats(remaining, unitLight);
          const nextRem = getConvoyNextBoatRemaining(remaining, unitLight);
          const afterTotal = Math.max(0, alloc?.remainingAfter ?? remaining);
          const afterCount = getConvoyRemainingBoats(afterTotal, unitLight);
          const afterNextRem = getConvoyNextBoatRemaining(
            afterTotal,
            unitLight,
          );
          const deliveredNow = alloc?.incomingLight ?? 0;

          const visualTopY =
            by + drawTopLocalY + metrics.mastTopNormY * drawH;
          const mastAnchorY = visualTopY + 5 * L.boatScale;
          const hullAnchorY = by + laneWaterlineOffset - 1 * L.boatScale;
          const borderWidth = 2;

          const isConvoyFullRescue =
            (hitByBeam || isPreviewPhaseForBoat) &&
            deliveredNow > 0 &&
            afterCount <= 0;
          if (isConvoyFullRescue) {
            const typo = computeTagTypography(
              'single',
              '✓',
              '',
              '',
              L.tagFontPx,
              L.tagH,
            );
            const outerH = typo.innerHeight + borderWidth * 2;
            pendingDriftingTags.push({
              boat,
              tagKey: boat.id,
              lane: boat.lane,
              bx,
              by,
              drawW,
              drawH,
              mastTopY: visualTopY,
              anchorY: mastAnchorY,
              hullAnchorY,
              preferredTopY: visualTopY - outerH - 2,
              innerHeight: typo.innerHeight,
              borderWidth,
              mode: 'single',
              tagText: '✓',
              fontPx: typo.fontPx,
              arrowFontPx: typo.arrowFontPx,
              compactText: '✓',
              compactFontPx: typo.fontPx,
              canSave: true,
              settlePulseKey: boat.uid,
              isInspected,
            });
          } else {
            const effectiveRemCount = hitByBeam ? afterCount : remCount;
            const effectiveNextRem = hitByBeam ? afterNextRem : nextRem;
            const showPreview = !hitByBeam && isPreviewPhaseForBoat;
            const lines = formatConvoyTagLines(curLang, {
              remCount: effectiveRemCount,
              nextRem: effectiveNextRem,
              afterCount,
              afterNextRem,
              delivered: hitByBeam ? 0 : deliveredNow,
              isPreview: showPreview,
            });
            const compactLabel =
              curLang === 'ja'
                ? `${effectiveRemCount}隻`
                : `${effectiveRemCount}b`;
            const compactTypo = computeTagTypography(
              'single',
              compactLabel,
              '',
              '',
              L.tagFontPx,
              L.tagH,
            );
            const line1FontPx = Math.max(
              10.5,
              Math.min(12.5, Math.round(L.tagFontPx * 0.56)),
            );
            const line2FontPx = Math.max(
              9.5,
              Math.min(11.5, Math.round(L.tagFontPx * 0.51)),
            );
            const innerHeight = Math.round(line1FontPx + line2FontPx + 9);
            const outerH = innerHeight + borderWidth * 2;
            pendingDriftingTags.push({
              boat,
              tagKey: boat.id,
              lane: boat.lane,
              bx,
              by,
              drawW,
              drawH,
              mastTopY: visualTopY,
              anchorY: mastAnchorY,
              hullAnchorY,
              preferredTopY: visualTopY - outerH - 2,
              innerHeight,
              borderWidth,
              mode: 'multiline',
              tagText: lines.line2
                ? `${lines.line1} ${lines.line2}`
                : lines.line1,
              line1Text: lines.line1,
              line2Text: lines.line2,
              line1FontPx,
              line2FontPx,
              fontPx: line1FontPx,
              compactText: compactLabel,
              compactFontPx: compactTypo.fontPx,
              canSave: false,
              previewRescue: false,
              previewPartial: showPreview && deliveredNow > 0 && afterCount > 0,
              convoyRescuingPreview:
                showPreview && deliveredNow > 0 && afterCount < remCount,
              settlePulseKey: boat.uid,
              isInspected,
            });
          }
        } else {
        const baseVal = Math.max(
          0,
          Math.trunc(boat.singleShot ? boat.reqLight : remaining),
        );
        const isFog = boat.kind === 'fog';
        const baseTagStr = isFog ? `≥${baseVal}` : `${baseVal}`;
        let mode: 'single' | 'transition' = 'single';
        let tagText = baseTagStr;
        let beforeText = '';
        let afterText = '';
        let separatorText: string | undefined;
        let rescueGlowFlag = false;
        let previewPartial = false;

        if (hitByBeam) {
          // Beam has reached this boat during Shine: settle cleanly to confirmed value
          if (willRescueThisBoat) {
            tagText = '✓';
            rescueGlowFlag = true;
          } else if (isFog) {
            tagText = `≥${Math.max(0, Math.trunc(boat.reqLight))}`;
          } else if (boat.singleShot || alloc?.absorbedByFog) {
            tagText = `${Math.max(0, Math.trunc(boat.reqLight))}`;
          } else {
            const settledVal = Math.max(
              0,
              Math.trunc(alloc?.remainingAfter ?? remaining),
            );
            tagText = `${settledVal}`;
          }
        } else if (isPreviewPhaseForBoat && alloc) {
          // Post-spin preview:
          // - Returning boats show concise ✓ with focused warm gold rescue glow
          // - Partial-hit non-rescuing boats show compact 12→8 without rescue glow
          // - 0-light & insufficient Fog boats keep original calm tag (12, ≥5, ≥6) without rescue glow
          if (willRescueThisBoat) {
            tagText = '✓';
            rescueGlowFlag = true;
          } else if (isFog) {
            tagText = baseTagStr;
          } else if (
            !boat.singleShot &&
            alloc.incomingLight > 0 &&
            alloc.remainingAfter > 0 &&
            alloc.remainingAfter < baseVal
          ) {
            mode = 'transition';
            beforeText = baseTagStr;
            afterText = `${Math.max(0, Math.trunc(alloc.remainingAfter))}`;
            separatorText = '→';
            tagText = `${beforeText}→${afterText}`;
            previewPartial = true;
          } else {
            tagText = baseTagStr;
          }
        }

        // Crowded-lane compact priority label: 1. ✓ (rescue), 2. ≥N (fog), 3. remaining light
        const compactText = rescueGlowFlag ? '✓' : baseTagStr;
        const typo = computeTagTypography(
          mode,
          tagText,
          beforeText,
          afterText,
          L.tagFontPx,
          L.tagH,
        );
        const compactTypo = computeTagTypography(
          'single',
          compactText,
          '',
          '',
          L.tagFontPx,
          L.tagH,
        );
        const borderWidth = isFog ? 3 : 2;
        const outerH = typo.innerHeight + borderWidth * 2;
        const visualTopY = by + drawTopLocalY + metrics.mastTopNormY * drawH;
        const preferredTopY = visualTopY - outerH - 2;
        const mastAnchorY = visualTopY + 5 * L.boatScale;
        const hullAnchorY = by + laneWaterlineOffset - 1 * L.boatScale;

        pendingDriftingTags.push({
          boat,
          tagKey: boat.id,
          lane: boat.lane,
          bx,
          by,
          drawW,
          drawH,
          mastTopY: visualTopY,
          anchorY: mastAnchorY,
          hullAnchorY,
          preferredTopY,
          innerHeight: typo.innerHeight,
          borderWidth,
          mode,
          tagText,
          beforeText,
          afterText,
          separatorText,
          fontPx: typo.fontPx,
          arrowFontPx: typo.arrowFontPx,
          compactText,
          compactFontPx: compactTypo.fontPx,
          canSave: rescueGlowFlag,
          previewRescue: false,
          previewPartial,
          isFogInsufficient: false,
          settlePulseKey: boat.uid,
          absorbedByFog,
          isInspected,
        });
        }
      } else if (boat.status === 'RESCUED' && boat.alpha > 0.15) {
        const rescuedLabel = UI_TEXT[curLang].rescuedCanvas;
        const fontPx = Math.max(10, L.tagFontPx - 1);
        const pillH = Math.max(19, L.tagH - 2);
        ctx.font = `900 ${fontPx}px "Zen Maru Gothic", sans-serif`;
        const textW = ctx.measureText(rescuedLabel).width;
        const tagW = Math.max(54, textW + 16);
        const visualTopY = by + drawTopLocalY + metrics.mastTopNormY * drawH;
        const tagX = Math.max(
          L.lighthouseW + 4,
          Math.min(L.w - tagW - 4, bx - tagW / 2),
        );
        const tagY = Math.max(4, visualTopY - pillH - 2);

        ctx.save();
        ctx.shadowColor = '#fde047';
        ctx.shadowBlur = 12;
        drawRoundedRect(ctx, tagX, tagY, tagW, pillH, 9);
        ctx.fillStyle = '#d97706';
        ctx.fill();
        ctx.restore();
        ctx.lineWidth = 2;
        ctx.strokeStyle = '#fef08a';
        ctx.stroke();

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#fffbeb';
        ctx.fillText(rescuedLabel, tagX + tagW / 2, tagY + pillH / 2 + 0.5);
      }

      ctx.restore();
    }

    // Solve deterministic per-lane outer-bounds tag layouts, draw leader lines behind tags, then draw tags
    const activeAliveCount =
      s.activeBoats
        .filter((b) => b.status === 'DRIFTING')
        .reduce((sum, b) => sum + getBoatActualCount(b), 0) +
      s.pendingSpawns.reduce((sum, sp) => sum + getBoatActualCount(sp), 0);
    const skyBoatsText = formatBoatsLeft(curLang, activeAliveCount);
    ctx.font = '700 11px "Zen Maru Gothic", system-ui, sans-serif';
    const skyTagBounds = {
      left: L.lighthouseW + 8,
      top: 4,
      right:
        L.lighthouseW +
        10 +
        Math.max(82, Math.ceil(ctx.measureText(skyBoatsText).width) + 20),
      bottom: 29,
    };
    const safeLeft = L.lighthouseW + 6;
    const safeRight = Math.min(L.w - 6, Math.max(L.harborX + 12, L.w - 14));
    const measureCanvasText = (
      txtStr: string,
      fpx: number,
      weight: number,
    ) => {
      ctx.font = `${weight} ${fpx}px "Zen Maru Gothic", system-ui, sans-serif`;
      return ctx.measureText(txtStr).width;
    };

    const nextAllBindings = new Map<string, LaneTagSlotBinding>();
    let lane0LinerTagBounds: SkyTagRect | null = null;
    const lane0PlacedTags: SkyTagRect[] = [];
    for (let lane = 0; lane < NUM_ROWS; lane++) {
      const laneIdx = lane as 0 | 1 | 2;
      const laneTags = pendingDriftingTags.filter((t) => t.lane === laneIdx);
      if (laneTags.length === 0) continue;

      const tagByKey = new Map(laneTags.map((t) => [t.tagKey, t]));
      const inputs: LaneBoatTagInput[] = laneTags.map((t) => ({
        boatId: t.tagKey,
        lane: laneIdx,
        boatCenterX: t.bx,
        boatCenterY: t.by,
        mastTopY: t.mastTopY,
        anchorY: t.anchorY,
        hullAnchorY: t.hullAnchorY,
        isLiner: t.boat.kind === 'liner',
        textMode: t.mode,
        text: t.tagText,
        beforeText: t.beforeText,
        afterText: t.afterText,
        separatorText: t.separatorText,
        line1Text: t.line1Text,
        line2Text: t.line2Text,
        line1FontPx: t.line1FontPx,
        line2FontPx: t.line2FontPx,
        fontPx: t.fontPx,
        arrowFontPx: t.arrowFontPx,
        compactText: t.compactText,
        compactFontPx: t.compactFontPx,
        compactInnerHeight: Math.max(21, Math.min(24, L.tagH - 2)),
        innerHeight: t.innerHeight,
        borderWidth: t.borderWidth,
        preferredTopY: t.preferredTopY,
        grace: t.boat.grace,
        spawnOrder: t.boat.spawnOrder,
      }));

      const laneHalfSpan = Math.max(
        24,
        Math.min(L.rowY[1] - L.rowY[0], L.rowY[2] - L.rowY[1]) * 0.48,
      );
      const laneLinerHullRect: SkyTagRect | null = activeLinerHullBounds
        ? {
            left: activeLinerHullBounds.left,
            right: activeLinerHullBounds.right,
            top: Math.max(
              activeLinerHullBounds.top,
              L.rowY[laneIdx] - laneHalfSpan,
            ),
            bottom: Math.min(
              activeLinerHullBounds.bottom,
              L.rowY[laneIdx] + laneHalfSpan,
            ),
          }
        : null;

      const solved = computeLaneBoatTagLayouts(inputs, {
        lane: laneIdx,
        canvasWidth: L.w,
        canvasHeight: L.h,
        laneY: L.rowY,
        safeLeft,
        safeRight,
        skyTagBounds,
        linerHullRect: laneLinerHullRect,
        minHorizGap: 6,
        minVertGap: 5,
        measureTextWidth: measureCanvasText,
        existingBindings: tagSlotBindingsRef.current,
      });

      for (const [k, v] of solved.nextBindings.entries()) {
        nextAllBindings.set(k, v);
      }

      const orderedLaneTags = solved.layouts
        .map((layout: LaneBoatTagLayout) => ({
          t: tagByKey.get(layout.boatId)!,
          layout,
        }))
        .filter((entry) => Boolean(entry.t));

      // Draw short, thin, subtle leader lines BEHIND the tag borders ONLY when ambiguous
      for (const {t, layout} of orderedLaneTags) {
        if (!layout.needsLeaderLine) continue;
        ctx.save();
        ctx.globalAlpha =
          t.boat.alpha * (t.previewRescue || t.canSave ? 0.85 : 0.76);
        ctx.strokeStyle =
          t.canSave || t.previewRescue
            ? '#fde68a'
            : t.boat.kind === 'fog'
              ? '#cbd5e1'
              : '#e6d2a2';
        ctx.lineWidth = 1.15;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(layout.leaderStartX, layout.leaderStartY);
        ctx.lineTo(layout.anchorX, layout.anchorY);
        ctx.stroke();

        ctx.fillStyle =
          t.canSave || t.previewRescue ? '#fef08a' : '#faf3e0';
        ctx.beginPath();
        ctx.arc(layout.anchorX, layout.anchorY, 2.0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = 0; i < orderedLaneTags.length; i++) {
        const {t, layout} = orderedLaneTags[i];
        const tagX = layout.innerX;
        const tagY = layout.innerY;
        const tagW = layout.innerWidth;
        const pillH = layout.innerHeight;
        const pillR = Math.min(8.5, pillH * 0.34);
        const isTagUrgent =
          t.boat.grace <= 1 || (t.boat.kind === 'fast' && t.boat.grace <= 2);
        const isFogBoat = t.boat.kind === 'fog';
        const settlePulse = t.settlePulseKey
          ? s.tagSettlePulses[t.settlePulseKey]
          : undefined;
        let settleAmt = 0;
        if (settlePulse) {
          const pt = Math.max(
            0,
            Math.min(
              1,
              settlePulse.elapsedMs / Math.max(1, settlePulse.durationMs),
            ),
          );
          settleAmt = Math.sin(pt * Math.PI);
        }
        const isFogAbsorbFlash = Boolean(settlePulse?.isFogAbsorb);
        const tagCenterX =
          tagX + tagW / 2 + (t.isLinerBadge || t.boat.kind === 'liner' ? 1 : 0);
        const tagCenterY = tagY + pillH / 2;

        ctx.save();
        ctx.globalAlpha = t.boat.alpha;
        if (settleAmt > 0.01) {
          const scale = 1 + (isFogAbsorbFlash ? 0.08 : 0.13) * settleAmt;
          ctx.translate(tagCenterX, tagCenterY);
          ctx.scale(scale, scale);
          ctx.translate(-tagCenterX, -tagCenterY);
        }

        const isLinerTag = Boolean(t.isLinerBadge || t.boat.kind === 'liner');
        if (t.canSave) {
          // Focused luminous warm gold rescue glow strictly on boats returning home
          ctx.save();
          ctx.shadowColor = t.isInspected ? '#22d3ee' : '#fde047';
          ctx.shadowBlur = 13 + 6 * settleAmt;
          drawRoundedRect(ctx, tagX, tagY, tagW, pillH, pillR);
          ctx.fillStyle = isLinerTag ? '#b45309' : '#ca8a04';
          ctx.fill();
          ctx.restore();
          ctx.lineWidth = t.isInspected ? 2.6 : 2.1;
          ctx.strokeStyle = t.isInspected ? '#a5f3fc' : '#fef08a';
          ctx.stroke();
        } else {
          if (isFogBoat) {
            ctx.save();
            ctx.strokeStyle = isFogAbsorbFlash
              ? 'rgba(125, 211, 252, 0.92)'
              : 'rgba(148, 163, 184, 0.62)';
            ctx.lineWidth = 1.25;
            ctx.setLineDash([3, 2.5]);
            drawRoundedRect(
              ctx,
              tagX - 2.2,
              tagY - 2.2,
              tagW + 4.4,
              pillH + 4.4,
              pillR + 1.6,
            );
            ctx.stroke();
            ctx.setLineDash([]);
            ctx.restore();
          }

          if (t.isInspected) {
            ctx.save();
            ctx.shadowColor = '#22d3ee';
            ctx.shadowBlur = 11;
            drawRoundedRect(ctx, tagX, tagY, tagW, pillH, pillR);
            ctx.fillStyle = isLinerTag
              ? 'rgba(16, 36, 66, 0.98)'
              : 'rgba(11, 24, 44, 0.98)';
            ctx.fill();
            ctx.restore();
          } else if (settleAmt > 0.05) {
            ctx.save();
            ctx.shadowColor = isFogAbsorbFlash
              ? 'rgba(125, 211, 252, 0.78)'
              : 'rgba(254, 240, 138, 0.65)';
            ctx.shadowBlur = 9 * settleAmt;
            drawRoundedRect(ctx, tagX, tagY, tagW, pillH, pillR);
            ctx.fillStyle = isFogAbsorbFlash
              ? 'rgba(14, 34, 56, 0.97)'
              : isLinerTag
                ? 'rgba(15, 33, 60, 0.97)'
                : 'rgba(11, 24, 44, 0.97)';
            ctx.fill();
            ctx.restore();
          } else {
            drawRoundedRect(ctx, tagX, tagY, tagW, pillH, pillR);
            ctx.fillStyle = isLinerTag
              ? 'rgba(15, 33, 60, 0.97)'
              : 'rgba(11, 24, 44, 0.97)';
            ctx.fill();
          }

          ctx.lineWidth = t.isInspected
            ? 2.6
            : isLinerTag
              ? 1.9
              : settleAmt > 0.15
                ? 1.8
                : isTagUrgent
                  ? 1.8
                  : isFogBoat || t.previewPartial
                    ? 1.5
                    : 1.3;
          ctx.strokeStyle = t.isInspected
            ? '#67e8f9'
            : isFogAbsorbFlash && settleAmt > 0.12
              ? '#7dd3fc'
              : settleAmt > 0.15
                ? '#fef08a'
                : isTagUrgent
                  ? '#ff6b5a'
                  : isLinerTag
                    ? t.isLinerPartialLit
                      ? '#facc15'
                      : '#d4a359'
                    : t.isTwinSideCleared
                      ? '#facc15'
                      : isFogBoat
                        ? '#94a3b8'
                        : t.previewPartial
                          ? '#d6b46c'
                          : '#94a3b8';
          ctx.stroke();

          if (isFogBoat) {
            ctx.beginPath();
            ctx.arc(tagX + tagW - 2.5, tagY + 2.5, 2.6, 0, Math.PI * 2);
            ctx.fillStyle = isFogAbsorbFlash ? '#7dd3fc' : '#cbd5e1';
            ctx.fill();
            ctx.lineWidth = 1;
            ctx.strokeStyle = '#0b182c';
            ctx.stroke();
          }
        }

        // Unified Ocean Liner gold-navy accent bar inside left edge of Ⅰ/Ⅱ/Ⅲ badges
        if (isLinerTag) {
          ctx.save();
          drawRoundedRect(
            ctx,
            tagX + 2.5,
            tagY + 3.5,
            2.4,
            Math.max(6, pillH - 7),
            1.2,
          );
          ctx.fillStyle =
            t.canSave || t.isLinerPartialLit ? '#fef08a' : '#d4a359';
          ctx.fill();
          ctx.restore();
        }

        // Crisp double outer selection rim on sea tag when this boat is selected
        if (t.isInspected) {
          ctx.save();
          drawRoundedRect(
            ctx,
            tagX - 2.2,
            tagY - 2.2,
            tagW + 4.4,
            pillH + 4.4,
            pillR + 1.8,
          );
          ctx.strokeStyle = 'rgba(165, 243, 252, 0.9)';
          ctx.lineWidth = 1.4;
          ctx.stroke();
          ctx.restore();
        }

        ctx.textBaseline = 'middle';
        if (layout.usedCompactLabel) {
          ctx.font = `900 ${layout.displayFontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = t.canSave
            ? '#fffbeb'
            : t.isLinerPartialLit || t.isTwinSideCleared
              ? '#fde047'
              : '#faf3e0';
          ctx.fillText(layout.displayText, tagCenterX, tagCenterY + 0.5);
        } else if (
          t.mode === 'transition' &&
          t.beforeText !== undefined &&
          t.afterText !== undefined
        ) {
          const sepText = t.separatorText ?? '→';
          const arrowPx =
            t.arrowFontPx ?? Math.max(9.5, Math.round(t.fontPx * 0.84));
          ctx.font = `900 ${t.fontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          const beforeW = ctx.measureText(t.beforeText).width;
          const afterW = ctx.measureText(t.afterText).width;
          ctx.font = `800 ${arrowPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          const arrowW = sepText.length > 0 ? ctx.measureText(sepText).width : 0;
          const gap = sepText.length > 0 ? 1.2 : 2.5;
          const totalW =
            sepText.length > 0
              ? beforeW + gap + arrowW + gap + afterW
              : beforeW + gap + afterW;
          let drawX = tagCenterX - totalW / 2;

          ctx.textAlign = 'left';
          ctx.font = `900 ${t.fontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          ctx.fillStyle = '#faf3e0';
          ctx.fillText(t.beforeText, drawX, tagCenterY + 0.5);
          drawX += beforeW + gap;

          if (sepText.length > 0) {
            ctx.font = `800 ${arrowPx}px "Zen Maru Gothic", system-ui, sans-serif`;
            ctx.fillStyle = 'rgba(244, 197, 99, 0.9)';
            ctx.fillText(sepText, drawX, tagCenterY + 0.5);
            drawX += arrowW + gap;
          }

          ctx.font = `900 ${t.fontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          ctx.fillStyle = '#fef08a';
          ctx.fillText(t.afterText, drawX, tagCenterY + 0.5);
        } else if (t.mode === 'multiline') {
          const l1 = t.line1Text ?? t.tagText;
          const l2 = t.line2Text ?? '';
          const f1 = t.line1FontPx ?? t.fontPx;
          const f2 = t.line2FontPx ?? Math.max(9.5, f1 - 1);
          ctx.textAlign = 'center';
          if (l2.length === 0) {
            ctx.font = `900 ${f1}px "Zen Maru Gothic", system-ui, sans-serif`;
            ctx.fillStyle = '#faf3e0';
            ctx.fillText(l1, tagCenterX, tagCenterY + 0.5);
          } else {
            const line1Y = tagY + pillH * 0.31;
            const line2Y = tagY + pillH * 0.72;
            ctx.font = `900 ${f1}px "Zen Maru Gothic", system-ui, sans-serif`;
            ctx.fillStyle = t.convoyRescuingPreview ? '#fde68a' : '#faf3e0';
            ctx.fillText(l1, tagCenterX, line1Y);
            ctx.font = `800 ${f2}px "Zen Maru Gothic", system-ui, sans-serif`;
            ctx.fillStyle = t.previewPartial ? '#fef08a' : '#cbd5e1';
            ctx.fillText(l2, tagCenterX, line2Y);
          }
        } else {
          ctx.font = `900 ${t.fontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
          ctx.textAlign = 'center';
          ctx.fillStyle = t.canSave
            ? '#fffbeb'
            : t.isLinerPartialLit || t.isTwinSideCleared
              ? '#fde047'
              : isFogAbsorbFlash && settleAmt > 0.2
                ? '#e0f2fe'
                : settleAmt > 0.25
                  ? '#fffbeb'
                  : '#faf3e0';
          ctx.fillText(t.tagText, tagCenterX, tagCenterY + 0.5);
        }
        ctx.restore();

        if (laneIdx === 0) {
          const rBox: SkyTagRect = {
            left: layout.outerLeft,
            top: layout.outerTop,
            right: layout.outerRight,
            bottom: layout.outerBottom,
          };
          lane0PlacedTags.push(rBox);
          if (t.boat.kind === 'liner') {
            lane0LinerTagBounds = rBox;
          }
        }

        if (canEdit && s.turnPhase !== 'SPINNING') {
          if (t.boat.kind === 'liner' || t.boat.kind === 'twin') {
            const tapLane = t.lane;
            newHitRegions.push({
              id: `boat_${t.boat.uid}_tag_${t.lane}`,
              rect: {
                x: layout.outerLeft - 3,
                y: layout.outerTop - 3,
                w: layout.width + 6,
                h: layout.height + 6,
              },
              onTap: () => inspectBoat(t.boat.uid, tapLane),
            });
          } else {
            const prevMidX =
              i > 0
                ? (orderedLaneTags[i - 1].t.bx + t.bx) / 2
                : L.lighthouseW;
            const nextMidX =
              i < orderedLaneTags.length - 1
                ? (t.bx + orderedLaneTags[i + 1].t.bx) / 2
                : L.w;
            const hitTop = Math.min(layout.outerTop - 3, t.by - t.drawH * 0.5);
            const hitBottom = Math.max(
              layout.outerBottom + 3,
              t.by + laneWaterlineOffset + 10,
            );
            const hitLeft = Math.max(
              prevMidX,
              Math.min(t.bx - t.drawW / 2 - 4, layout.outerLeft - 3),
            );
            const hitRight = Math.min(
              nextMidX,
              Math.max(t.bx + t.drawW / 2 + 4, layout.outerRight + 3),
            );
            newHitRegions.push({
              id: `boat_${t.boat.uid}`,
              rect: {
                x: hitLeft,
                y: hitTop,
                w: Math.max(24, hitRight - hitLeft),
                h: hitBottom - hitTop,
              },
              onTap: () => inspectBoat(t.boat.uid, t.lane),
            });
          }
        }
      }

      if (canEdit && s.turnPhase !== 'SPINNING') {
        for (const {t, layout} of orderedLaneTags) {
          if (t.boat.kind === 'liner' || t.boat.kind === 'twin') continue;
          const tapLane = t.lane;
          newHitRegions.push({
            id: `boat_tag_${t.boat.uid}`,
            rect: {
              x: layout.outerLeft - 2,
              y: layout.outerTop - 2,
              w: layout.width + 4,
              h: layout.height + 4,
            },
            onTap: () => inspectBoat(t.boat.uid, tapLane),
          });
        }
      }
    }
    tagSlotBindingsRef.current = nextAllBindings;

    // Ocean Liner Ready-for-Rescue / Rescued Crown Pill (strictly above all boats & lane hulls)
    if (pendingLinerCrownPill) {
      const cp = pendingLinerCrownPill;
      ctx.save();
      ctx.globalAlpha = cp.alpha;
      ctx.save();
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 12;
      drawRoundedRect(ctx, cp.tagX, cp.tagY, cp.tagW, cp.pillH, 9);
      ctx.fillStyle = '#ca8a04';
      ctx.fill();
      ctx.restore();
      ctx.lineWidth = 2;
      ctx.strokeStyle = '#fef08a';
      ctx.stroke();
      ctx.font = `900 ${cp.fontPx}px "Zen Maru Gothic", sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = '#fffbeb';
      ctx.fillText(cp.label, cp.tagX + cp.tagW / 2, cp.tagY + cp.pillH / 2 + 0.5);
      ctx.restore();
    }

    // Ocean Liner Turn-Deadline Badge: distinct warm amber-bordered clock pill placed above the Liner's bow/bridge
    if (pendingLinerTurnsPill) {
      const lp = pendingLinerTurnsPill;
      const turnsText = formatOceanLinerTurnsLeft(
        curLang,
        lp.linerTurnsLeft,
        lp.linerUrgent,
      );
      const turnsFontPx = Math.max(9.5, Math.min(11.5, L.tagFontPx - 5));
      const turnsPillH = Math.max(17, Math.min(20, L.tagH - 6));
      const clockR = 4.4;
      const clockSpace = clockR * 2 + 4;
      ctx.save();
      ctx.globalAlpha = lp.alpha;
      ctx.font = `900 ${turnsFontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
      const turnsTextW = ctx.measureText(turnsText).width;
      const turnsTagW = Math.max(
        64,
        Math.min(144, Math.ceil(turnsTextW + clockSpace + 14)),
      );

      const avoidTopRects: SkyTagRect[] = [
        skyTagBounds,
        ...lane0PlacedTags,
        ...(lp.crownRect ? [lp.crownRect] : []),
      ];
      const preferredAboveY = lane0LinerTagBounds
        ? Math.max(3, lane0LinerTagBounds.top - turnsPillH - 3)
        : Math.max(3, lp.drawTopY + 1);
      const candPositions: Array<{x: number; y: number}> = [
        {x: lp.bx - turnsTagW / 2, y: preferredAboveY},
        {x: lp.bx - lp.drawW * 0.48 - turnsTagW * 0.5, y: Math.max(3, lp.drawTopY + 1)},
        {x: lp.bx + lp.drawW * 0.48 - turnsTagW * 0.5, y: Math.max(3, lp.drawTopY + 1)},
        {
          x: lane0LinerTagBounds
            ? lane0LinerTagBounds.left - turnsTagW - 5
            : lp.bx - turnsTagW - 6,
          y: Math.max(3, preferredAboveY),
        },
        {
          x: lane0LinerTagBounds
            ? lane0LinerTagBounds.right + 5
            : lp.bx + 6,
          y: Math.max(3, preferredAboveY),
        },
      ];

      let turnsTagX = Math.max(
        L.lighthouseW + 4,
        Math.min(L.w - turnsTagW - 4, lp.bx - turnsTagW / 2),
      );
      let turnsTagY = Math.max(3, preferredAboveY);
      let bestOverlap = Infinity;

      for (const c of candPositions) {
        const cx = Math.max(
          L.lighthouseW + 4,
          Math.min(L.w - turnsTagW - 4, c.x),
        );
        const cy = Math.max(3, Math.min(L.h - turnsPillH - 3, c.y));
        let ov = 0;
        for (const r of avoidTopRects) {
          const ox =
            Math.min(cx + turnsTagW + 3, r.right) - Math.max(cx, r.left - 3);
          const oy =
            Math.min(cy + turnsPillH + 2, r.bottom) - Math.max(cy, r.top - 2);
          if (ox > 0 && oy > 0) ov += ox * oy;
        }
        if (ov < bestOverlap) {
          bestOverlap = ov;
          turnsTagX = cx;
          turnsTagY = cy;
          if (ov === 0) break;
        }
      }

      drawRoundedRect(ctx, turnsTagX, turnsTagY, turnsTagW, turnsPillH, 9);
      ctx.fillStyle = lp.linerUrgent
        ? 'rgba(127, 29, 29, 0.96)'
        : 'rgba(42, 24, 8, 0.96)';
      ctx.fill();
      ctx.lineWidth = lp.linerUrgent ? 2.0 : 1.75;
      ctx.strokeStyle = lp.linerUrgent ? '#ff6b5a' : '#f59e0b';
      ctx.stroke();

      // Mini clock icon on left side so this pill NEVER reads like a 4th light-requirement tag
      const clockCx = turnsTagX + 6 + clockR;
      const clockCy = turnsTagY + turnsPillH / 2;
      ctx.strokeStyle = lp.linerUrgent ? '#fecaca' : '#fcd34d';
      ctx.lineWidth = 1.25;
      ctx.beginPath();
      ctx.arc(clockCx, clockCy, Math.max(0, clockR), 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(clockCx, clockCy);
      ctx.lineTo(clockCx, clockCy - clockR * 0.58);
      ctx.moveTo(clockCx, clockCy);
      ctx.lineTo(clockCx + clockR * 0.48, clockCy + clockR * 0.25);
      ctx.stroke();

      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = lp.linerUrgent ? '#fecaca' : '#fef3c7';
      ctx.fillText(
        turnsText,
        clockCx + clockR + 3.5,
        turnsTagY + turnsPillH / 2 + 0.5,
      );
      ctx.restore();

      if (canEdit && s.turnPhase !== 'SPINNING') {
        newHitRegions.push({
          id: `boat_${lp.uid}_turns`,
          rect: {
            x: turnsTagX - 4,
            y: turnsTagY - 4,
            w: turnsTagW + 8,
            h: turnsPillH + 8,
          },
          onTap: () => inspectBoat(lp.uid),
        });
      }
    }

    // 5. Particles
    for (const p of s.particles) {
      const a = Math.max(0, p.life / p.maxLife);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = a;
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0, p.size * a), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // 5.5 Per-Lane Surplus Light ★+N Floating Pops at the Far Right End of the Lane
    for (const pop of s.surplusPops) {
      const t = Math.max(
        0,
        Math.min(1, pop.elapsedMs / Math.max(1, pop.durationMs)),
      );
      const popAlpha =
        t < 0.12
          ? t / 0.12
          : t > 0.65
            ? Math.max(0, 1 - (t - 0.65) / 0.35)
            : 1;
      if (popAlpha <= 0.01) continue;
      const popScale =
        t < 0.14
          ? 0.8 + 0.28 * (t / 0.14)
          : t < 0.28
            ? 1.08 - 0.08 * ((t - 0.14) / 0.14)
            : 1;
      const driftY = 15 * (1 - Math.pow(1 - t, 2));
      const popFontPx = Math.max(12, Math.min(16, L.tagFontPx - 4));
      const starText = '★';
      const valText = `+${pop.amount}`;

      ctx.save();
      ctx.globalAlpha = popAlpha;
      ctx.font = `900 ${popFontPx}px "Zen Maru Gothic", system-ui, sans-serif`;
      const starW = ctx.measureText(starText).width;
      const valW = ctx.measureText(valText).width;
      const sw = Math.ceil(starW + valW + 14);
      const sh = Math.max(20, Math.min(25, popFontPx + 7));
      const sx = Math.min(
        L.w - sw - 6,
        Math.max(L.lighthouseW + 12, L.harborX - sw * 0.72),
      );
      const sy = Math.max(
        6,
        L.rowY[pop.lane] - sh * 0.5 - 14 * L.boatScale - driftY,
      );
      const cx = sx + sw / 2;
      const cy = sy + sh / 2;

      ctx.translate(cx, cy);
      ctx.scale(popScale, popScale);
      ctx.translate(-cx, -cy);

      ctx.save();
      ctx.shadowColor = 'rgba(253, 224, 71, 0.72)';
      ctx.shadowBlur = 10;
      drawRoundedRect(ctx, sx, sy, sw, sh, sh * 0.44);
      ctx.fillStyle = 'rgba(26, 22, 12, 0.94)';
      ctx.fill();
      ctx.restore();

      ctx.lineWidth = 1.6;
      ctx.strokeStyle = '#fde047';
      ctx.stroke();

      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      const startTextX = cx - (starW + valW + 1) / 2;
      ctx.fillStyle = '#fde047';
      ctx.fillText(starText, startTextX, cy + 0.5);
      ctx.fillStyle = '#fffbeb';
      ctx.fillText(valText, startTextX + starW + 1, cy + 0.5);
      ctx.restore();
    }

    // Notifications are routed into the Night operation guide bar (zero floating sea overlays)
    s.hitRegions = newHitRegions;
    ctx.restore();
  };

  // --- Ref-Cached Game Loop ---
  const updateRef = useRef(update);
  const drawRef = useRef(draw);
  updateRef.current = update;
  drawRef.current = draw;

  useEffect(() => {
    let raf = 0;
    const loop = (time: number) => {
      if (inputRef.current) {
        const cancelPressed = inputRef.current.actions.cancel;
        if (cancelPressed && !lastCancelRef.current) {
          const currentStatus = gameStateRef.current.status;
          if (isHowToPlayOpenRef.current) {
            setIsHowToPlayOpen(false);
          } else if (pendingSailConfirmOpenRef.current) {
            setPendingSailConfirmOpenUI(false);
          } else if (expandedPartDetailRef.current !== null) {
            setExpandedPartDetailUI(null);
          } else if (breakdownReelColRef.current !== null) {
            setBreakdownReelColUI(null);
          } else if (isGameMenuOpenRef.current) {
            setIsGameMenuOpen(false);
          } else if (currentStatus === 'PLAYING') {
            setIsGameMenuOpen(true);
          } else if (currentStatus === 'START') {
            exitChat({}).catch(() => {});
          } else if (
            ['GAME_OVER', 'VICTORY', 'LEVEL_COMPLETE'].includes(currentStatus)
          ) {
            setGameState((prev) => ({...prev, status: 'START'}));
          }
        }
        lastCancelRef.current = cancelPressed;
      }

      stepperRef.current?.(time, (dt) => updateRef.current(dt));
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) drawRef.current(ctx);

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [exitChat, inputRef]);

  const isMusicPlaying =
    !['START', 'GAME_OVER', 'VICTORY'].includes(gameState.status) &&
    !isGameMenuOpen;
  const activeBgmUrl =
    turnPhaseUI === 'WORKSHOP' ? BGM_DAWN_URL : BGM_NIGHT_URL;
  const nightTrans = getNightTranslation(lang, gameState.level);
  const lockedCountUI = lockedReelsUI.filter(Boolean).length;
  const pendingCostUI =
    turnPhaseUI === 'READY_TO_SPIN'
      ? lockedCountUI
      : turnPhaseUI === 'ADJUSTING'
        ? pendingNudgeCostUI
        : 0;
  const txt = UI_TEXT[lang];
  const partTrans = PART_TRANSLATIONS[lang];

  const canLockNow = turnPhaseUI === 'READY_TO_SPIN';

  const isIlluminating = turnPhaseUI === 'ILLUMINATING';
  const activeShineOptics =
    isIlluminating && simRef.current.shineAnim
      ? simRef.current.shineAnim.optics
      : solutionUI;
  const shinePhases = computeShinePhaseIntensities(
    isIlluminating && shineProgressUI >= 0,
    shineProgressUI,
    activeShineOptics.laneOutputs,
  );
  const pilotGlowActive =
    isIlluminating && shineProgressUI >= 0 && shineProgressUI <= 0.22;
  const activeNozzles: [boolean, boolean, boolean] = [
    shinePhases.lensGlow[0] > 0.12,
    shinePhases.lensGlow[1] > 0.12,
    shinePhases.lensGlow[2] > 0.12,
  ];
  const showKeyboardHints = !showTouchControls && !isMobile;

  // Non-blocking floating per-lane ordered allocation & Ocean Liner detail panel inside the Sea container.
  // Leaves all reel ▲▼ buttons below visible & interactive so nudging updates every row in real time!
  const renderSeaInspectionPopover = () => {
    if (
      gameState.status !== 'PLAYING' ||
      turnPhaseUI === 'WORKSHOP' ||
      turnPhaseUI === 'SPINNING' ||
      (!inspectedBoatInfoUI && inspectedLaneUI === null)
    ) {
      return null;
    }

    const b = inspectedBoatInfoUI;
    const focusLane: LaneIndex =
      inspectedLaneUI ?? (b ? (b.kind === 'liner' ? 1 : b.lane) : 0);
    const laneSteps = allocationUI.laneOrder[focusLane] ?? [];
    const laneOut = solutionUI.laneOutputs[focusLane] ?? 0;
    const laneSurplus = allocationUI.laneSurplus[focusLane] ?? 0;
    const headerLabel = formatLanePanelHeader(lang, focusLane, laneOut);
    const isLinerSelected = Boolean(b && b.kind === 'liner' && b.laneRemaining);
    const linerTurns =
      b && b.kind === 'liner' ? getOceanLinerTurnsLeft(b.grace) : null;
    const dockPositionClass =
      focusLane === 2 && !isLinerSelected ? 'top-1.5' : 'bottom-1.5';

    return (
      <div
        data-testid="boat-lane-detail-popover"
        data-focus-lane={focusLane}
        onPointerDown={(e) => e.stopPropagation()}
        className={`absolute inset-x-1.5 ${dockPositionClass} z-[15] max-h-[calc(100%-8px)] overflow-hidden rounded-xl bg-[#071326]/97 border-2 border-amber-300/85 shadow-[0_8px_24px_rgba(0,0,0,0.82)] flex flex-col`}>
        {/* Pinned Header: Lane Switcher Tabs (Ⅰ / Ⅱ / Ⅲ) + Exact Output Readout + Close Button */}
        <div className="shrink-0 px-2.5 pt-2 pb-1.5 border-b border-amber-400/30 flex items-center justify-between gap-1.5 min-w-0 bg-[#0a1a33]/95">
          <div className="flex flex-wrap items-center gap-1.5 min-w-0">
            <div
              role="tablist"
              aria-label={txt.laneDetailsBtn}
              className="inline-flex items-center gap-0.5 rounded-lg bg-[#050d1b] p-0.5 border border-amber-500/40 shrink-0">
              {([0, 1, 2] as const).map((lIdx) => {
                const isActive = focusLane === lIdx;
                const boatCount = allocationUI.laneOrder[lIdx]?.length ?? 0;
                return (
                  <button
                    key={lIdx}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-testid={`lane-detail-tab-${lIdx}`}
                    onClick={() => selectLaneTab(lIdx)}
                    className={`min-w-[28px] h-[24px] px-1.5 rounded-md font-sans text-[11px] font-black leading-none flex items-center justify-center gap-0.5 transition-colors ${
                      isActive
                        ? 'bg-amber-400 text-slate-950 shadow-sm'
                        : 'text-amber-100/85 hover:bg-slate-800/90'
                    }`}>
                    <span>{LANE_SYMBOLS[lIdx]}</span>
                    {boatCount > 0 && (
                      <span
                        className={`text-[9px] font-bold ${
                          isActive ? 'text-slate-900' : 'text-amber-300/80'
                        }`}>
                        {boatCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
            <span
              data-testid="lane-detail-header"
              className="font-sans text-[12px] sm:text-[13px] font-black text-amber-200 tabular-nums whitespace-nowrap">
              {headerLabel}
            </span>
          </div>
          <button
            type="button"
            data-testid="inspection-detail-close"
            aria-label={txt.close}
            onClick={clearInspection}
            className="w-7 h-7 shrink-0 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-500 text-amber-100 flex items-center justify-center transition-colors">
            <X size={14} />
          </button>
        </div>

        {/* Scrollable Body (overflow-y-auto, zero truncation, scrolls cleanly to the very last row) */}
        <div
          data-testid="lane-detail-scroll-body"
          className="flex-1 min-h-0 overflow-y-auto touch-pan-y overscroll-contain px-2.5 py-2 flex flex-col gap-1.5">
          {/* Dedicated 3-Lane Ocean Liner Summary Card when Ocean Liner is selected */}
          {isLinerSelected && b && b.laneRemaining && (
            <div
              data-testid="ocean-liner-summary-card"
              className="rounded-lg bg-[#0d2240]/95 border border-amber-400/75 px-2.5 py-1.5 flex flex-col gap-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5 min-w-0">
                <span className="font-sans text-[11.5px] sm:text-xs font-black text-amber-200 whitespace-normal">
                  {getListBoatName('liner', lang)}
                </span>
                {b.canSave ? (
                  <span
                    data-testid="liner-all-clear-badge"
                    className="px-1.5 py-0.5 rounded bg-amber-400 text-slate-950 font-sans text-[10px] font-black leading-none whitespace-nowrap">
                    {txt.linerAllClearBadge}
                  </span>
                ) : (
                  linerTurns !== null && (
                    <span
                      data-testid="liner-turns-badge"
                      className={`px-1.5 py-0.5 rounded font-sans text-[10px] font-black leading-none border whitespace-nowrap ${
                        linerTurns <= 2
                          ? 'bg-rose-950 border-rose-400 text-rose-200'
                          : 'bg-amber-950 border-amber-400 text-amber-100'
                      }`}>
                      {formatOceanLinerTurnsLeft(
                        lang,
                        linerTurns,
                        linerTurns <= 2,
                      )}
                    </span>
                  )
                )}
              </div>
              <div className="flex flex-col gap-0.5">
                {([0, 1, 2] as const).map((lIdx) => {
                  const remBefore = b.laneRemaining?.[lIdx] ?? 0;
                  const remAfter =
                    b.laneRemainingAfter?.[lIdx] ?? remBefore;
                  const isCleared = remAfter === 0;
                  const isFocusedLane = focusLane === lIdx;
                  return (
                    <button
                      key={lIdx}
                      type="button"
                      data-testid={`liner-summary-lane-${lIdx}`}
                      onClick={() => selectLaneTab(lIdx)}
                      className={`w-full text-left px-2 py-0.5 rounded font-sans text-[11px] sm:text-xs tabular-nums leading-snug whitespace-normal break-words transition-colors ${
                        isFocusedLane
                          ? 'bg-amber-400/20 border border-amber-300/75 text-amber-100 font-extrabold'
                          : isCleared
                            ? 'bg-slate-900/60 border border-emerald-500/35 text-amber-200 font-bold'
                            : 'bg-slate-900/50 border border-slate-700/60 text-slate-100 font-semibold'
                      }`}>
                      {formatLinerSummaryLaneRow(
                        lang,
                        lIdx,
                        remBefore,
                        remAfter,
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Ordered 1-Row-Per-Boat Allocation List (exact front-to-back order, including 0-light & fog_absorbed) */}
          <div
            data-testid="lane-allocation-order"
            aria-label={formatLaneAllocationOrderLine(
              lang,
              focusLane,
              laneOut,
              laneSteps,
            )}
            className="w-full flex flex-col gap-1 font-sans">
            {laneSteps.length === 0 ? (
              <div className="rounded-lg bg-slate-900/80 border border-slate-700/75 px-2.5 py-1.5 text-[11.5px] sm:text-xs text-slate-200 font-bold whitespace-normal break-words">
                {lang === 'ja'
                  ? `${txt.noBoatsInLane}（${txt.laneSurplusLabel} → ★+${laneOut}）`
                  : `${txt.noBoatsInLane} (${txt.laneSurplusLabel} → ★+${laneOut})`}
              </div>
            ) : (
              <>
                {laneSteps.map((step, idx) => {
                  const isSelected = Boolean(b && step.uid === b.uid);
                  const rowText = formatLaneAllocationStepRow(lang, step);
                  const statusClass = isSelected
                    ? 'bg-cyan-950/90 border-cyan-300 text-white font-extrabold ring-1 ring-cyan-300/80 shadow-[0_0_10px_rgba(34,211,238,0.32)]'
                    : step.status === 'rescued'
                      ? 'bg-amber-950/75 border-amber-400/75 text-amber-100 font-bold'
                      : step.status === 'lane_cleared' ||
                          step.status === 'already_clear'
                        ? 'bg-amber-950/45 border-amber-400/45 text-amber-100 font-bold'
                        : step.status === 'fog_absorbed'
                          ? 'bg-cyan-950/55 border-cyan-500/55 text-cyan-100 font-bold'
                          : step.status === 'no_light'
                            ? 'bg-slate-900/85 border-slate-700/80 text-slate-300 font-semibold'
                            : 'bg-slate-800/85 border-amber-500/35 text-amber-50 font-bold';
                  return (
                    <button
                      key={`${step.uid}_${idx}`}
                      type="button"
                      data-testid={`lane-alloc-step-${idx}`}
                      data-boat-uid={step.uid}
                      data-alloc-status={step.status}
                      data-selected={isSelected ? 'true' : 'false'}
                      onClick={() => selectBoatFromList(step.uid, focusLane)}
                      className={`w-full text-left px-2 py-1.5 rounded-lg border text-[11.5px] sm:text-xs leading-snug tabular-nums whitespace-normal break-words transition-colors ${statusClass}`}>
                      {rowText}
                    </button>
                  );
                })}
                {laneSurplus > 0 && (
                  <div
                    data-testid="lane-alloc-surplus"
                    className="px-2 py-1 rounded-lg bg-amber-950/50 border border-amber-400/40 text-amber-200 text-[11px] font-bold tabular-nums whitespace-normal break-words">
                    {`${txt.laneSurplusLabel} → ★+${laneSurplus}`}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    );
  };

  // Compute live board guidance & suggested nudge (fits strictly inside fixed-height guidance slot)
  const renderGuidanceContent = () => {
    const textScale = isShortLandscape
      ? 'text-[10px] leading-[13px]'
      : 'text-[11px] sm:text-xs leading-[16px]';
    const canOpenLaneDetails =
      gameState.status === 'PLAYING' &&
      turnPhaseUI !== 'WORKSHOP' &&
      turnPhaseUI !== 'SPINNING';
    const isLanePanelOpen =
      inspectedBoatInfoUI !== null || inspectedLaneUI !== null;

    if (isLanePanelOpen) {
      const b = inspectedBoatInfoUI;
      const focusLane: LaneIndex =
        inspectedLaneUI ?? (b ? (b.kind === 'liner' ? 1 : b.lane) : 0);
      const laneOut = solutionUI.laneOutputs[focusLane] ?? 0;
      const summaryLabel =
        lang === 'ja'
          ? `${formatLanePanelHeader(lang, focusLane, laneOut)}（▲▼で即時更新）`
          : `${formatLanePanelHeader(lang, focusLane, laneOut)} (nudges update live)`;
      return (
        <div className="flex items-center justify-between gap-1.5 w-full h-full min-w-0 overflow-hidden">
          <div
            className={`flex items-center gap-1.5 min-w-0 flex-1 font-bold ${textScale}`}>
            {b && (
              <span
                className={`px-1 py-[1px] rounded text-[9.5px] font-black leading-none shrink-0 ${
                  b.canSave
                    ? 'bg-amber-400 text-slate-950'
                    : b.grace <= 1
                      ? 'bg-rose-600 text-white'
                      : 'bg-cyan-600 text-white'
                }`}>
                {getBoatName(b.id, lang, b.fallbackName)}
              </span>
            )}
            <span className="text-amber-200 min-w-0 leading-tight line-clamp-2 whitespace-normal">
              {summaryLabel}
            </span>
          </div>
          <button
            type="button"
            data-testid="open-lane-details-btn"
            onClick={clearInspection}
            className="shrink-0 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-500 text-[10px] text-slate-100 font-bold whitespace-nowrap">
            {txt.close}
          </button>
        </div>
      );
    }

    if (inspectedMainCellUI) {
      const pStyle = OPTICAL_PARTS[inspectedMainCellUI.partId];
      const compactLine = formatCompactPartLine(
        lang,
        inspectedMainCellUI.partId,
        inspectedMainCellUI.emberValue,
      );
      return (
        <div className="flex items-center justify-between gap-1.5 w-full h-full min-w-0 overflow-hidden">
          <div className={`min-w-0 flex-1 line-clamp-2 ${textScale}`}>
            {inspectedMainCellUI.hasSeagull && (
              <span className="font-black text-cyan-200 mr-1.5">
                {getSeagullRuleText(lang)}
              </span>
            )}
            <span
              className="font-bold"
              style={{color: pStyle.textColor}}>
              {compactLine}
            </span>
          </div>
          <button
            type="button"
            onClick={clearInspection}
            className="shrink-0 px-2 py-1 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-600 text-[10px] text-slate-200 font-bold whitespace-nowrap">
            {txt.back}
          </button>
        </div>
      );
    }

    const renderLaneDetailsTrigger = () =>
      canOpenLaneDetails ? (
        <button
          type="button"
          data-testid="open-lane-details-btn"
          onClick={openLaneDetailsFromGuide}
          className="shrink-0 px-2 py-1 rounded-lg bg-[#162945] hover:bg-[#1e385e] active:scale-[0.97] border border-amber-400/60 text-amber-100 font-sans text-[10px] sm:text-[11px] font-extrabold leading-none whitespace-nowrap shadow-sm transition-colors">
          {txt.laneDetailsBtn}
        </button>
      ) : null;

    if (nightNoticeUI && turnPhaseUI !== 'SPINNING') {
      const titleText = nightNoticeUI.getText(lang);
      const subText = nightNoticeUI.getSubtext?.(lang);
      const titleColor =
        nightNoticeUI.tone === 'rose'
          ? 'text-rose-200'
          : nightNoticeUI.tone === 'cyan'
            ? 'text-cyan-200'
            : 'text-amber-200';
      return (
        <div className="flex items-center justify-between gap-1.5 w-full h-full min-w-0 overflow-hidden">
          <div
            data-testid="night-guide-notice"
            className={`flex flex-col justify-center gap-[1px] flex-1 min-w-0 overflow-hidden ${textScale}`}>
            <div className="flex items-center gap-1.5 min-w-0">
              {fourthReelNoticeUI && (
                <span
                  data-testid="fourth-reel-notice"
                  className="px-1.5 py-[1px] rounded bg-amber-400 text-slate-950 font-sans text-[9px] leading-none font-black whitespace-nowrap shrink-0">
                  {lang === 'ja' ? '第4リール追加' : '4th Reel Added'}
                </span>
              )}
              <span className={`font-extrabold leading-tight truncate ${titleColor}`}>
                {titleText}
              </span>
            </div>
            {subText && (
              <p className="text-slate-200/95 font-medium truncate">
                {subText}
              </p>
            )}
          </div>
          {renderLaneDetailsTrigger()}
        </div>
      );
    }

    let msg: string = txt.hintReadyToSpin;
    if (turnPhaseUI === 'READY_TO_SPIN') {
      msg = txt.hintReadyToSpin;
    } else if (turnPhaseUI === 'ADJUSTING') {
      const s = simRef.current;
      const drifting = s.activeBoats.filter((b) => b.status === 'DRIFTING');
      const curAlloc = allocateLightToBoats(drifting, solutionUI.laneOutputs);
      const curGroups = curAlloc.rescuedGroups;
      const curBoatsCount = curAlloc.actualRescuedBoats;
      let bestNudge: {
        col: number;
        dir: 'up' | 'down';
        lane: number;
        light: number;
        rescuesCount: number;
      } | null = null;

      if (curBoatsCount === 0) {
        // Evaluate valid 1-slot nudges within +/-3 and available springs (accounting for active mirror flips)
        const stoppedForHint = reelsUI.map((ring, c) =>
          wrapSlot((positionsUI[c] ?? 0) - (nudgeOffsetsUI[c] ?? 0), ring.length),
        );
        for (let col = 0; col < reelsUI.length; col++) {
          for (const dirNum of [1, -1] as const) {
            const nudgeTry = canNudgeColWithFlips({
              reels: reelsUI,
              stoppedIndices: stoppedForHint,
              nudgeOffsets: nudgeOffsetsUI,
              flippedSlotIds: flippedMirrorSlotIdsUI,
              col,
              dir: dirNum,
              springs: springsUI,
            });
            if (!nudgeTry.allowed) continue;

            const testSol = solveOptics(
              reelsUI,
              nudgeTry.nextPositions,
              wickLevelUI,
              nudgeTry.remainingFlippedSlotIds,
            );
            const testAlloc = allocateLightToBoats(
              drifting,
              testSol.laneOutputs,
            );
            const testRescues = testAlloc.actualRescuedBoats;
            if (
              testRescues > curBoatsCount &&
              (!bestNudge || testRescues > bestNudge.rescuesCount)
            ) {
              let focusLane = 1;
              for (const b of drifting) {
                const beforeCount =
                  curAlloc.byBoat[b.uid]?.convoyRescuedCount ??
                  (curAlloc.byBoat[b.uid]?.willRescue ? 1 : 0);
                const afterCount =
                  testAlloc.byBoat[b.uid]?.convoyRescuedCount ??
                  (testAlloc.byBoat[b.uid]?.willRescue ? 1 : 0);
                if (afterCount > beforeCount) {
                  focusLane = b.lane;
                  break;
                }
              }
              bestNudge = {
                col: col + 1,
                dir: dirNum > 0 ? 'up' : 'down',
                lane: focusLane,
                light: testSol.laneOutputs[focusLane],
                rescuesCount: testRescues,
              };
            }
          }
        }
      }

      msg = formatDynamicAdjustHint(lang, {
        actualRescuedBoats: curBoatsCount,
        rescuedGroups: curGroups,
        suggestedNudge: bestNudge,
      });
    } else if (turnPhaseUI === 'SPINNING') {
      msg = txt.hintSpinning;
    } else if (turnPhaseUI === 'ILLUMINATING') {
      msg = txt.hintIlluminating;
    }

    return (
      <div className="flex items-center justify-between gap-1.5 w-full h-full min-w-0 overflow-hidden">
        <p
          data-testid="night-guide-message"
          onClick={canOpenLaneDetails ? openLaneDetailsFromGuide : undefined}
          className={`flex-1 min-w-0 text-amber-100/90 font-bold line-clamp-2 ${textScale} ${
            canOpenLaneDetails ? 'cursor-pointer' : ''
          }`}>
          {msg}
        </p>
        {renderLaneDetailsTrigger()}
      </div>
    );
  };

  // --- Shared Control Machine Panel ---
  const renderReelMachinePanel = () => {
    const isAdjusting = turnPhaseUI === 'ADJUSTING';
    const isSpinning = turnPhaseUI === 'SPINNING';
    const numCols = reelsUI.length;
    const maxLocks = Math.max(1, numCols - 1);
    const colIndices = Array.from({length: numCols}, (_, i) => i);
    const stoppedIndicesForUI = reelsUI.map((ring, c) =>
      wrapSlot((positionsUI[c] ?? 0) - (nudgeOffsetsUI[c] ?? 0), ring.length),
    );
    const flippedSlotSetUI = new Set(flippedMirrorSlotIdsUI);
    const isFourCols = numCols >= 4;
    const gridColsClass = isFourCols
      ? 'grid-cols-[8%_19.5%_19.5%_19.5%_19.5%_14%]'
      : 'grid-cols-[10%_25%_25%_25%_15%]';
    const peekHideClass = isFourCols
      ? 'hidden min-[430px]:inline-flex'
      : 'hidden min-[370px]:inline-flex';

    const stage1Fade =
      !isIlluminating || shineProgressUI < 0
        ? 0
        : shineProgressUI <= 0.46
          ? 1
          : Math.max(0, 1 - (shineProgressUI - 0.46) / 0.28);

    return (
      <div
        ref={reelPanelRef}
        className={`w-full h-full min-h-0 overflow-hidden bg-[#0b1526]/95 shadow-[inset_0_0_20px_rgba(200,155,79,0.16)] flex flex-col justify-between ${
          isPortrait ? 'rounded-2xl border-2 border-[#c89b4f]' : ''
        } ${
          isShortLandscape
            ? 'px-1.5 sm:px-2 py-1 gap-0.5'
            : isFourCols
              ? 'px-1.5 sm:px-2.5 py-1.5 gap-1'
              : 'px-2 sm:px-3 py-1.5 gap-1'
        }`}>
        {/* Top Per-Column Shift Up (▲) Row — Strictly Fixed Height Across All Phases */}
        <div
          className={`grid ${gridColsClass} items-center shrink-0 ${
            isShortLandscape ? 'h-[26px]' : 'h-[30px] sm:h-[34px]'
          }`}>
          <div />
          {colIndices.map((col) => {
            const offset = nudgeOffsetsUI[col] ?? 0;
            const canUp =
              isAdjusting &&
              canNudgeColWithFlips({
                reels: reelsUI,
                stoppedIndices: stoppedIndicesForUI,
                nudgeOffsets: nudgeOffsetsUI,
                flippedSlotIds: flippedSlotSetUI,
                col,
                dir: 1,
                springs: springsUI,
              }).allowed;
            const ring = reelsUI[col];
            const peekTopSlot =
              ring[wrapSlot((spinDisplayPosUI[col] ?? 0) + 3, ring.length)];
            const peekTopPart = getSlotPartType(peekTopSlot);
            const peekTopEmber = getSlotEmberValue(peekTopSlot);
            const peekTopSeagull = getSlotHasSeagull(peekTopSlot);
            return (
              <div
                key={col}
                className={`min-w-0 h-full ${
                  isFourCols ? 'px-[2px] sm:px-1' : 'px-0.5 sm:px-1'
                } flex items-center justify-center`}>
                <button
                  type="button"
                  disabled={!canUp}
                  data-testid={`nudge-up-${col}`}
                  onClick={() => nudgeReel(col, 1)}
                  aria-label={formatNudgeAria(lang, col + 1, 'up')}
                  className={`w-full h-full min-w-0 overflow-hidden rounded-lg border font-black text-xs sm:text-sm flex items-center justify-center gap-0.5 sm:gap-1 transition-colors ${
                    canUp
                      ? 'bg-slate-800/95 hover:bg-slate-700 active:bg-amber-600/80 border-[#c89b4f]/80 text-amber-100 shadow-sm'
                      : 'bg-slate-900/50 border-slate-800/80 text-slate-600'
                  }`}>
                  <span>▲</span>
                  <span className="text-[10px] font-bold opacity-75 tabular-nums min-w-[14px] text-center">
                    {offset !== 0
                      ? offset > 0
                        ? `+${offset}`
                        : offset
                      : `${col + 1}`}
                  </span>
                  {isAdjusting && (
                    <span
                      className={`relative w-3.5 h-3.5 opacity-60 shrink-0 ${peekHideClass}`}>
                      <OpticalPartIcon
                        partId={peekTopPart}
                        emberValue={peekTopEmber}
                        lang={lang}
                        className="w-full h-full"
                      />
                      {peekTopSeagull && (
                        <SeagullSvg
                          className="absolute inset-0 w-full h-full"
                          label={lang === 'ja' ? 'カモメ' : 'Seagull'}
                        />
                      )}
                    </span>
                  )}
                </button>
              </div>
            );
          })}
          <div className="relative min-w-0 flex items-center justify-center h-full">
            {!isSpinning && solutionUI.matchMultiplier > 1 ? (
              <span
                data-testid="match-badge"
                className="absolute right-0 top-1/2 -translate-y-1/2 z-[5] whitespace-nowrap px-1 sm:px-1.5 py-0.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-200 text-slate-950 border border-amber-50 text-[8.5px] sm:text-[10px] font-black shadow-[0_0_10px_rgba(253,224,71,0.8)] tracking-tight">
                {formatMatchBadge(lang, solutionUI.matchMultiplier)}
              </span>
            ) : (
              <span className="text-center text-[8.5px] sm:text-[10px] font-bold text-amber-300/75 whitespace-nowrap">
                {txt.output}
              </span>
            )}
          </div>
        </div>

        {/* Center 3 Optical Rows: Pilot Flame | R1..R(3|4) | Output Windows */}
        <div
          ref={reelGridRef}
          className={`relative flex-1 min-h-0 overflow-hidden grid ${gridColsClass} grid-rows-3 items-center`}>
          {/* Thin Golden Row Frames linking matched horizontal rows across all reel columns */}
          {!isSpinning &&
            activeShineOptics.matchedRows.map((mRow) => (
              <div
                key={`match-frame-${mRow}`}
                data-matched-row={mRow}
                style={{
                  top: `${mRow * 33.3333}%`,
                  height: '33.3333%',
                  left: isFourCols ? '8%' : '10%',
                  width: isFourCols ? '78%' : '75%',
                }}
                className="absolute pointer-events-none z-[2] p-[1px] sm:p-[2px]">
                <div
                  className={`w-full h-full rounded-xl border-[1.5px] sm:border-2 transition-all ${
                    isIlluminating && stage1Fade > 0.15
                      ? 'border-yellow-200 shadow-[0_0_16px_rgba(254,240,138,0.9),inset_0_0_10px_rgba(254,240,138,0.35)]'
                      : 'border-amber-300 shadow-[0_0_10px_rgba(253,224,71,0.65),inset_0_0_6px_rgba(253,224,71,0.18)]'
                  }`}
                />
              </div>
            ))}
          {/* Idle / Preview Dashed Optical Path Layer (behind cells) */}
          {!isSpinning && (
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {activeShineOptics.segments.map((seg, idx) => {
                const x1 = getMachineColX(seg.fromCol, numCols);
                const y1 = MACHINE_ROW_Y[seg.fromRow];
                const x2 = getMachineColX(seg.toCol, numCols);
                const y2 = MACHINE_ROW_Y[seg.toRow];
                const strokeColor = seg.isBranch
                  ? 'rgba(103, 232, 249, 0.65)'
                  : seg.power >= 6
                    ? 'rgba(253, 224, 71, 0.65)'
                    : 'rgba(251, 191, 36, 0.42)';

                return (
                  <line
                    key={idx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={strokeColor}
                    strokeWidth={Math.min(3.6, 1.2 + clampLogBeamScale(seg.power) * 2.2)}
                    strokeDasharray={seg.isBranch ? '2.2 1.8' : '3 2'}
                    strokeLinecap="round"
                  />
                );
              })}
            </svg>
          )}
          {/* Stage 1 Active Shine Optical Beam Overlay (strictly clipped to reel grid, pointer-events-none, zero layout shift) */}
          {!isSpinning && isIlluminating && stage1Fade > 0.01 && (() => {
            const gw = Math.max(120, reelGridSize.w);
            const gh = Math.max(80, reelGridSize.h);
            const toPxX = (col: number) =>
              (getMachineColX(col, numCols) / 100) * gw;
            const toPxY = (row: number) => (MACHINE_ROW_Y[row] / 100) * gh;
            const p = shineProgressUI;

            return (
              <svg
                viewBox={`0 0 ${gw} ${gh}`}
                width={gw}
                height={gh}
                data-testid="reel-shine-beam-overlay"
                className="absolute inset-0 w-full h-full pointer-events-none z-[4] overflow-hidden">
                <g opacity={stage1Fade}>
                  {/* Committed optical transition edges (wick -> col 0, Collector vertical gather, Mirror bends, Prism branches, Glass straight rays) */}
                  {activeShineOptics.transitions.map((edge, eIdx) => {
                    if (edge.amount <= 0) return null;
                    const x1 = toPxX(edge.fromCol);
                    const y1 = toPxY(edge.fromRow);
                    const x2 = toPxX(edge.toCol);
                    const y2 = toPxY(edge.toRow);

                    let tStart = 0;
                    let tEnd = 0.1;
                    if (edge.kind === 'wick') {
                      tStart = 0;
                      tEnd = getReelColCenterProgress(0, numCols);
                    } else if (edge.kind === 'gather') {
                      const colT = getReelColCenterProgress(
                        edge.fromCol,
                        numCols,
                      );
                      tStart = Math.max(0, colT - 0.042);
                      tEnd = colT + 0.014;
                    } else {
                      tStart = getReelColCenterProgress(edge.fromCol, numCols);
                      tEnd =
                        edge.toCol < numCols
                          ? getReelColCenterProgress(edge.toCol, numCols)
                          : SHINE_STAGE1_END - 0.015;
                    }

                    const edgeT = Math.max(
                      0,
                      Math.min(
                        1,
                        (p - tStart) / Math.max(0.01, tEnd - tStart),
                      ),
                    );
                    if (edgeT <= 0.005) return null;

                    const isGlassPass =
                      edge.kind === 'wick' || edge.partType === 'glass';
                    const isPrism = edge.partType === 'prism';
                    const isBend = Boolean(edge.isBend);
                    const isGather = edge.kind === 'gather';
                    const logW = clampLogBeamScale(edge.amount);

                    let d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
                    let sparkX = x1 + (x2 - x1) * edgeT;
                    let sparkY = y1 + (y2 - y1) * edgeT;
                    if (isGather) {
                      const bowX = x1 - Math.min(18, gw * 0.045);
                      const midY = (y1 + y2) * 0.5;
                      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${bowX.toFixed(1)} ${midY.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
                    } else if (isBend || (isPrism && edge.fromRow !== edge.toRow)) {
                      const ctrlX = x1 + (x2 - x1) * 0.34;
                      d = `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${ctrlX.toFixed(1)} ${y1.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
                      const invT = 1 - edgeT;
                      sparkX =
                        invT * invT * x1 +
                        2 * invT * edgeT * ctrlX +
                        edgeT * edgeT * x2;
                      sparkY =
                        invT * invT * y1 +
                        2 * invT * edgeT * y1 +
                        edgeT * edgeT * y2;
                    }

                    const coreW = isGlassPass
                      ? 1.5 + logW * 1.1
                      : isGather
                        ? 1.8 + logW * 1.4
                        : 2.0 + logW * 2.1;
                    const bloomW = isGlassPass
                      ? 3.8 + logW * 2.4
                      : 5.2 + logW * 5.2;
                    const bloomStroke = isPrism
                      ? '#67e8f9'
                      : isGlassPass
                        ? '#fef3c7'
                        : '#fde047';
                    const coreStroke = isPrism
                      ? '#ecfeff'
                      : isGlassPass
                        ? '#fffbeb'
                        : '#ffffff';

                    return (
                      <g
                        key={`tr-${eIdx}`}
                        data-edge-kind={edge.kind}
                        data-edge-part={edge.partType ?? 'wick'}>
                        {/* Soft luminous bloom */}
                        <path
                          d={d}
                          pathLength={1}
                          fill="none"
                          stroke={bloomStroke}
                          strokeWidth={bloomW}
                          strokeLinecap="round"
                          strokeDasharray={`${edgeT} 2`}
                          strokeDashoffset={0}
                          opacity={isGlassPass ? 0.34 : 0.52}
                        />
                        {/* Crisp ivory/white-gold core */}
                        <path
                          d={d}
                          pathLength={1}
                          fill="none"
                          stroke={coreStroke}
                          strokeWidth={coreW}
                          strokeLinecap="round"
                          strokeDasharray={`${edgeT} 2`}
                          strokeDashoffset={0}
                          opacity={isGlassPass ? 0.82 : 0.96}
                        />
                        {/* Advancing wavefront spark while segment is actively traversing */}
                        {edgeT > 0.05 && edgeT < 0.96 && !isGather && (
                          <circle
                            cx={sparkX}
                            cy={sparkY}
                            r={isGlassPass ? 2.8 : 3.8 + logW * 1.8}
                            fill="#ffffff"
                            opacity={0.92}
                          />
                        )}
                      </g>
                    );
                  })}

                  {/* Cell-level optical accents: Mirror bounce glint, Prism split star, Collector focus core, and Seagull stop puff */}
                  {activeShineOptics.cellTrace.map((colCells, col) =>
                    colCells.map((cell) => {
                      const cx = toPxX(col);
                      const cy = toPxY(cell.row);
                      const tHit = getReelColCenterProgress(col, numCols);
                      if (p < tHit - 0.02) return null;

                      // Seagull block: incoming beam visibly terminates right at the seagull slot with a crisp stop puff
                      if (cell.blockedBySeagull && cell.incomingLight > 0) {
                        const puffT = Math.max(
                          0,
                          Math.min(1, (p - tHit) / 0.16),
                        );
                        if (puffT <= 0 || puffT >= 1) return null;
                        const env =
                          puffT < 0.25
                            ? puffT / 0.25
                            : Math.max(0, 1 - (puffT - 0.25) / 0.75);
                        const puffR = 5 + puffT * 14;
                        return (
                          <g
                            key={`gull-stop-${col}-${cell.row}`}
                            data-testid={`seagull-stop-puff-${col}-${cell.row}`}>
                            <circle
                              cx={cx}
                              cy={cy}
                              r={puffR}
                              fill="rgba(224, 242, 254, 0.28)"
                              stroke="#e0f2fe"
                              strokeWidth={2.0 * env}
                              strokeDasharray="3 3"
                              opacity={env}
                            />
                            <circle
                              cx={cx}
                              cy={cy}
                              r={Math.max(2, 5.5 * env)}
                              fill="#ffffff"
                              opacity={env * 0.85}
                            />
                          </g>
                        );
                      }

                      if (cell.outgoingLight <= 0) return null;

                      const nodeFlash = computeCellBoostFlash(
                        p,
                        col,
                        numCols,
                        true,
                      );
                      if (nodeFlash <= 0.04) return null;

                      if (
                        cell.partType === 'mirrorUp' ||
                        cell.partType === 'mirrorDown'
                      ) {
                        return (
                          <circle
                            key={`mirror-glint-${col}-${cell.row}`}
                            cx={cx}
                            cy={cy}
                            r={4 + nodeFlash * 5.5}
                            fill="#fffbeb"
                            stroke="#fde047"
                            strokeWidth={1.6}
                            opacity={nodeFlash * 0.9}
                          />
                        );
                      }

                      if (cell.partType === 'prism') {
                        return (
                          <circle
                            key={`prism-burst-${col}-${cell.row}`}
                            cx={cx}
                            cy={cy}
                            r={5 + nodeFlash * 7}
                            fill="#ecfeff"
                            stroke="#67e8f9"
                            strokeWidth={2}
                            opacity={nodeFlash * 0.9}
                          />
                        );
                      }

                      if (cell.partType === 'collector') {
                        return (
                          <circle
                            key={`collector-focus-${col}-${cell.row}`}
                            cx={cx}
                            cy={cy}
                            r={5 + nodeFlash * 8}
                            fill="#fef08a"
                            stroke="#ffffff"
                            strokeWidth={2}
                            opacity={nodeFlash * 0.85}
                          />
                        );
                      }

                      return null;
                    }),
                  )}
                </g>
              </svg>
            );
          })()}

          {[0, 1, 2].map((row) => {
            const laneIdx = row as 0 | 1 | 2;
            const outPower = activeShineOptics.laneOutputs[laneIdx];
            const outShineIntensity = shinePhases.outputGlow[laneIdx];
            const outputGlowing = outShineIntensity > 0.12;

            return (
              <React.Fragment key={row}>
                <div className="relative z-[5] min-h-0 min-w-0 flex items-center justify-center h-full">
                  <PilotFlameSvg
                    isGlowing={pilotGlowActive}
                    wickLevel={wickLevelUI}
                    compact={isFourCols}
                    lang={lang}
                  />
                </div>

                {colIndices.map((col) => {
                  const ring = reelsUI[col];
                  const pos = spinDisplayPosUI[col] ?? 0;
                  const actualSlotIdx = wrapSlot(pos + row, ring.length);
                  const slot = ring[actualSlotIdx];
                  const partId = getSlotPartType(slot);
                  const emberVal = getSlotEmberValue(slot);
                  const hasSeagull = getSlotHasSeagull(slot);
                  const part = OPTICAL_PARTS[partId];
                  const pName = formatPartDisplayName(lang, partId, emberVal);
                  const isGlass = partId === 'glass';
                  const isMirrorSlot = isMirrorPart(partId);
                  const isFlippableMirror =
                    isAdjusting && isMirrorSlot && !hasSeagull;
                  const slotKey = getMirrorSlotKey(col, actualSlotIdx);
                  const isMirrorFlipped = isSpinning
                    ? false
                    : isIlluminating
                      ? Boolean(
                          activeShineOptics.visibleFlippedMirrors?.[row]?.[col],
                        )
                      : Boolean(
                          isMirrorSlot &&
                            !hasSeagull &&
                            flippedSlotSetUI.has(slotKey),
                        );
                  const cellTraceEntry =
                    activeShineOptics.cellTrace?.[col]?.[row];
                  const cellBoostFlash =
                    !isSpinning && isIlluminating && shineProgressUI >= 0
                      ? computeCellBoostFlash(
                          shineProgressUI,
                          col,
                          numCols,
                          Boolean(cellTraceEntry?.amplified),
                        )
                      : 0;
                  const cellGlowing = cellBoostFlash > 0.08;
                  const isInspected =
                    inspectedMainCellUI?.col === col &&
                    inspectedMainCellUI?.row === row;
                  const growthEvent = emberGrowthEventsUI.find(
                    (ev) => ev.col === col && ev.row === row,
                  );
                  const flewEvent = seagullFlewEventsUI.find(
                    (ev) => ev.col === col && ev.row === row,
                  );
                  const animClass =
                    nudgeAnimUI[col] === 'up'
                      ? 'animate-nudge-up'
                      : nudgeAnimUI[col] === 'down'
                        ? 'animate-nudge-down'
                        : '';
                  const isColSpinning = Boolean(colSpinningUI[col]);

                  return (
                    <div
                      key={`${col}-${row}`}
                      className={`relative z-[1] h-full w-full min-h-0 min-w-0 ${
                        isFourCols ? 'p-[2px] sm:p-1' : 'p-[3px] sm:p-1'
                      } flex items-center justify-center`}>
                      <button
                        type="button"
                        disabled={isSpinning}
                        data-testid={`reel-cell-${col}-${row}`}
                        data-has-seagull={hasSeagull ? 'true' : 'false'}
                        data-mirror-flippable={
                          isFlippableMirror ? 'true' : undefined
                        }
                        data-mirror-flipped={
                          isMirrorSlot
                            ? isMirrorFlipped
                              ? 'true'
                              : 'false'
                            : undefined
                        }
                        aria-pressed={
                          isFlippableMirror ? isMirrorFlipped : undefined
                        }
                        aria-label={
                          hasSeagull
                            ? `${pName} (${lang === 'ja' ? 'カモメ' : 'Seagull'})`
                            : isFlippableMirror
                              ? formatMirrorFlipAria(
                                  lang,
                                  partId,
                                  isMirrorFlipped,
                                )
                              : pName
                        }
                        onClick={() =>
                          isFlippableMirror
                            ? toggleMirrorFlipAtCell(col, row)
                            : inspectMainCell(col, row)
                        }
                        style={{
                          backgroundColor: isGlass
                            ? 'rgba(20, 32, 48, 0.72)'
                            : isMirrorFlipped
                              ? '#16343c'
                              : part.bgColor,
                          borderColor: cellGlowing
                            ? '#fef08a'
                            : isMirrorFlipped
                              ? '#67e8f9'
                              : isInspected
                                ? '#67e8f9'
                                : hasSeagull
                                  ? '#38bdf8'
                                  : lockedReelsUI[col]
                                    ? 'rgba(245, 158, 11, 0.85)'
                                    : isGlass
                                      ? 'rgba(100, 130, 165, 0.35)'
                                      : part.borderColor,
                          boxShadow: cellGlowing
                            ? '0 0 14px rgba(254, 240, 138, 0.85), inset 0 0 12px rgba(254, 240, 138, 0.45)'
                            : isMirrorFlipped
                              ? '0 0 0 1.5px rgba(253, 224, 71, 0.9), 0 0 12px rgba(103, 232, 249, 0.5), inset 0 0 12px rgba(103, 232, 249, 0.28)'
                              : isInspected
                                ? '0 0 0 2px rgba(103, 232, 249, 0.85)'
                                : hasSeagull
                                  ? 'inset 0 0 12px rgba(56, 189, 248, 0.35)'
                                  : isGlass
                                    ? 'none'
                                    : `inset 0 0 10px ${part.glowColor}`,
                        }}
                        className={`relative w-full h-full min-h-0 min-w-0 overflow-hidden rounded-xl border-2 flex items-center justify-center ${
                          isFourCols ? 'p-0.5 sm:p-1' : 'p-1 sm:p-1.5'
                        } transition-colors active:scale-[0.96] ${
                          isFlippableMirror
                            ? 'cursor-pointer hover:brightness-110'
                            : ''
                        } ${isColSpinning ? 'opacity-85 blur-[0.4px]' : ''}`}>
                        <div
                          key={nudgeNonceUI[col] ?? 0}
                          className={`relative w-full h-full flex items-center justify-center ${animClass}`}>
                          <OpticalPartIcon
                            partId={partId}
                            emberValue={emberVal}
                            boostFlash={cellBoostFlash}
                            effectiveRow={row as 0 | 1 | 2}
                            isFlipped={isMirrorFlipped}
                            interactiveMirror={isFlippableMirror}
                            lang={lang}
                            className={`w-full h-full max-h-[60px] lg:max-h-[88px] ${
                              hasSeagull ? 'opacity-35' : ''
                            }`}
                          />
                          {hasSeagull && (
                            <div
                              data-testid={`seagull-icon-${col}-${row}`}
                              className="absolute inset-0 flex items-center justify-center p-0.5 sm:p-1 pointer-events-none">
                              <SeagullSvg
                                className="w-[82%] h-[82%] max-w-[52px] max-h-[52px] drop-shadow-[0_2px_6px_rgba(2,6,23,0.95)]"
                                label={lang === 'ja' ? 'カモメ' : 'Seagull'}
                              />
                            </div>
                          )}
                        </div>
                      </button>
                      {growthEvent && (
                        <span
                          data-testid={`ember-growth-${col}-${row}`}
                          className="absolute -top-1.5 right-0.5 z-[6] px-1.5 py-0.5 rounded-full bg-rose-600 text-white border border-yellow-200 text-[9px] sm:text-[10px] font-black shadow-[0_0_10px_rgba(244,63,94,0.95)] whitespace-nowrap pointer-events-none">
                          +{growthEvent.from} → +{growthEvent.to}
                        </span>
                      )}
                      {flewEvent && (
                        <span
                          data-testid={`seagull-flew-${col}-${row}`}
                          className="absolute -top-1.5 left-1/2 -translate-x-1/2 z-[6] px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 border border-white text-[9px] sm:text-[10px] font-black shadow-[0_0_10px_rgba(103,232,249,0.95)] whitespace-nowrap pointer-events-none">
                          {getSeagullFlewText(lang)}
                        </span>
                      )}
                    </div>
                  );
                })}

                <div
                  ref={(el) => {
                    reelRowRefs.current[row] = el;
                  }}
                  className="relative z-[5] min-h-0 min-w-0 flex items-center justify-center h-full px-[1px]">
                  <div
                    ref={(el) => {
                      outputWindowWrapRefs.current[row] = el;
                    }}
                    className={`relative z-[1] w-full ${
                      isFourCols ? 'max-w-[52px]' : 'max-w-[54px]'
                    } flex items-center justify-center`}>
                    <OutputWindowSvg
                      laneIndex={laneIdx}
                      power={outPower}
                      willRescue={laneRescuableUI[laneIdx]}
                      isSpinning={isSpinning}
                      isGlowing={outputGlowing}
                      shineIntensity={outShineIntensity}
                      pulseNonce={highlightedLanePulsesUI[laneIdx]}
                      isRimPulsing={activeLanePulseUI[laneIdx]}
                      compact={isFourCols}
                      shortLandscape={isShortLandscape}
                      lang={lang}
                      onClick={() => inspectLane(laneIdx)}
                    />
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

        {/* Bottom Per-Column Controls: ▼ Shift Down + Padlock Lock/Unlock — Strictly Fixed Height Across All Phases */}
        <div
          className={`grid ${gridColsClass} items-start shrink-0 ${
            isShortLandscape ? 'h-[30px]' : 'h-[63px] sm:h-[68px]'
          }`}>
          <div />
          {colIndices.map((col) => {
            const canDown =
              isAdjusting &&
              canNudgeColWithFlips({
                reels: reelsUI,
                stoppedIndices: stoppedIndicesForUI,
                nudgeOffsets: nudgeOffsetsUI,
                flippedSlotIds: flippedSlotSetUI,
                col,
                dir: -1,
                springs: springsUI,
              }).allowed;
            const isLocked = Boolean(lockedReelsUI[col]);
            const canReserveLock =
              canLockNow &&
              (isLocked ||
                (lockedCountUI < maxLocks && lockedCountUI + 1 <= springsUI));
            const ring = reelsUI[col];
            const peekBotSlot =
              ring[wrapSlot((spinDisplayPosUI[col] ?? 0) - 1, ring.length)];
            const peekBotPart = getSlotPartType(peekBotSlot);
            const peekBotEmber = getSlotEmberValue(peekBotSlot);
            const peekBotSeagull = getSlotHasSeagull(peekBotSlot);

            return (
              <div
                key={col}
                className={`min-w-0 h-full ${
                  isFourCols ? 'px-[2px] sm:px-1' : 'px-0.5 sm:px-1'
                } flex ${
                  isShortLandscape ? 'flex-row gap-1' : 'flex-col gap-1'
                }`}>
                <button
                  type="button"
                  disabled={!canDown}
                  data-testid={`nudge-down-${col}`}
                  onClick={() => nudgeReel(col, -1)}
                  aria-label={formatNudgeAria(lang, col + 1, 'down')}
                  className={`${
                    isShortLandscape
                      ? 'flex-1 h-[30px]'
                      : 'w-full h-[30px] sm:h-[33px]'
                  } min-w-0 overflow-hidden rounded-lg border font-black text-xs sm:text-sm flex items-center justify-center gap-0.5 sm:gap-1 transition-colors ${
                    canDown
                      ? 'bg-slate-800/95 hover:bg-slate-700 active:bg-amber-600/80 border-[#c89b4f]/80 text-amber-100 shadow-sm'
                      : 'bg-slate-900/50 border-slate-800/80 text-slate-600'
                  }`}>
                  <span>▼</span>
                  {isAdjusting && !isShortLandscape && (
                    <span
                      className={`relative w-3.5 h-3.5 opacity-60 shrink-0 ${peekHideClass}`}>
                      <OpticalPartIcon
                        partId={peekBotPart}
                        emberValue={peekBotEmber}
                        lang={lang}
                        className="w-full h-full"
                      />
                      {peekBotSeagull && (
                        <SeagullSvg
                          className="absolute inset-0 w-full h-full"
                          label={lang === 'ja' ? 'カモメ' : 'Seagull'}
                        />
                      )}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  disabled={!canLockNow}
                  data-testid={`lock-reel-${col}`}
                  onClick={() => toggleLockReel(col)}
                  title={!canLockNow ? txt.bannerLockPhaseTitle : undefined}
                  aria-label={formatLockAria(lang, col + 1, isLocked)}
                  className={`${
                    isShortLandscape
                      ? 'flex-1 h-[30px]'
                      : 'w-full h-[29px] sm:h-[31px]'
                  } min-w-0 overflow-hidden rounded-lg border font-bold ${
                    isFourCols
                      ? 'text-[9.5px] sm:text-xs px-0.5'
                      : 'text-[10px] sm:text-xs'
                  } flex items-center justify-center gap-0.5 whitespace-nowrap transition-colors ${
                    isLocked
                      ? canLockNow
                        ? 'bg-amber-600 border-amber-200 text-white shadow-[0_0_8px_rgba(245,158,11,0.45)]'
                        : 'bg-amber-800/60 border-amber-400/50 text-amber-100/80 opacity-75'
                      : canReserveLock
                        ? 'bg-slate-800/90 hover:bg-slate-700 border-slate-500 text-slate-100'
                        : 'bg-slate-900/60 border-slate-800 text-slate-500'
                  }`}>
                  {isLocked ? (
                    <Lock size={10} className="shrink-0" />
                  ) : (
                    <Unlock size={10} className="shrink-0" />
                  )}
                  <span className="truncate">
                    {formatLockButtonLabel(
                      lang,
                      isLocked,
                      isShortLandscape || (isPortrait && isFourCols),
                    )}
                  </span>
                </button>
              </div>
            );
          })}
          <div />
        </div>
      </div>
    );
  };

  // --- Shared Clockwork, Guidance & Primary Action Section (Portrait — Strictly Fixed Height Across All Phases) ---
  const renderClockworkAndAction = () => {
    const isIlluminatingBusy = turnPhaseUI === 'ILLUMINATING';
    const isSpinningPhase = turnPhaseUI === 'SPINNING';
    const primaryLabel =
      turnPhaseUI === 'READY_TO_SPIN'
        ? formatSpinCost(lang, lockedCountUI)
        : turnPhaseUI === 'SPINNING'
          ? txt.spin
          : turnPhaseUI === 'ADJUSTING'
            ? formatShineCost(lang, pendingNudgeCostUI)
            : txt.shining;

    return (
      <div className="w-full flex flex-col gap-1.5">
        {/* Clockwork count + Recovery counter + Reset + Fixed-Height 2-Line Guidance Box */}
        <div
          data-testid="night-guide-card"
          className="h-[80px] shrink-0 overflow-hidden rounded-xl bg-[#0d182b]/95 border border-amber-500/35 px-2.5 py-1.5 flex flex-col justify-between">
          <div className="h-[22px] shrink-0 flex items-center justify-between gap-1 flex-nowrap overflow-hidden">
            <div className="flex items-center gap-1 min-w-0 flex-nowrap overflow-hidden">
              <span
                className={`px-1.5 py-[2px] rounded border text-[10.5px] sm:text-xs font-black leading-none tabular-nums whitespace-nowrap shrink-0 ${
                  pendingCostUI > 0
                    ? 'bg-amber-900/85 border-amber-300/70 text-amber-100'
                    : 'bg-amber-950/80 border-amber-400/40 text-amber-200'
                }`}>
                {formatSpringsLabel(
                  lang,
                  springsUI,
                  springsMaxUI,
                  pendingCostUI,
                )}
              </span>
              <span className="px-1.5 py-[2px] rounded bg-slate-900/90 border border-slate-700 text-slate-300 text-[10px] sm:text-[11px] font-bold leading-none tabular-nums whitespace-nowrap flex items-center gap-1 shrink-0">
                <span>
                  {formatRecoveryLabel(
                    lang,
                    springRecoveryCounterUI,
                    SPRING_RECOVERY_INTERVAL,
                  )}
                </span>
                <span className="inline-flex items-center gap-0.5">
                  {[0, 1].map((pipIdx) => (
                    <span
                      key={pipIdx}
                      className={`w-1.5 h-1.5 rounded-full ${
                        pipIdx < springRecoveryCounterUI
                          ? 'bg-amber-300'
                          : 'bg-slate-600'
                      }`}
                    />
                  ))}
                </span>
              </span>
              {turnPhaseUI === 'ADJUSTING' && hasPendingAdjustUI && (
                <button
                  type="button"
                  onClick={resetAllNudges}
                  className="px-1.5 py-[2px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-500 text-[10px] leading-none font-bold text-slate-100 whitespace-nowrap shrink-0">
                  {txt.reset}
                </button>
              )}
            </div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold leading-none tabular-nums whitespace-nowrap shrink-0">
              {formatTurnLabel(lang, turnNumberUI)}
            </span>
          </div>
          <div
            data-testid="night-guidance-slot"
            className="w-full min-w-0 h-[40px] shrink-0 flex items-center overflow-hidden">
            {renderGuidanceContent()}
          </div>
        </div>

        {/* ONE large golden thumb-friendly primary button — Fixed 48px Height */}
        <button
          type="button"
          data-testid="night-primary-action"
          onClick={
            turnPhaseUI === 'READY_TO_SPIN' || isSpinningPhase
              ? triggerSpin
              : triggerIlluminate
          }
          disabled={isIlluminatingBusy}
          className={`w-full h-[48px] shrink-0 overflow-hidden rounded-2xl font-black text-base sm:text-lg tracking-wider tabular-nums whitespace-nowrap shadow-lg flex items-center justify-center gap-2 transition-colors ${
            isIlluminatingBusy
              ? 'bg-slate-800 text-amber-200/70 border border-amber-500/30'
              : 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 active:scale-[0.99] text-slate-950 border-2 border-amber-100'
          }`}>
          {isSpinningPhase && (
            <RotateCw size={18} className="animate-spin shrink-0" />
          )}
          <span>{primaryLabel}</span>
          {showKeyboardHints && !isIlluminatingBusy && (
            <span className="text-xs text-slate-800 font-bold hidden md:inline">
              [Space]
            </span>
          )}
        </button>
      </div>
    );
  };

  // --- Full-Width Compact Bottom Bar for Landscape & PC (Strictly Fixed Height Across All Phases) ---
  const renderLandscapeBottomBar = () => {
    const isIlluminatingBusy = turnPhaseUI === 'ILLUMINATING';
    const isSpinningPhase = turnPhaseUI === 'SPINNING';
    const primaryLabel =
      turnPhaseUI === 'READY_TO_SPIN'
        ? formatSpinCost(lang, lockedCountUI)
        : turnPhaseUI === 'SPINNING'
          ? txt.spin
          : turnPhaseUI === 'ADJUSTING'
            ? formatShineCost(lang, pendingNudgeCostUI)
            : txt.shining;

    return (
      <div
        data-testid="night-landscape-bottom-bar"
        className={`w-full flex flex-row items-stretch gap-2 sm:gap-3 ${
          isShortLandscape ? 'h-[62px]' : 'h-[76px]'
        }`}>
        {/* Left/Center: Springs, Recovery, Turn & Fixed-Height Live Guidance */}
        <div
          data-testid="night-guide-card"
          className={`flex-1 h-full min-w-0 overflow-hidden rounded-xl bg-[#0d182b]/95 border border-amber-500/35 flex flex-col justify-between ${
            isShortLandscape ? 'px-2.5 py-1' : 'px-3 py-1.5'
          }`}>
          <div
            className={`${
              isShortLandscape ? 'h-[20px]' : 'h-[24px]'
            } shrink-0 flex items-center justify-between gap-1.5 flex-nowrap overflow-hidden`}>
            <div className="flex items-center gap-1.5 min-w-0 flex-nowrap overflow-hidden">
              <span
                className={`px-1.5 py-[2px] rounded border text-[10.5px] sm:text-xs font-black leading-none tabular-nums whitespace-nowrap shrink-0 ${
                  pendingCostUI > 0
                    ? 'bg-amber-900/85 border-amber-300/70 text-amber-100'
                    : 'bg-amber-950/80 border-amber-400/40 text-amber-200'
                }`}>
                {formatSpringsLabel(
                  lang,
                  springsUI,
                  springsMaxUI,
                  pendingCostUI,
                )}
              </span>
              <span className="px-1.5 py-[2px] rounded bg-slate-900/90 border border-slate-700 text-slate-300 text-[10px] sm:text-[11px] font-bold leading-none tabular-nums whitespace-nowrap flex items-center gap-1 shrink-0">
                <span>
                  {formatRecoveryLabel(
                    lang,
                    springRecoveryCounterUI,
                    SPRING_RECOVERY_INTERVAL,
                  )}
                </span>
                <span className="inline-flex items-center gap-0.5">
                  {[0, 1].map((pipIdx) => (
                    <span
                      key={pipIdx}
                      className={`w-1.5 h-1.5 rounded-full ${
                        pipIdx < springRecoveryCounterUI
                          ? 'bg-amber-300'
                          : 'bg-slate-600'
                      }`}
                    />
                  ))}
                </span>
              </span>
              {turnPhaseUI === 'ADJUSTING' && hasPendingAdjustUI && (
                <button
                  type="button"
                  onClick={resetAllNudges}
                  className="px-2 py-[2px] rounded bg-slate-800 hover:bg-slate-700 border border-slate-500 text-[10px] leading-none font-bold text-slate-100 whitespace-nowrap shrink-0">
                  {txt.reset}
                </button>
              )}
            </div>
            <span className="text-[10px] sm:text-[11px] text-slate-400 font-bold leading-none tabular-nums whitespace-nowrap shrink-0">
              {formatTurnLabel(lang, turnNumberUI)}
            </span>
          </div>
          <div
            data-testid="night-guidance-slot"
            className={`w-full min-w-0 shrink-0 flex items-center overflow-hidden ${
              isShortLandscape ? 'h-[30px]' : 'h-[36px]'
            }`}>
            {renderGuidanceContent()}
          </div>
        </div>

        {/* Right: Single Prominent Golden Primary Action Button — Fixed Row Height */}
        <button
          type="button"
          data-testid="night-primary-action"
          onClick={
            turnPhaseUI === 'READY_TO_SPIN' || isSpinningPhase
              ? triggerSpin
              : triggerIlluminate
          }
          disabled={isIlluminatingBusy}
          className={`shrink-0 h-full w-[164px] sm:w-[220px] lg:w-[260px] overflow-hidden px-3 rounded-2xl font-black text-sm sm:text-base lg:text-lg tracking-wider tabular-nums whitespace-nowrap shadow-lg flex items-center justify-center gap-2 transition-colors ${
            isIlluminatingBusy
              ? 'bg-slate-800 text-amber-200/70 border border-amber-500/30'
              : 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 active:scale-[0.99] text-slate-950 border-2 border-amber-100'
          }`}>
          {isSpinningPhase && (
            <RotateCw size={18} className="animate-spin shrink-0" />
          )}
          <span>{primaryLabel}</span>
          {showKeyboardHints && !isIlluminatingBusy && (
            <span className="text-xs text-slate-800 font-bold hidden md:inline">
              [Space]
            </span>
          )}
        </button>
      </div>
    );
  };

  return (
    <div
      className="fixed inset-0 overflow-hidden touch-none flex flex-col bg-[#08101c] text-amber-50 select-none"
      style={{fontFamily: getConfig('fontFamily')}}>
      {!assetsReady && (
        <div className="absolute inset-0 z-50 flex flex-col items-center justify-center bg-[#08101c] text-amber-100">
          <Sparkles className="w-8 h-8 text-amber-300 animate-pulse mb-3" />
          <div className="text-lg tracking-widest">{txt.loading}</div>
        </div>
      )}

      <BackgroundMusic
        url={activeBgmUrl}
        isPlaying={isMusicPlaying}
        isMuted={musicMuted}
        volume={getConfig('defaultMusicVolume')}
      />

      {/* Zone 1: Dedicated Workshop Header (in Workshop) or Deep-Navy Night Status Header */}
      {gameState.status === 'PLAYING' && turnPhaseUI === 'WORKSHOP' ? (
        <header
          data-testid="workshop-header"
          className={`w-full max-w-full overflow-x-hidden flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-2 sm:px-4 bg-[#170e07]/98 border-b border-[#c99b43]/55 z-30 shrink-0 ${
            isShortLandscape ? 'py-1 min-h-[42px]' : 'py-1 min-h-[48px]'
          }`}>
          {/* Left: Workshop Title (Mincho/serif) + Compact Next Night / Retry Subtitle */}
          <div className="flex-1 flex flex-col justify-center min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              <Flame className="text-amber-400 w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
              <h2
                data-testid="workshop-title"
                className="text-[15px] sm:text-lg font-extrabold text-amber-200 leading-tight truncate">
                {workshopModeUI === 'retry'
                  ? txt.retryWorkshopTitle
                  : txt.workshopTitle}
              </h2>
              {gameModeUI === 'rough' && (
                <span
                  data-testid="workshop-rough-badge"
                  className="px-1.5 py-0.5 rounded bg-rose-900/95 border border-rose-400/75 text-rose-100 font-sans text-[10px] font-bold whitespace-nowrap shrink-0">
                  {txt.roughSeasBadge}
                </span>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
              {workshopModeUI === 'retry' ? (
                <span
                  data-testid="workshop-retry-badge"
                  className="text-[11px] sm:text-xs font-bold text-rose-200 leading-tight truncate">
                  {formatRetryWorkshopBadge(
                    lang,
                    workshopTargetNightUI,
                    nightRetryCountUI,
                  )}
                </span>
              ) : (
                <span className="text-[11px] sm:text-xs font-bold text-amber-300/90 leading-tight truncate">
                  {formatWorkshopNextNight(lang, gameState.level)}
                </span>
              )}
              {workshopModeUI === 'dawn' &&
                workshopTargetNightUI === 9 &&
                completedChaptersUI.includes(2) && (
                  <span
                    data-testid="workshop-chapter2-clear-badge"
                    className="px-1.5 py-0.5 rounded bg-emerald-900/95 border border-emerald-400/75 text-emerald-100 font-sans text-[10px] font-bold whitespace-nowrap shrink-0">
                    {formatChapterClearBadge(lang, 2)}
                  </span>
                )}
              {workshopModeUI === 'dawn' &&
                workshopTargetNightUI === 13 &&
                completedChaptersUI.includes(3) && (
                  <span
                    data-testid="workshop-chapter3-clear-badge"
                    className="px-1.5 py-0.5 rounded bg-emerald-900/95 border border-emerald-400/75 text-emerald-100 font-sans text-[10px] font-bold whitespace-nowrap shrink-0">
                    {formatChapterClearBadge(lang, 3)}
                  </span>
                )}
              {workshopModeUI === 'dawn' &&
                workshopTargetNightUI === 17 &&
                completedChaptersUI.includes(4) && (
                  <span
                    data-testid="workshop-chapter4-clear-badge"
                    className="px-1.5 py-0.5 rounded bg-emerald-900/95 border border-emerald-400/75 text-emerald-100 font-sans text-[10px] font-bold whitespace-nowrap shrink-0">
                    {formatChapterClearBadge(lang, 4)}
                  </span>
                )}
            </div>
          </div>

          {/* Right: Crisp Sans-Serif Tabular Coins Balance (~20px) + Help (?) + Settings (⚙) */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 min-w-0 shrink-0">
            <span
              data-testid="workshop-coins"
              aria-label={formatCoinsBalance(lang, coinsUI)}
              className="inline-flex items-center gap-1 text-yellow-200 font-sans font-bold text-[20px] leading-none tabular-nums">
              <CoinIcon size={20} />
              <span>{coinsUI}</span>
            </span>
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                data-testid="workshop-help-button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  openHowToPlay();
                }}
                aria-label={txt.helpAria}
                className="w-8 h-8 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-amber-400/40 text-amber-100 flex items-center justify-center transition-colors">
                <HelpCircle size={16} />
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsGameMenuOpen(true);
                }}
                aria-label={txt.settingsAria}
                className="w-8 h-8 rounded-lg bg-amber-900/60 hover:bg-amber-800/80 border border-amber-400/50 text-amber-100 flex items-center justify-center transition-colors">
                <Settings size={16} />
              </button>
            </div>
          </div>
        </header>
      ) : (
        <header
          data-testid="night-header"
          className={`w-full max-w-full overflow-x-hidden flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 px-2 min-[380px]:px-2.5 sm:px-4 bg-[#071121] border-b border-[#c99b43]/55 z-10 shrink-0 ${
            isShortLandscape ? 'py-1 min-h-[44px]' : 'py-1.5 min-h-[52px]'
          }`}>
          {/* Left: 2-line Night Title (Night Number + Subtitle) */}
          <div className="flex flex-col justify-center min-w-0 py-0.5 leading-snug">
            <div className="flex flex-wrap items-center gap-1 min-w-0">
              <span
                data-testid="hud-night-number"
                className="text-[16px] min-[380px]:text-[18px] font-extrabold leading-tight text-amber-100 whitespace-nowrap tracking-wide">
                {nightTrans.short}
              </span>
              {gameModeUI === 'rough' && (
                <span
                  data-testid="hud-rough-badge"
                  className="px-1.5 py-[1px] rounded bg-rose-950/90 border border-rose-400/60 text-rose-200 font-sans text-[10px] leading-tight font-bold whitespace-nowrap shrink-0">
                  {txt.roughSeasShort}
                </span>
              )}
            </div>
            <span
              data-testid="hud-night-subtitle"
              className="text-[12.5px] sm:text-[14px] leading-snug pb-[1px] text-slate-300/90 font-medium whitespace-nowrap">
              {nightTrans.title}
            </span>
          </div>

          {/* Center: Trust Hearts, Coins, Stars — Horizontally Aligned with Clean Whitespace */}
          <div className="flex flex-wrap items-center justify-center gap-x-2 min-[380px]:gap-x-3 sm:gap-x-5 gap-y-0.5 min-w-0">
            <div
              data-testid="hud-trust"
              role="img"
              title={formatTrustAria(lang, trustUI, MAX_TRUST)}
              aria-label={formatTrustAria(lang, trustUI, MAX_TRUST)}
              className="inline-flex items-center gap-[2px] whitespace-nowrap">
              {[0, 1, 2].map((i) => (
                <Heart
                  key={i}
                  aria-hidden="true"
                  className={`w-[14px] h-[14px] min-[380px]:w-[15px] min-[380px]:h-[15px] sm:w-[16px] sm:h-[16px] ${
                    i < trustUI
                      ? 'fill-rose-400 text-rose-300'
                      : 'text-slate-600/80'
                  }`}
                />
              ))}
            </div>
            <span
              data-testid="hud-coins"
              title={formatCoinsBalance(lang, coinsUI)}
              aria-label={formatCoinsBalance(lang, coinsUI)}
              className="inline-flex items-center gap-[3px] text-yellow-200 font-sans font-bold tabular-nums text-[18px] min-[390px]:text-[19px] sm:text-[20px] leading-none whitespace-nowrap">
              <CoinIcon size={17} />
              <span>{coinsUI}</span>
            </span>
            <span
              data-testid="hud-stars"
              title={formatStarsAria(lang, starsUI)}
              aria-label={formatStarsAria(lang, starsUI)}
              className="inline-flex items-center gap-[3px] text-amber-300 font-sans font-bold tabular-nums text-[18px] min-[390px]:text-[19px] sm:text-[20px] leading-none whitespace-nowrap">
              <Star
                size={17}
                aria-hidden="true"
                className="fill-amber-300 text-amber-200 shrink-0"
              />
              <span>{starsUI}</span>
            </span>
          </div>

          {/* Right: Help (?) & Settings (⚙) on the Same Row */}
          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              data-testid="night-help-button"
              onClick={() => {
                gameAudio.playCrispClick();
                openHowToPlay();
              }}
              aria-label={txt.helpAria}
              className="w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 rounded-lg bg-[#0d1a2e]/95 hover:bg-slate-800 border border-[#c99b43]/40 text-amber-100 flex items-center justify-center transition-colors">
              <HelpCircle size={15} />
            </button>
            <button
              type="button"
              onClick={() => {
                gameAudio.playCrispClick();
                setIsGameMenuOpen(true);
              }}
              aria-label={txt.settingsAria}
              className="w-7 h-7 min-[380px]:w-8 min-[380px]:h-8 rounded-lg bg-[#162136]/95 hover:bg-slate-800 border border-[#c99b43]/50 text-amber-100 flex items-center justify-center transition-colors">
              <Settings size={15} />
            </button>
          </div>
        </header>
      )}

      {/* Main Night Layout: Portrait (Vertical) vs Landscape & PC (Left Sea / Right Machine) */}
      {assetsReady && (
        <div
          ref={nightBoardRef}
          data-collector-multiplier={COLLECTOR_MULTIPLIER}
          className="flex-1 w-full min-h-0 relative flex flex-col bg-[#08101c]">
          {/* Stage 2 Perimeter Brass Conduits linking Output Windows Ⅰ/Ⅱ/Ⅲ to Lighthouse Lenses Ⅰ/Ⅱ/Ⅲ (zero overlap, portrait & landscape, 3 & 4 reels) */}
          {turnPhaseUI !== 'WORKSHOP' && (
            <PerimeterConduitsSvg
              width={conduitGeom.w}
              height={conduitGeom.h}
              paths={conduitGeom.paths}
              laneOutputs={activeShineOptics.laneOutputs}
              shineProgress={shineProgressUI}
              isIlluminating={isIlluminating}
              activeLanePulses={activeLanePulseUI}
            />
          )}
          {isPortrait ? (
            /* Portrait (390x844): Zero vertical scroll 4-zone vertical stack with fixed-height bottom control zone */
            <div className="flex-1 w-full min-h-0 flex flex-col">
              {/* Zone 2: Lighthouse & 3 Sea Lanes */}
              <div
                ref={seaWrapRef}
                className="flex-[46] min-h-0 min-w-0 w-full relative overflow-hidden">
                <canvas
                  ref={canvasRef}
                  width={seaSize.w}
                  height={seaSize.h}
                  onPointerDown={handleCanvasPointerDown}
                  className="absolute inset-0 w-full h-full block"
                />
                <div className="absolute inset-0 z-[4] pointer-events-none">
                  <LighthouseSvg
                    activeNozzles={activeNozzles}
                    laneRescuable={laneRescuableUI}
                    lanePowers={activeShineOptics.laneOutputs}
                    isSpinning={turnPhaseUI === 'SPINNING'}
                    canvasW={seaSize.w}
                    canvasH={seaSize.h}
                    isLandscapeSideBySide={false}
                    laneYFractions={activeLaneFractions}
                    highlightedLanePulses={highlightedLanePulsesUI}
                    activeLanePulses={activeLanePulseUI}
                    lensShineIntensities={shinePhases.lensGlow}
                    conduitShineIntensities={shinePhases.conduitGlow}
                    lang={lang}
                  />
                </div>
                <div
                  data-testid="remaining-boats-badge"
                  style={{left: `${seaLayout.lighthouseW + 10}px`}}
                  className="absolute top-1.5 z-[6] pointer-events-none px-2 py-[2px] rounded-full bg-[#0b182c]/90 border border-[#c99b43]/40 text-slate-200/95 font-sans text-[11px] leading-tight font-bold tabular-nums shadow-sm whitespace-nowrap">
                  {formatBoatsLeft(lang, remainingBoatsUI)}
                </div>
                {renderSeaInspectionPopover()}
              </div>

              {/* Zone 3: Reel Machine Panel */}
              <div className="flex-[54] min-h-0 w-full px-2 pt-1.5 pb-1">
                {renderReelMachinePanel()}
              </div>

              {/* Zone 4: Clockwork & Primary Action — Strictly Fixed Height Across All Phases */}
              <div
                className="shrink-0 w-full px-2 pt-0.5"
                style={{
                  paddingBottom: 'calc(8px + env(safe-area-inset-bottom, 0px))',
                }}>
                {renderClockworkAndAction()}
              </div>
            </div>
          ) : (
            /* Landscape (844x390) & Desktop (PC): Unified brass-framed optical apparatus [Reel Machine | Bulkhead | Lighthouse & Sea] above full-width compact bottom action bar */
            <div className="flex-1 w-full min-h-0 flex flex-col">
              {/* Middle Row: Unified Optical Apparatus */}
              <div
                ref={middleRowRef}
                className={`flex-1 w-full min-h-0 flex flex-row items-stretch relative ${
                  isShortLandscape
                    ? 'px-2 pt-1.5 pb-1'
                    : 'px-2.5 sm:px-3 pt-2 pb-1.5'
                }`}>
                <div className="w-full h-full min-h-0 flex flex-row items-stretch gap-0 rounded-2xl overflow-hidden border-2 border-[#c89b4f] shadow-[0_8px_28px_rgba(0,0,0,0.55)] bg-[#08101c]">
                  {/* Left: Reel Control Machine fused to brass bulkhead seam */}
                  <div
                    ref={reelWrapRef}
                    className="w-[48%] lg:w-[44%] xl:w-[41%] max-w-[680px] h-full min-h-0 relative overflow-hidden border-r-[3px] border-[#c89b4f] shadow-[inset_-4px_0_12px_rgba(0,0,0,0.45)]">
                    {renderReelMachinePanel()}
                  </div>

                  {/* Right: Lighthouse & 3 Sea Lanes fused seamlessly across the brass bulkhead */}
                  <div
                    ref={seaWrapRef}
                    className="flex-1 h-full min-h-0 min-w-0 relative overflow-hidden">
                    <canvas
                      ref={canvasRef}
                      width={seaSize.w}
                      height={seaSize.h}
                      onPointerDown={handleCanvasPointerDown}
                      className="absolute inset-0 w-full h-full block"
                    />
                    <div className="absolute inset-0 z-[4] pointer-events-none">
                      <LighthouseSvg
                        activeNozzles={activeNozzles}
                        laneRescuable={laneRescuableUI}
                        lanePowers={activeShineOptics.laneOutputs}
                        isSpinning={turnPhaseUI === 'SPINNING'}
                        canvasW={seaSize.w}
                        canvasH={seaSize.h}
                        isLandscapeSideBySide={true}
                        laneYFractions={activeLaneFractions}
                        highlightedLanePulses={highlightedLanePulsesUI}
                        activeLanePulses={activeLanePulseUI}
                        lensShineIntensities={shinePhases.lensGlow}
                        conduitShineIntensities={shinePhases.conduitGlow}
                        lang={lang}
                      />
                    </div>
                    <div
                      data-testid="remaining-boats-badge"
                      style={{left: `${seaLayout.lighthouseW + 10}px`}}
                      className="absolute top-1 sm:top-2 z-[6] pointer-events-none px-2 sm:px-2.5 py-[2px] rounded-full bg-[#0b182c]/90 border border-[#c99b43]/40 text-slate-200/95 font-sans text-[10.5px] sm:text-xs leading-tight font-bold tabular-nums shadow-sm whitespace-nowrap">
                      {formatBoatsLeft(lang, remainingBoatsUI)}
                    </div>
                    {renderSeaInspectionPopover()}
                  </div>
                </div>
              </div>

              {/* Bottom: Full-Width Compact Action Bar */}
              <div
                className="w-full shrink-0 px-2 sm:px-3"
                style={{
                  paddingBottom: 'calc(6px + env(safe-area-inset-bottom, 0px))',
                }}>
                {renderLandscapeBottomBar()}
              </div>
            </div>
          )}

          {/* Dawn Workshop / Retry Workshop (夜明けの工房 / 仕切り直しの工房) */}
          {gameState.status === 'PLAYING' &&
            turnPhaseUI === 'WORKSHOP' &&
            (() => {
              const isWideWorkshop =
                viewportSize.w >= 1024 && viewportSize.h >= 540;
              const isLandscapeCompact =
                !isWideWorkshop && viewportSize.w > viewportSize.h;
              const activeShopItem =
                selectedShopItemIdUI !== null
                  ? workshopShopItemsUI.find(
                      (it) => it.id === selectedShopItemIdUI,
                    ) ?? null
                  : null;
              const restockCost = calcRestockCost(workshopRestockCountUI);
              const maxWickForWorkshop = getMaxWickForNextNight(
                workshopTargetNightUI,
              );
              const wickUpgradeCost = calcWickUpgradeCost(
                wickLevelUI,
                workshopTargetNightUI,
              );
              const springCapUpgradeCost =
                calcSpringMaxUpgradeCost(springsMaxUI);
              const isWickMax = wickLevelUI >= maxWickForWorkshop;
              const isSpringCapMax = springsMaxUI >= MAX_SPRINGS_MAX;
              const canUpgradeWick =
                !isWickMax &&
                wickUpgradeCost !== null &&
                coinsUI >= wickUpgradeCost;
              const canUpgradeSpringCap =
                !isSpringCapMax &&
                springCapUpgradeCost !== null &&
                coinsUI >= springCapUpgradeCost;
              const canSwapAny = true;
              const canRemoveAny =
                coinsUI >= REMOVE_SLOT_TOOL_COST &&
                reelsUI.some((r) => r.length > MIN_REEL_LENGTH);
              const canRestock = coinsUI >= restockCost;
              const hasEntrySnap = Boolean(simRef.current.workshopEntrySnapshot);
              const showFourthReelDepartureNotice =
                workshopModeUI === 'dawn' &&
                workshopTargetNightUI === 5 &&
                reelsUI.length < getNightReelCount(5);

              const renderFourthReelDepartureNotice = () =>
                showFourthReelDepartureNotice ? (
                  <div
                    data-testid="workshop-fourth-reel-notice"
                    className="shrink-0 w-full rounded-xl bg-amber-950/90 border border-amber-400/75 px-2.5 py-1 text-amber-100 font-sans text-[10.5px] sm:text-xs font-bold leading-snug text-center flex items-center justify-center gap-1.5">
                    <Sparkles
                      size={13}
                      className="text-amber-300 shrink-0"
                    />
                    <span>{txt.workshopFourthReelNotice}</span>
                  </div>
                ) : null;

              const renderWorkshopGuidanceBar = () => {
                let toneClass =
                  'bg-[#0f1c30]/95 border-[#c99b43]/45 text-amber-100';
                let message: string =
                  workshopModeUI !== 'retry' && lastNightSummaryUI !== null
                    ? formatWorkshopIdleLastNightLine(
                        lang,
                        lastNightSummaryUI.rescued,
                        lastNightSummaryUI.stranded,
                      )
                    : txt.workshopIdlePrompt;
                let actionLabel: string | null = null;
                let onAction: (() => void) | null = null;
                let expandablePart: {
                  partId: OpticalPartId;
                  emberValue: number;
                } | null = null;
                let testId = 'workshop-guidance-bar';

                if (workshopFeedbackUI) {
                  toneClass =
                    workshopFeedbackUI.tone === 'warn'
                      ? 'bg-rose-950/95 border-rose-400 text-rose-100'
                      : 'bg-emerald-950/95 border-emerald-400 text-emerald-100';
                  message = workshopFeedbackUI.getText(lang);
                  if (activeShopItem && workshopFeedbackUI.tone === 'warn') {
                    actionLabel = txt.cancelShort;
                    onAction = handleWorkshopCancelShopSelection;
                  } else {
                    actionLabel = '✕';
                    onAction = () => setWorkshopFeedbackUI(null);
                  }
                  testId = 'workshop-feedback-banner';
                } else if (activeShopItem) {
                  const pendingEval =
                    pendingShopReplaceUI !== null
                      ? evaluatePartPlacement({
                          source: 'workshop',
                          partType: activeShopItem.partType,
                          targetCol: pendingShopReplaceUI.col,
                          targetSlotIdx: pendingShopReplaceUI.slot,
                          reels: reelsUI,
                          coins: coinsUI,
                        })
                      : null;
                  const pendingOldSlot =
                    pendingShopReplaceUI !== null
                      ? reelsUI[pendingShopReplaceUI.col]?.[
                          pendingShopReplaceUI.slot
                        ]
                      : null;
                  if (
                    pendingEval &&
                    pendingEval.canPlace &&
                    pendingEval.actionType === 'upgrade' &&
                    pendingEval.afterPartType
                  ) {
                    toneClass =
                      'bg-amber-950/95 border-yellow-300 text-yellow-100';
                    message = formatWorkshopConfirmUpgradeShort(
                      lang,
                      pendingEval.beforePartType,
                      pendingEval.afterPartType,
                      pendingEval.actualPrice,
                      false,
                    );
                    expandablePart = {
                      partId: pendingEval.afterPartType,
                      emberValue: 1,
                    };
                  } else if (
                    pendingEval &&
                    pendingEval.canPlace &&
                    pendingEval.actionType === 'place'
                  ) {
                    toneClass =
                      'bg-amber-950/95 border-yellow-300 text-yellow-100';
                    message = formatWorkshopConfirmPlaceShort(
                      lang,
                      activeShopItem.partType,
                      pendingEval.actualPrice,
                      false,
                    );
                    expandablePart = {
                      partId: activeShopItem.partType,
                      emberValue: 1,
                    };
                  } else if (
                    pendingEval &&
                    pendingEval.canPlace &&
                    pendingOldSlot
                  ) {
                    toneClass =
                      'bg-amber-950/95 border-yellow-300 text-yellow-100';
                    message = formatWorkshopConfirmReplaceShort(
                      lang,
                      pendingOldSlot,
                      activeShopItem.partType,
                      pendingEval.actualPrice,
                      false,
                    );
                    expandablePart = {
                      partId: activeShopItem.partType,
                      emberValue: 1,
                    };
                  } else {
                    toneClass =
                      'bg-[#10243d]/95 border-sky-400/80 text-sky-100';
                    message = formatCompactPartLine(
                      lang,
                      activeShopItem.partType,
                      1,
                    );
                    expandablePart = {
                      partId: activeShopItem.partType,
                      emberValue: 1,
                    };
                  }
                  actionLabel = '✕';
                  onAction = handleWorkshopCancelShopSelection;
                  testId = 'workshop-install-banner';
                } else if (activeWorkshopToolUI === 'remove') {
                  toneClass =
                    'bg-rose-950/95 border-rose-400/80 text-rose-100';
                  message = txt.workshopRemoveShortPrompt;
                  actionLabel = txt.cancelShort;
                  onAction = handleWorkshopCancelShopSelection;
                  testId = 'workshop-tool-banner';
                } else if (activeWorkshopToolUI === 'swap') {
                  toneClass =
                    'bg-amber-950/95 border-amber-300/85 text-amber-100';
                  message =
                    selectedPartPick?.source === 'reel'
                      ? txt.workshopSwapSecondPrompt
                      : txt.workshopSwapActivePrompt;
                  actionLabel = txt.cancelShort;
                  onAction = handleWorkshopCancelShopSelection;
                  testId = 'workshop-tool-banner';
                } else if (inspectedPartUI) {
                  toneClass =
                    'bg-[#102038]/95 border-cyan-500/60 text-slate-100';
                  message = formatCompactPartLine(
                    lang,
                    inspectedPartUI.partId,
                    inspectedPartUI.emberValue,
                  );
                  expandablePart = {
                    partId: inspectedPartUI.partId,
                    emberValue: inspectedPartUI.emberValue,
                  };
                  actionLabel = '✕';
                  onAction = () => {
                    setInspectedPartUI(null);
                    setSelectedPartPick(null);
                  };
                }

                return (
                  <div
                    data-testid={testId}
                    data-pending-confirm={
                      pendingShopReplaceUI !== null && activeShopItem !== null
                        ? 'true'
                        : undefined
                    }
                    className={`${
                      isLandscapeCompact
                        ? 'min-h-[30px] max-h-[36px]'
                        : 'min-h-[36px] max-h-[44px]'
                    } shrink-0 rounded-xl border px-2 flex items-center justify-between gap-1.5 overflow-hidden transition-colors ${toneClass}`}>
                    {expandablePart ? (
                      <button
                        type="button"
                        data-testid="workshop-part-expand-btn"
                        onClick={() => {
                          gameAudio.playCrispClick();
                          setExpandedPartDetailUI(expandablePart);
                        }}
                        className="min-w-0 flex-1 text-left flex items-center gap-1 py-0.5 active:opacity-80">
                        <Info
                          size={12}
                          className="shrink-0 text-sky-300 opacity-90"
                        />
                        <span className="min-w-0 flex-1 font-sans text-[10.5px] sm:text-xs font-bold leading-tight line-clamp-2">
                          {message}
                        </span>
                      </button>
                    ) : (
                      <span className="min-w-0 flex-1 font-sans text-[10.5px] sm:text-xs font-bold leading-tight line-clamp-2">
                        {message}
                      </span>
                    )}
                    {actionLabel && onAction && (
                      <button
                        type="button"
                        data-testid="workshop-guidance-close"
                        aria-label={txt.close}
                        onClick={onAction}
                        className="shrink-0 h-[22px] min-w-[24px] px-1.5 rounded-md bg-slate-800/95 hover:bg-slate-700 border border-slate-500 font-sans text-[10px] sm:text-[11px] font-bold text-slate-100 flex items-center justify-center whitespace-nowrap">
                        {actionLabel}
                      </button>
                    )}
                  </div>
                );
              };

              const renderShopCardsRow = () => (
                <div className="flex flex-col gap-1 h-full">
                  <div className="grid grid-cols-4 items-stretch gap-1.5 sm:gap-2 flex-1 min-h-0">
                    {workshopShopItemsUI.map((item) => {
                      const pInfo = partTrans[item.partType];
                      const isSelected = selectedShopItemIdUI === item.id;
                      const isSold = item.sold;
                      const dynamicPrice = getNewPlacementPrice(
                        item.partType,
                        reelsUI,
                      );
                      const canSelect =
                        !isSold &&
                        canSelectShopItem(item.partType, reelsUI, coinsUI);
                      const isUpgradeOnly =
                        canSelect && coinsUI < dynamicPrice;
                      const isLowCoins = !isSold && !canSelect;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          disabled={isSold}
                          aria-disabled={!canSelect && !isSold ? true : undefined}
                          aria-pressed={isSelected}
                          data-selected={isSelected ? 'true' : undefined}
                          data-testid={`shop-item-${item.partType}`}
                          onClick={() => handleWorkshopSelectShopItem(item.id)}
                          style={{
                            backgroundColor: isSold ? '#09111d' : '#0f1c30',
                          }}
                          className={`relative h-full min-h-0 px-1 ${
                            isLandscapeCompact ? 'py-1' : 'py-1.5'
                          } rounded-xl flex flex-col items-center transition-all ${
                            isSold
                              ? 'border border-slate-700/70 opacity-45 cursor-not-allowed'
                              : isSelected
                                ? 'border-2 border-[#fef08a] ring-2 ring-amber-200/85 shadow-[0_0_12px_rgba(254,240,138,0.42)]'
                                : isLowCoins
                                  ? 'border border-slate-600/85 opacity-85'
                                  : isUpgradeOnly
                                    ? 'border border-emerald-400/75 hover:border-[#fef08a]/85'
                                    : 'border border-[#c99b43]/55 hover:border-[#fef08a]/80'
                          }`}>
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              data-testid="shop-selected-check"
                              className="absolute top-0.5 right-0.5 z-10 w-[18px] h-[18px] sm:w-5 sm:h-5 rounded-full bg-amber-300 text-slate-950 border border-white font-sans font-black text-[11px] leading-none flex items-center justify-center shadow">
                              ✓
                            </span>
                          )}
                          <span
                            className={`${
                              isLandscapeCompact
                                ? 'w-7 h-7'
                                : 'w-9 h-9 sm:w-10 sm:h-10'
                            } shrink-0 flex items-center justify-center`}>
                            <OpticalPartIcon
                              partId={item.partType}
                              lang={lang}
                              className="w-full h-full"
                            />
                          </span>
                          <span
                            className={`mt-1 px-0.5 ${
                              isLandscapeCompact
                                ? 'text-[10.5px] line-clamp-1'
                                : 'text-[11.5px] sm:text-[12.5px] line-clamp-2'
                            } font-sans font-bold text-slate-100 leading-[1.15] text-center max-w-full`}>
                            {pInfo.shopLabel}
                          </span>
                          <div
                            data-testid={`shop-price-row-${item.partType}`}
                            className="mt-auto shrink-0 pt-0.5 h-[20px] flex items-center justify-center gap-1 w-full">
                            {isSold ? (
                              <span
                                data-testid={`shop-sold-${item.partType}`}
                                className="font-sans text-[11px] sm:text-[12px] font-bold text-slate-400 leading-none whitespace-nowrap">
                                {txt.soldOutShort}
                              </span>
                            ) : (
                              <>
                                <span
                                  data-testid={`shop-price-${item.partType}`}
                                  className={`inline-flex items-center gap-0.5 font-sans font-bold tabular-nums text-[13px] min-[380px]:text-[14px] sm:text-[15px] leading-none whitespace-nowrap ${
                                    canSelect
                                      ? 'text-yellow-200'
                                      : 'text-amber-100/80'
                                  }`}>
                                  <CoinIcon size={13} />
                                  <span>{dynamicPrice}</span>
                                </span>
                                {isUpgradeOnly && (
                                  <span
                                    data-testid={`shop-upgrade-only-${item.partType}`}
                                    className="px-1 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/70 text-emerald-200 font-sans font-bold text-[8.5px] leading-none whitespace-nowrap">
                                    {lang === 'ja' ? '強化可' : 'Upgr'}
                                  </span>
                                )}
                                {isLowCoins && (
                                  <span
                                    data-testid={`shop-low-${item.partType}`}
                                    className="px-1 py-0.5 rounded bg-rose-950/95 border border-rose-400/75 text-rose-200 font-sans font-bold text-[9px] leading-none whitespace-nowrap">
                                    {txt.insufficientShort}
                                  </span>
                                )}
                              </>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {sparePartsUI.length > 0 && (
                    <div className="flex items-center gap-1 overflow-x-auto pt-0.5">
                      {sparePartsUI.map((partId, idx) => {
                        const pLabel = partTrans[partId].shopLabel;
                        const isPicked =
                          selectedPartPick?.source === 'spare' &&
                          selectedPartPick.index === idx;
                        const isFlashing = Boolean(
                          flashSlots[`spare-${idx}`],
                        );
                        return (
                          <button
                            key={`${partId}_${idx}`}
                            type="button"
                            onClick={() => handleWorkshopSelectSpare(idx)}
                            style={{backgroundColor: '#0f1c30'}}
                            className={`shrink-0 px-2 py-0.5 rounded-lg border flex items-center gap-1 ${
                              isFlashing ? 'animate-slot-flash' : ''
                            } ${
                              isPicked
                                ? 'border-yellow-300 ring-1 ring-yellow-300'
                                : 'border-[#c99b43]/55'
                            }`}>
                            <span className="w-5 h-5 flex items-center justify-center">
                              <OpticalPartIcon
                                partId={partId}
                                lang={lang}
                                className="w-full h-full"
                              />
                            </span>
                            <span className="font-sans text-[11px] font-bold text-slate-100 whitespace-nowrap">
                              {pLabel}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );

              const renderToolsGrid = () => (
                <div className="grid grid-cols-2 gap-1.5 h-full">
                  {/* Tool 1: Swap (Free / 0 Coins) */}
                  <button
                    type="button"
                    data-testid="tool-swap"
                    disabled={!canSwapAny}
                    onClick={() => handleWorkshopToggleTool('swap')}
                    className={`h-full min-h-[32px] px-2 py-1 rounded-xl border-2 flex items-center justify-between gap-1 text-left transition-all ${
                      activeWorkshopToolUI === 'swap' ||
                      selectedPartPick?.source === 'reel'
                        ? 'bg-amber-900/85 border-yellow-300 ring-2 ring-yellow-300'
                        : 'bg-[#17110c]/95 border-[#c99b43]/55 hover:border-amber-300'
                    }`}>
                    <span className="font-sans text-[11px] sm:text-xs font-bold text-amber-100 truncate">
                      ⇄ {txt.toolSwapTitle}
                    </span>
                    <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 font-sans text-[9px] font-bold">
                      {txt.resetWorkshopFreeTag}
                    </span>
                  </button>

                  {/* Tool 2: Remove Slot (4 Coins, min 5 slots) */}
                  <button
                    type="button"
                    data-testid="tool-remove"
                    disabled={!canRemoveAny}
                    onClick={() => handleWorkshopToggleTool('remove')}
                    className={`h-full min-h-[32px] px-2 py-1 rounded-xl border-2 flex items-center justify-between gap-1 text-left transition-all ${
                      !canRemoveAny
                        ? 'bg-[#0f1c30]/85 border-slate-700/80 opacity-90 cursor-not-allowed'
                        : activeWorkshopToolUI === 'remove'
                          ? 'bg-rose-900/85 border-yellow-300 ring-2 ring-yellow-300'
                          : 'bg-[#17110c]/95 border-[#c99b43]/55 hover:border-amber-300'
                    }`}>
                    <span className="font-sans text-[11px] sm:text-xs font-bold text-amber-100 truncate">
                      ✂ {txt.toolRemoveTitle}
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 font-sans font-bold tabular-nums text-xs">
                      <span
                        className={`inline-flex items-center gap-0.5 ${
                          canRemoveAny ? 'text-yellow-200' : 'text-amber-100/85'
                        }`}>
                        <CoinIcon size={12} />
                        <span>{REMOVE_SLOT_TOOL_COST}</span>
                      </span>
                      {coinsUI < REMOVE_SLOT_TOOL_COST && (
                        <span className="px-1 py-0.5 rounded bg-rose-950 border border-rose-400/75 text-rose-200 text-[9px] leading-none">
                          {txt.insufficientShort}
                        </span>
                      )}
                    </span>
                  </button>

                  {/* Tool 3: Restock (1, 2, 3... Coins) */}
                  <button
                    type="button"
                    data-testid="tool-restock"
                    disabled={!canRestock}
                    onClick={handleWorkshopRestock}
                    className={`h-full min-h-[32px] px-2 py-1 rounded-xl border-2 flex items-center justify-between gap-1 text-left transition-all ${
                      !canRestock
                        ? 'bg-[#0f1c30]/85 border-slate-700/80 opacity-90 cursor-not-allowed'
                        : 'bg-[#17110c]/95 border-[#c99b43]/55 hover:border-amber-300 active:scale-[0.99]'
                    }`}>
                    <span className="font-sans text-[11px] sm:text-xs font-bold text-amber-100 flex items-center gap-1 truncate">
                      <RotateCw size={11} className="shrink-0" />
                      <span className="truncate">{txt.toolRestockTitle}</span>
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 font-sans font-bold tabular-nums text-xs">
                      <span
                        className={`inline-flex items-center gap-0.5 ${
                          canRestock ? 'text-yellow-200' : 'text-amber-100/85'
                        }`}>
                        <CoinIcon size={12} />
                        <span>{restockCost}</span>
                      </span>
                      {!canRestock && (
                        <span className="px-1 py-0.5 rounded bg-rose-950 border border-rose-400/75 text-rose-200 text-[9px] leading-none">
                          {txt.insufficientShort}
                        </span>
                      )}
                    </span>
                  </button>

                  {/* Tool 4: Upgrade Wick */}
                  <button
                    type="button"
                    data-testid="tool-upgrade-wick"
                    disabled={!canUpgradeWick}
                    onClick={handleWorkshopUpgradeWick}
                    className={`h-full min-h-[32px] px-2 py-1 rounded-xl border-2 flex items-center justify-between gap-1 text-left transition-all ${
                      isWickMax
                        ? 'bg-[#0f1c30]/75 border-slate-700 opacity-75 cursor-not-allowed'
                        : !canUpgradeWick
                          ? 'bg-[#0f1c30]/85 border-slate-700/80 opacity-90 cursor-not-allowed'
                          : 'bg-[#1e130b]/95 border-[#c99b43]/70 hover:border-amber-200 active:scale-[0.99]'
                    }`}>
                    <span className="font-sans text-[11px] sm:text-xs font-bold text-amber-100 flex items-center gap-1 truncate tabular-nums">
                      <Flame
                        size={11}
                        className="text-amber-300 shrink-0"
                      />
                      <span className="truncate">
                        {isWickMax
                          ? lang === 'ja'
                            ? `灯芯 ${wickLevelUI}`
                            : `Wick ${wickLevelUI}`
                          : lang === 'ja'
                            ? `灯芯 ${wickLevelUI}→${wickLevelUI + 1}`
                            : `Wick ${wickLevelUI}→${wickLevelUI + 1}`}
                      </span>
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 font-sans font-bold tabular-nums text-xs">
                      {isWickMax ? (
                        <span className="text-[10px] text-slate-300">
                          {txt.maxTierBadge}
                        </span>
                      ) : (
                        <>
                          <span
                            className={`inline-flex items-center gap-0.5 ${
                              canUpgradeWick
                                ? 'text-yellow-200'
                                : 'text-amber-100/85'
                            }`}>
                            <CoinIcon size={12} />
                            <span>{wickUpgradeCost}</span>
                          </span>
                          {!canUpgradeWick && (
                            <span className="px-1 py-0.5 rounded bg-rose-950 border border-rose-400/75 text-rose-200 text-[9px] leading-none">
                              {txt.insufficientShort}
                            </span>
                          )}
                        </>
                      )}
                    </span>
                  </button>

                  {/* Tool 5: Increase Spring Capacity */}
                  <button
                    type="button"
                    data-testid="tool-upgrade-springs"
                    disabled={!canUpgradeSpringCap}
                    onClick={handleWorkshopUpgradeSprings}
                    className={`h-full min-h-[32px] px-2 py-1 rounded-xl border-2 flex items-center justify-between gap-1 text-left transition-all ${
                      isSpringCapMax
                        ? 'bg-[#0f1c30]/75 border-slate-700 opacity-75 cursor-not-allowed'
                        : !canUpgradeSpringCap
                          ? 'bg-[#0f1c30]/85 border-slate-700/80 opacity-90 cursor-not-allowed'
                          : 'bg-[#1e130b]/95 border-[#c99b43]/70 hover:border-amber-200 active:scale-[0.99]'
                    }`}>
                    <span className="font-sans text-[11px] sm:text-xs font-bold text-amber-100 flex items-center gap-1 truncate tabular-nums">
                      <Sparkles
                        size={11}
                        className="text-amber-300 shrink-0"
                      />
                      <span className="truncate">
                        {isSpringCapMax
                          ? lang === 'ja'
                            ? `ゼンマイ ${springsMaxUI}`
                            : `Springs ${springsMaxUI}`
                          : lang === 'ja'
                            ? `ゼンマイ ${springsMaxUI}→${springsMaxUI + 1}`
                            : `Springs ${springsMaxUI}→${springsMaxUI + 1}`}
                      </span>
                    </span>
                    <span className="shrink-0 inline-flex items-center gap-1 font-sans font-bold tabular-nums text-xs">
                      {isSpringCapMax ? (
                        <span className="text-[10px] text-slate-300">
                          {txt.maxTierBadge}
                        </span>
                      ) : (
                        <>
                          <span
                            className={`inline-flex items-center gap-0.5 ${
                              canUpgradeSpringCap
                                ? 'text-yellow-200'
                                : 'text-amber-100/85'
                            }`}>
                            <CoinIcon size={12} />
                            <span>{springCapUpgradeCost}</span>
                          </span>
                          {!canUpgradeSpringCap && (
                            <span className="px-1 py-0.5 rounded bg-rose-950 border border-rose-400/75 text-rose-200 text-[9px] leading-none">
                              {txt.insufficientShort}
                            </span>
                          )}
                        </>
                      )}
                    </span>
                  </button>

                  {/* Tool 6: Reset Workshop (Free) */}
                  <button
                    type="button"
                    data-testid="workshop-reset"
                    disabled={!hasEntrySnap}
                    onClick={handleWorkshopReset}
                    className="h-full min-h-[32px] px-2 py-1 rounded-xl bg-slate-800/95 hover:bg-slate-700 active:scale-[0.99] disabled:opacity-50 border-2 border-[#c99b43]/55 text-amber-100 font-sans font-bold text-[11px] sm:text-xs flex items-center justify-between gap-1 transition-all">
                    <span className="flex items-center gap-1 truncate">
                      <RotateCw size={11} className="shrink-0" />
                      <span className="truncate">{txt.resetWorkshopBtn}</span>
                    </span>
                    <span className="shrink-0 px-1.5 py-0.5 rounded bg-emerald-500/25 border border-emerald-400/60 text-emerald-200 text-[9px] font-bold">
                      {txt.resetWorkshopFreeTag}
                    </span>
                  </button>
                </div>
              );

              const renderUndoRedoButtons = (compact = false) => (
                <div className="flex items-center gap-1 shrink-0 h-full">
                  <button
                    type="button"
                    data-testid="workshop-undo"
                    disabled={undoStackUI.length === 0}
                    aria-label={txt.undoAria}
                    onClick={handleWorkshopUndo}
                    className={`${
                      compact ? 'h-full px-1.5' : 'h-[28px] px-2'
                    } rounded-lg border font-sans font-bold text-[11px] sm:text-xs tabular-nums flex items-center justify-center gap-0.5 whitespace-nowrap shrink-0 transition-colors ${
                      undoStackUI.length > 0
                        ? 'bg-[#1b273b] hover:bg-slate-700 active:scale-[0.96] border-[#c99b43]/65 text-amber-100 shadow-sm'
                        : 'bg-[#0b1320] border-slate-700/60 text-slate-500 opacity-55 cursor-not-allowed'
                    }`}>
                    <span aria-hidden="true">↶</span>
                    <span>{undoStackUI.length}</span>
                  </button>
                  <button
                    type="button"
                    data-testid="workshop-redo"
                    disabled={redoStackUI.length === 0}
                    aria-label={txt.redoAria}
                    onClick={handleWorkshopRedo}
                    className={`${
                      compact ? 'h-full px-1.5' : 'h-[28px] px-2'
                    } rounded-lg border font-sans font-bold text-[11px] sm:text-xs tabular-nums flex items-center justify-center gap-0.5 whitespace-nowrap shrink-0 transition-colors ${
                      redoStackUI.length > 0
                        ? 'bg-[#1b273b] hover:bg-slate-700 active:scale-[0.96] border-[#c99b43]/65 text-amber-100 shadow-sm'
                        : 'bg-[#0b1320] border-slate-700/60 text-slate-500 opacity-55 cursor-not-allowed'
                    }`}>
                    <span aria-hidden="true">↷</span>
                    <span>{redoStackUI.length}</span>
                  </button>
                </div>
              );

              const renderTestSpinAndOutputsBar = () => (
                <div className="flex items-center justify-between gap-1.5 shrink-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span
                      data-testid="workshop-wick-springs-badge"
                      className="px-1.5 py-0.5 rounded bg-[#0f1c30] border border-[#c99b43]/45 text-amber-200 font-sans text-[10px] sm:text-[11px] font-bold tabular-nums whitespace-nowrap">
                      {formatWorkshopWickSpringsBadge(
                        lang,
                        wickLevelUI,
                        springsMaxUI,
                      )}
                    </span>
                    {renderUndoRedoButtons(false)}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <div className="flex items-center gap-1 px-2 h-[28px] rounded-lg bg-[#091220] border border-[#c99b43]/45 font-sans text-xs font-bold tabular-nums text-amber-200 whitespace-nowrap">
                      {LANE_SYMBOLS.map((sym, r) => (
                        <span key={sym}>
                          {sym}:{workshopPreviewSolution.laneOutputs[r]}
                        </span>
                      ))}
                    </div>
                    {workshopPreviewSolution.matchMultiplier > 1 && (
                      <span
                        data-testid="workshop-match-badge"
                        className="px-2 py-0.5 rounded-full bg-gradient-to-r from-amber-300 to-yellow-200 text-slate-950 font-sans text-[11px] font-black tabular-nums whitespace-nowrap">
                        {formatMatchBadge(
                          lang,
                          workshopPreviewSolution.matchMultiplier,
                        )}
                      </span>
                    )}
                    <button
                      type="button"
                      data-testid="workshop-test-spin"
                      onClick={handleWorkshopRandomTestSpin}
                      className="h-[28px] px-2.5 rounded-lg bg-[#2e1c10] hover:bg-[#3f2716] active:scale-[0.97] border border-[#c99b43]/60 text-amber-100 font-sans text-xs font-bold whitespace-nowrap flex items-center gap-1">
                      <RotateCw size={12} />
                      <span>{txt.testSpin}</span>
                    </button>
                  </div>
                </div>
              );

              const renderTabsAndTestSpinBar = () => (
                <div
                  className={`${
                    isLandscapeCompact ? 'h-[30px]' : 'h-[32px]'
                  } shrink-0 w-full flex items-center justify-between gap-1`}>
                  <div className="flex items-center gap-1 h-full min-w-0 shrink-0">
                    <div
                      role="tablist"
                      aria-label={txt.workshopTitle}
                      className="grid grid-cols-2 p-0.5 rounded-xl bg-[#110a06] border border-[#c99b43]/50 h-full shrink-0">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={workshopTabUI === 'parts'}
                        data-testid="workshop-tab-parts"
                        onClick={() => {
                          gameAudio.playCrispClick();
                          setWorkshopTabUI('parts');
                        }}
                        className={`px-1.5 sm:px-2.5 rounded-lg font-sans font-bold text-[11px] sm:text-xs whitespace-nowrap transition-colors flex items-center justify-center ${
                          workshopTabUI === 'parts'
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-amber-100/80 hover:bg-slate-800/70'
                        }`}>
                        {txt.workshopTabParts}
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={workshopTabUI === 'tools'}
                        data-testid="workshop-tab-tools"
                        onClick={() => {
                          gameAudio.playCrispClick();
                          setWorkshopTabUI('tools');
                        }}
                        className={`px-1.5 sm:px-2.5 rounded-lg font-sans font-bold text-[11px] sm:text-xs whitespace-nowrap transition-colors flex items-center justify-center ${
                          workshopTabUI === 'tools'
                            ? 'bg-amber-400 text-slate-950 shadow'
                            : 'text-amber-100/80 hover:bg-slate-800/70'
                        }`}>
                        {txt.workshopTabTools}
                      </button>
                    </div>
                    {renderUndoRedoButtons(true)}
                  </div>

                  <div className="flex items-center gap-1 min-w-0 shrink-0">
                    <div
                      aria-label={
                        lang === 'ja' ? '試し回転出力' : 'Test Spin Output'
                      }
                      className={`flex items-center gap-1 px-1 sm:px-1.5 ${
                        isLandscapeCompact ? 'h-[26px]' : 'h-[28px]'
                      } rounded-lg bg-[#091220] border border-[#c99b43]/45 font-sans text-[10px] sm:text-[11px] font-bold tabular-nums text-amber-200 whitespace-nowrap`}>
                      {LANE_SYMBOLS.map((sym, r) => (
                        <span key={sym}>
                          {sym}
                          {workshopPreviewSolution.laneOutputs[r]}
                        </span>
                      ))}
                    </div>
                    {workshopPreviewSolution.matchMultiplier > 1 && (
                      <span
                        data-testid="workshop-match-badge"
                        className="px-1 py-0.5 rounded-full bg-amber-300 text-slate-950 font-sans text-[9.5px] font-black tabular-nums whitespace-nowrap">
                        ×{workshopPreviewSolution.matchMultiplier}
                      </span>
                    )}
                    <button
                      type="button"
                      data-testid="workshop-test-spin"
                      onClick={handleWorkshopRandomTestSpin}
                      className={`${
                        isLandscapeCompact ? 'h-[26px]' : 'h-[28px]'
                      } px-1.5 sm:px-2 rounded-lg bg-[#2e1c10] hover:bg-[#3f2716] active:scale-[0.97] border border-[#c99b43]/60 text-amber-100 font-sans text-[10.5px] sm:text-xs font-bold whitespace-nowrap flex items-center gap-1 shrink-0`}>
                      <RotateCw size={11} />
                      <span>{txt.testSpin}</span>
                    </button>
                  </div>
                </div>
              );

              const maxReelLen = Math.max(
                DEFAULT_SLOTS_PER_REEL,
                ...reelsUI.map((r) => r.length),
              );

              const renderReelBoard = () => (
                <div
                  ref={workshopGridRef}
                  className={`relative flex-1 min-h-0 grid ${
                    reelsUI.length >= 4
                      ? 'grid-cols-4 gap-1.5 sm:gap-2'
                      : 'grid-cols-3 gap-1.5 sm:gap-2.5'
                  }`}>
                  {workshopMatchVisuals &&
                    workshopMatchVisuals.rows.length > 0 && (
                      <svg
                        viewBox={`0 0 ${workshopMatchVisuals.w} ${workshopMatchVisuals.h}`}
                        className="absolute inset-0 w-full h-full pointer-events-none z-[5] overflow-visible">
                        {workshopMatchVisuals.rows.map((mr) =>
                          mr.aligned ? (
                            <rect
                              key={`ws-match-${mr.row}`}
                              data-workshop-matched-row={mr.row}
                              x={mr.unionRect.x - 1}
                              y={mr.unionRect.y - 1}
                              width={mr.unionRect.w + 2}
                              height={mr.unionRect.h + 2}
                              rx={9}
                              fill="none"
                              stroke="#fde047"
                              strokeWidth={2}
                            />
                          ) : (
                            <g
                              key={`ws-match-${mr.row}`}
                              data-workshop-matched-row={mr.row}>
                              <polyline
                                points={mr.rects
                                  .map(
                                    (r) =>
                                      `${r.x + r.w / 2},${r.y + r.h / 2}`,
                                  )
                                  .join(' ')}
                                fill="none"
                                stroke="rgba(253, 224, 71, 0.78)"
                                strokeWidth={1.75}
                                strokeDasharray="4 3"
                              />
                              {mr.rects.map((r, ri) => (
                                <rect
                                  key={ri}
                                  x={r.x - 1}
                                  y={r.y - 1}
                                  width={r.w + 2}
                                  height={r.h + 2}
                                  rx={8}
                                  fill="none"
                                  stroke="#fde047"
                                  strokeWidth={1.75}
                                />
                              ))}
                            </g>
                          ),
                        )}
                      </svg>
                    )}

                  {reelsUI.map((ring, col) => {
                    const pos = wrapSlot(
                      workshopPreviewPos[col] ?? 0,
                      ring.length,
                    );
                    const visibleIndices = getVisibleIndices(
                      pos,
                      ring.length,
                      NUM_ROWS,
                    );
                    const isMinLengthReel = ring.length <= MIN_REEL_LENGTH;
                    const isColPulsing = workshopColumnPulse?.col === col;
                    const isColPulseUp =
                      isColPulsing && workshopColumnPulse?.dir === -1;
                    const isColPulseDown =
                      isColPulsing && workshopColumnPulse?.dir === 1;
                    const stepBtnHeightClass = isLandscapeCompact
                      ? 'h-[38px]'
                      : 'h-[40px] sm:h-[42px]';

                    return (
                      <div
                        key={col}
                        data-testid={`workshop-reel-col-${col}`}
                        data-col-pulse={
                          isColPulseUp
                            ? 'up'
                            : isColPulseDown
                              ? 'down'
                              : undefined
                        }
                        className="min-w-0 h-full min-h-0 flex flex-col gap-[3px]">
                        {/* Row 1: Centered Full-Width Column Title */}
                        <button
                          type="button"
                          data-testid={`workshop-col-title-${col}`}
                          aria-label={formatReelHeaderAria(
                            lang,
                            col + 1,
                            ring.length,
                          )}
                          onClick={() => {
                            gameAudio.playCrispClick();
                            setBreakdownReelColUI(col);
                          }}
                          className={`h-[22px] shrink-0 w-full rounded-md flex items-center justify-center ${
                            reelsUI.length >= 4
                              ? 'text-[12.5px] sm:text-[14px]'
                              : 'text-[14px]'
                          } leading-[22px] font-sans font-semibold tabular-nums whitespace-nowrap text-center transition-colors underline decoration-dotted decoration-amber-300/70 underline-offset-[3px] hover:bg-amber-900/35 active:scale-[0.98] ${
                            isColPulsing
                              ? 'text-yellow-200'
                              : 'text-amber-200/95 hover:text-amber-100'
                          }`}>
                          {formatWorkshopReelHeader(lang, col + 1, ring.length)}
                        </button>

                        {/* Row 2: Side-by-Side Full-Surface ▲ and ▼ Buttons (40–42px tall, 4px gap) */}
                        <div className="grid grid-cols-2 gap-1 shrink-0 w-full">
                          <button
                            type="button"
                            data-testid={`workshop-step-up-${col}`}
                            onClick={() => handleWorkshopTestSpinCol(col, -1)}
                            aria-label={formatTestSpinAria(lang, col + 1, 'up')}
                            className={`w-full ${stepBtnHeightClass} rounded-lg border font-sans font-bold text-[15px] leading-none flex items-center justify-center transition-all active:scale-[0.96] active:bg-amber-500/45 ${
                              isColPulseUp
                                ? 'bg-amber-500/35 border-[#fef08a] text-yellow-100 shadow-[0_0_10px_rgba(254,240,138,0.55)]'
                                : 'bg-[#162033] hover:bg-slate-700/95 border-[#c99b43]/60 text-amber-100 shadow-sm'
                            }`}>
                            <span aria-hidden="true">▲</span>
                          </button>
                          <button
                            type="button"
                            data-testid={`workshop-step-down-${col}`}
                            onClick={() => handleWorkshopTestSpinCol(col, 1)}
                            aria-label={formatTestSpinAria(
                              lang,
                              col + 1,
                              'down',
                            )}
                            className={`w-full ${stepBtnHeightClass} rounded-lg border font-sans font-bold text-[15px] leading-none flex items-center justify-center transition-all active:scale-[0.96] active:bg-amber-500/45 ${
                              isColPulseDown
                                ? 'bg-amber-500/35 border-[#fef08a] text-yellow-100 shadow-[0_0_10px_rgba(254,240,138,0.55)]'
                                : 'bg-[#162033] hover:bg-slate-700/95 border-[#c99b43]/60 text-amber-100 shadow-sm'
                            }`}>
                            <span aria-hidden="true">▼</span>
                          </button>
                        </div>

                        {/* Column Track: Real Drum (slots 0..ring.length-1) + Dark Woodgrain Shortened Tail (rowIdx >= ring.length) */}
                        <div
                          style={{
                            gridTemplateRows: `repeat(${maxReelLen}, minmax(0, 1fr))`,
                          }}
                          className="flex-1 min-h-0 grid gap-[2px]">
                          {/* Thin brass outer column frame wrapping ONLY existing slots */}
                          <div
                            style={{
                              gridRow: `1 / span ${ring.length}`,
                              gridTemplateRows: `repeat(${ring.length}, minmax(0, 1fr))`,
                            }}
                            className={`relative min-h-0 grid gap-[2px] p-[3px] rounded-xl border bg-[#09111f]/90 transition-all ${
                              isColPulseUp
                                ? 'animate-ws-col-up border-[#fef08a] ring-1 ring-amber-200/75 shadow-[0_0_14px_rgba(254,240,138,0.48),inset_0_0_10px_rgba(254,240,138,0.16)]'
                                : isColPulseDown
                                  ? 'animate-ws-col-down border-[#fef08a] ring-1 ring-amber-200/75 shadow-[0_0_14px_rgba(254,240,138,0.48),inset_0_0_10px_rgba(254,240,138,0.16)]'
                                  : 'border-[#c99b43]/55'
                            }`}>
                            {isColPulsing && workshopColumnPulse && (
                              <div
                                key={workshopColumnPulse.nonce}
                                aria-hidden="true"
                                className={`pointer-events-none absolute inset-0 rounded-xl z-[4] ${
                                  isColPulseUp
                                    ? 'animate-ws-sweep-up bg-gradient-to-t from-transparent via-amber-200/20 to-amber-100/35'
                                    : 'animate-ws-sweep-down bg-gradient-to-b from-transparent via-amber-200/20 to-amber-100/35'
                                }`}
                              />
                            )}
                            {ring.map((slotObj, slotIdx) => {
                              const partId = getSlotPartType(slotObj);
                              const emberVal = getSlotEmberValue(slotObj);
                              const isGlassSlot = partId === 'glass';
                              const slotValueBadge = getOpticalPartValueBadge(
                                partId,
                                emberVal,
                              );
                              const visRow = visibleIndices.indexOf(slotIdx);
                              const isVisible = visRow !== -1;

                              const prevVisRow =
                                slotIdx > 0
                                  ? visibleIndices.indexOf(slotIdx - 1)
                                  : -1;
                              const nextVisRow =
                                slotIdx < ring.length - 1
                                  ? visibleIndices.indexOf(slotIdx + 1)
                                  : -1;
                              const contTop =
                                isVisible &&
                                prevVisRow !== -1 &&
                                visRow === (prevVisRow + 1) % NUM_ROWS;
                              const contBot =
                                isVisible &&
                                nextVisRow !== -1 &&
                                nextVisRow === (visRow + 1) % NUM_ROWS;

                              const isPendingConfirmTarget =
                                pendingShopReplaceUI?.col === col &&
                                pendingShopReplaceUI?.slot === slotIdx &&
                                activeShopItem !== null;
                              const isPicked =
                                (selectedPartPick?.source === 'reel' &&
                                  selectedPartPick.col === col &&
                                  selectedPartPick.slot === slotIdx) ||
                                isPendingConfirmTarget;
                              const evalRes = activeShopItem
                                ? evaluatePartPlacement({
                                    source: 'workshop',
                                    partType: activeShopItem.partType,
                                    targetCol: col,
                                    targetSlotIdx: slotIdx,
                                    reels: reelsUI,
                                    coins: coinsUI,
                                  })
                                : null;
                              const pendingTransitionText =
                                isPendingConfirmTarget && evalRes?.canPlace
                                  ? evalRes.actionType === 'upgrade'
                                    ? evalRes.beforePartType === 'flame1'
                                      ? '+1→+2'
                                      : evalRes.beforePartType === 'flame2'
                                        ? '+2→+3'
                                        : evalRes.beforePartType === 'lens2'
                                          ? '×2→×3'
                                          : evalRes.beforePartType === 'lens3'
                                            ? '×3→×4'
                                            : evalRes.upgradeBadge ??
                                              txt.pendingSlotConfirmBadge
                                    : evalRes.beforePartType === 'ember' &&
                                        activeShopItem?.partType === 'ember'
                                      ? `+${evalRes.beforeEmberValue ?? emberVal}→+1`
                                      : txt.pendingSlotConfirmBadge
                                  : null;
                              const swapBlocked =
                                !activeShopItem &&
                                selectedPartPick?.source === 'reel' &&
                                (selectedPartPick.col !== col ||
                                  selectedPartPick.slot !== slotIdx)
                                  ? !evaluateSlotSwap(
                                      reelsUI,
                                      {
                                        col: selectedPartPick.col,
                                        slotIdx: selectedPartPick.slot,
                                      },
                                      {col, slotIdx},
                                    ).canSwap
                                  : false;
                              const isPlacePreview =
                                evalRes?.intendedAction === 'place' &&
                                evalRes.canPlace;
                              const isUpgradePreview =
                                evalRes?.intendedAction === 'upgrade' &&
                                evalRes.canPlace;
                              const isUpgradeInsufficient =
                                evalRes?.intendedAction === 'upgrade' &&
                                evalRes.reason === 'insufficient_coins';
                              const isMaxTierSlot =
                                evalRes?.reason === 'max_tier';
                              const isReelCapSlot =
                                evalRes?.reason === 'reel_cap' || swapBlocked;
                              const isSamePartSlot =
                                evalRes?.reason === 'already_same';
                              const isRemoveLocked =
                                activeWorkshopToolUI === 'remove' &&
                                isMinLengthReel;
                              const isFlashing = Boolean(
                                flashSlots[`reel-${col}-${slotIdx}`],
                              );
                              const showCornerMarks = isPicked || isFlashing;

                              return (
                                <div
                                  key={slotIdx}
                                  className="relative h-full min-h-0 flex">
                                  {/* Thin brass/ivory side brackets along column edges marking Night-window 3 slots */}
                                  {isVisible && (
                                    <>
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          top: contTop ? '-2px' : '1px',
                                          bottom: contBot ? '-2px' : '1px',
                                        }}
                                        className={`absolute -left-[3px] w-[4px] pointer-events-none z-[3] border-l-[2px] transition-colors ${
                                          isColPulsing
                                            ? 'border-[#fef08a] shadow-[0_0_8px_rgba(254,240,138,0.85)]'
                                            : 'border-[#e7c578]/85'
                                        } ${
                                          !contTop
                                            ? 'border-t-[1.5px] rounded-tl-[3px]'
                                            : ''
                                        } ${
                                          !contBot
                                            ? 'border-b-[1.5px] rounded-bl-[3px]'
                                            : ''
                                        }`}
                                      />
                                      <span
                                        aria-hidden="true"
                                        style={{
                                          top: contTop ? '-2px' : '1px',
                                          bottom: contBot ? '-2px' : '1px',
                                        }}
                                        className={`absolute -right-[3px] w-[4px] pointer-events-none z-[3] border-r-[2px] transition-colors ${
                                          isColPulsing
                                            ? 'border-[#fef08a] shadow-[0_0_8px_rgba(254,240,138,0.85)]'
                                            : 'border-[#e7c578]/85'
                                        } ${
                                          !contTop
                                            ? 'border-t-[1.5px] rounded-tr-[3px]'
                                            : ''
                                        } ${
                                          !contBot
                                            ? 'border-b-[1.5px] rounded-br-[3px]'
                                            : ''
                                        }`}
                                      />
                                    </>
                                  )}

                                  {/* Non-color-only 4 corner L-brackets / tick marks around selected/target slot */}
                                  {showCornerMarks && (
                                    <div
                                      aria-hidden="true"
                                      data-testid={`workshop-corner-marks-${col}-${slotIdx}`}
                                      className="absolute -inset-[2px] pointer-events-none z-20">
                                      <span className="absolute top-0 left-0 w-2.5 h-2.5 border-t-[2.5px] border-l-[2.5px] border-white rounded-tl-[3px]" />
                                      <span className="absolute top-0 right-0 w-2.5 h-2.5 border-t-[2.5px] border-r-[2.5px] border-white rounded-tr-[3px]" />
                                      <span className="absolute bottom-0 left-0 w-2.5 h-2.5 border-b-[2.5px] border-l-[2.5px] border-white rounded-bl-[3px]" />
                                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 border-b-[2.5px] border-r-[2.5px] border-white rounded-br-[3px]" />
                                    </div>
                                  )}

                                  <button
                                    ref={(el) => {
                                      workshopSlotRefs.current[
                                        `${col}-${slotIdx}`
                                      ] = el;
                                    }}
                                    type="button"
                                    data-testid={`workshop-slot-${col}-${slotIdx}`}
                                    data-slot-index={slotIdx}
                                    data-slot-empty={
                                      isGlassSlot ? 'true' : 'false'
                                    }
                                    data-visible-row={
                                      isVisible ? visRow : undefined
                                    }
                                    data-selected={isPicked ? 'true' : undefined}
                                    data-pending-confirm={
                                      pendingTransitionText ? 'true' : undefined
                                    }
                                    aria-pressed={isPicked}
                                    aria-label={`${slotIdx + 1}: ${formatPartDisplayName(lang, partId, emberVal)}`}
                                    onClick={() =>
                                      handleWorkshopSelectReelSlot(col, slotIdx)
                                    }
                                    style={
                                      pendingTransitionText
                                        ? {backgroundColor: '#1a1a10'}
                                        : isGlassSlot
                                          ? {
                                              backgroundColor: '#0e1d36',
                                              backgroundImage:
                                                'repeating-linear-gradient(135deg, rgba(148,185,232,0.10) 0px, rgba(148,185,232,0.10) 3px, transparent 3px, transparent 8px)',
                                            }
                                          : {backgroundColor: '#0f1c30'}
                                    }
                                    className={`relative w-full h-full min-h-0 overflow-hidden p-0.5 rounded-lg flex items-center justify-center transition-all opacity-100 ${
                                      isFlashing ? 'animate-slot-flash' : ''
                                    } ${
                                      pendingTransitionText
                                        ? 'border-2 border-dashed border-amber-300 animate-pending-slot z-10'
                                        : isPicked
                                          ? 'border-2 border-[#fef08a] ring-2 ring-amber-200/85 shadow-[0_0_12px_rgba(254,240,138,0.65)] z-10'
                                          : isRemoveLocked
                                            ? 'border border-slate-700/60 opacity-65'
                                            : isMaxTierSlot ||
                                                isReelCapSlot ||
                                                isSamePartSlot
                                              ? 'border border-rose-400/75 opacity-80'
                                              : isUpgradePreview
                                                ? 'border border-amber-300/90'
                                                : isPlacePreview
                                                  ? 'border border-emerald-300/85'
                                                  : isUpgradeInsufficient
                                                    ? 'border border-amber-400/60'
                                                    : isColPulsing && isVisible
                                                      ? 'border border-[#e7c578]/80'
                                                      : isGlassSlot
                                                        ? 'border border-[#335076] hover:border-[#c99b43]/80'
                                                        : 'border border-[#1f3554] hover:border-[#c99b43]/75'
                                    }`}>
                                    <OpticalPartIcon
                                      partId={partId}
                                      emberValue={emberVal}
                                      hideValueBadge={true}
                                      lang={lang}
                                      className={`w-full h-full max-h-[44px] sm:max-h-[50px] ${
                                        pendingTransitionText
                                          ? 'opacity-30'
                                          : isGlassSlot
                                            ? 'opacity-75'
                                            : ''
                                      }`}
                                    />
                                    {/* Current value badge anchored cleanly at bottom-right so it NEVER collides with top-left outcome pills */}
                                    {slotValueBadge &&
                                      !pendingTransitionText && (
                                        <span
                                          data-testid={`slot-value-badge-${col}-${slotIdx}`}
                                          style={{color: slotValueBadge.color}}
                                          className="pointer-events-none absolute bottom-0.5 right-0.5 z-[4] px-1 py-[1.5px] rounded-[4px] bg-[#07111f]/95 border border-white/25 font-sans text-[10px] sm:text-[11px] font-black leading-none tabular-nums whitespace-nowrap shadow-[0_1px_3px_rgba(0,0,0,0.85)]">
                                          {slotValueBadge.text}
                                        </span>
                                      )}
                                    {pendingTransitionText && (
                                      <span
                                        data-testid={`pending-confirm-label-${col}-${slotIdx}`}
                                        className="pointer-events-none absolute inset-x-0.5 top-1/2 -translate-y-1/2 z-[7] px-1 py-0.5 rounded-md bg-slate-950/95 border border-amber-300 text-amber-200 font-sans text-[10px] sm:text-[11px] font-black leading-none text-center tabular-nums shadow-[0_2px_8px_rgba(0,0,0,0.85)] whitespace-nowrap">
                                        {pendingTransitionText}
                                      </span>
                                    )}
                                    {evalRes && !pendingTransitionText
                                      ? (() => {
                                          let badgeText = '';
                                          let badgeClass = '';
                                          if (evalRes.reason === 'reel_cap') {
                                            badgeText = txt.slotBadgeCap;
                                            badgeClass =
                                              'bg-rose-950/95 border-rose-400/85 text-rose-200';
                                          } else if (
                                            evalRes.reason === 'max_tier'
                                          ) {
                                            badgeText = txt.slotBadgeMax;
                                            badgeClass =
                                              'bg-slate-800/95 border-slate-500/80 text-slate-300';
                                          } else if (
                                            evalRes.reason === 'already_same'
                                          ) {
                                            badgeText =
                                              txt.workshopSamePartBadge;
                                            badgeClass =
                                              'bg-slate-800/95 border-slate-500/80 text-slate-300';
                                          } else if (
                                            evalRes.intendedAction === 'place'
                                          ) {
                                            badgeText = '＋';
                                            badgeClass = evalRes.canPlace
                                              ? 'bg-emerald-400 border-emerald-100 text-slate-950 shadow-sm'
                                              : 'bg-amber-950/85 border-amber-500/50 text-amber-200/75 opacity-75';
                                          } else if (
                                            evalRes.intendedAction === 'upgrade'
                                          ) {
                                            const nextVal =
                                              evalRes.afterPartType
                                                ? getOpticalPartValueBadge(
                                                    evalRes.afterPartType,
                                                  )?.text
                                                : null;
                                            badgeText = nextVal
                                              ? `▲ ${nextVal}`
                                              : '▲';
                                            badgeClass = evalRes.canPlace
                                              ? 'bg-amber-300 border-yellow-100 text-slate-950 shadow-sm'
                                              : 'bg-amber-950/85 border-amber-500/50 text-amber-200/75 opacity-75';
                                          } else if (
                                            evalRes.intendedAction === 'replace'
                                          ) {
                                            badgeText = evalRes.canPlace
                                              ? '↔'
                                              : txt.insufficientShort;
                                            badgeClass = evalRes.canPlace
                                              ? 'bg-sky-300 border-sky-100 text-slate-950 shadow-sm'
                                              : 'bg-rose-950/95 border-rose-400/75 text-rose-200';
                                          }
                                          if (!badgeText) return null;
                                          return (
                                            <span
                                              data-testid={`slot-action-badge-${col}-${slotIdx}`}
                                              data-action-type={
                                                evalRes.actionType
                                              }
                                              data-intended-action={
                                                evalRes.intendedAction
                                              }
                                              data-reason={evalRes.reason}
                                              className={`pointer-events-none absolute top-0.5 left-0.5 z-[5] px-1 py-0.5 rounded-[4px] border font-sans text-[9px] font-black leading-none tabular-nums flex items-center justify-center whitespace-nowrap ${badgeClass}`}>
                                              {badgeText}
                                            </span>
                                          );
                                        })()
                                      : swapBlocked && (
                                          <span
                                            data-testid={`slot-action-badge-${col}-${slotIdx}`}
                                            className="pointer-events-none absolute top-0.5 left-0.5 z-[5] px-1 py-0.5 rounded-[4px] border bg-rose-950/95 border-rose-400/85 text-rose-200 font-sans text-[9px] font-black leading-none flex items-center justify-center whitespace-nowrap">
                                            {txt.slotBadgeCap}
                                          </span>
                                        )}
                                  </button>
                                </div>
                              );
                            })}
                          </div>

                          {/* Shortened-column tail (rowIdx >= ring.length): reveals recessed dark workshop woodgrain (NO navy socket, NO hatching, NO button chrome) */}
                          {ring.length < maxReelLen && (
                            <div
                              aria-hidden="true"
                              data-testid={`workshop-shortened-tail-${col}`}
                              data-missing-slots={maxReelLen - ring.length}
                              style={{
                                gridRow: `${ring.length + 1} / span ${maxReelLen - ring.length}`,
                                backgroundColor: 'rgba(18, 10, 5, 0.42)',
                                backgroundImage:
                                  'repeating-linear-gradient(90deg, rgba(46, 26, 14, 0.32) 0px, rgba(46, 26, 14, 0.32) 3px, transparent 3px, transparent 18px, rgba(16, 9, 5, 0.28) 18px, rgba(16, 9, 5, 0.28) 21px, transparent 21px, transparent 42px)',
                                boxShadow:
                                  'inset 0 3px 8px rgba(0, 0, 0, 0.48)',
                              }}
                              className="pointer-events-none select-none rounded-xl"
                            />
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              );

              const isNextNightComingSoon =
                workshopModeUI === 'dawn' &&
                !hasNightConfig(workshopTargetNightUI);

              const renderSetSailButton = () => (
                <button
                  type="button"
                  disabled={isNextNightComingSoon}
                  data-testid="workshop-set-sail"
                  data-coming-soon={isNextNightComingSoon ? 'true' : undefined}
                  onClick={handleWorkshopRequestDeparture}
                  style={{
                    marginBottom: 'env(safe-area-inset-bottom, 0px)',
                  }}
                  className={`w-full ${
                    isLandscapeCompact
                      ? 'h-[42px] text-sm sm:text-base'
                      : 'h-[50px] text-[16px] sm:text-[19px]'
                  } shrink-0 px-4 rounded-2xl font-black shadow-xl flex items-center justify-center gap-2 transition-all ${
                    isNextNightComingSoon
                      ? 'bg-slate-800/95 text-amber-200/95 border-2 border-[#c99b43]/55 cursor-not-allowed'
                      : 'bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 active:scale-[0.99] text-slate-950 border-2 border-amber-100'
                  }`}>
                  <Anchor size={isLandscapeCompact ? 17 : 20} />
                  <span className="truncate">
                    {isNextNightComingSoon
                      ? formatWorkshopNextNight(lang, workshopTargetNightUI)
                      : workshopModeUI === 'retry'
                        ? formatRetryNightButton(lang, workshopTargetNightUI)
                        : formatSetSailNightButton(lang, workshopTargetNightUI)}
                  </span>
                </button>
              );

              return (
                <div
                  className="absolute inset-0 z-20 overflow-hidden flex flex-col"
                  style={{
                    backgroundColor: '#1a1009',
                    backgroundImage: [
                      'radial-gradient(ellipse at 50% 30%, rgba(72, 42, 22, 0.24) 0%, rgba(12, 7, 4, 0.82) 100%)',
                      'repeating-linear-gradient(90deg, rgba(46, 26, 14, 0.36) 0px, rgba(46, 26, 14, 0.36) 3px, transparent 3px, transparent 19px, rgba(22, 12, 6, 0.32) 19px, rgba(22, 12, 6, 0.32) 22px, transparent 22px, transparent 46px)',
                      'linear-gradient(180deg, #24150c 0%, #1b1009 50%, #140b06 100%)',
                    ].join(', '),
                  }}>
                  <img
                    src={IMAGE_ASSETS_MANIFEST.bg_dawn_workshop}
                    alt=""
                    className="fixed inset-0 w-full h-full object-cover opacity-[0.12] pointer-events-none select-none"
                  />

                  {isWideWorkshop ? (
                    /* Wide Desktop (1280x800+): Left Reel Board + Right Shop/Tools/Set Sail */
                    <div className="relative z-[1] flex-1 min-h-0 w-full max-w-6xl mx-auto p-3 flex flex-row gap-4 items-stretch">
                      <div className="flex-[1.2] min-w-0 min-h-0 rounded-2xl bg-[#120b07]/85 border border-[#c99b43]/50 p-3 shadow-xl flex flex-col gap-2">
                        {renderTestSpinAndOutputsBar()}
                        {renderReelBoard()}
                      </div>

                      <div className="flex-1 min-w-0 min-h-0 flex flex-col gap-2.5 justify-between">
                        {renderWorkshopGuidanceBar()}
                        <div className="rounded-2xl bg-[#170f09]/90 border border-[#c99b43]/45 p-3 shadow-lg flex flex-col gap-3 flex-1 min-h-0">
                          <div className="h-[132px] shrink-0">
                            {renderShopCardsRow()}
                          </div>
                          <div className="flex-1 min-h-0 flex flex-col gap-1.5">
                            <span className="text-xs font-extrabold text-amber-200">
                              {txt.workshopToolsTitle}
                            </span>
                            <div className="flex-1 min-h-0">
                              {renderToolsGrid()}
                            </div>
                          </div>
                        </div>
                        {renderFourthReelDepartureNotice()}
                        {renderSetSailButton()}
                      </div>
                    </div>
                  ) : isLandscapeCompact ? (
                    /* Compact Mobile Landscape (844x390): Side-by-side zero-scroll */
                    <div className="relative z-[1] flex-1 min-h-0 w-full px-2 py-1 flex flex-row gap-2 items-stretch">
                      <div className="flex-[1.25] min-w-0 min-h-0 flex flex-col">
                        {renderReelBoard()}
                      </div>

                      <div className="flex-1 min-w-0 min-h-0 flex flex-col gap-1 justify-between">
                        {renderWorkshopGuidanceBar()}
                        {renderTabsAndTestSpinBar()}
                        <div className="flex-1 min-h-0">
                          {workshopTabUI === 'parts'
                            ? renderShopCardsRow()
                            : renderToolsGrid()}
                        </div>
                        {renderFourthReelDepartureNotice()}
                        {renderSetSailButton()}
                      </div>
                    </div>
                  ) : (
                    /* Portrait Mobile (390x844): Zero-scroll single-screen layout with full column width */
                    <div className="relative z-[1] flex-1 min-h-0 w-full max-w-md mx-auto px-2 pt-1.5 pb-1.5 flex flex-col gap-1.5">
                      <div className="flex-1 min-h-0 flex flex-col">
                        {renderReelBoard()}
                      </div>
                      {renderWorkshopGuidanceBar()}
                      {renderTabsAndTestSpinBar()}
                      <div className="h-[112px] shrink-0">
                        {workshopTabUI === 'parts'
                          ? renderShopCardsRow()
                          : renderToolsGrid()}
                      </div>
                      {renderFourthReelDepartureNotice()}
                      {renderSetSailButton()}
                    </div>
                  )}

                  {/* Clickable Reel Header Circular Composition Breakdown Modal */}
                  {breakdownReelColUI !== null &&
                    reelsUI[breakdownReelColUI] &&
                    (() => {
                      const targetReel = reelsUI[breakdownReelColUI];
                      const entries = getReelCompositionSummary(targetReel);
                      return (
                        <div
                          role="dialog"
                          aria-modal="true"
                          aria-label={formatReelBreakdownTitle(
                            lang,
                            breakdownReelColUI + 1,
                            targetReel.length,
                          )}
                          data-playground-modal="true"
                          data-testid="reel-breakdown-modal"
                          onClick={() => {
                            gameAudio.playCrispClick();
                            setBreakdownReelColUI(null);
                          }}
                          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-[1px] overflow-y-auto touch-auto">
                          <div className="min-h-full flex flex-col items-center p-4">
                            <div
                              onClick={(e) => e.stopPropagation()}
                              className="m-auto w-full max-w-sm max-h-[calc(100dvh-16px)] overflow-y-auto rounded-2xl bg-[#0d192c] border-2 border-[#c99b43]/80 p-4 [@media(max-height:450px)]:p-3 flex flex-col gap-2.5 shadow-2xl">
                              <div className="flex items-center justify-between gap-2 border-b border-amber-500/30 pb-1.5">
                                <h3 className="text-base sm:text-lg font-extrabold text-amber-200">
                                  {formatReelBreakdownTitle(
                                    lang,
                                    breakdownReelColUI + 1,
                                    targetReel.length,
                                  )}
                                </h3>
                                <button
                                  type="button"
                                  data-testid="reel-breakdown-close"
                                  aria-label={txt.close}
                                  onClick={() => {
                                    gameAudio.playCrispClick();
                                    setBreakdownReelColUI(null);
                                  }}
                                  className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 flex items-center justify-center shrink-0">
                                  <X size={16} />
                                </button>
                              </div>

                              <p className="font-sans text-[11px] sm:text-xs text-slate-300 leading-snug">
                                {txt.reelBreakdownHint}
                              </p>

                              {entries.length === 0 ? (
                                <div className="rounded-xl bg-[#091220] border border-slate-700 px-3 py-3 text-center font-sans text-xs font-bold text-slate-300">
                                  {txt.reelBreakdownEmpty}
                                </div>
                              ) : (
                                <div className="flex flex-col gap-1.5">
                                  {entries.map((entry) => (
                                    <div
                                      key={entry.family}
                                      data-testid={`reel-breakdown-row-${entry.family}`}
                                      className="rounded-xl bg-[#091220] border border-[#c99b43]/40 px-2.5 py-1.5 flex items-center gap-2.5">
                                      <span className="w-7 h-7 shrink-0 flex items-center justify-center">
                                        <OpticalPartIcon
                                          partId={entry.representativePart}
                                          lang={lang}
                                          className="w-full h-full"
                                        />
                                      </span>
                                      <span className="font-sans text-xs sm:text-[13px] font-bold text-amber-100 tabular-nums leading-snug">
                                        {formatReelBreakdownRow(
                                          lang,
                                          entry.family,
                                          entry.count,
                                          entry.visibleStops,
                                          entry.totalStops,
                                        )}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              )}

                              <button
                                type="button"
                                autoFocus
                                onClick={() => {
                                  gameAudio.playCrispClick();
                                  setBreakdownReelColUI(null);
                                }}
                                className="w-full min-h-[42px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-sans font-black text-sm">
                                {txt.close}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                  {/* Pending-Confirmation Guard Modal on Set Sail / Retry */}
                  {pendingSailConfirmOpenUI && (
                    <div
                      role="dialog"
                      aria-modal="true"
                      aria-label={txt.pendingSailModalTitle}
                      data-playground-modal="true"
                      data-testid="pending-sail-confirm-modal"
                      onClick={() => {
                        gameAudio.playCrispClick();
                        setPendingSailConfirmOpenUI(false);
                      }}
                      className="fixed inset-0 z-40 bg-black/75 backdrop-blur-[1px] overflow-y-auto touch-auto">
                      <div className="min-h-full flex flex-col items-center p-4">
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="m-auto w-full max-w-sm max-h-[calc(100dvh-16px)] overflow-y-auto rounded-2xl bg-[#0d192c] border-2 border-amber-400/85 p-4 [@media(max-height:450px)]:p-3 flex flex-col gap-3 [@media(max-height:450px)]:gap-2 shadow-2xl">
                          <h3 className="text-base sm:text-lg font-extrabold text-amber-200 text-center">
                            {txt.pendingSailModalTitle}
                          </h3>
                          <p className="font-sans text-xs sm:text-sm text-slate-200 leading-snug text-center">
                            {txt.pendingSailModalDesc}
                          </p>
                          <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2">
                            <button
                              type="button"
                              autoFocus
                              data-testid="pending-sail-back"
                              onClick={() => {
                                gameAudio.playCrispClick();
                                setPendingSailConfirmOpenUI(false);
                              }}
                              className="w-full min-h-[46px] px-4 py-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-sans font-black text-sm shadow">
                              {txt.backToWorkshop}
                            </button>
                            <button
                              type="button"
                              data-testid="pending-sail-proceed"
                              onClick={() => {
                                setPendingSailConfirmOpenUI(false);
                                setSelectedShopItemIdUI(null);
                                setPendingShopReplaceUI(null);
                                handleWorkshopLaunchNextNight();
                              }}
                              className="w-full min-h-[46px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-500 text-slate-100 font-sans font-bold text-sm">
                              {workshopModeUI === 'retry'
                                ? txt.retryWithoutUpgrading
                                : txt.sailWithoutUpgrading}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Tap-to-Expand Full Workshop Part Details Popover */}
                  {expandedPartDetailUI && (
                    <div
                      role="dialog"
                      aria-modal="true"
                      aria-label={txt.partDetailsModalTitle}
                      data-playground-modal="true"
                      data-testid="workshop-part-detail-popover"
                      onClick={() => {
                        gameAudio.playCrispClick();
                        setExpandedPartDetailUI(null);
                      }}
                      className="fixed inset-0 z-40 bg-black/70 backdrop-blur-[1px] overflow-y-auto touch-auto">
                      <div className="min-h-full flex flex-col items-center p-4">
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="m-auto w-full max-w-sm max-h-[calc(100dvh-16px)] overflow-y-auto rounded-2xl bg-[#0d192c] border-2 border-sky-400/80 p-4 [@media(max-height:450px)]:p-3 flex flex-col gap-2.5 shadow-2xl">
                          <div className="flex items-center justify-between gap-2 border-b border-sky-500/35 pb-2">
                            <div className="flex items-center gap-2 min-w-0">
                              <span className="w-9 h-9 shrink-0 rounded-lg bg-[#091220] border border-amber-400/50 p-1 flex items-center justify-center">
                                <OpticalPartIcon
                                  partId={expandedPartDetailUI.partId}
                                  emberValue={expandedPartDetailUI.emberValue}
                                  lang={lang}
                                  className="w-full h-full"
                                />
                              </span>
                              <h3 className="text-base sm:text-lg font-extrabold text-amber-200 truncate">
                                {formatPartDisplayName(
                                  lang,
                                  expandedPartDetailUI.partId,
                                  expandedPartDetailUI.emberValue,
                                )}
                              </h3>
                            </div>
                            <button
                              type="button"
                              data-testid="workshop-part-detail-close-x"
                              aria-label={txt.close}
                              onClick={() => {
                                gameAudio.playCrispClick();
                                setExpandedPartDetailUI(null);
                              }}
                              className="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 flex items-center justify-center shrink-0">
                              <X size={16} />
                            </button>
                          </div>

                          <div className="rounded-xl bg-[#091220] border border-amber-400/40 px-3 py-2 font-sans text-xs font-bold text-amber-100 leading-snug">
                            {formatCompactPartLine(
                              lang,
                              expandedPartDetailUI.partId,
                              expandedPartDetailUI.emberValue,
                            )}
                          </div>

                          <p className="font-sans text-xs sm:text-[13px] text-slate-200 leading-relaxed">
                            {formatFullPartDetails(
                              lang,
                              expandedPartDetailUI.partId,
                              expandedPartDetailUI.emberValue,
                            )}
                          </p>

                          <button
                            type="button"
                            autoFocus
                            data-testid="workshop-part-detail-close"
                            onClick={() => {
                              gameAudio.playCrispClick();
                              setExpandedPartDetailUI(null);
                            }}
                            className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-sans font-black text-sm">
                            {txt.close}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })()}
          {/* Cargo Ship Mid-Night Free Part Delivery (積み荷が届いた / Cargo Delivered) */}
          {gameState.status === 'PLAYING' &&
            turnPhaseUI === 'CARGO_DELIVERED' && (() => {
              const selectedCargoPart =
                selectedCargoIdxUI !== null
                  ? pendingCargoOfferUI[selectedCargoIdxUI] ?? null
                  : null;
              const pendingCargoOldSlot =
                pendingCargoReplaceUI !== null
                  ? reelsUI[pendingCargoReplaceUI.col]?.[
                      pendingCargoReplaceUI.slot
                    ]
                  : null;
              const pendingCargoEval =
                pendingCargoReplaceUI !== null && selectedCargoPart
                  ? evaluatePartPlacement({
                      source: 'cargo',
                      partType: selectedCargoPart,
                      targetCol: pendingCargoReplaceUI.col,
                      targetSlotIdx: pendingCargoReplaceUI.slot,
                      reels: reelsUI,
                      coins: coinsUI,
                    })
                  : null;

              return (
                <div
                  data-testid="cargo-delivered-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label={txt.cargoTitle}
                  className="absolute inset-0 z-20 bg-[#050b16]/88 backdrop-blur-[2px] overflow-y-auto touch-auto">
                  <div className="min-h-full flex flex-col items-center p-2 sm:p-4">
                    <div className="m-auto w-full max-w-3xl rounded-2xl bg-[#0d192c] border-2 border-emerald-400/80 shadow-2xl p-2.5 sm:p-4 flex flex-col gap-2 sm:gap-3">
                      {/* Header */}
                      <div className="flex flex-wrap items-center justify-between gap-1.5 border-b border-emerald-500/30 pb-1.5">
                        <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                          <Package
                            size={18}
                            className="text-emerald-300 shrink-0"
                          />
                          <h2 className="text-base sm:text-xl font-extrabold text-emerald-200">
                            {txt.cargoTitle}
                          </h2>
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500 text-slate-950 text-[11px] sm:text-xs font-black whitespace-nowrap">
                            {txt.cargoFreeBadge}
                          </span>
                        </div>
                        {pendingCargoCountUI > 1 && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/70 text-amber-200 text-[11px] font-black whitespace-nowrap">
                            {formatCargoQueueLabel(lang, pendingCargoCountUI)}
                          </span>
                        )}
                      </div>

                      <p className="text-[11px] sm:text-xs text-slate-200 leading-snug">
                        {txt.cargoSubtitle}
                      </p>

                      {/* 3 Distinct Free Part Choices */}
                      <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                        {pendingCargoOfferUI.map((partId, idx) => {
                          const pInfo = partTrans[partId];
                          const isSelected = selectedCargoIdxUI === idx;
                          return (
                            <button
                              key={`${partId}_${idx}`}
                              type="button"
                              aria-pressed={isSelected}
                              data-testid={`cargo-offer-${idx}`}
                              onClick={() => handleCargoSelectOffer(idx)}
                              style={{backgroundColor: '#0f1c30'}}
                              className={`relative min-h-[78px] sm:min-h-[96px] p-1.5 sm:p-2 rounded-xl border-2 flex flex-col items-center justify-between gap-1 text-center transition-all ${
                                isSelected
                                  ? 'border-[#fef08a] ring-2 ring-amber-200/85 shadow-[0_0_12px_rgba(254,240,138,0.45)]'
                                  : 'border-emerald-500/50 hover:border-emerald-300'
                              }`}>
                              {isSelected && (
                                <span
                                  aria-hidden="true"
                                  className="absolute -top-1.5 -right-1.5 z-10 w-5 h-5 rounded-full bg-amber-300 text-slate-950 border border-white font-sans font-black text-[11px] flex items-center justify-center shadow">
                                  ✓
                                </span>
                              )}
                              <span className="px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-sans text-[9px] sm:text-[10px] font-black whitespace-nowrap">
                                {txt.cargoFreeBadge}
                              </span>
                              <span className="w-9 h-9 sm:w-11 sm:h-11 shrink-0 flex items-center justify-center">
                                <OpticalPartIcon
                                  partId={partId}
                                  lang={lang}
                                  className="w-full h-full"
                                />
                              </span>
                              <div className="font-sans text-[12px] sm:text-xs font-bold text-slate-100 leading-tight truncate max-w-full">
                                {pInfo.shopLabel}
                              </div>
                              <p className="hidden sm:block text-[10px] text-slate-200/85 leading-tight line-clamp-2">
                                {pInfo.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {/* Selection / Pending Replace / Max Tier Warning Banner (Fixed height, single action) */}
                      <div
                        data-testid="cargo-banner"
                        className={`h-[34px] shrink-0 overflow-hidden rounded-xl border px-2.5 flex items-center justify-between gap-2 font-sans text-[11px] sm:text-xs font-bold ${
                          cargoFeedbackUI?.tone === 'warn'
                            ? 'bg-rose-950/95 border-rose-400 text-rose-100'
                            : pendingCargoReplaceUI !== null &&
                                selectedCargoPart !== null
                              ? 'bg-amber-950/90 border-yellow-300 text-yellow-100'
                              : selectedCargoPart !== null
                                ? 'bg-[#10243d]/95 border-sky-400/80 text-sky-100'
                                : 'bg-slate-900/90 border-slate-700 text-emerald-100'
                        }`}>
                        <span className="min-w-0 flex-1 truncate">
                          {cargoFeedbackUI
                            ? cargoFeedbackUI.getText(lang)
                            : pendingCargoEval &&
                                pendingCargoEval.canPlace &&
                                pendingCargoEval.actionType === 'upgrade' &&
                                pendingCargoEval.afterPartType
                              ? formatUpgradeConfirmPrompt(
                                  lang,
                                  pendingCargoEval.beforePartType,
                                  pendingCargoEval.afterPartType,
                                  true,
                                  0,
                                )
                              : pendingCargoEval &&
                                  pendingCargoEval.canPlace &&
                                  pendingCargoOldSlot &&
                                  selectedCargoPart
                                ? formatReplaceConfirmPrompt(
                                    lang,
                                    pendingCargoOldSlot,
                                    selectedCargoPart,
                                    true,
                                    0,
                                  )
                                : selectedCargoPart !== null
                                  ? formatWorkshopSelectedShort(
                                      lang,
                                      selectedCargoPart,
                                      0,
                                    )
                                  : txt.cargoSelectPrompt}
                        </span>
                        {(pendingCargoReplaceUI !== null ||
                          cargoFeedbackUI !== null ||
                          selectedCargoPart !== null) && (
                          <button
                            type="button"
                            onClick={() => {
                              setSelectedCargoIdxUI(null);
                              setPendingCargoReplaceUI(null);
                              setCargoFeedbackUI(null);
                            }}
                            className="shrink-0 h-[22px] px-2 rounded-md bg-slate-800 hover:bg-slate-700 border border-slate-500 text-[10px] font-bold text-slate-100 flex items-center justify-center whitespace-nowrap">
                            {txt.cancelShort}
                          </button>
                        )}
                      </div>

                      {/* Dynamic 3 or 4 Reels Slot Grid (marking current visible 3-slot window) */}
                      <div
                        className={`grid ${
                          reelsUI.length >= 4
                            ? 'grid-cols-4 gap-1 sm:gap-2'
                            : 'grid-cols-3 gap-1.5 sm:gap-2'
                        }`}>
                        {reelsUI.map((ring, col) => {
                          const isFourCargo = reelsUI.length >= 4;
                          const visibleIndices = getVisibleIndices(
                            positionsUI[col] ?? 0,
                            ring.length,
                            NUM_ROWS,
                          );
                          const rowOrderTags =
                            lang === 'ja'
                              ? (['Ⅰ上', 'Ⅱ中', 'Ⅲ下'] as const)
                              : (['Ⅰ T', 'Ⅱ M', 'Ⅲ B'] as const);

                          return (
                            <div
                              key={col}
                              className={`min-w-0 rounded-xl bg-[#091220] border border-amber-500/40 ${
                                isFourCargo ? 'p-0.5 sm:p-1.5' : 'p-1 sm:p-1.5'
                              } flex flex-col gap-1`}>
                              <div className="text-[9.5px] sm:text-xs font-extrabold text-amber-200 text-center truncate">
                                {formatReelLabel(lang, col + 1)}
                              </div>
                              <div className="flex flex-col gap-[3px] sm:gap-1">
                                {ring.map((slotObj, slotIdx) => {
                                  const partId = getSlotPartType(slotObj);
                                  const emberVal = getSlotEmberValue(slotObj);
                                  const visRow =
                                    visibleIndices.indexOf(slotIdx);
                                  const isVisible = visRow !== -1;
                                  const isPendingTarget =
                                    pendingCargoReplaceUI?.col === col &&
                                    pendingCargoReplaceUI?.slot === slotIdx;
                                  const cargoEval = selectedCargoPart
                                    ? evaluatePartPlacement({
                                        source: 'cargo',
                                        partType: selectedCargoPart,
                                        targetCol: col,
                                        targetSlotIdx: slotIdx,
                                        reels: reelsUI,
                                        coins: coinsUI,
                                      })
                                    : null;
                                  const isUpgradePreview =
                                    cargoEval?.actionType === 'upgrade' &&
                                    cargoEval.canPlace;
                                  const isMaxTierSlot =
                                    cargoEval?.reason === 'max_tier';
                                  const isReelCapSlot =
                                    cargoEval?.reason === 'reel_cap';
                                  const isSamePartSlot =
                                    cargoEval?.reason === 'already_same';
                                  const canInstallHere = Boolean(
                                    cargoEval?.canPlace,
                                  );
                                  const isFlashing = Boolean(
                                    flashSlots[`cargo-reel-${col}-${slotIdx}`],
                                  );

                                  return (
                                    <button
                                      key={slotIdx}
                                      type="button"
                                      data-testid={`cargo-slot-${col}-${slotIdx}`}
                                      onClick={() =>
                                        handleCargoTapSlot(col, slotIdx)
                                      }
                                      style={{
                                        backgroundColor: '#0f1c30',
                                      }}
                                      className={`relative w-full min-h-[32px] sm:min-h-[36px] ${
                                        isFourCargo
                                          ? 'px-0.5 sm:px-1.5 gap-0.5'
                                          : 'px-1 sm:px-1.5 gap-1'
                                      } py-0.5 rounded-lg border-2 flex items-center justify-between transition-all ${
                                        isFlashing ? 'animate-slot-flash' : ''
                                      } ${
                                        isPendingTarget
                                          ? 'border-[#fef08a] ring-2 ring-amber-200/85 z-10'
                                          : isMaxTierSlot ||
                                              isReelCapSlot ||
                                              isSamePartSlot
                                            ? 'border-rose-500/70 opacity-75'
                                            : isUpgradePreview
                                              ? 'border-emerald-300 ring-1 ring-emerald-300/70'
                                              : canInstallHere
                                                ? isVisible
                                                  ? 'border-emerald-300/85'
                                                  : 'border-emerald-500/70 hover:border-emerald-300'
                                                : isVisible
                                                  ? 'border-amber-300/85'
                                                  : 'border-slate-700/80 opacity-75'
                                      }`}>
                                      {isPendingTarget && (
                                        <span
                                          aria-hidden="true"
                                          className="absolute -inset-[2px] pointer-events-none z-20">
                                          <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-white rounded-tl-[2px]" />
                                          <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-white rounded-tr-[2px]" />
                                          <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-white rounded-bl-[2px]" />
                                          <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-white rounded-br-[2px]" />
                                        </span>
                                      )}
                                      <div className="flex items-center gap-0.5 sm:gap-1 min-w-0">
                                        <span
                                          className={`${
                                            isFourCargo
                                              ? 'text-[8.5px] sm:text-[9px] w-2.5 sm:w-3'
                                              : 'text-[9px] w-3'
                                          } font-black text-center shrink-0 ${
                                            isVisible
                                              ? 'text-amber-200'
                                              : 'text-slate-400'
                                          }`}>
                                          {slotIdx + 1}
                                        </span>
                                        <span className="relative w-5 h-5 sm:w-6 sm:h-6 shrink-0 flex items-center justify-center">
                                          <OpticalPartIcon
                                            partId={partId}
                                            emberValue={emberVal}
                                            lang={lang}
                                            className={`w-full h-full ${
                                              getSlotHasSeagull(slotObj)
                                                ? 'opacity-40'
                                                : ''
                                            }`}
                                          />
                                          {getSlotHasSeagull(slotObj) && (
                                            <SeagullSvg
                                              className="absolute inset-0 w-full h-full"
                                              label={
                                                lang === 'ja'
                                                  ? 'カモメ'
                                                  : 'Seagull'
                                              }
                                            />
                                          )}
                                        </span>
                                      </div>
                                      {cargoEval?.actionType === 'upgrade' &&
                                      cargoEval.upgradeBadge ? (
                                        <span
                                          data-testid={`cargo-upgrade-badge-${col}-${slotIdx}`}
                                          className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-emerald-400 text-slate-950 font-black leading-none shrink-0 whitespace-nowrap">
                                          {cargoEval.upgradeBadge}
                                        </span>
                                      ) : isMaxTierSlot ? (
                                        <span
                                          data-testid={`cargo-max-badge-${col}-${slotIdx}`}
                                          className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-rose-950 border border-rose-400/70 text-rose-200 font-black leading-none shrink-0 whitespace-nowrap">
                                          {txt.maxTierBadge}
                                        </span>
                                      ) : isReelCapSlot ? (
                                        <span
                                          data-testid={`cargo-reelcap-badge-${col}-${slotIdx}`}
                                          className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-rose-950 border border-rose-400/70 text-rose-200 font-black leading-none shrink-0 whitespace-nowrap">
                                          {txt.workshopReelCapBadge}
                                        </span>
                                      ) : isSamePartSlot ? (
                                        <span
                                          data-testid={`cargo-same-badge-${col}-${slotIdx}`}
                                          className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-rose-950 border border-rose-400/70 text-rose-200 font-black leading-none shrink-0 whitespace-nowrap">
                                          {txt.workshopSamePartBadge}
                                        </span>
                                      ) : cargoEval?.actionType === 'replace' &&
                                        cargoEval.canPlace ? (
                                        <span className="inline-flex items-center gap-0.5 shrink-0 whitespace-nowrap">
                                          <span
                                            data-testid={`cargo-replace-badge-${col}-${slotIdx}`}
                                            className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-sky-300 border border-sky-100 text-slate-950 font-black leading-none">
                                            ↔
                                          </span>
                                          {isVisible && (
                                            <span className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-amber-400/20 border border-amber-300/60 text-amber-100 font-black leading-none">
                                              {rowOrderTags[visRow]}
                                            </span>
                                          )}
                                        </span>
                                      ) : isVisible ? (
                                        <span className="text-[8px] sm:text-[9px] px-0.5 sm:px-1 py-0.5 rounded bg-amber-400/20 border border-amber-300/60 text-amber-100 font-black leading-none shrink-0 whitespace-nowrap">
                                          {rowOrderTags[visRow]}
                                        </span>
                                      ) : (
                                        <span className="text-[8px] sm:text-[9px] text-slate-400 font-bold shrink-0">
                                          {txt.hiddenSlot}
                                        </span>
                                      )}
                                    </button>
                                  );
                                })}
                              </div>
                            </div>
                          );
                        })}
                      </div>

                      {/* Skip & Continue Button */}
                      <button
                        type="button"
                        data-testid="cargo-skip-button"
                        onClick={handleCargoSkip}
                        className="w-full min-h-[44px] px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-500 text-slate-100 font-bold text-sm transition-colors">
                        {txt.cargoSkip}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })()}
        </div>
      )}

      {/* START OVERLAY */}
      {gameState.status === 'START' &&
        !autoStartPending &&
        assetsReady &&
        !isGameMenuOpen && (
          <MenuOverlay tone="neutral" zIndex={40}>
            <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#0d1829] border-2 border-amber-500/70 rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-2.5 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
              <div className="w-full flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-amber-300 text-xs font-bold tracking-widest uppercase [@media(max-height:450px)]:hidden">
                  <Compass size={15} />
                  <span>{txt.titleBadge}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsGameMenuOpen(true);
                  }}
                  aria-label={txt.settingsAria}
                  className="ml-auto px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-slate-700 border border-amber-400/40 text-amber-100 text-xs font-bold flex items-center gap-1.5">
                  <Settings size={14} />
                  <span>{lang === 'ja' ? '言語 / 設定' : 'Language / Settings'}</span>
                </button>
              </div>

              <h1 className="w-full max-w-full text-2xl sm:text-3xl [@media(max-height:450px)]:text-2xl leading-tight font-extrabold text-amber-200 text-center tracking-wider">
                {txt.gameTitle}
              </h1>
              <p className="text-sm sm:text-base text-slate-200 text-center line-clamp-2">
                {txt.titleHook}
              </p>
              <p className="text-xs text-slate-300/85 text-center line-clamp-2 [@media(max-height:450px)]:hidden">
                {txt.titleIntro}
              </p>

              {/* Personal Best Records Summary (Normal & Rough Seas once unlocked or recorded) */}
              {(metaUI.bestRecords.normal !== null ||
                metaUI.bestRecords.rough !== null ||
                metaUI.roughSeasUnlocked) && (
                <div
                  data-testid="title-personal-best"
                  className="w-full rounded-xl bg-slate-900/85 border border-amber-500/40 px-3 py-2 flex flex-col gap-1.5 [@media(max-height:450px)]:hidden">
                  <div className="flex items-center justify-center gap-1.5 text-[11px] font-black text-amber-300 tracking-wider uppercase">
                    <Trophy size={13} />
                    <span>{txt.personalBestTitle}</span>
                  </div>

                  {/* Normal Best */}
                  <div
                    data-testid="best-record-normal"
                    className="rounded-lg bg-slate-950/75 border border-slate-700/80 px-2.5 py-1.5 flex flex-col gap-0.5">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-black text-amber-200">
                        {txt.normalModeLabel}
                      </span>
                      {metaUI.bestRecords.normal ? (
                        <span className="font-black text-amber-300 truncate">
                          {getKeeperTitleLabel(
                            lang,
                            metaUI.bestRecords.normal.stranded,
                          )}
                        </span>
                      ) : (
                        <span className="text-slate-400 font-bold">
                          {txt.noRecordYet}
                        </span>
                      )}
                    </div>
                    {metaUI.bestRecords.normal && (
                      <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-200 font-bold">
                        <span>
                          {txt.metricStranded}:{' '}
                          {metaUI.bestRecords.normal.stranded}
                        </span>
                        <span className="text-amber-300">
                          ★ {metaUI.bestRecords.normal.stars}
                        </span>
                        <span>
                          {txt.metricPeakOutput}:{' '}
                          {metaUI.bestRecords.normal.maxIrradiationOutput}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Rough Seas Best */}
                  {(metaUI.roughSeasUnlocked ||
                    metaUI.bestRecords.rough !== null) && (
                    <div
                      data-testid="best-record-rough"
                      className="rounded-lg bg-rose-950/35 border border-rose-500/40 px-2.5 py-1.5 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span className="font-black text-rose-200">
                          {txt.roughSeasBadge}
                        </span>
                        {metaUI.bestRecords.rough ? (
                          <span className="font-black text-amber-300 truncate">
                            {getKeeperTitleLabel(
                              lang,
                              metaUI.bestRecords.rough.stranded,
                            )}
                          </span>
                        ) : (
                          <span className="text-slate-400 font-bold">
                            {txt.noRecordYet}
                          </span>
                        )}
                      </div>
                      {metaUI.bestRecords.rough && (
                        <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] text-slate-200 font-bold">
                          <span>
                            {txt.metricStranded}:{' '}
                            {metaUI.bestRecords.rough.stranded}
                          </span>
                          <span className="text-amber-300">
                            ★ {metaUI.bestRecords.rough.stars}
                          </span>
                          <span>
                            {txt.metricPeakOutput}:{' '}
                            {metaUI.bestRecords.rough.maxIrradiationOutput}
                          </span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}

              <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.resume();
                    gameAudio.playConfirmSelect();
                    initGame();
                  }}
                  autoFocus
                  data-testid="start-button"
                  className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-base sm:text-lg [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 shadow-lg transition-colors">
                  <Play size={20} />
                  <span>
                    {hasSavedRunUI
                      ? gameModeUI === 'rough'
                        ? `${txt.continuePlay} (${txt.roughSeasBadge})`
                        : txt.continuePlay
                      : txt.startPlay}
                  </span>
                </button>

                {hasSavedRunUI && (
                  <button
                    type="button"
                    data-testid="new-game-button"
                    onClick={() => {
                      gameAudio.resume();
                      gameAudio.playConfirmSelect();
                      resetGame();
                    }}
                    className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-100 font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 transition-colors">
                    <RotateCw size={18} />
                    <span>{txt.newGamePlay}</span>
                  </button>
                )}

                {metaUI.roughSeasUnlocked && (
                  <button
                    type="button"
                    data-testid="rough-seas-button"
                    onClick={() => {
                      gameAudio.resume();
                      gameAudio.playConfirmSelect();
                      startRoughSeas();
                    }}
                    className="w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-gradient-to-b from-rose-700 to-rose-900 hover:from-rose-600 hover:to-rose-800 border-2 border-rose-300/80 text-rose-50 font-black text-base sm:text-lg [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 shadow-lg transition-colors">
                    <Anchor size={18} />
                    <span>{txt.sailRoughSeas}</span>
                  </button>
                )}

                <button
                  type="button"
                  data-testid="title-help-button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    openHowToPlay();
                  }}
                  className={`w-full min-h-[48px] px-4 py-2.5 [@media(max-height:450px)]:py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-100 font-bold text-base sm:text-lg [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 transition-colors ${
                    hasSavedRunUI && !metaUI.roughSeasUnlocked
                      ? '[@media(max-height:450px)]:col-span-2'
                      : ''
                  }`}>
                  <HelpCircle size={20} />
                  <span>{txt.howToPlay}</span>
                </button>
              </div>
            </div>
          </MenuOverlay>
        )}

      {/* GAME MENU / SETTINGS OVERLAY */}
      {isGameMenuOpen && (
        <MenuOverlay tone="neutral" zIndex={45}>
          <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#0d1829] border-2 border-amber-500/70 rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-2.5 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
            <h2 className="text-xl sm:text-2xl [@media(max-height:450px)]:text-lg leading-tight font-extrabold text-amber-200 text-center">
              {txt.settingsTitle}
            </h2>

            {/* Language Selector at the very top of the Settings modal */}
            <div className="w-full rounded-xl bg-slate-900/90 border border-amber-500/45 p-2 [@media(max-height:450px)]:p-1.5 flex flex-col gap-1.5">
              <div className="text-xs font-extrabold text-amber-200 text-center tracking-wide">
                言語 / Language
              </div>
              <div className="grid grid-cols-2 gap-2 [@media(max-height:450px)]:gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    selectLanguage('ja');
                  }}
                  aria-pressed={lang === 'ja'}
                  className={`min-h-[42px] [@media(max-height:450px)]:min-h-[36px] px-3 py-1.5 rounded-lg border-2 font-black text-sm transition-colors ${
                    lang === 'ja'
                      ? 'bg-amber-400 border-amber-100 text-slate-950 shadow'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-amber-100'
                  }`}>
                  日本語
                </button>
                <button
                  type="button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    selectLanguage('en');
                  }}
                  aria-pressed={lang === 'en'}
                  className={`min-h-[42px] [@media(max-height:450px)]:min-h-[36px] px-3 py-1.5 rounded-lg border-2 font-black text-sm transition-colors ${
                    lang === 'en'
                      ? 'bg-amber-400 border-amber-100 text-slate-950 shadow'
                      : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-amber-100'
                  }`}>
                  English
                </button>
              </div>
            </div>

            {/* Current Run Score Card (moved out of Night header into Settings) */}
            {(gameState.status === 'PLAYING' || hasSavedRunUI) && (
              <div
                data-testid="settings-score-row"
                className="w-full rounded-xl bg-[#071121]/90 border border-[#c99b43]/45 px-3 py-2 [@media(max-height:450px)]:py-1 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs sm:text-sm font-bold text-amber-100 whitespace-nowrap">
                    {txt.score}
                  </span>
                  <span className="text-[11px] text-slate-400 font-medium truncate">
                    ·{' '}
                    {turnPhaseUI === 'WORKSHOP' &&
                    workshopModeUI === 'dawn' &&
                    !hasNightConfig(workshopTargetNightUI)
                      ? formatWorkshopNextNight(lang, workshopTargetNightUI)
                      : `${nightTrans.short} (${nightTrans.title})`}
                  </span>
                </div>
                <span
                  data-testid="settings-score-value"
                  className="font-sans text-base sm:text-lg [@media(max-height:450px)]:text-sm font-black tabular-nums text-amber-200 whitespace-nowrap">
                  {gameState.score}
                </span>
              </div>
            )}

            {gameState.status === 'PLAYING' ? (
              <>
                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsGameMenuOpen(false);
                  }}
                  className="w-full min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-base [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 shadow-lg">
                  <Play size={18} />
                  <span>{txt.resume}</span>
                </button>

                <div className="w-full grid grid-cols-2 gap-2 [@media(max-height:450px)]:gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const muted = gameAudio.toggleMute();
                      setSfxMuted(muted);
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    {sfxMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{formatSfxToggle(lang, sfxMuted)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setMusicMuted((prev) => !prev);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    {musicMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{formatMusicToggle(lang, musicMuted)}</span>
                  </button>

                  <button
                    type="button"
                    disabled={
                      turnPhaseUI === 'WORKSHOP' &&
                      workshopModeUI === 'dawn' &&
                      !hasNightConfig(workshopTargetNightUI)
                    }
                    onClick={() => {
                      if (
                        turnPhaseUI === 'WORKSHOP' &&
                        workshopModeUI === 'dawn' &&
                        !hasNightConfig(workshopTargetNightUI)
                      ) {
                        return;
                      }
                      gameAudio.playCrispClick();
                      setIsGameMenuOpen(false);
                      startRun(
                        gameStateRef.current.level,
                        levelStartScoreRef.current,
                        true,
                      );
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-45 disabled:cursor-not-allowed border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    <RotateCw size={15} />
                    <span>{txt.retryNight}</span>
                  </button>

                  <button
                    type="button"
                    data-testid="menu-help-button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      openHowToPlay();
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    <HelpCircle size={15} />
                    <span>{txt.howToPlay}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setAssistOn((prev) => !prev);
                      gameAudio.playCrispClick();
                    }}
                    className={`min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl border font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 ${
                      assistOn
                        ? 'bg-emerald-900/70 border-emerald-400 text-emerald-100'
                        : 'bg-slate-800 hover:bg-slate-700 border-slate-600 text-slate-200'
                    }`}>
                    <span>{formatAssistToggle(assistOn)}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      gameAudio.playCrispClick();
                      setIsGameMenuOpen(false);
                      setIsHowToPlayOpen(false);
                      setGameState((prev) => ({...prev, status: 'START'}));
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-rose-950/70 hover:bg-rose-900/80 border border-rose-500/50 text-rose-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    <ArrowLeft size={15} />
                    <span>{txt.backToTitle}</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  autoFocus
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsGameMenuOpen(false);
                  }}
                  className="w-full min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-4 py-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-base flex items-center justify-center gap-2 shadow-lg">
                  <span>{txt.close}</span>
                </button>
                <div className="w-full grid grid-cols-2 gap-2 [@media(max-height:450px)]:gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const muted = gameAudio.toggleMute();
                      setSfxMuted(muted);
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    {sfxMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{formatSfxToggle(lang, sfxMuted)}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMusicMuted((prev) => !prev);
                      gameAudio.playCrispClick();
                    }}
                    className="min-h-[48px] [@media(max-height:450px)]:min-h-[40px] px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-amber-100 font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5">
                    {musicMuted ? <VolumeX size={15} /> : <Volume2 size={15} />}
                    <span>{formatMusicToggle(lang, musicMuted)}</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </MenuOverlay>
      )}

      {/* SHARED HOW TO PLAY / HELP OVERLAY (Title "?" & In-Game "?") */}
      {isHowToPlayOpen && (() => {
        const helpData = HELP_CONTENT[lang];
        return (
          <MenuOverlay tone="neutral" zIndex={50}>
            <div
              data-testid="help-modal"
              className="w-full max-w-md max-h-[calc(100dvh-32px)] flex flex-col bg-[#0e1d36] border-2 border-[#d4a948] rounded-2xl p-4 [@media(max-height:450px)]:p-3 gap-2.5 [@media(max-height:450px)]:gap-1.5 shadow-2xl text-[#faf3e0]">
              <div className="flex items-center justify-between border-b border-[#d4a948]/40 pb-2 [@media(max-height:450px)]:pb-1.5 shrink-0">
                <h2 className="text-base sm:text-lg font-extrabold text-[#faf3e0] tracking-wide">
                  {txt.howToTitle}
                </h2>
                <button
                  type="button"
                  data-testid="help-close-x"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setIsHowToPlayOpen(false);
                  }}
                  aria-label={txt.close}
                  className="w-8 h-8 rounded-lg bg-[#142847] hover:bg-[#1c355d] border border-[#d4a948]/50 text-[#faf3e0] flex items-center justify-center shrink-0">
                  <X size={16} />
                </button>
              </div>

              <div
                data-testid="help-scroll-body"
                className="flex-1 min-h-0 overflow-y-auto pr-0.5 flex flex-col gap-2 [@media(max-height:450px)]:gap-1.5">
                {/* Always Visible Top Section: One-Turn Flow */}
                <div
                  data-testid="help-one-turn-flow"
                  className="rounded-xl bg-[#091428] border border-[#d4a948]/60 px-3 py-2.5 [@media(max-height:450px)]:py-1.5 flex flex-col gap-1 shrink-0">
                  <h3 className="text-xs sm:text-sm font-extrabold text-[#f4c563] tracking-wider">
                    {helpData.flowTitle}
                  </h3>
                  <ul className="flex flex-col gap-1 text-xs sm:text-[13px] text-[#faf3e0] leading-snug font-medium">
                    {helpData.flowLines.map((line, idx) => (
                      <li key={idx}>{line}</li>
                    ))}
                  </ul>
                </div>

                {/* Three Tappable Collapsible Accordions */}
                <div className="flex flex-col gap-1.5 shrink-0">
                  {helpData.sections.map((section) => {
                    const isOpen = helpExpandedSections[section.key];
                    return (
                      <div
                        key={section.key}
                        data-testid={`help-section-${section.key}`}
                        className="rounded-xl bg-[#0b172d] border border-[#d4a948]/65 overflow-hidden">
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          data-testid={`help-accordion-${section.key}`}
                          onClick={() => {
                            gameAudio.playCrispClick();
                            setHelpExpandedSections((prev) => ({
                              ...prev,
                              [section.key]: !prev[section.key],
                            }));
                          }}
                          className="w-full min-h-[44px] [@media(max-height:450px)]:min-h-[38px] px-3 py-2 [@media(max-height:450px)]:py-1.5 flex items-center justify-between gap-2 text-left bg-[#122442] hover:bg-[#172e54] transition-colors">
                          <span className="text-sm font-extrabold text-[#faf3e0] tracking-wide">
                            {section.title}
                          </span>
                          <span
                            aria-hidden="true"
                            className="w-6 h-6 rounded-md bg-[#0e1d36] border border-[#d4a948]/70 text-[#f4c563] font-sans font-black text-sm flex items-center justify-center shrink-0">
                            {isOpen ? '▾' : '+'}
                          </span>
                        </button>

                        {isOpen && (
                          <div
                            data-testid={`help-panel-${section.key}`}
                            className="px-3 py-2.5 border-t border-[#d4a948]/35 flex flex-col gap-2.5 text-xs sm:text-[13px] text-[#faf3e0]/95 leading-relaxed">
                            {section.groups.map((grp, gIdx) => (
                              <div key={gIdx} className="flex flex-col gap-1">
                                <h4 className="text-[11px] sm:text-xs font-extrabold text-[#f4c563] tracking-wide border-b border-[#d4a948]/25 pb-0.5">
                                  {grp.heading}
                                </h4>
                                <ul className="flex flex-col gap-1.5">
                                  {grp.items.map((item, iIdx) => (
                                    <li
                                      key={iIdx}
                                      className="flex items-start gap-1.5">
                                      <span
                                        aria-hidden="true"
                                        className="text-[#d4a948] font-bold shrink-0 mt-[1px]">
                                        •
                                      </span>
                                      <span className="min-w-0">
                                        {item.label && (
                                          <strong className="text-[#fde68a] font-bold mr-1">
                                            {item.label}:
                                          </strong>
                                        )}
                                        <span>{item.text}</span>
                                      </span>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                autoFocus
                data-testid="help-close-button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setIsHowToPlayOpen(false);
                }}
                className="w-full min-h-[44px] [@media(max-height:450px)]:min-h-[38px] px-4 py-2 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-sm sm:text-base shrink-0 shadow">
                {txt.close}
              </button>
            </div>
          </MenuOverlay>
        );
      })()}

      {/* GAME OVER OVERLAY */}
      {gameState.status === 'GAME_OVER' && (
        <MenuOverlay tone="danger" zIndex={45}>
          <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#1c1014] border-2 border-rose-400/70 rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-3 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
            <h2 className="text-2xl sm:text-3xl [@media(max-height:450px)]:text-xl leading-tight font-extrabold text-rose-300 text-center">
              {txt.defeatTitleLater}
            </h2>
            <p className="text-xs sm:text-sm text-rose-100/90 text-center line-clamp-2">
              {failInfoUI
                ? formatDefeatReason(
                    lang,
                    failInfoUI.night,
                    failInfoUI.wreckedIds,
                    failInfoUI.fallbackNames,
                    MAX_TRUST,
                    failInfoUI.reason,
                  )
                : txt.defeatFallback}
            </p>
            <div
              data-testid="failure-stipend-badge"
              className="px-3.5 py-1.5 rounded-full bg-amber-950/95 border-2 border-amber-300/85 text-amber-200 text-xs sm:text-sm font-black inline-flex items-center gap-1.5 shadow-md">
              <CoinIcon size={15} />
              <span>
                {formatFailureStipend(lang, calcRetryStipend(nightRetryCountUI))}
              </span>
            </div>
            {lastNightSummaryUI && (
              <div className="text-xs font-bold text-rose-200 bg-black/30 px-3 py-1 rounded-lg border border-rose-500/30 [@media(max-height:450px)]:hidden">
                {getNightTranslation(lang, lastNightSummaryUI.night).short}:{' '}
                {formatWorkshopSummary(
                  lang,
                  lastNightSummaryUI.rescued,
                  lastNightSummaryUI.stranded,
                )}
              </div>
            )}
            <div className="text-xs sm:text-sm font-bold text-amber-200 [@media(max-height:450px)]:hidden">
              {txt.score}: {gameState.score}
            </div>

            <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2">
              <button
                type="button"
                autoFocus
                data-testid="start-button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  enterRetryWorkshop();
                }}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-base [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 shadow-lg">
                <RotateCw size={18} />
                <span>{txt.retryFromWorkshop}</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  gameAudio.playCrispClick();
                  setGameState((prev) => ({...prev, status: 'START'}));
                }}
                className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-100 font-bold text-base [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2">
                <span>{txt.backToTitle}</span>
              </button>
            </div>
          </div>
        </MenuOverlay>
      )}

      {/* VICTORY OVERLAY */}
      {gameState.status === 'VICTORY' && (() => {
        const vr: VictoryResult = lastVictoryResultUI ?? {
          evaluated: false,
          gameMode: gameModeUI,
          totalRescued: statsUI.totalRescued,
          totalStranded: statsUI.totalStranded,
          stars: starsUI,
          maxIrradiationOutput: statsUI.maxIrradiationOutput,
          matchCount: statsUI.matchCount,
          totalRetryCount: totalRetryCountUI,
          keeperTitleKey: getKeeperTitleKey(statsUI.totalStranded),
          isNewBest: false,
          newlyUnlockedRoughSeas: false,
        };
        const cumulativeStranded = Math.max(
          0,
          Math.trunc(vr.totalStranded || 0),
        );
        const keeperTitleText = getKeeperTitleLabel(lang, vr.keeperTitleKey);

        return (
          <MenuOverlay tone="victory" zIndex={45}>
            <div className="w-full max-w-md max-h-[calc(100dvh-16px)] overflow-y-auto flex flex-col items-center bg-[#0d1f1c] border-2 border-amber-400/80 rounded-2xl p-5 [@media(max-height:450px)]:p-3 gap-2.5 [@media(max-height:450px)]:gap-1.5 shadow-2xl">
              <div className="flex flex-wrap items-center justify-center gap-1.5">
                <h2 className="text-2xl sm:text-3xl [@media(max-height:450px)]:text-xl leading-tight font-extrabold text-amber-300 text-center">
                  {txt.victoryTitle}
                </h2>
                {vr.gameMode === 'rough' && (
                  <span
                    data-testid="victory-rough-badge"
                    className="px-2 py-0.5 rounded bg-rose-900/95 border border-rose-300/80 text-rose-100 text-xs font-black">
                    {txt.roughSeasBadge}
                  </span>
                )}
                <span
                  data-testid="victory-campaign-badge"
                  className="px-2 py-0.5 rounded bg-emerald-900/90 border border-emerald-400/70 text-emerald-100 text-xs font-bold">
                  {txt.victoryCampaignBadge}
                </span>
              </div>

              {/* Prominent Keeper Title Banner */}
              <div
                data-testid="victory-keeper-title"
                className="w-full rounded-xl bg-gradient-to-r from-amber-950/90 via-amber-900/80 to-amber-950/90 border-2 border-amber-300/85 px-3 py-2 flex items-center justify-center gap-2 shadow-[0_0_16px_rgba(251,191,36,0.28)]">
                <Trophy size={18} className="text-amber-300 shrink-0" />
                <div className="flex flex-wrap items-baseline justify-center gap-1.5 text-center">
                  <span className="text-[11px] font-bold text-amber-200/85">
                    {txt.keeperTitleLabel}:
                  </span>
                  <span className="text-base sm:text-lg font-black text-amber-200 tracking-wide">
                    {keeperTitleText}
                  </span>
                </div>
              </div>

              {/* Conditional New Best & Rough Seas Unlocked Badges */}
              {(vr.isNewBest || vr.newlyUnlockedRoughSeas) && (
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  {vr.isNewBest && (
                    <span
                      data-testid="victory-new-best"
                      className="px-2.5 py-0.5 rounded-full bg-amber-400 text-slate-950 border border-yellow-100 text-xs font-black shadow">
                      ★ {txt.newBestBadge}
                    </span>
                  )}
                  {vr.newlyUnlockedRoughSeas && (
                    <span
                      data-testid="victory-rough-unlocked"
                      className="px-2.5 py-0.5 rounded-full bg-rose-700 text-rose-50 border border-rose-300 text-xs font-black shadow">
                      {txt.roughSeasUnlockedNotice}
                    </span>
                  )}
                </div>
              )}

              <p
                data-testid="victory-subtitle"
                className="w-full text-xs sm:text-sm text-emerald-100 text-center whitespace-normal break-words leading-relaxed [@media(max-height:450px)]:hidden">
                {formatVictorySubtitle(lang, cumulativeStranded)}
              </p>

              {/* 6 Voyage Result Metrics */}
              <div
                data-testid="victory-metrics"
                className="w-full grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-center bg-black/35 rounded-xl p-2 border border-emerald-500/35">
                <div
                  data-testid="metric-rescued"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricRescued}
                  </div>
                  <div className="text-sm font-black text-white">
                    {vr.totalRescued}
                  </div>
                </div>
                <div
                  data-testid="metric-stranded"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricStranded}
                  </div>
                  <div className="text-sm font-black text-rose-200">
                    {cumulativeStranded}
                  </div>
                </div>
                <div
                  data-testid="metric-stars"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricStars}
                  </div>
                  <div className="text-sm font-black text-amber-300">
                    ★ {vr.stars}
                  </div>
                </div>
                <div
                  data-testid="metric-peak-output"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricPeakOutput}
                  </div>
                  <div className="text-sm font-black text-yellow-200">
                    {vr.maxIrradiationOutput}
                  </div>
                </div>
                <div
                  data-testid="metric-matches"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricMatches}
                  </div>
                  <div className="text-sm font-black text-cyan-200">
                    {vr.matchCount}
                  </div>
                </div>
                <div
                  data-testid="metric-retries"
                  className="rounded-lg bg-slate-950/55 px-2 py-1">
                  <div className="text-[10px] text-emerald-200/80 font-bold">
                    {txt.metricRetries}
                  </div>
                  <div className="text-sm font-black text-rose-200">
                    {formatVoyageRetriesCount(lang, vr.totalRetryCount)}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-bold text-amber-200 [@media(max-height:450px)]:hidden">
                <span>
                  {txt.finalScoreLabel}: {gameState.score}
                </span>
                <span className="inline-flex items-center gap-1 text-yellow-200">
                  <CoinIcon size={11} />
                  <span>
                    {txt.finalCoinsLabel}: {coinsUI}
                  </span>
                </span>
              </div>

              {Object.keys(nightRecordsUI).length > 0 && (
                <div
                  data-testid="victory-night-records"
                  className="w-full max-h-[140px] overflow-y-auto flex flex-col gap-0.5 bg-black/25 rounded-xl px-2.5 py-1.5 border border-emerald-500/25 [@media(max-height:450px)]:hidden">
                  <div className="text-[10px] font-bold text-emerald-200 text-center">
                    {txt.nightRecordsTitle}
                  </div>
                  {Array.from(
                    {length: PLAYABLE_FINAL_NIGHT},
                    (_, i) => i + 1,
                  ).map((n) => (
                    <div
                      key={n}
                      data-testid={`night-record-${n}`}
                      className="text-[10px] font-medium text-slate-200 leading-tight text-center tabular-nums">
                      {formatNightRecordRow(lang, n, nightRecordsUI[n] ?? null)}
                    </div>
                  ))}
                </div>
              )}

              <div className="w-full flex flex-col gap-1 bg-black/25 rounded-xl p-2 border border-amber-500/30 [@media(max-height:450px)]:hidden">
                <div className="text-[11px] font-bold text-amber-200 text-center">
                  {txt.finalReelsTitle}
                </div>
                {reelsUI.map((ring, col) => (
                  <div
                    key={col}
                    className="flex items-center justify-between gap-1 text-[11px]">
                    <span className="text-amber-300 font-bold shrink-0">
                      R{col + 1}:
                    </span>
                    <div className="flex flex-wrap gap-1 justify-end">
                      {ring.map((slotObj, idx) => (
                        <span
                          key={idx}
                          className="w-6 h-6 p-0.5 rounded bg-slate-900 border border-slate-700 flex items-center justify-center">
                          <OpticalPartIcon
                            partId={getSlotPartType(slotObj)}
                            emberValue={getSlotEmberValue(slotObj)}
                            lang={lang}
                            className="w-full h-full"
                          />
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              <div className="w-full grid grid-cols-1 [@media(max-height:450px)]:grid-cols-2 gap-2">
                <button
                  type="button"
                  autoFocus
                  data-testid="start-button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    startRun(1, 0, false, vr.gameMode);
                  }}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-gradient-to-b from-amber-300 to-amber-500 hover:from-amber-200 hover:to-amber-400 text-slate-950 font-black text-base [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2 shadow-lg">
                  <RotateCw size={18} />
                  <span>{txt.playAgain}</span>
                </button>
                <button
                  type="button"
                  data-testid="victory-title-button"
                  onClick={() => {
                    gameAudio.playCrispClick();
                    setGameState((prev) => ({...prev, status: 'START'}));
                  }}
                  className="w-full min-h-[48px] px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-amber-400/50 text-amber-100 font-bold text-base [@media(max-height:450px)]:text-sm flex items-center justify-center gap-2">
                  <ArrowLeft size={16} />
                  <span>{txt.backToTitle}</span>
                </button>
              </div>
            </div>
          </MenuOverlay>
        );
      })()}
    </div>
  );
}
