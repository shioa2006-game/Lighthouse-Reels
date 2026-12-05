import {SpriteConfig} from './utils/helper';

/**
 * Playable campaign & future 5-chapter (20-night) configuration helpers.
 * Chapter mapping: Ch1 = Nights 1-4, Ch2 = Nights 5-8, Ch3 = Nights 9-12,
 * Ch4 = Nights 13-16, Ch5 = Nights 17-20.
 */
export const PLAYABLE_FINAL_NIGHT = 20;
export const NIGHTS_PER_CHAPTER = 4;
export const TOTAL_CAMPAIGN_CHAPTERS = 5;
export const CAMPAIGN_FINAL_NIGHT =
  NIGHTS_PER_CHAPTER * TOTAL_CAMPAIGN_CHAPTERS;
/** Post-gather optical multiplier for the Collector (`type: 'collector'`) part. */
export const COLLECTOR_MULTIPLIER = 2;

export type BoatType =
  | 'small'
  | 'convoy'
  | 'fast'
  | 'cargo'
  | 'fog'
  | 'twin'
  | 'liner'
  | 'merchant'
  | 'flagship';

export interface BoatSpawnEntry {
  /** 1-based turn number (Turn 1 = start of the night). */
  turn: number;
  type: BoatType;
  /** Normal-mode base required light (Rough Seas applies Math.round(base * 1.5) once in createNightFleet). */
  requiredLight: number;
  /** Light required per small boat inside a Convoy (`type: 'convoy'`). */
  convoyUnitLight?: number;
  /** Initial number of small boats inside a Convoy (`type: 'convoy'`). */
  convoyTotalCount?: number;
  laneRequired?: [number, number, number];
  grace?: number;
  speed?: number;
  fixedLane?: 0 | 1 | 2;
  lanes?: [0 | 1 | 2, 0 | 1 | 2];
  singleShot?: boolean;
}

export interface SeagullSpawnEntry {
  /** 1-based turn number (Turn 1 = start of the night). */
  turn: number;
  count: number;
}

export interface NightCampaignConfig {
  nightNumber: number;
  chapter: number;
  nameJa: string;
  nameEn: string;
  subtitleJa: string;
  subtitleEn: string;
  reelCount: number;
  hasOceanLiner: boolean;
  boatSpawns: readonly BoatSpawnEntry[];
  seagullSpawns: readonly SeagullSpawnEntry[];
}

export function getChapterForNight(nightNumber: number): number {
  const safeNight = Math.max(1, Math.trunc(nightNumber) || 1);
  return Math.min(
    TOTAL_CAMPAIGN_CHAPTERS,
    Math.floor((safeNight - 1) / NIGHTS_PER_CHAPTER) + 1,
  );
}

export function hasNightConfig(nightNumber: number): boolean {
  const n = Math.trunc(nightNumber);
  return NIGHT_CAMPAIGN_CONFIGS.some((cfg) => cfg.nightNumber === n);
}

export function isChapterFinalNight(nightNumber: number): boolean {
  const n = Math.trunc(nightNumber);
  return n >= 1 && n % NIGHTS_PER_CHAPTER === 0;
}

export function isFinalPlayableNight(nightNumber: number): boolean {
  return Math.trunc(nightNumber) === PLAYABLE_FINAL_NIGHT;
}

export function shouldClearIntoVictory(nightNumber: number): boolean {
  return Math.trunc(nightNumber) >= CAMPAIGN_FINAL_NIGHT;
}

/** Single source of truth for 1-based display turn -> 0-based internal turnIndex. */
export function toInternalTurnIndex(oneBasedTurn: number): number {
  return Math.max(0, Math.trunc(oneBasedTurn) - 1);
}

/** Single source of truth for 0-based internal turnIndex -> 1-based display turn. */
export function toDisplayTurnNumber(turnIndex: number): number {
  return Math.max(1, Math.trunc(turnIndex) + 1);
}

/**
 * Single source of truth for all per-night campaign configurations (Nights 1–20).
 */
export const NIGHT_CAMPAIGN_CONFIGS: readonly NightCampaignConfig[] = [
  {
    nightNumber: 1,
    chapter: getChapterForNight(1),
    nameJa: '凪の夜',
    nameEn: 'Calm Night',
    subtitleJa: '前方の舟から順に光が届き、余った光は★星になります',
    subtitleEn:
      'Light reaches the front boat first; leftover light becomes ★ Stars.',
    reelCount: 3,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 3},
      {turn: 2, type: 'small', requiredLight: 3},
      {turn: 4, type: 'small', requiredLight: 4},
      {turn: 5, type: 'small', requiredLight: 4},
      {turn: 7, type: 'small', requiredLight: 5},
      {turn: 7, type: 'small', requiredLight: 5},
      {turn: 9, type: 'cargo', requiredLight: 8},
      {turn: 10, type: 'small', requiredLight: 6},
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 2,
    chapter: getChapterForNight(2),
    nameJa: 'うねりの夜',
    nameEn: 'Night of Swells',
    subtitleJa: '早舟は1手ごとに2マス進む！手前の舟から順に照らそう',
    subtitleEn:
      'Fast Boats advance 2 steps per turn! Shine beams on front boats first.',
    reelCount: 3,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 7},
      {turn: 1, type: 'small', requiredLight: 6},
      {turn: 3, type: 'fast', requiredLight: 3},
      {turn: 4, type: 'small', requiredLight: 9},
      {turn: 5, type: 'cargo', requiredLight: 13},
      {turn: 7, type: 'small', requiredLight: 10},
      {turn: 7, type: 'fast', requiredLight: 4},
      {turn: 9, type: 'small', requiredLight: 10},
      {turn: 10, type: 'small', requiredLight: 10},
      {turn: 11, type: 'fast', requiredLight: 5},
      {turn: 12, type: 'small', requiredLight: 11},
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 3,
    chapter: getChapterForNight(3),
    nameJa: '霧の夜',
    nameEn: 'Night of Fog',
    subtitleJa: '霧の船は一撃が必要。第5・第10手目にはカモメも飛来！',
    subtitleEn:
      'Fog Boats need all light at once. Watch for Seagulls on Turns 5 & 10!',
    reelCount: 3,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 10},
      {turn: 1, type: 'fog', requiredLight: 5},
      {turn: 3, type: 'small', requiredLight: 12},
      {turn: 4, type: 'fog', requiredLight: 6},
      {turn: 5, type: 'fast', requiredLight: 7},
      {turn: 6, type: 'cargo', requiredLight: 20},
      {turn: 8, type: 'fog', requiredLight: 8},
      {turn: 8, type: 'small', requiredLight: 14},
      {turn: 10, type: 'small', requiredLight: 14},
      {turn: 11, type: 'fog', requiredLight: 9},
      {turn: 12, type: 'fast', requiredLight: 8},
      {turn: 13, type: 'small', requiredLight: 16},
    ],
    seagullSpawns: [
      {turn: 5, count: 1},
      {turn: 10, count: 1},
    ],
  },
  {
    nightNumber: 4,
    chapter: getChapterForNight(4),
    nameJa: '潮騒の夜',
    nameEn: 'Night of the Roaring Tide',
    subtitleJa: '第1章最終夜！3本のリールでカモメ（4・8・12手）を払い全12隻を導け',
    subtitleEn:
      'Chapter 1 finale! With 3 reels, shoo Seagulls (Turns 4, 8, 12) and guide all 12 boats home.',
    reelCount: 3,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 23},
      {turn: 1, type: 'fast', requiredLight: 12},
      {turn: 2, type: 'fog', requiredLight: 13},
      {turn: 4, type: 'small', requiredLight: 29},
      {turn: 5, type: 'cargo', requiredLight: 39},
      {turn: 6, type: 'fast', requiredLight: 16},
      {turn: 7, type: 'fog', requiredLight: 17},
      {turn: 9, type: 'small', requiredLight: 34},
      {turn: 9, type: 'small', requiredLight: 29},
      {turn: 11, type: 'fog', requiredLight: 20},
      {turn: 12, type: 'fast', requiredLight: 18},
      {turn: 13, type: 'small', requiredLight: 39},
    ],
    seagullSpawns: [
      {turn: 4, count: 1},
      {turn: 8, count: 1},
      {turn: 12, count: 1},
    ],
  },
  {
    nightNumber: 5,
    chapter: getChapterForNight(5),
    nameJa: '歯車の夜',
    nameEn: 'Night of the Fourth Gear',
    subtitleJa: '第2章のはじまり！4本のリールを操り全12隻を港へ導け',
    subtitleEn:
      'Chapter 2 begins! Channel all 4 optical reels to guide all 12 boats home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 33},
      {turn: 1, type: 'small', requiredLight: 33},
      {turn: 3, type: 'small', requiredLight: 44},
      {turn: 4, type: 'cargo', requiredLight: 55},
      {turn: 5, type: 'fast', requiredLight: 22},
      {turn: 6, type: 'small', requiredLight: 44},
      {turn: 7, type: 'small', requiredLight: 44},
      {turn: 8, type: 'small', requiredLight: 55},
      {turn: 9, type: 'cargo', requiredLight: 66},
      {turn: 10, type: 'fast', requiredLight: 26},
      {turn: 11, type: 'small', requiredLight: 55},
      {turn: 12, type: 'small', requiredLight: 66},
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 6,
    chapter: getChapterForNight(6),
    nameJa: '双子の帆の夜',
    nameEn: 'Night of Twin Sails',
    subtitleJa:
      '双胴船は2つの海路にまたがる！両方の帆を照らして導こう（第7手にカモメ飛来）',
    subtitleEn:
      'Twin Ships span two lanes! Light both sails to guide them home (Seagull on Turn 7).',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 38},
      {turn: 2, type: 'twin', requiredLight: 165},
      {turn: 4, type: 'fog', requiredLight: 25},
      {turn: 5, type: 'small', requiredLight: 50},
      {turn: 6, type: 'fast', requiredLight: 25},
      {turn: 7, type: 'cargo', requiredLight: 63},
      {turn: 8, type: 'twin', requiredLight: 195},
      {turn: 9, type: 'fog', requiredLight: 30},
      {turn: 10, type: 'small', requiredLight: 63},
      {turn: 11, type: 'fast', requiredLight: 30},
      {turn: 13, type: 'small', requiredLight: 63},
    ],
    seagullSpawns: [{turn: 7, count: 1}],
  },
  {
    nightNumber: 7,
    chapter: getChapterForNight(7),
    nameJa: '深い霧の夜',
    nameEn: 'Night of Deep Fog',
    subtitleJa:
      '濃霧とカモメ（第5・10手）の夜！霧の船には一度に全光量を届けよう',
    subtitleEn:
      'Dense fog & Seagulls (Turns 5 & 10)! Light Fog Boats all at once.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'fog', requiredLight: 38},
      {turn: 1, type: 'small', requiredLight: 57},
      {turn: 3, type: 'fog', requiredLight: 46},
      {turn: 4, type: 'small', requiredLight: 76},
      {turn: 5, type: 'fog', requiredLight: 49},
      {turn: 6, type: 'cargo', requiredLight: 115},
      {turn: 7, type: 'fast', requiredLight: 46},
      {turn: 8, type: 'fog', requiredLight: 57},
      {turn: 9, type: 'small', requiredLight: 95},
      {turn: 10, type: 'fog', requiredLight: 61},
      {turn: 11, type: 'twin', requiredLight: 295},
      {turn: 12, type: 'fast', requiredLight: 49},
      {turn: 13, type: 'fog', requiredLight: 68},
    ],
    seagullSpawns: [
      {turn: 5, count: 1},
      {turn: 10, count: 1},
    ],
  },
  {
    nightNumber: 8,
    chapter: getChapterForNight(8),
    nameJa: '大型客船の夜',
    nameEn: 'Night of the Ocean Liner',
    subtitleJa:
      '第2章最終夜！嵐とカモメの夜に現れる大型客船（各海路290光）を12手以内に導け',
    subtitleEn:
      'Chapter 2 finale! Amid storm & seagulls, light all 3 lanes (290 each) of the Ocean Liner within 12 turns.',
    reelCount: 4,
    hasOceanLiner: true,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 80},
      {turn: 1, type: 'fog', requiredLight: 40},
      {turn: 2, type: 'fast', requiredLight: 40},
      {turn: 4, type: 'small', requiredLight: 96},
      {turn: 5, type: 'fog', requiredLight: 52},
      {turn: 6, type: 'liner', requiredLight: 290},
      {turn: 7, type: 'fast', requiredLight: 48},
      {turn: 9, type: 'small', requiredLight: 105},
      {turn: 10, type: 'fog', requiredLight: 60},
      {turn: 12, type: 'fast', requiredLight: 52},
      {turn: 13, type: 'small', requiredLight: 115},
      {turn: 15, type: 'fog', requiredLight: 64},
    ],
    seagullSpawns: [
      {turn: 3, count: 1},
      {turn: 7, count: 2},
      {turn: 11, count: 1},
      {turn: 14, count: 1},
    ],
  },
  {
    nightNumber: 9,
    chapter: getChapterForNight(9),
    nameJa: '灯芯の夜',
    nameEn: 'Night of the Brighter Wick',
    subtitleJa:
      '第3章のはじまり！太くなった灯芯と新部品「集光器」で全15隻を港へ導け',
    subtitleEn:
      'Chapter 3 begins! Harness the brighter Wick and Collector to guide all 15 boats home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 115},
      {turn: 1, type: 'small', requiredLight: 14},
      {turn: 2, type: 'fog', requiredLight: 9},
      {turn: 3, type: 'small', requiredLight: 150},
      {turn: 4, type: 'cargo', requiredLight: 190},
      {turn: 5, type: 'fog', requiredLight: 99},
      {turn: 6, type: 'small', requiredLight: 150},
      {turn: 7, type: 'small', requiredLight: 22},
      {turn: 7, type: 'fog', requiredLight: 13},
      {turn: 8, type: 'cargo', requiredLight: 230},
      {turn: 9, type: 'small', requiredLight: 190},
      {turn: 10, type: 'fast', requiredLight: 91},
      {turn: 11, type: 'fog', requiredLight: 115},
      {turn: 12, type: 'small', requiredLight: 190},
      {turn: 13, type: 'small', requiredLight: 230},
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 10,
    chapter: getChapterForNight(10),
    nameJa: '船団の夜',
    nameEn: 'Night of the Convoy',
    subtitleJa:
      '複数の小舟が連なる船団が登場！最後の1隻を導いて貨3を得よう（第6手にカモメ飛来）',
    subtitleEn:
      'Convoys of small boats sail together! Rescue the last boat for 3 Coins (Seagull on Turn 6).',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {
        turn: 1,
        type: 'convoy',
        convoyUnitLight: 46,
        convoyTotalCount: 4,
        requiredLight: 184,
      },
      {turn: 2, type: 'small', requiredLight: 185},
      {turn: 3, type: 'fog', requiredLight: 110},
      {
        turn: 4,
        type: 'convoy',
        convoyUnitLight: 55,
        convoyTotalCount: 5,
        requiredLight: 275,
      },
      {turn: 5, type: 'small', requiredLight: 185},
      {turn: 6, type: 'cargo', requiredLight: 275},
      {turn: 7, type: 'fast', requiredLight: 110},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 55,
        convoyTotalCount: 5,
        requiredLight: 275,
      },
      {turn: 9, type: 'small', requiredLight: 230},
      {turn: 10, type: 'fog', requiredLight: 130},
      {
        turn: 11,
        type: 'convoy',
        convoyUnitLight: 64,
        convoyTotalCount: 6,
        requiredLight: 384,
      },
      {turn: 12, type: 'twin', requiredLight: 710},
      {turn: 13, type: 'small', requiredLight: 230},
    ],
    seagullSpawns: [{turn: 6, count: 1}],
  },
  {
    nightNumber: 11,
    chapter: getChapterForNight(11),
    nameJa: '潮目の夜',
    nameEn: 'Night of the Turning Tide',
    subtitleJa:
      '霧とカモメ（第4・9手）の夜！4本のリールと双胴船の2海路を見極めて全17隻を導け',
    subtitleEn:
      'Mist & Seagulls (Turns 4 & 9)! Guide all 17 vessels including Convoys and Twin Ships home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 175},
      {turn: 1, type: 'fog', requiredLight: 105},
      {turn: 3, type: 'twin', requiredLight: 680},
      {turn: 4, type: 'small', requiredLight: 195},
      {turn: 5, type: 'cargo', requiredLight: 265},
      {turn: 6, type: 'fast', requiredLight: 105},
      {turn: 7, type: 'fog', requiredLight: 125},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 53,
        convoyTotalCount: 5,
        requiredLight: 265,
      },
      {turn: 9, type: 'small', requiredLight: 220},
      {turn: 10, type: 'twin', requiredLight: 775},
      {turn: 11, type: 'fast', requiredLight: 115},
      {turn: 12, type: 'fog', requiredLight: 140},
      {turn: 13, type: 'small', requiredLight: 265},
    ],
    seagullSpawns: [
      {turn: 4, count: 1},
      {turn: 9, count: 1},
    ],
  },
  {
    nightNumber: 12,
    chapter: getChapterForNight(12),
    nameJa: '嵐の前触れ',
    nameEn: 'Omen of the Storm',
    subtitleJa:
      '第3章最終夜！嵐とカモメ（第3・6・9×2・12手）を越えて全19隻を港へ導け',
    subtitleEn:
      'Chapter 3 finale! Brave the storm & Seagulls (Turns 3, 6, 9×2, 12) to guide all 19 vessels home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 175},
      {turn: 1, type: 'fast', requiredLight: 96},
      {turn: 2, type: 'fog', requiredLight: 115},
      {turn: 3, type: 'twin', requiredLight: 765},
      {turn: 4, type: 'small', requiredLight: 220},
      {turn: 5, type: 'fog', requiredLight: 130},
      {turn: 6, type: 'cargo', requiredLight: 260},
      {turn: 7, type: 'fast', requiredLight: 115},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 61,
        convoyTotalCount: 5,
        requiredLight: 305,
      },
      {turn: 9, type: 'fog', requiredLight: 150},
      {turn: 10, type: 'small', requiredLight: 245},
      {turn: 11, type: 'twin', requiredLight: 860},
      {turn: 12, type: 'fast', requiredLight: 120},
      {turn: 13, type: 'fog', requiredLight: 155},
      {turn: 14, type: 'small', requiredLight: 260},
    ],
    seagullSpawns: [
      {turn: 3, count: 1},
      {turn: 6, count: 1},
      {turn: 9, count: 2},
      {turn: 12, count: 1},
    ],
  },
  {
    nightNumber: 13,
    chapter: getChapterForNight(13),
    nameJa: '大潮の夜',
    nameEn: 'Night of the Spring Tide',
    subtitleJa:
      '第4章のはじまり！大潮の凪の夜、初手から全3海路に迫る全39隻を港へ導け',
    subtitleEn:
      'Chapter 4 begins! A calm spring tide—all 3 lanes fill from Turn 1 across 39 vessels.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 210},
      {turn: 1, type: 'small', requiredLight: 210},
      {
        turn: 1,
        type: 'convoy',
        convoyUnitLight: 70,
        convoyTotalCount: 6,
        requiredLight: 420,
      },
      {turn: 2, type: 'small', requiredLight: 30},
      {turn: 3, type: 'cargo', requiredLight: 350},
      {
        turn: 4,
        type: 'convoy',
        convoyUnitLight: 84,
        convoyTotalCount: 6,
        requiredLight: 504,
      },
      {turn: 5, type: 'small', requiredLight: 280},
      {turn: 5, type: 'small', requiredLight: 280},
      {turn: 6, type: 'fog', requiredLight: 16},
      {turn: 7, type: 'fast', requiredLight: 140},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 84,
        convoyTotalCount: 8,
        requiredLight: 672,
      },
      {turn: 9, type: 'small', requiredLight: 350},
      {turn: 10, type: 'cargo', requiredLight: 420},
      {turn: 11, type: 'small', requiredLight: 350},
      {
        turn: 12,
        type: 'convoy',
        convoyUnitLight: 98,
        convoyTotalCount: 8,
        requiredLight: 784,
      },
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 14,
    chapter: getChapterForNight(14),
    nameJa: '双胴船団の夜',
    nameEn: 'Night of the Twin Convoys',
    subtitleJa:
      '霧とカモメ（第5・11手）の夜！双胴船3隻と船団3組を含む全29隻を港へ導け',
    subtitleEn:
      'Mist & Seagulls (Turns 5 & 11)! Guide all 29 vessels including 3 Twin Ships & 3 Convoys home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'twin', requiredLight: 925},
      {turn: 2, type: 'small', requiredLight: 240},
      {
        turn: 3,
        type: 'convoy',
        convoyUnitLight: 72,
        convoyTotalCount: 6,
        requiredLight: 432,
      },
      {turn: 4, type: 'fog', requiredLight: 170},
      {turn: 5, type: 'twin', requiredLight: 1050},
      {turn: 6, type: 'cargo', requiredLight: 360},
      {turn: 7, type: 'fast', requiredLight: 155},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 84,
        convoyTotalCount: 6,
        requiredLight: 504,
      },
      {turn: 9, type: 'fog', requiredLight: 190},
      {turn: 10, type: 'twin', requiredLight: 1200},
      {turn: 11, type: 'small', requiredLight: 335},
      {turn: 12, type: 'fast', requiredLight: 170},
      {
        turn: 13,
        type: 'convoy',
        convoyUnitLight: 96,
        convoyTotalCount: 6,
        requiredLight: 576,
      },
      {turn: 14, type: 'small', requiredLight: 360},
    ],
    seagullSpawns: [
      {turn: 5, count: 1},
      {turn: 11, count: 1},
    ],
  },
  {
    nightNumber: 15,
    chapter: getChapterForNight(15),
    nameJa: '嵐の夜',
    nameEn: 'Night of the Storm',
    subtitleJa:
      '嵐とカモメ（第2・5×2・8・11×2手）の夜！双胴船1300と船団を含む全21隻を港へ導け',
    subtitleEn:
      'Storm & Seagulls (Turns 2, 5×2, 8, 11×2)! Guide all 21 vessels including Twin Ship 1300 & Convoy home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 285},
      {turn: 1, type: 'fog', requiredLight: 180},
      {turn: 2, type: 'fast', requiredLight: 170},
      {turn: 3, type: 'fog', requiredLight: 195},
      {turn: 4, type: 'small', requiredLight: 340},
      {turn: 5, type: 'twin', requiredLight: 1300},
      {turn: 6, type: 'fast', requiredLight: 180},
      {turn: 7, type: 'fog', requiredLight: 220},
      {turn: 8, type: 'cargo', requiredLight: 390},
      {turn: 9, type: 'small', requiredLight: 390},
      {turn: 10, type: 'fog', requiredLight: 235},
      {turn: 11, type: 'fast', requiredLight: 195},
      {
        turn: 12,
        type: 'convoy',
        convoyUnitLight: 105,
        convoyTotalCount: 6,
        requiredLight: 630,
      },
      {turn: 13, type: 'fog', requiredLight: 260},
      {turn: 14, type: 'small', requiredLight: 415},
      {turn: 15, type: 'fast', requiredLight: 210},
    ],
    seagullSpawns: [
      {turn: 2, count: 1},
      {turn: 5, count: 2},
      {turn: 8, count: 1},
      {turn: 11, count: 2},
    ],
  },
  {
    nightNumber: 16,
    chapter: getChapterForNight(16),
    nameJa: '星降る凪',
    nameEn: 'Starfall Calm',
    subtitleJa:
      '第4章最終夜！星降る凪の夜、5つの船団を含む全55隻を港へ導け',
    subtitleEn:
      'Chapter 4 finale! Under starlit calm seas, guide all 55 vessels including 5 Convoys home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {
        turn: 1,
        type: 'convoy',
        convoyUnitLight: 50,
        convoyTotalCount: 8,
        requiredLight: 400,
      },
      {turn: 1, type: 'small', requiredLight: 44},
      {turn: 2, type: 'small', requiredLight: 200},
      {
        turn: 3,
        type: 'convoy',
        convoyUnitLight: 60,
        convoyTotalCount: 8,
        requiredLight: 480,
      },
      {turn: 4, type: 'fog', requiredLight: 24},
      {turn: 5, type: 'small', requiredLight: 200},
      {turn: 6, type: 'cargo', requiredLight: 250},
      {
        turn: 7,
        type: 'convoy',
        convoyUnitLight: 60,
        convoyTotalCount: 10,
        requiredLight: 600,
      },
      {turn: 8, type: 'small', requiredLight: 250},
      {turn: 9, type: 'twin', requiredLight: 770},
      {
        turn: 10,
        type: 'convoy',
        convoyUnitLight: 70,
        convoyTotalCount: 10,
        requiredLight: 700,
      },
      {turn: 11, type: 'small', requiredLight: 250},
      {turn: 12, type: 'cargo', requiredLight: 300},
      {
        turn: 13,
        type: 'convoy',
        convoyUnitLight: 80,
        convoyTotalCount: 10,
        requiredLight: 800,
      },
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 17,
    chapter: getChapterForNight(17),
    nameJa: '霧の大船団',
    nameEn: 'Great Convoy in the Fog',
    subtitleJa:
      '第5章のはじまり！霧とカモメ（第4・10手）の夜、4つの船団と双胴船を含む全39隻を導け',
    subtitleEn:
      'Chapter 5 begins! Amid mist & Seagulls (Turns 4 & 10), guide all 39 vessels including 4 Convoys & Twin Ships home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'fog', requiredLight: 240},
      {
        turn: 1,
        type: 'convoy',
        convoyUnitLight: 120,
        convoyTotalCount: 6,
        requiredLight: 720,
      },
      {turn: 2, type: 'small', requiredLight: 425},
      {turn: 3, type: 'fog', requiredLight: 270},
      {
        turn: 4,
        type: 'convoy',
        convoyUnitLight: 135,
        convoyTotalCount: 6,
        requiredLight: 810,
      },
      {turn: 5, type: 'twin', requiredLight: 1700},
      {turn: 6, type: 'fog', requiredLight: 305},
      {turn: 7, type: 'cargo', requiredLight: 510},
      {
        turn: 8,
        type: 'convoy',
        convoyUnitLight: 135,
        convoyTotalCount: 8,
        requiredLight: 1080,
      },
      {turn: 9, type: 'fog', requiredLight: 340},
      {turn: 10, type: 'fast', requiredLight: 255},
      {turn: 11, type: 'small', requiredLight: 510},
      {turn: 12, type: 'fog', requiredLight: 355},
      {
        turn: 13,
        type: 'convoy',
        convoyUnitLight: 155,
        convoyTotalCount: 8,
        requiredLight: 1240,
      },
      {turn: 14, type: 'twin', requiredLight: 1850},
    ],
    seagullSpawns: [
      {turn: 4, count: 1},
      {turn: 10, count: 1},
    ],
  },
  {
    nightNumber: 18,
    chapter: getChapterForNight(18),
    nameJa: '灯台守の宴',
    nameEn: "Keepers' Feast",
    subtitleJa:
      '凪の夜の灯台守の宴！5つの大船団を含む全62隻を4本のリールで港へ導け',
    subtitleEn:
      'A calm feast of beacons! Guide all 62 vessels including 5 grand Convoys home.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {
        turn: 1,
        type: 'convoy',
        convoyUnitLight: 96,
        convoyTotalCount: 10,
        requiredLight: 960,
      },
      {turn: 1, type: 'small', requiredLight: 320},
      {turn: 2, type: 'small', requiredLight: 40},
      {
        turn: 3,
        type: 'convoy',
        convoyUnitLight: 96,
        convoyTotalCount: 10,
        requiredLight: 960,
      },
      {turn: 4, type: 'small', requiredLight: 320},
      {turn: 5, type: 'cargo', requiredLight: 400},
      {
        turn: 6,
        type: 'convoy',
        convoyUnitLight: 110,
        convoyTotalCount: 10,
        requiredLight: 1100,
      },
      {turn: 7, type: 'twin', requiredLight: 1250},
      {turn: 8, type: 'small', requiredLight: 400},
      {
        turn: 9,
        type: 'convoy',
        convoyUnitLight: 110,
        convoyTotalCount: 12,
        requiredLight: 1320,
      },
      {turn: 10, type: 'small', requiredLight: 400},
      {turn: 11, type: 'fog', requiredLight: 240},
      {
        turn: 12,
        type: 'convoy',
        convoyUnitLight: 130,
        convoyTotalCount: 12,
        requiredLight: 1560,
      },
    ],
    seagullSpawns: [],
  },
  {
    nightNumber: 19,
    chapter: getChapterForNight(19),
    nameJa: '大嵐の前夜',
    nameEn: 'Eve of the Tempest',
    subtitleJa:
      '大嵐とカモメ（第3・6×2・10・13×2手）の夜！4本のリールで全30隻を港へ導け',
    subtitleEn:
      'Tempest & Seagulls (Turns 3, 6×2, 10, 13×2)! Guide all 30 vessels home with 4 optical reels.',
    reelCount: 4,
    hasOceanLiner: false,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 400},
      {turn: 1, type: 'fog', requiredLight: 255},
      {turn: 2, type: 'twin', requiredLight: 1600},
      {turn: 3, type: 'fast', requiredLight: 240},
      {turn: 4, type: 'fog', requiredLight: 290},
      {
        turn: 5,
        type: 'convoy',
        convoyUnitLight: 130,
        convoyTotalCount: 8,
        requiredLight: 1040,
      },
      {turn: 6, type: 'small', requiredLight: 480},
      {turn: 7, type: 'fog', requiredLight: 320},
      {turn: 8, type: 'twin', requiredLight: 1750},
      {turn: 9, type: 'fast', requiredLight: 255},
      {turn: 10, type: 'cargo', requiredLight: 480},
      {turn: 11, type: 'fog', requiredLight: 350},
      {
        turn: 12,
        type: 'convoy',
        convoyUnitLight: 145,
        convoyTotalCount: 8,
        requiredLight: 1160,
      },
      {turn: 13, type: 'small', requiredLight: 530},
      {turn: 14, type: 'fast', requiredLight: 270},
      {turn: 15, type: 'fog', requiredLight: 370},
    ],
    seagullSpawns: [
      {turn: 3, count: 1},
      {turn: 6, count: 2},
      {turn: 10, count: 1},
      {turn: 13, count: 2},
    ],
  },
  {
    nightNumber: 20,
    chapter: getChapterForNight(20),
    nameJa: '大型客船の帰還',
    nameEn: 'Return of the Ocean Liner',
    subtitleJa:
      '第5章最終夜！嵐とカモメ（第3・7×2・11・14×2手）の中、大型客船（各海路1150光）と全39隻を港へ導け',
    subtitleEn:
      'Grand Finale! Amid storm & Seagulls (Turns 3, 7×2, 11, 14×2), guide the Ocean Liner (1150 each) & all 39 vessels home.',
    reelCount: 4,
    hasOceanLiner: true,
    boatSpawns: [
      {turn: 1, type: 'small', requiredLight: 325},
      {turn: 1, type: 'fog', requiredLight: 210},
      {
        turn: 2,
        type: 'convoy',
        convoyUnitLight: 105,
        convoyTotalCount: 8,
        requiredLight: 840,
      },
      {turn: 3, type: 'fast', requiredLight: 195},
      {turn: 4, type: 'twin', requiredLight: 1300},
      {turn: 5, type: 'fog', requiredLight: 235},
      {turn: 6, type: 'liner', requiredLight: 1150},
      {
        turn: 7,
        type: 'convoy',
        convoyUnitLight: 115,
        convoyTotalCount: 8,
        requiredLight: 920,
      },
      {turn: 8, type: 'fast', requiredLight: 210},
      {turn: 9, type: 'fog', requiredLight: 260},
      {turn: 10, type: 'twin', requiredLight: 1450},
      {turn: 11, type: 'small', requiredLight: 390},
      {
        turn: 12,
        type: 'convoy',
        convoyUnitLight: 130,
        convoyTotalCount: 10,
        requiredLight: 1300,
      },
      {turn: 13, type: 'fog', requiredLight: 285},
      {turn: 14, type: 'small', requiredLight: 430},
      {turn: 15, type: 'fast', requiredLight: 235},
    ],
    seagullSpawns: [
      {turn: 3, count: 1},
      {turn: 7, count: 2},
      {turn: 11, count: 1},
      {turn: 14, count: 2},
    ],
  },
];

export function getNightCampaignConfig(
  nightNumber: number,
): NightCampaignConfig {
  const safeIdx = Math.min(
    NIGHT_CAMPAIGN_CONFIGS.length - 1,
    Math.max(0, (Math.trunc(nightNumber) || 1) - 1),
  );
  return NIGHT_CAMPAIGN_CONFIGS[safeIdx];
}

export function getNightReelCount(nightNumber: number): number {
  return getNightCampaignConfig(nightNumber).reelCount;
}

export function nightHasOceanLiner(nightNumber: number): boolean {
  return getNightCampaignConfig(nightNumber).hasOceanLiner;
}

/**
 * Configuration for the game: 月影の灯室 (Lighthouse Reels).
 */
export const CONFIG = {
  playerSprite: {
    value: undefined as SpriteConfig | undefined,
    type: 'sprite',
    label: 'Player Sprite',
    group: 'Visuals',
  },
  title: {
    value: 'Lighthouse Reels',
    type: 'string',
    label: 'Game Title',
    group: 'GAME',
  },
  baseCanvasWidth: {
    value: 1376,
    type: 'number',
    label: 'Base Canvas Width',
    group: 'GAME',
  },
  baseCanvasHeight: {
    value: 768,
    type: 'number',
    label: 'Base Canvas Height',
    group: 'GAME',
  },
  targetFPS: {
    value: 60,
    type: 'number',
    label: 'Target FPS',
    group: 'SYSTEM',
  },
  stepMs: {
    value: 1000 / 60,
    type: 'number',
    label: 'Step MS',
    group: 'SYSTEM',
  },
  maxSubSteps: {
    value: 5,
    type: 'number',
    label: 'Max Sub Steps',
    group: 'SYSTEM',
  },

  // Theme & Visual Palette
  backgroundColor: {
    value: '#0b1524',
    type: 'color',
    label: 'Background Color',
    group: 'THEME',
  },
  primaryColor: {
    value: '#f4c563',
    type: 'color',
    label: 'Primary Lantern Gold',
    group: 'THEME',
  },
  accentDangerColor: {
    value: '#ff6b5a',
    type: 'color',
    label: 'Reef Warning Coral',
    group: 'THEME',
  },
  brassFrameColor: {
    value: '#c89b4f',
    type: 'color',
    label: 'Brass Frame Color',
    group: 'THEME',
  },
  fontFamily: {
    value: '"Shippori Mincho", "Hiragino Mincho ProN", "Yu Mincho", serif',
    type: 'string',
    label: 'Font Family',
    group: 'THEME',
  },

  // Audio
  defaultMusicVolume: {
    value: 0.2,
    type: 'number',
    label: 'Default Music Volume',
    group: 'AUDIO',
  },
  defaultSfxVolume: {
    value: 0.6,
    type: 'number',
    label: 'Default SFX Volume',
    group: 'AUDIO',
  },

  // Rules & Gameplay Balance
  totalNights: {
    value: PLAYABLE_FINAL_NIGHT,
    type: 'number',
    label: 'Total Nights',
    group: 'Rules',
  },
  startingWindups: {
    value: 3,
    type: 'number',
    label: 'Starting Windups',
    group: 'Rules',
  },
  maxWindups: {
    value: 5,
    type: 'number',
    label: 'Max Windups',
    group: 'Rules',
  },
  windupRegenPerNight: {
    value: 2,
    type: 'number',
    label: 'Windup Regen Per Night',
    group: 'Rules',
  },
  baseRescueScore: {
    value: 120,
    type: 'number',
    label: 'Base Rescue Score',
    group: 'Rules',
  },
  simultaneousBonusScore: {
    value: 150,
    type: 'number',
    label: 'Simultaneous Rescue Bonus',
    group: 'Rules',
  },
  beamScanDurationSec: {
    value: 0.72,
    type: 'number',
    label: 'Beam Scan Duration (s)',
    group: 'Rules',
  },
  reelSpinDurationSec: {
    value: 0.78,
    type: 'number',
    label: 'Reel Spin Duration (s)',
    group: 'Rules',
  },
  assistExtraGrace: {
    value: 1,
    type: 'number',
    label: 'Assist Extra Grace Turns',
    group: 'Rules',
  },

  // Assets (Exact Dimensions, Aspect Ratios & Normalized Coordinates for SVGs)
  assetBgNightSeaAspectRatio: {
    value: 1600 / 900,
    type: 'number',
    label: 'Night Sea BG Aspect Ratio',
    group: 'ASSETS',
  },
  assetBgNightSeaWidth: {
    value: 1600,
    type: 'number',
    label: 'Night Sea BG Width',
    group: 'ASSETS',
  },
  assetBgNightSeaHeight: {
    value: 900,
    type: 'number',
    label: 'Night Sea BG Height',
    group: 'ASSETS',
  },
  assetBgDawnWorkshopAspectRatio: {
    value: 1600 / 900,
    type: 'number',
    label: 'Dawn Workshop BG Aspect Ratio',
    group: 'ASSETS',
  },
  assetBgDawnWorkshopWidth: {
    value: 1600,
    type: 'number',
    label: 'Dawn Workshop BG Width',
    group: 'ASSETS',
  },
  assetBgDawnWorkshopHeight: {
    value: 900,
    type: 'number',
    label: 'Dawn Workshop BG Height',
    group: 'ASSETS',
  },
  assetReefRockAspectRatio: {
    value: 160 / 160,
    type: 'number',
    label: 'Reef Rock Aspect Ratio',
    group: 'ASSETS',
  },
  assetReefRockHeight: {
    value: 92,
    type: 'number',
    label: 'Reef Rock Draw Height',
    group: 'ASSETS',
  },
  assetHarborGateAspectRatio: {
    value: 160 / 160,
    type: 'number',
    label: 'Harbor Gate Aspect Ratio',
    group: 'ASSETS',
  },
  assetHarborGateHeight: {
    value: 98,
    type: 'number',
    label: 'Harbor Gate Draw Height',
    group: 'ASSETS',
  },
  assetBoatSmallAspectRatio: {
    value: 240 / 160,
    type: 'number',
    label: 'Small Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatSmallHeight: {
    value: 92,
    type: 'number',
    label: 'Small Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatConvoyAspectRatio: {
    value: 240 / 160,
    type: 'number',
    label: 'Convoy Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatConvoyHeight: {
    value: 102,
    type: 'number',
    label: 'Convoy Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatMerchantAspectRatio: {
    value: 240 / 160,
    type: 'number',
    label: 'Merchant Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatMerchantHeight: {
    value: 104,
    type: 'number',
    label: 'Merchant Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatFogAspectRatio: {
    value: 240 / 160,
    type: 'number',
    label: 'Fog Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatFogHeight: {
    value: 106,
    type: 'number',
    label: 'Fog Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatFlagshipAspectRatio: {
    value: 240 / 160,
    type: 'number',
    label: 'Flagship Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatFlagshipHeight: {
    value: 112,
    type: 'number',
    label: 'Flagship Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatOceanLinerAspectRatio: {
    value: 180 / 300,
    type: 'number',
    label: 'Ocean Liner Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatOceanLinerHeight: {
    value: 240,
    type: 'number',
    label: 'Ocean Liner Boat Draw Height',
    group: 'ASSETS',
  },
  assetBoatTwinAspectRatio: {
    value: 180 / 260,
    type: 'number',
    label: 'Twin Ship Boat Aspect Ratio',
    group: 'ASSETS',
  },
  assetBoatTwinHeight: {
    value: 220,
    type: 'number',
    label: 'Twin Ship Boat Draw Height',
    group: 'ASSETS',
  },
};

// Merge customized config values if present (injected by Playground)
const {playgroundConfig} = globalThis as {
  playgroundConfig?: Record<string, unknown>;
};
if (playgroundConfig) {
  for (const [key, value] of Object.entries(playgroundConfig)) {
    if (key in CONFIG) {
      Object.assign(CONFIG[key as keyof typeof CONFIG], {value});
    }
  }
}

/**
 * Type helper for reading values in game code
 */
export type ConfigKey = keyof typeof CONFIG;

/**
 * Gets a configuration value by key.
 * @param key The configuration key.
 * @return The configuration value.
 */
export function getConfig<K extends ConfigKey>(
  key: K,
): (typeof CONFIG)[K]['value'] {
  return CONFIG[key].value;
}

export const PRESETS = {};
