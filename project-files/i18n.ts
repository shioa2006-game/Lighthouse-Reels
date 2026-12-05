import {
  COLLECTOR_MULTIPLIER,
  NIGHT_CAMPAIGN_CONFIGS,
  getNightCampaignConfig,
  hasNightConfig,
  nightHasOceanLiner,
} from './constants';
import {
  BestRecord,
  BoatKind,
  GameMode,
  KeeperTitleKey,
  LaneAllocationStep,
  LaneIndex,
  MetaProgression,
  NightRecord,
  OpticalPartFamily,
  OpticalPartId,
  ReelSlot,
  clampEmberValue,
  getConvoyNextBoatRemaining,
  getConvoyRemainingBoats,
  getKeeperTitleKey,
  getOceanLinerTurnsLeft,
  getSlotEmberValue,
  getSlotPartType,
  sanitizeCompletedChapters,
} from './gameLogic';

export type Language = 'ja' | 'en';

export const LANG_STORAGE_KEY = 'tsukikage_lang';
export const SAVE_STORAGE_KEY = 'tsukikage_save_v1';
export const META_STORAGE_KEY = 'tsukikage_meta_v1';

function sanitizeBestRecord(raw: unknown): BestRecord | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Partial<BestRecord>;
  if (
    typeof r.stranded !== 'number' ||
    !Number.isFinite(r.stranded) ||
    typeof r.stars !== 'number' ||
    !Number.isFinite(r.stars) ||
    typeof r.maxIrradiationOutput !== 'number' ||
    !Number.isFinite(r.maxIrradiationOutput)
  ) {
    return null;
  }
  return {
    stranded: Math.max(0, Math.trunc(r.stranded)),
    stars: Math.max(0, Math.trunc(r.stars)),
    maxIrradiationOutput: Math.max(0, Math.trunc(r.maxIrradiationOutput)),
    achievedAt:
      typeof r.achievedAt === 'number' && Number.isFinite(r.achievedAt)
        ? r.achievedAt
        : undefined,
  };
}

export function loadMetaProgression(): MetaProgression {
  const empty: MetaProgression = {
    roughSeasUnlocked: false,
    bestRecords: {normal: null, rough: null},
    completedChapters: [],
  };
  try {
    const raw = window.localStorage.getItem(META_STORAGE_KEY);
    if (!raw) return empty;
    const parsed = JSON.parse(raw) as Partial<MetaProgression> | null;
    if (!parsed || typeof parsed !== 'object') return empty;
    return {
      roughSeasUnlocked: Boolean(parsed.roughSeasUnlocked),
      bestRecords: {
        normal: sanitizeBestRecord(parsed.bestRecords?.normal),
        rough: sanitizeBestRecord(parsed.bestRecords?.rough),
      },
      completedChapters: sanitizeCompletedChapters(parsed.completedChapters),
    };
  } catch {
    return empty;
  }
}

export function saveMetaProgression(meta: MetaProgression): void {
  try {
    window.localStorage.setItem(META_STORAGE_KEY, JSON.stringify(meta));
  } catch {
    // Ignore storage access errors
  }
}

export const KEEPER_TITLE_LABELS: Record<
  Language,
  Record<KeeperTitleKey, string>
> = {
  ja: {
    legendary: '伝説の灯台守',
    renowned: '名うての灯台守',
    dependable: '頼れる灯台守',
    apprentice: '見習い灯台守',
  },
  en: {
    legendary: 'Legendary Lighthouse Keeper',
    renowned: 'Renowned Lighthouse Keeper',
    dependable: 'Dependable Lighthouse Keeper',
    apprentice: 'Apprentice Lighthouse Keeper',
  },
};

export function getKeeperTitleLabel(
  lang: Language,
  strandedOrKey: number | KeeperTitleKey,
): string {
  const key =
    typeof strandedOrKey === 'number'
      ? getKeeperTitleKey(strandedOrKey)
      : strandedOrKey;
  return KEEPER_TITLE_LABELS[lang][key];
}

export function getNightTranslation(
  lang: Language,
  nightNumber: number,
): NightTranslation {
  if (!hasNightConfig(nightNumber)) {
    const safeNight = Math.max(1, Math.trunc(nightNumber) || 1);
    const short =
      lang === 'ja'
        ? JA_NIGHT_ORDINALS[safeNight - 1] ?? `第${safeNight}夜`
        : `Night ${safeNight}`;
    return {
      short,
      header:
        lang === 'ja'
          ? `${short}（次回追加予定）`
          : `${short} (Coming Soon)`,
      title: lang === 'ja' ? '次回追加予定' : 'Coming Soon',
      subtitle: '',
    };
  }
  const cfg = getNightCampaignConfig(nightNumber);
  return (
    NIGHT_TRANSLATIONS[lang][cfg.nightNumber - 1] ??
    NIGHT_TRANSLATIONS[lang][0]
  );
}

export function getNightSubtitle(
  lang: Language,
  nightNumber: number,
  gameMode: GameMode,
): string {
  const base = getNightTranslation(lang, nightNumber).subtitle;
  if (nightHasOceanLiner(nightNumber) && gameMode === 'rough') {
    return base
      .replace('1150', '1725')
      .replace('290', '435')
      .replace('110', '165');
  }
  return base;
}

/**
 * Detects initial language:
 * 1) Saved manual preference in localStorage (`tsukikage_lang`)
 * 2) Defaults to English (`'en'`) whenever no manual preference is saved.
 */
export function detectInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'ja' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }

  return 'en';
}

export function saveLanguagePreference(lang: Language): void {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);
  } catch {
    // Ignore storage access errors
  }
}

export interface PartTranslation {
  name: string;
  shortLabel: string;
  shopLabel: string;
  description: string;
}

export const PART_TRANSLATIONS: Record<
  Language,
  Record<OpticalPartId, PartTranslation>
> = {
  ja: {
    glass: {
      name: '素通しガラス',
      shortLabel: '素通し',
      shopLabel: '素通し',
      description: '光をそのまま直進させる。',
    },
    flame1: {
      name: '炎 +1',
      shortLabel: '炎 +1',
      shopLabel: '炎',
      description: '入力0でも＋1光を加える。',
    },
    flame2: {
      name: '強火 +2',
      shortLabel: '強火 +2',
      shopLabel: '強火',
      description: '入力0でも＋2光を加える。',
    },
    flame3: {
      name: '炎 +3',
      shortLabel: '炎 +3',
      shopLabel: '極炎',
      description: '入力0でも＋3光を加える。',
    },
    ember: {
      name: '種火 +1',
      shortLabel: '種火 +1',
      shopLabel: '種火',
      description: '入力0でも＋1。照射のたびに＋1成長。',
    },
    lens2: {
      name: 'レンズ ×2',
      shortLabel: 'レンズ ×2',
      shopLabel: 'レンズ',
      description: '入った光を2倍（入力0は0）。',
    },
    lens3: {
      name: '大レンズ ×3',
      shortLabel: '大レンズ ×3',
      shopLabel: '大レンズ',
      description: '入った光を3倍（入力0は0）。',
    },
    lens4: {
      name: '極レンズ ×4',
      shortLabel: '極レンズ ×4',
      shopLabel: '極レンズ',
      description: '入った光を4倍（入力0は0）。',
    },
    mirrorUp: {
      name: '上向き鏡',
      shortLabel: '鏡 ↑',
      shopLabel: '鏡↑',
      description: '1段上へ曲げる。上段では直進。',
    },
    mirrorDown: {
      name: '下向き鏡',
      shortLabel: '鏡 ↓',
      shopLabel: '鏡↓',
      description: '1段下へ曲げる。下段では直進。',
    },
    prism: {
      name: 'プリズム',
      shortLabel: 'プリズム',
      shopLabel: 'プリズム',
      description: '入力光を隣接段へも全量分配。',
    },
    collector: {
      name: '集光器',
      shortLabel: '集光器',
      shopLabel: '集光器',
      description: `隣接段の光を集め合計を${COLLECTOR_MULTIPLIER}倍（×${COLLECTOR_MULTIPLIER}）にして直進。`,
    },
  },
  en: {
    glass: {
      name: 'Clear Glass',
      shortLabel: 'Clear Glass',
      shopLabel: 'Glass',
      description: 'Passes light straight through.',
    },
    flame1: {
      name: 'Flame +1',
      shortLabel: 'Flame +1',
      shopLabel: 'Flame',
      description: 'Adds +1 light, even from zero.',
    },
    flame2: {
      name: 'Blaze +2',
      shortLabel: 'Blaze +2',
      shopLabel: 'Blaze',
      description: 'Adds +2 light, even from zero.',
    },
    flame3: {
      name: 'Flame +3',
      shortLabel: 'Flame +3',
      shopLabel: 'Inferno',
      description: 'Adds +3 light, even from zero.',
    },
    ember: {
      name: 'Ember +1',
      shortLabel: 'Ember +1',
      shopLabel: 'Ember',
      description: 'Adds +1 light, even from zero.',
    },
    lens2: {
      name: 'Lens ×2',
      shortLabel: 'Lens ×2',
      shopLabel: 'Lens',
      description: 'Doubles incoming light (0 stays 0).',
    },
    lens3: {
      name: 'Lens ×3',
      shortLabel: 'Lens ×3',
      shopLabel: 'Big Lens',
      description: 'Triples incoming light (0 stays 0).',
    },
    lens4: {
      name: 'Lens ×4',
      shortLabel: 'Lens ×4',
      shopLabel: 'Grand Lens',
      description: 'Quadruples incoming light (0 stays 0).',
    },
    mirrorUp: {
      name: 'Up Mirror',
      shortLabel: 'Up Mirror',
      shopLabel: 'Mirror↑',
      description: 'Bends up. Goes straight in the top lane.',
    },
    mirrorDown: {
      name: 'Down Mirror',
      shortLabel: 'Down Mirror',
      shopLabel: 'Mirror↓',
      description: 'Bends down. Goes straight in the bottom lane.',
    },
    prism: {
      name: 'Prism',
      shortLabel: 'Prism',
      shopLabel: 'Prism',
      description: 'Sends full light to all adjacent lanes.',
    },
    collector: {
      name: 'Collector',
      shortLabel: 'Collector',
      shopLabel: 'Collector',
      description: `Gathers adjacent lanes and doubles the total (×${COLLECTOR_MULTIPLIER}).`,
    },
  },
};

export interface NightTranslation {
  short: string;
  header: string;
  title: string;
  subtitle: string;
}

const JA_NIGHT_ORDINALS = [
  '第一夜',
  '第二夜',
  '第三夜',
  '第四夜',
  '第五夜',
  '第六夜',
  '第七夜',
  '第八夜',
  '第九夜',
  '第十夜',
  '第十一夜',
  '第十二夜',
  '第十三夜',
  '第十四夜',
  '第十五夜',
  '第十六夜',
  '第十七夜',
  '第十八夜',
  '第十九夜',
  '第二十夜',
];

export const NIGHT_TRANSLATIONS: Record<Language, NightTranslation[]> = {
  ja: NIGHT_CAMPAIGN_CONFIGS.map((cfg) => {
    const short =
      JA_NIGHT_ORDINALS[cfg.nightNumber - 1] ?? `第${cfg.nightNumber}夜`;
    return {
      short,
      header: `${short}／${cfg.nameJa}`,
      title: cfg.nameJa,
      subtitle: cfg.subtitleJa,
    };
  }),
  en: NIGHT_CAMPAIGN_CONFIGS.map((cfg) => {
    const short = `Night ${cfg.nightNumber}`;
    return {
      short,
      header: `${short} · ${cfg.nameEn}`,
      title: cfg.nameEn,
      subtitle: cfg.subtitleEn,
    };
  }),
};

export const BOAT_NAMES: Record<string, {ja: string; en: string}> = {
  n1_skiff_1: {ja: '小舟', en: 'Skiff'},
  n1_skiff_2: {ja: '小舟', en: 'Skiff'},
  n1_skiff_3: {ja: '小舟', en: 'Skiff'},
  n1_skiff_4: {ja: '小舟', en: 'Skiff'},
  n1_skiff_5: {ja: '小舟', en: 'Skiff'},
  n1_skiff_6: {ja: '小舟', en: 'Skiff'},
  n1_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n1_skiff_7: {ja: '小舟', en: 'Skiff'},
  n2_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n2_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n2_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n2_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n2_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n2_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n2_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n2_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n2_skiff_6: {ja: '小舟', en: 'Small Boat'},
  n2_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n2_skiff_7: {ja: '小舟', en: 'Small Boat'},
  n3_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n3_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n3_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n3_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n3_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n3_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n3_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n3_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n3_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n3_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n3_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n3_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n4_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n4_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n4_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n4_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n4_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n4_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n4_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n4_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n4_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n4_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n4_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n4_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n4_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n1_shiokaze: {ja: '小舟・潮風号', en: 'Tidewind Skiff'},
  n1_hoshimi: {ja: '小舟・星見丸', en: 'Stargazer Skiff'},
  n1_nagimaru: {ja: '小舟・凪丸', en: 'Calmwave Skiff'},
  n2_asagiri: {ja: '小舟・朝霧', en: 'Morning Mist'},
  n2_kohaku: {ja: '商船・琥珀丸', en: 'Amber Merchant'},
  n2_chidori: {ja: '小舟・千鳥', en: 'Plover Skiff'},
  n2_hisui: {ja: '商船・翡翠丸', en: 'Jade Merchant'},
  n3_hayanami: {ja: '小舟・速波', en: 'Swiftwave Skiff'},
  n3_tenbin: {ja: '商船・天秤丸', en: 'Libra Merchant'},
  n3_shiranami: {ja: '小舟・白波', en: 'Whitecap Skiff'},
  n3_ginsei: {ja: '商船・銀星丸', en: 'Silverstar Merchant'},
  n4_shibuki: {ja: '小舟・飛沫', en: 'Seaspray Skiff'},
  n4_hokuto: {ja: '商船・北斗丸', en: 'Northstar Merchant'},
  n4_minamijuji: {ja: '商船・南十字', en: 'Southern Cross'},
  n4_shiosai: {ja: '小舟・潮騒', en: 'Tidesong Skiff'},
  n4_oshio: {ja: '商船・大潮丸', en: 'Springtide Merchant'},
  n5_gekko: {ja: '小舟・月光', en: 'Moonbeam Skiff'},
  n5_mangetsu: {ja: '母船・満月丸', en: 'Full Moon Flagship'},
  n5_yoake: {ja: '商船・夜明け', en: 'Dawnlight Merchant'},
  n5_akatsuki: {ja: '小舟・暁', en: 'Daybreak Skiff'},
  n5_myojo: {ja: '商船・明星', en: 'Evening Star'},
  n5_tomori: {ja: '小舟・灯守', en: 'Lantern Keeper'},
  n5_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_6: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_7: {ja: '小舟', en: 'Small Boat'},
  n5_skiff_8: {ja: '小舟', en: 'Small Boat'},
  n5_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n5_cargo_2: {ja: '貨物船', en: 'Cargo Ship'},
  n5_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n5_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n5_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n5_liner_1: {ja: '大型客船', en: 'Ocean Liner'},
  n5_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n5_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n5_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n5_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n6_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n6_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n6_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n6_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n6_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n6_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n6_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n6_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n6_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n6_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n6_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n7_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n7_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n7_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n7_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n7_fog_5: {ja: '霧の船', en: 'Fog Boat'},
  n7_fog_6: {ja: '霧の船', en: 'Fog Boat'},
  n7_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n7_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n7_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n7_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n7_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n7_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n7_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n8_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n8_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n8_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n8_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n8_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n8_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n8_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n8_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n8_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n8_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n8_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n8_liner_1: {ja: '大型客船', en: 'Ocean Liner'},
  n9_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_6: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_7: {ja: '小舟', en: 'Small Boat'},
  n9_skiff_8: {ja: '小舟', en: 'Small Boat'},
  n9_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n9_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n9_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n9_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n9_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n9_cargo_2: {ja: '貨物船', en: 'Cargo Ship'},
  n9_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n10_convoy_1: {ja: '船団', en: 'Convoy'},
  n10_convoy_2: {ja: '船団', en: 'Convoy'},
  n10_convoy_3: {ja: '船団', en: 'Convoy'},
  n10_convoy_4: {ja: '船団', en: 'Convoy'},
  n10_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n10_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n10_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n10_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n10_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n10_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n10_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n10_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n10_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n11_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n11_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n11_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n11_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n11_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n11_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n11_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n11_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n11_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n11_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n11_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n11_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n11_convoy_1: {ja: '船団', en: 'Convoy'},
  n12_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n12_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n12_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n12_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n12_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n12_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n12_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n12_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n12_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n12_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n12_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n12_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n12_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n12_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n12_convoy_1: {ja: '船団', en: 'Convoy'},
  n13_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_6: {ja: '小舟', en: 'Small Boat'},
  n13_skiff_7: {ja: '小舟', en: 'Small Boat'},
  n13_convoy_1: {ja: '船団', en: 'Convoy'},
  n13_convoy_2: {ja: '船団', en: 'Convoy'},
  n13_convoy_3: {ja: '船団', en: 'Convoy'},
  n13_convoy_4: {ja: '船団', en: 'Convoy'},
  n13_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n13_cargo_2: {ja: '貨物船', en: 'Cargo Ship'},
  n13_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n13_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n14_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n14_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n14_twin_3: {ja: '双胴船', en: 'Twin Ship'},
  n14_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n14_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n14_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n14_convoy_1: {ja: '船団', en: 'Convoy'},
  n14_convoy_2: {ja: '船団', en: 'Convoy'},
  n14_convoy_3: {ja: '船団', en: 'Convoy'},
  n14_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n14_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n14_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n14_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n14_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n15_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n15_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n15_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n15_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n15_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n15_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n15_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n15_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n15_fog_5: {ja: '霧の船', en: 'Fog Boat'},
  n15_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n15_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n15_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n15_fast_4: {ja: '早舟', en: 'Fast Boat'},
  n15_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n15_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n15_convoy_1: {ja: '船団', en: 'Convoy'},
  n16_convoy_1: {ja: '船団', en: 'Convoy'},
  n16_convoy_2: {ja: '船団', en: 'Convoy'},
  n16_convoy_3: {ja: '船団', en: 'Convoy'},
  n16_convoy_4: {ja: '船団', en: 'Convoy'},
  n16_convoy_5: {ja: '船団', en: 'Convoy'},
  n16_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n16_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n16_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n16_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n16_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n16_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n16_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n16_cargo_2: {ja: '貨物船', en: 'Cargo Ship'},
  n16_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n17_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n17_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n17_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n17_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n17_fog_5: {ja: '霧の船', en: 'Fog Boat'},
  n17_convoy_1: {ja: '船団', en: 'Convoy'},
  n17_convoy_2: {ja: '船団', en: 'Convoy'},
  n17_convoy_3: {ja: '船団', en: 'Convoy'},
  n17_convoy_4: {ja: '船団', en: 'Convoy'},
  n17_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n17_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n17_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n17_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n17_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n17_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n18_convoy_1: {ja: '船団', en: 'Convoy'},
  n18_convoy_2: {ja: '船団', en: 'Convoy'},
  n18_convoy_3: {ja: '船団', en: 'Convoy'},
  n18_convoy_4: {ja: '船団', en: 'Convoy'},
  n18_convoy_5: {ja: '船団', en: 'Convoy'},
  n18_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n18_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n18_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n18_skiff_4: {ja: '小舟', en: 'Small Boat'},
  n18_skiff_5: {ja: '小舟', en: 'Small Boat'},
  n18_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n18_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n18_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n19_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n19_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n19_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n19_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n19_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n19_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n19_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n19_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n19_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n19_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n19_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n19_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n19_convoy_1: {ja: '船団', en: 'Convoy'},
  n19_convoy_2: {ja: '船団', en: 'Convoy'},
  n19_cargo_1: {ja: '貨物船', en: 'Cargo Ship'},
  n20_skiff_1: {ja: '小舟', en: 'Small Boat'},
  n20_skiff_2: {ja: '小舟', en: 'Small Boat'},
  n20_skiff_3: {ja: '小舟', en: 'Small Boat'},
  n20_fog_1: {ja: '霧の船', en: 'Fog Boat'},
  n20_fog_2: {ja: '霧の船', en: 'Fog Boat'},
  n20_fog_3: {ja: '霧の船', en: 'Fog Boat'},
  n20_fog_4: {ja: '霧の船', en: 'Fog Boat'},
  n20_convoy_1: {ja: '船団', en: 'Convoy'},
  n20_convoy_2: {ja: '船団', en: 'Convoy'},
  n20_convoy_3: {ja: '船団', en: 'Convoy'},
  n20_fast_1: {ja: '早舟', en: 'Fast Boat'},
  n20_fast_2: {ja: '早舟', en: 'Fast Boat'},
  n20_fast_3: {ja: '早舟', en: 'Fast Boat'},
  n20_twin_1: {ja: '双胴船', en: 'Twin Ship'},
  n20_twin_2: {ja: '双胴船', en: 'Twin Ship'},
  n20_liner_1: {ja: '大型客船', en: 'Ocean Liner'},
};

export function getBoatName(boatId: string, lang: Language, fallbackName?: string): string {
  const entry = BOAT_NAMES[boatId];
  if (entry) return entry[lang];
  return fallbackName ?? boatId;
}

export function getLaneName(lane: number, lang: Language): string {
  if (lang === 'ja') {
    return lane === 0 ? '上段' : lane === 1 ? '中段' : '下段';
  }
  return lane === 0 ? 'Top' : lane === 1 ? 'Middle' : 'Bottom';
}

export const UI_TEXT = {
  ja: {
    gameTitle: '月影の灯室',
    titleBadge: '夜間光学パズル',
    titleHook: '光の輪を組み迷う舟を導く',
    titleIntro: '3本の環状リールで光を操り、岩礁に迫る舟を港へ導こう。',
    startPlay: '灯をともす',
    continuePlay: 'つづきから',
    newGamePlay: '第一夜から',
    sailRoughSeas: '荒海に挑む',
    roughSeasBadge: '荒海',
    roughSeasShort: '荒海',
    normalModeLabel: '通常航海',
    personalBestTitle: '自己ベスト',
    noRecordYet: '未達成',
    howToPlay: '遊び方',
    loading: '灯室を準備しています...',
    trust: '信頼',
    coins: '貨幣',
    score: '得点',
    output: '出力',
    spin: 'まわす',
    spinning: '回転中…',
    shine: '照射する',
    shining: '照射中…',
    lock: '固定',
    locked: '固定中',
    reset: '戻す',
    back: '戻る',
    close: '閉じる',
    resume: '再開する',
    settingsTitle: '灯室設定',
    retryNight: 'この夜をやり直す',
    backToTitle: 'タイトルへ戻る',
    lighthouseAria: '月影の灯台',
    pilotFlameAria: '灯芯',
    helpAria: '遊び方',
    settingsAria: '設定メニュー',
    workshopTitle: '夜明けの工房',
    retryWorkshopTitle: '仕切り直しの工房',
    workshopReelRule: '全8コマ（明るい枠＝夜に見える3コマ）',
    testSpin: '試し回転',
    hiddenSlot: '裏',
    candidateTitle: '部品の棚：3候補から1つを選んで仮置き',
    candidateTestingHint: '仮置き中（別候補で切替／リールを押して配置）',
    candidateTapHint: 'タップして選択',
    selectedTag: '選択中',
    newBadgePrefix: '新部品: ',
    noSpareParts: '予備なし（リールのコマ同士をタップで入れ替えられます）',
    workshopShopTitle: '夜明けの工房の売り場（4品）',
    retryWorkshopShopTitle: '仕切り直しの売り場（4品）',
    workshopShopEmptyHint:
      '部品を選んでリールに配置・強化（同系統は+3／×4まで成長、1列同種4個まで）、またはコマを2つタップして入れ替え（無料）',
    workshopShopSelectHint:
      '素通しは即配置、同系統の炎・レンズは固定価格で強化、別部品は2回タップで上書きします',
    workshopTabParts: '部品',
    workshopTabTools: '道具',
    workshopToolsTitle: '工房の道具',
    toolSwapTitle: '入れ替え',
    toolSwapDesc: '同じまたは別のリールの2コマを無料（0貨）で入れ替える（各列同種4個まで）。',
    toolSwapPrompt: '入れ替える2つ目のコマをタップ（無料・同じコマ再タップで解除）',
    toolSwapNeedCoin: '入れ替えは無料（0貨）です。',
    toolRemoveTitle: 'コマを外す',
    toolRemoveDesc: '6コマ以上のリールから1コマ外して短縮する（最小5コマまで・4貨）。',
    toolRemovePrompt: '外したいコマをタップ（4貨・5コマのリールは不可）',
    toolRemoveMinError: 'このリールは最小5コマのためこれ以上外せません。',
    toolRemoveNeedCoin: 'コマを外すには貨幣が4貨必要です。',
    toolRestockTitle: '品替え',
    toolRestockDesc: '売り場の4品を新しく引き直す（同訪問中は1貨→2貨→3貨…）。',
    toolRestockDone: '売り場の4品を新しく品替えしました！',
    toolUpgradeWickTitle: '灯芯を太くする',
    toolUpgradeWickDesc:
      '全3段の左端から入る元光を +1 増やす（第8夜まで最大4・第9〜12夜は最大5・第13〜16夜は最大6・第17夜以降最大7）。試し回転と夜の光路に即反映されます。',
    toolUpgradeWickDone: '灯芯を太くしました！ 試し回転にも即反映されます。',
    toolUpgradeWickNeedCoin: '灯芯を太くするには貨幣が足りません。',
    toolUpgradeSpringsTitle: 'ゼンマイ上限を増やす',
    toolUpgradeSpringsDesc:
      'ゼンマイの上限を +1 増やす（最大6）。次の夜は満タンで開始します。',
    toolUpgradeSpringsDone: 'ゼンマイ上限を増やしました！',
    toolUpgradeSpringsNeedCoin: 'ゼンマイ上限を増やすには貨幣が足りません。',
    resetWorkshopBtn: '工房をやり直す',
    resetWorkshopFreeTag: '無料',
    resetWorkshopDone: '工房に入った時点の状態に戻しました。',
    workshopIdlePrompt: '部品を選んで装着｜コマ2つで入替(無料)',
    workshopSwapActivePrompt: '入れ替え・無料(0貨)｜1コマ目を選ぶ',
    workshopSwapSecondPrompt: '入れ替え・無料(0貨)｜相手を選ぶ',
    workshopSwapReelCapError: '同種上限（1列4個まで）のため入れ替え不可',
    workshopReelCapBadge: '上限4',
    workshopSamePartBadge: '同種',
    workshopRemoveShortPrompt: 'コマを外す・4貨｜外すコマを選ぶ',
    undoAria: '部品交換を1手取り消す',
    redoAria: '部品交換を1手やり直す',
    slotBadgeCap: '上限',
    slotBadgeMax: '最大',
    reelBreakdownHint: '夜の3コマ窓で少なくとも1個見える停止位置の数',
    reelBreakdownEmpty: '光学部品なし（すべて素通し）',
    maxTierBadge: '最大',
    soldOut: '売り切れ',
    soldOutShort: '売り切れ',
    insufficientShort: '不足',
    cannotAfford: '不足',
    cancel: 'キャンセル',
    cancelShort: '取消',
    cargoTitle: '積み荷が届いた',
    cargoFreeBadge: '無料 · 0貨',
    cargoSubtitle:
      '貨物船のお礼として3つの光学部品から1つを無料（0貨）でリールに組み込めます',
    cargoSelectPrompt: '無料部品を1つ選ぶ｜リール枠へ装着(0貨)',
    cargoSlotPrompt: '選択中・0貨｜置き先を選ぶ',
    cargoSkip: '受け取らずに戻る',
    setSail: '次の夜へ出航',
    convoyIntroBanner: '船団：前の小舟から順に帰港。最後の1隻を導くと貨幣+3',
    twinIntroBanner: '双胴船：各側の帆に光をためると帰港',
    fogIntroBanner: '霧の船：1回で「≥数字」以上の光を当てると帰港（足りないと霧に吸収）',
    workshopWarnPickCandidate:
      '下の棚から3つの候補のうち1つを選んで仮置きしてから出航してください。',
    workshopFourthReelNotice:
      '第5夜へ出航時に4本目のリールが無料追加されます',
    pendingSailModalTitle: '強化が確定していません',
    pendingSailModalDesc:
      '確認待ちの部品・強化があります。確定せずに出航すると、この操作は取り消されます（貨幣は消費されません）。',
    sailWithoutUpgrading: '強化せず出航',
    retryWithoutUpgrading: '強化せず再挑戦',
    backToWorkshop: '工房に戻る',
    partDetailsLabel: '詳細',
    partDetailsModalTitle: '部品の詳しい説明',
    pendingSlotConfirmBadge: '確認',
    allBoatsSafe: '★ 全隻帰港',
    readyForRescue: '帰港OK!',
    rescuedCanvas: '帰港！',
    defeatTitleN1: '敗北 — 仕切り直しの工房へ',
    defeatTitleLater: '敗北 — 仕切り直しの工房へ',
    defeatFallback: '信頼が尽きてしまいました。',
    retryNight1: '工房で準備して再挑戦',
    rebuildInWorkshop: '工房で準備して再挑戦',
    retryFromWorkshop: '工房で準備して再挑戦',
    victoryTitle: '満月の大帰港！',
    victoryCampaignBadge: '全5章・全20夜',
    victorySubtitle:
      '全5章・全20夜の灯を守り抜き、すべての迷い舟と大型客船を港へと導きました。',
    keeperTitleLabel: '称号',
    newBestBadge: '自己ベスト更新',
    roughSeasUnlockedNotice: '荒海が解放されました',
    metricRescued: '救助数',
    metricStranded: '難破数',
    metricStars: '獲得した星',
    metricPeakOutput: '最大照射光量',
    metricMatches: 'ゾロ目回数',
    metricRetries: '再挑戦回数',
    finalScoreLabel: '最終得点',
    fleetRecordLabel: '累計記録',
    multiRescueLabel: '同時救助',
    voyageRetriesLabel: '再挑戦',
    finalStarsLabel: '獲得星',
    finalCoinsLabel: '所持貨幣',
    finalReelsTitle: '育て上げた灯室リール構成',
    nightRecordsTitle: '各夜の記録',
    nightRecordUnrecorded: '旧セーブ引き継ぎ（記録なし）',
    playAgain: 'もう一度第一夜から',
    howToTitle: '月影の灯室 — 遊び方',
    bannerNoSpringsTitle: 'ゼンマイが足りません！',
    bannerNoSpringsSub: '0の方向へ戻すか鏡の反転を解除するとゼンマイを返還できます',
    bannerNoSpringsForLockTitle: 'ゼンマイが足りません！',
    bannerNoSpringsForLockSub: '固定1列につきゼンマイ1が必要です',
    bannerNoSpringsForFlipSub: '2個目以降の鏡反転はゼンマイ1が必要です（別の鏡を戻すと返還）',
    mirrorFlipFirstHint: '鏡をタップで反転。1個無料',
    bannerLockPhaseTitle: '固定は「まわす」前（回転前）のみ予約できます',
    bannerMaxLockTitle: '最大2列まで固定できます',
    bannerMaxLockSub: '最低1列は回転させる必要があります',
    fourthReelAddedNotice: '4本目のリールが灯室に加わった',
    hintReadyToSpin: '必要なら「固定」(各1)を選んでから「まわす」を押そう',
    hintSpinning: 'リール回転中…（もう一度「まわす」で即停止）',
    hintIlluminating: '灯台の光が海路を照らしています…',
    hintAdjustDefault:
      '▲▼で各列±3コマまで調整し、「照射する」で光を届けよう（部品・舟タップで詳細）',
    laneDetailsBtn: '海路詳細',
    linerAllClearBadge: '3段達成・帰港 ✓',
    laneSurplusLabel: '余剰光',
    noBoatsInLane: 'この海路に舟なし',
  },
  en: {
    gameTitle: 'Lighthouse Reels',
    titleBadge: 'Nocturnal Optics Puzzle',
    titleHook: 'Weave rings of light to guide lost vessels home',
    titleIntro: 'Spin & nudge three optical reels to channel lantern beams to drifting ships.',
    startPlay: 'Light the Lantern',
    continuePlay: 'Continue',
    newGamePlay: 'New Game',
    sailRoughSeas: 'Sail Rough Seas',
    roughSeasBadge: 'Rough Seas',
    roughSeasShort: 'Rough',
    normalModeLabel: 'Normal',
    personalBestTitle: 'Personal Best',
    noRecordYet: 'No clear yet',
    howToPlay: 'How to Play',
    loading: 'Preparing the Lantern Room...',
    trust: 'Trust',
    coins: 'Coins',
    score: 'Score',
    output: 'Output',
    spin: 'Spin',
    spinning: 'Spinning…',
    shine: 'Shine',
    shining: 'Shining…',
    lock: 'Lock',
    locked: 'Locked',
    reset: 'Reset',
    back: 'Back',
    close: 'Close',
    resume: 'Resume',
    settingsTitle: 'Lantern Settings',
    retryNight: 'Retry This Night',
    backToTitle: 'Title Screen',
    lighthouseAria: 'Moonlit Lighthouse',
    pilotFlameAria: 'Wick',
    helpAria: 'How to Play',
    settingsAria: 'Settings',
    workshopTitle: 'Dawn Workshop',
    retryWorkshopTitle: 'Retry Workshop',
    workshopReelRule: '8 slots per reel. The frame marks the 3 visible slots.',
    testSpin: 'Test Spin',
    hiddenSlot: 'Hidden',
    candidateTitle: 'Part Shelf: Pick 1 of 3 candidates to test',
    candidateTestingHint: 'Testing (switch below or tap a reel slot to place)',
    candidateTapHint: 'Tap to select',
    selectedTag: 'Selected',
    newBadgePrefix: 'New: ',
    noSpareParts: 'No spare parts (tap two reel slots to swap them).',
    workshopShopTitle: 'Dawn Workshop Shop (4 Items)',
    retryWorkshopShopTitle: 'Retry Workshop Shop (4 Items)',
    workshopShopEmptyHint:
      'Select a part to install/upgrade (up to +3 / ×4, max 4 per family per reel), or tap 2 reel slots to Swap (Free).',
    workshopShopSelectHint:
      'Clear Glass installs right away; matching Flame/Lens upgrades at flat price; other parts confirm on 2nd tap.',
    workshopTabParts: 'Parts',
    workshopTabTools: 'Tools',
    workshopToolsTitle: 'Workshop Tools',
    toolSwapTitle: 'Swap',
    toolSwapDesc: 'Swap any 2 reel slots on the same or different reels for Free (0 Coins, max 4 of a family per reel).',
    toolSwapPrompt: 'Tap a 2nd slot to swap (Free · tap same slot to cancel)',
    toolSwapNeedCoin: 'Swapping is free (0 Coins).',
    toolRemoveTitle: 'Remove Slot',
    toolRemoveDesc: 'Remove 1 slot from any reel with 6+ slots (4 Coins · minimum 5 slots).',
    toolRemovePrompt: 'Tap a slot on a reel with 6+ slots to remove (4 Coins)',
    toolRemoveMinError: 'Cannot remove: minimum reel length is 5 slots.',
    toolRemoveNeedCoin: 'Remove Slot requires at least 4 Coins.',
    toolRestockTitle: 'Restock',
    toolRestockDesc: 'Draw 4 fresh shop items (1, 2, 3… Coins per visit).',
    toolRestockDone: 'Restocked 4 fresh shop items!',
    toolUpgradeWickTitle: 'Upgrade Wick',
    toolUpgradeWickDesc:
      'Increase base light entering all 3 rows by +1 (max 4 up to Night 8, max 5 for Nights 9–12, max 6 for Nights 13–16, max 7 for Night 17+). Applies immediately to Test Spin.',
    toolUpgradeWickDone: 'Wick upgraded! Test Spin and Night beams updated.',
    toolUpgradeWickNeedCoin: 'Not enough coins to upgrade Wick.',
    toolUpgradeSpringsTitle: 'Increase Spring Capacity',
    toolUpgradeSpringsDesc:
      'Increase max Spring capacity by +1 (max 6). Next night starts full.',
    toolUpgradeSpringsDone: 'Spring capacity increased!',
    toolUpgradeSpringsNeedCoin: 'Not enough coins to increase Spring capacity.',
    resetWorkshopBtn: 'Reset Workshop',
    resetWorkshopFreeTag: 'Free',
    resetWorkshopDone: 'Workshop reset to initial entry state.',
    workshopIdlePrompt: 'Pick a part to place | Tap 2 slots to swap (Free)',
    workshopSwapActivePrompt: 'Swap · Free | Pick 1st slot',
    workshopSwapSecondPrompt: 'Swap · Free | Pick 2nd slot',
    workshopSwapReelCapError: 'Cannot swap: max 4 of same family per reel',
    workshopReelCapBadge: 'Cap 4',
    workshopSamePartBadge: 'Same',
    workshopRemoveShortPrompt: 'Remove · 4 | Pick a slot',
    undoAria: 'Undo swap',
    redoAria: 'Redo swap',
    slotBadgeCap: 'Cap',
    slotBadgeMax: 'Max',
    reelBreakdownHint: 'Stops where at least 1 appears in the 3-slot Night window',
    reelBreakdownEmpty: 'No optical parts (all Clear Glass)',
    maxTierBadge: 'Max',
    soldOut: 'Sold Out',
    soldOutShort: 'Sold',
    insufficientShort: 'Low',
    cannotAfford: 'Low',
    cancel: 'Cancel',
    cancelShort: 'Cancel',
    cargoTitle: 'Cargo Delivered',
    cargoFreeBadge: 'Free · 0 Coins',
    cargoSubtitle:
      'The Cargo Ship brings 3 distinct optical parts—install 1 into any reel slot for Free (0 Coins).',
    cargoSelectPrompt: 'Pick 1 free part | Install in a slot (0)',
    cargoSlotPrompt: 'Free part · 0 | Pick a slot',
    cargoSkip: 'Skip & Continue',
    setSail: 'Set Sail',
    convoyIntroBanner: 'Convoy: Rescues front boats in order; last boat grants +3 Coins.',
    twinIntroBanner: 'Twin Ship: Fill both sails (each side) to guide it home.',
    fogIntroBanner: 'Fog Boat: Needs ≥ the shown light in one shot (less is absorbed by fog).',
    workshopWarnPickCandidate:
      'Pick 1 of the 3 candidate parts on the shelf to preview before setting sail.',
    workshopFourthReelNotice:
      'A 4th reel will be added for free when setting sail for Night 5',
    pendingSailModalTitle: 'Upgrade Not Confirmed',
    pendingSailModalDesc:
      'You have an unconfirmed slot upgrade/placement. Leaving now will cancel it without spending coins.',
    sailWithoutUpgrading: 'Sail Without Upgrading',
    retryWithoutUpgrading: 'Retry Without Upgrading',
    backToWorkshop: 'Back to Workshop',
    partDetailsLabel: 'Details',
    partDetailsModalTitle: 'Part Details',
    pendingSlotConfirmBadge: 'OK?',
    allBoatsSafe: '★ All Boats Safe!',
    readyForRescue: 'Ready for rescue',
    rescuedCanvas: 'Rescued!',
    defeatTitleN1: 'Defeat — Back to Retry Workshop',
    defeatTitleLater: 'Defeat — Back to Retry Workshop',
    defeatFallback: 'Trust has been lost.',
    retryNight1: 'Retry from Workshop',
    rebuildInWorkshop: 'Retry from Workshop',
    retryFromWorkshop: 'Retry from Workshop',
    victoryTitle: 'Full Moon Return!',
    victoryCampaignBadge: 'All 5 Chapters · 20 Nights',
    victorySubtitle:
      'All 5 Chapters · 20 Nights complete! You kept the beacon burning and guided every vessel safely home.',
    keeperTitleLabel: 'Title',
    newBestBadge: 'New Best',
    roughSeasUnlockedNotice: 'Rough Seas unlocked',
    metricRescued: 'Rescued',
    metricStranded: 'Stranded',
    metricStars: 'Stars',
    metricPeakOutput: 'Peak Output',
    metricMatches: 'Matches',
    metricRetries: 'Retries',
    finalScoreLabel: 'Final Score',
    fleetRecordLabel: 'Fleet Record',
    multiRescueLabel: 'Multi-Rescues',
    voyageRetriesLabel: 'Retries',
    finalStarsLabel: 'Stars',
    finalCoinsLabel: 'Coins',
    finalReelsTitle: 'Your Final Lantern Reels',
    nightRecordsTitle: 'Night Breakdown',
    nightRecordUnrecorded: 'Legacy save (unrecorded)',
    playAgain: 'Play Again from Night 1',
    howToTitle: 'Lighthouse Reels — How to Play',
    bannerNoSpringsTitle: 'Not enough Springs!',
    bannerNoSpringsSub: 'Nudge back toward 0 or unflip a mirror to refund a Spring',
    bannerNoSpringsForLockTitle: 'Not enough Springs!',
    bannerNoSpringsForLockSub: 'Locking a reel costs 1 Spring',
    bannerNoSpringsForFlipSub: '2nd+ mirror flip costs 1 Spring (unflip a mirror or reset nudge to refund)',
    mirrorFlipFirstHint: 'Tap a mirror to flip it. First flip is free.',
    bannerLockPhaseTitle: 'Locks can only be toggled before pressing Spin',
    bannerMaxLockTitle: 'Up to 2 reels can be locked',
    bannerMaxLockSub: 'At least 1 reel must spin each turn',
    fourthReelAddedNotice: 'A 4th reel has been added to the lantern room!',
    hintReadyToSpin: 'Optionally Lock reels (1 Spring each), then press Spin.',
    hintSpinning: 'Spinning reels… (Press Spin again to stop immediately)',
    hintIlluminating: 'Lantern beams are sweeping the sea lanes…',
    hintAdjustDefault:
      'Nudge any reel up to ±3 slots (▲/▼), then press Shine. Tap parts or boats to inspect.',
    laneDetailsBtn: 'Lane Details',
    linerAllClearBadge: 'All 3 clear · Home ✓',
    laneSurplusLabel: 'Leftover light',
    noBoatsInLane: 'No boats in this lane',
  },
} as const;

export function formatTurnLabel(lang: Language, turn: number): string {
  return lang === 'ja' ? `第${turn}手目` : `Turn ${turn}`;
}

export function formatSpringsLabel(
  lang: Language,
  springs: number,
  springsMax: number,
  pendingCost = 0,
): string {
  if (pendingCost > 0) {
    const projected = Math.max(0, springs - pendingCost);
    return lang === 'ja'
      ? `ゼンマイ ${springs} → ${projected}`
      : `Springs ${springs} → ${projected}`;
  }
  return lang === 'ja'
    ? `ゼンマイ 残${springs}/${springsMax}`
    : `Springs ${springs}/${springsMax}`;
}

export function formatRecoveryLabel(
  lang: Language,
  count: number,
  interval = 2,
): string {
  return lang === 'ja' ? `回復 ${count}/${interval}` : `Recovery ${count}/${interval}`;
}

export function formatMatchBadge(lang: Language, multiplier: number): string {
  return lang === 'ja' ? `ゾロ目 ×${multiplier}` : `Match ×${multiplier}`;
}

export function formatBoatsLeft(lang: Language, count: number): string {
  if (lang === 'ja') return `残り${count}隻`;
  return count === 1 ? '1 boat left' : `${count} boats left`;
}

export function formatSpinCost(lang: Language, cost: number): string {
  if (cost <= 0) return UI_TEXT[lang].spin;
  return lang === 'ja' ? `まわす (-${cost})` : `Spin (-${cost})`;
}

export function formatShineCost(lang: Language, cost: number): string {
  if (cost <= 0) return UI_TEXT[lang].shine;
  return lang === 'ja' ? `照射する (-${cost})` : `Shine (-${cost})`;
}

export function formatLockButtonLabel(
  lang: Language,
  isLocked: boolean,
  compact: boolean,
): string {
  if (isLocked) return UI_TEXT[lang].locked;
  if (compact) return UI_TEXT[lang].lock;
  return lang === 'ja' ? '固定-1' : 'Lock -1';
}

export function formatSfxToggle(lang: Language, muted: boolean): string {
  return lang === 'ja'
    ? `効果音: ${muted ? 'OFF' : 'ON'}`
    : `SFX: ${muted ? 'OFF' : 'ON'}`;
}

export function formatMusicToggle(lang: Language, muted: boolean): string {
  return lang === 'ja'
    ? `音楽: ${muted ? 'OFF' : 'ON'}`
    : `Music: ${muted ? 'OFF' : 'ON'}`;
}

export function formatAssistToggle(assistOn: boolean): string {
  return `Assist: ${assistOn ? 'On' : 'Off'}`;
}

export function formatMirrorFlipAria(
  lang: Language,
  partId: OpticalPartId,
  isFlipped: boolean,
): string {
  const baseName = PART_TRANSLATIONS[lang][partId].name;
  if (lang === 'ja') {
    return isFlipped
      ? `${baseName}（一時反転中・タップで元に戻す）`
      : `${baseName}（タップで一時反転）`;
  }
  return isFlipped
    ? `${baseName} (Temporarily flipped — tap to revert)`
    : `${baseName} (Tap to flip temporarily)`;
}

export function formatNudgeAria(
  lang: Language,
  reelIndexOneBased: number,
  dir: 'up' | 'down',
): string {
  if (lang === 'ja') {
    return dir === 'up'
      ? `リール${reelIndexOneBased}を1コマ上へずらす`
      : `リール${reelIndexOneBased}を1コマ下へずらす`;
  }
  return dir === 'up'
    ? `Nudge Reel ${reelIndexOneBased} up one slot.`
    : `Nudge Reel ${reelIndexOneBased} down one slot.`;
}

export function formatLockAria(
  lang: Language,
  reelIndexOneBased: number,
  isLocked: boolean,
): string {
  if (lang === 'ja') {
    return isLocked
      ? `リール${reelIndexOneBased}の固定を解除`
      : `リール${reelIndexOneBased}を固定`;
  }
  return isLocked
    ? `Unlock Reel ${reelIndexOneBased}`
    : `Lock Reel ${reelIndexOneBased}`;
}

export function formatOutputWindowAria(
  lang: Language,
  symbol: string,
  powerText: string | number,
): string {
  return lang === 'ja'
    ? `海路${symbol} 出力 ${powerText}`
    : `Lane ${symbol} Output ${powerText}`;
}

export function formatTrustAria(
  lang: Language,
  trust: number,
  maxTrust: number,
): string {
  return lang === 'ja'
    ? `信頼 ${trust}/${maxTrust}`
    : `Trust: ${trust} of ${maxTrust}`;
}

export function formatStarsAria(lang: Language, stars: number): string {
  return lang === 'ja' ? `星 ${stars}個` : `Stars: ${stars}`;
}

export function formatChapterClearBadge(
  lang: Language,
  chapter: number,
): string {
  return lang === 'ja' ? `第${chapter}章クリア` : `Ch.${chapter} Clear`;
}

export function formatWorkshopNextNight(lang: Language, night: number): string {
  if (!hasNightConfig(night)) {
    const safeNight = Math.max(1, Math.trunc(night) || 1);
    return lang === 'ja'
      ? `次は第${safeNight}夜・準備中`
      : `Next: Night ${safeNight} · Coming Soon`;
  }
  const short = getNightTranslation(lang, night).short;
  return lang === 'ja' ? `次は${short}` : `Next: ${short}`;
}

export function formatSetSailNightButton(lang: Language, night: number): string {
  const safeNight = Math.max(1, Math.trunc(night) || 1);
  return lang === 'ja'
    ? `第${safeNight}夜へ出航`
    : `Set Sail for Night ${safeNight}`;
}

export function formatWorkshopSummary(
  lang: Language,
  rescued: number,
  stranded: number,
): string {
  return lang === 'ja'
    ? `救助${rescued}隻／座礁${stranded}隻`
    : `Rescued ${rescued} / Stranded ${stranded}`;
}

export function formatSparePartsHeading(lang: Language, count: number): string {
  return lang === 'ja' ? `予備部品の棚（${count}個）` : `Spare Parts (${count})`;
}

export function formatReelLabel(lang: Language, colIndexOneBased: number): string {
  return lang === 'ja'
    ? `リール${colIndexOneBased}`
    : `Reel ${colIndexOneBased}`;
}

export function formatWorkshopReelHeader(
  lang: Language,
  colIndexOneBased: number,
  slotCount: number,
): string {
  return lang === 'ja'
    ? `リール${colIndexOneBased}・${slotCount}`
    : `Reel ${colIndexOneBased} · ${slotCount}`;
}

export function formatWorkshopEntryRescueToast(
  lang: Language,
  rescued: number,
  stranded: number,
): string {
  if (lang === 'ja') {
    return stranded === 0
      ? `前夜：全${rescued}隻帰港`
      : `前夜：救助${rescued}隻／座礁${stranded}隻`;
  }
  return stranded === 0
    ? `Last Night: ${rescued}/${rescued} Rescued`
    : `Last Night: ${rescued} Rescued · ${stranded} Stranded`;
}

export function formatWorkshopSelectedShort(
  lang: Language,
  part: OpticalPartId,
  price: number,
  upgradeOnlyAffordable = false,
): string {
  const name = PART_TRANSLATIONS[lang][part].shortLabel;
  if (upgradeOnlyAffordable) {
    return lang === 'ja'
      ? `${name}・新規${price}貨(強化可)｜強化先を選ぶ`
      : `${name} · New ${price} (Upgrade ok) | Pick upgrade slot`;
  }
  return lang === 'ja'
    ? `${name}・${price}貨｜置き先を選ぶ`
    : `${name} · ${price} | Pick a slot`;
}

export function formatWorkshopConfirmPlaceShort(
  lang: Language,
  newPart: OpticalPartId,
  price = 0,
  isFree = false,
): string {
  const afterLabel = PART_TRANSLATIONS[lang][newPart].shortLabel;
  if (isFree) {
    return lang === 'ja'
      ? `空きコマ → ${afterLabel}　0貨　もう一度タップで確定`
      : `Empty → ${afterLabel} · Free · Tap again to confirm`;
  }
  const coinWord = price === 1 ? '1 Coin' : `${price} Coins`;
  return lang === 'ja'
    ? `空きコマ → ${afterLabel}　${price}貨　もう一度タップで確定`
    : `Empty → ${afterLabel} · ${coinWord} · Tap again to confirm`;
}

export function formatWorkshopConfirmReplaceShort(
  lang: Language,
  oldSlot: ReelSlot,
  newPart: OpticalPartId,
  price = 0,
  isFree = false,
): string {
  const oldPart = getSlotPartType(oldSlot);
  const oldEmber = getSlotEmberValue(oldSlot);
  const isEmberReset = oldPart === 'ember' && newPart === 'ember';
  const transition = isEmberReset
    ? lang === 'ja'
      ? `種火 +${oldEmber} → +1`
      : `Ember +${oldEmber} → +1`
    : `${formatPartShortLabel(lang, oldSlot)} → ${PART_TRANSLATIONS[lang][newPart].shortLabel}`;
  if (isFree) {
    return lang === 'ja'
      ? `${transition}　0貨　もう一度タップで確定`
      : `${transition} · Free · Tap again to confirm`;
  }
  const coinWord = price === 1 ? '1 Coin' : `${price} Coins`;
  return lang === 'ja'
    ? `${transition}　${price}貨　もう一度タップで確定`
    : `${transition} · ${coinWord} · Tap again to confirm`;
}

export function formatWorkshopConfirmUpgradeShort(
  lang: Language,
  fromPart: OpticalPartId,
  toPart: OpticalPartId,
  price = 0,
  isFree = false,
): string {
  const exactTransition =
    fromPart === 'flame1'
      ? lang === 'ja'
        ? '炎 +1 → +2'
        : 'Flame +1 → +2'
      : fromPart === 'flame2'
        ? lang === 'ja'
          ? '炎 +2 → +3'
          : 'Flame +2 → +3'
        : fromPart === 'lens2'
          ? lang === 'ja'
            ? 'レンズ ×2 → ×3'
            : 'Lens ×2 → ×3'
          : fromPart === 'lens3'
            ? lang === 'ja'
              ? 'レンズ ×3 → ×4'
              : 'Lens ×3 → ×4'
            : `${PART_TRANSLATIONS[lang][fromPart].shortLabel} → ${PART_TRANSLATIONS[lang][toPart].shortLabel}`;
  if (isFree) {
    return lang === 'ja'
      ? `${exactTransition}　0貨　もう一度タップで確定`
      : `${exactTransition} · Free · Tap again to confirm`;
  }
  const coinWord = price === 1 ? '1 Coin' : `${price} Coins`;
  return lang === 'ja'
    ? `${exactTransition}　${price}貨　もう一度タップで確定`
    : `${exactTransition} · ${coinWord} · Tap again to confirm`;
}

export function formatWorkshopIdleLastNightLine(
  lang: Language,
  rescued: number,
  stranded: number,
): string {
  if (lang === 'ja') {
    return stranded === 0
      ? `前夜は全${rescued}隻救助｜部品選択・コマ2つで入替`
      : `前夜は${rescued}隻救助・${stranded}隻座礁｜部品選択・入替`;
  }
  return stranded === 0
    ? `Last night: ${rescued} rescued · Pick a part or swap slots`
    : `Last night: ${rescued} rescued, ${stranded} stranded · Pick a part`;
}

export function formatNightStartGuideNotice(
  lang: Language,
  nightNumber: number,
  gameMode: GameMode,
  fourthReelAdded = false,
): string {
  const cfg = getNightCampaignConfig(nightNumber);
  if (lang === 'ja') {
    const base = `第${cfg.nightNumber}夜「${cfg.nameJa}」${gameMode === 'rough' ? '［荒海］' : ''}`;
    return fourthReelAdded ? `第4リール追加！ ${base}` : base;
  }
  const base = `Night ${cfg.nightNumber} "${cfg.nameEn}"${gameMode === 'rough' ? ' [Rough Seas]' : ''}`;
  return fourthReelAdded ? `4th Reel Added! ${base}` : base;
}

export function getShortBoatLabel(kind: BoatKind, lang: Language): string {
  if (lang === 'ja') {
    switch (kind) {
      case 'liner':
        return '客船';
      case 'small':
        return '小舟';
      case 'fast':
        return '早舟';
      case 'fog':
        return '霧の船';
      case 'merchant':
        return '貨物船';
      case 'twin':
        return '双胴船';
      case 'convoy':
        return '船団';
      case 'flagship':
        return '母船';
    }
  }
  switch (kind) {
    case 'liner':
      return 'Liner';
    case 'small':
      return 'Small';
    case 'fast':
      return 'Fast';
    case 'fog':
      return 'Fog';
    case 'merchant':
      return 'Cargo';
    case 'twin':
      return 'Twin';
    case 'convoy':
      return 'Convoy';
    case 'flagship':
      return 'Flagship';
  }
}

const CIRCLED_NUMERALS = [
  '①',
  '②',
  '③',
  '④',
  '⑤',
  '⑥',
  '⑦',
  '⑧',
  '⑨',
  '⑩',
] as const;

export function getCircledNumber(indexZeroBased: number): string {
  return CIRCLED_NUMERALS[indexZeroBased] ?? `(${indexZeroBased + 1})`;
}

export function getListBoatName(kind: BoatKind, lang: Language): string {
  if (lang === 'ja') {
    switch (kind) {
      case 'liner':
        return '大型客船';
      case 'small':
        return '小舟';
      case 'fast':
        return '早舟';
      case 'fog':
        return '霧の舟';
      case 'merchant':
        return '貨物船';
      case 'twin':
        return '双胴船';
      case 'convoy':
        return '船団';
      case 'flagship':
        return '母船';
    }
  }
  switch (kind) {
    case 'liner':
      return 'Ocean Liner';
    case 'small':
      return 'Small Boat';
    case 'fast':
      return 'Fast Boat';
    case 'fog':
      return 'Fog Boat';
    case 'merchant':
      return 'Cargo Ship';
    case 'twin':
      return 'Twin Ship';
    case 'convoy':
      return 'Convoy';
    case 'flagship':
      return 'Flagship';
  }
}

export function getLinerLaneTierName(lane: LaneIndex, lang: Language): string {
  if (lang === 'ja') {
    return lane === 0 ? '上段' : lane === 1 ? '中段' : '下段';
  }
  return lane === 0 ? 'Upper' : lane === 1 ? 'Middle' : 'Lower';
}

export function formatLanePanelHeader(
  lang: Language,
  lane: LaneIndex,
  laneOutput: number,
): string {
  const symJa = (['Ⅰ', 'Ⅱ', 'Ⅲ'] as const)[lane];
  const symEn = (['I', 'II', 'III'] as const)[lane];
  return lang === 'ja'
    ? `${symJa}　出力 ${laneOutput}`
    : `Lane ${symEn} · Output ${laneOutput}`;
}

export function formatLinerSummaryLaneRow(
  lang: Language,
  lane: LaneIndex,
  beforeLight: number,
  afterLight: number,
): string {
  const sym = (['Ⅰ', 'Ⅱ', 'Ⅲ'] as const)[lane];
  const tier = getLinerLaneTierName(lane, lang);
  const b = Math.max(0, Math.trunc(beforeLight));
  const a = Math.max(0, Math.trunc(afterLight));
  if (b === 0) {
    return lang === 'ja' ? `${sym}（${tier}）: ✓` : `${sym} (${tier}): ✓`;
  }
  if (a === 0) {
    return lang === 'ja'
      ? `${sym}（${tier}）: ${b} → ✓`
      : `${sym} (${tier}): ${b} → ✓`;
  }
  return lang === 'ja'
    ? `${sym}（${tier}）: ${b} → ${a}`
    : `${sym} (${tier}): ${b} → ${a}`;
}

export function formatLaneAllocationStepRow(
  lang: Language,
  step: LaneAllocationStep,
): string {
  const num = getCircledNumber(step.orderIndex);
  const name = getListBoatName(step.kind, lang);
  const symJa = (['Ⅰ', 'Ⅱ', 'Ⅲ'] as const)[step.lane];
  const symEn = (['I', 'II', 'III'] as const)[step.lane];
  const tierName = getLinerLaneTierName(step.lane, lang);
  const before = Math.max(0, Math.trunc(step.beforeLight));
  const after = Math.max(0, Math.trunc(step.afterLight));
  const deliv = Math.max(0, Math.trunc(step.delivered));
  const abs = Math.max(0, Math.trunc(step.absorbedLight));

  if (step.kind === 'liner') {
    const labelJa = `${num} ${name}（${symJa}）`;
    const labelEn = `${num} ${name} (${symEn})`;
    if (step.status === 'already_clear') {
      if (step.willRescueBoat) {
        return lang === 'ja'
          ? `${labelJa}　達成済み・帰港 ✓（光は通過）`
          : `${labelEn} · Clear · Home ✓ (passes through)`;
      }
      return lang === 'ja'
        ? `${labelJa}　達成済み ✓（光は通過）`
        : `${labelEn} · Clear ✓ (passes through)`;
    }
    if (step.status === 'rescued') {
      return lang === 'ja'
        ? `${labelJa}　${deliv}受光・${tierName}達成・帰港 ✓`
        : `${labelEn} · ${deliv} light · ${tierName} clear · Home ✓`;
    }
    if (step.status === 'lane_cleared') {
      return lang === 'ja'
        ? `${labelJa}　${deliv}受光・${tierName}達成 ✓`
        : `${labelEn} · ${deliv} light · ${tierName} clear ✓`;
    }
    if (step.status === 'no_light') {
      return lang === 'ja'
        ? `${labelJa}　届かず・残り ${before}`
        : `${labelEn} · No light · ${before} left`;
    }
    return lang === 'ja'
      ? `${labelJa}　${deliv}受光・残り ${before}→${after}`
      : `${labelEn} · ${deliv} light · ${before}→${after} left`;
  }

  if (step.kind === 'twin') {
    const labelJa = `${num} ${name}（${symJa}）`;
    const labelEn = `${num} ${name} (${symEn})`;
    if (step.status === 'already_clear') {
      if (step.willRescueBoat) {
        return lang === 'ja'
          ? `${labelJa}　達成済み・帰港 ✓（光は通過）`
          : `${labelEn} · Clear · Home ✓ (passes through)`;
      }
      return lang === 'ja'
        ? `${labelJa}　達成済み ✓（光は通過）`
        : `${labelEn} · Clear ✓ (passes through)`;
    }
    if (step.status === 'rescued') {
      return lang === 'ja'
        ? `${labelJa}　${deliv}受光・帆達成・帰港 ✓`
        : `${labelEn} · ${deliv} light · Sail clear · Home ✓`;
    }
    if (step.status === 'lane_cleared') {
      return lang === 'ja'
        ? `${labelJa}　${deliv}受光・帆達成 ✓`
        : `${labelEn} · ${deliv} light · Sail clear ✓`;
    }
    if (step.status === 'no_light') {
      return lang === 'ja'
        ? `${labelJa}　届かず・残り ${before}`
        : `${labelEn} · No light · ${before} left`;
    }
    return lang === 'ja'
      ? `${labelJa}　${deliv}受光・残り ${before}→${after}`
      : `${labelEn} · ${deliv} light · ${before}→${after} left`;
  }

  if (step.kind === 'fog') {
    if (step.status === 'rescued') {
      return lang === 'ja'
        ? `${num} ${name}　${deliv}受光・帰港 ✓`
        : `${num} ${name} · ${deliv} light · Home ✓`;
    }
    if (step.status === 'fog_absorbed') {
      return lang === 'ja'
        ? `${num} ${name}　${abs}吸収・条件未達 ≥${before}`
        : `${num} ${name} · ${abs} absorbed · Needs ≥${before}`;
    }
    return lang === 'ja'
      ? `${num} ${name}　届かず・≥${before}`
      : `${num} ${name} · No light · ≥${before}`;
  }

  if (step.kind === 'convoy') {
    const rescuedCnt = step.convoyRescuedCount ?? 0;
    const remBeforeCnt = step.convoyRemainingBefore ?? 1;
    const remAfterCnt = step.convoyRemainingAfter ?? remBeforeCnt;
    const nextBefore = step.convoyNextBefore ?? before;
    const nextAfter = step.convoyNextAfter ?? after;
    if (step.status === 'rescued') {
      return lang === 'ja'
        ? `${num} ${name}　${deliv}受光・${rescuedCnt}隻帰港・完了 ✓`
        : `${num} ${name} · ${deliv} light · ${rescuedCnt} home · Clear ✓`;
    }
    if (step.status === 'no_light') {
      return lang === 'ja'
        ? `${num} ${name}　届かず・残り${remBeforeCnt}隻（次 ${nextBefore}）`
        : `${num} ${name} · No light · ${remBeforeCnt} left (next ${nextBefore})`;
    }
    if (rescuedCnt > 0) {
      return lang === 'ja'
        ? `${num} ${name}　${deliv}受光・${rescuedCnt}隻帰港・残り${remAfterCnt}隻（次 ${nextAfter}）`
        : `${num} ${name} · ${deliv} light · ${rescuedCnt} home · ${remAfterCnt} left (next ${nextAfter})`;
    }
    return lang === 'ja'
      ? `${num} ${name}　${deliv}受光・残り${remAfterCnt}隻（次 ${nextBefore}→${nextAfter}）`
      : `${num} ${name} · ${deliv} light · ${remAfterCnt} left (next ${nextBefore}→${nextAfter})`;
  }

  // Normal / Fast / Cargo / Flagship
  if (step.status === 'rescued') {
    return lang === 'ja'
      ? `${num} ${name}　${deliv}受光・帰港 ✓`
      : `${num} ${name} · ${deliv} light · Home ✓`;
  }
  if (step.status === 'no_light') {
    return lang === 'ja'
      ? `${num} ${name}　届かず・残り ${before}`
      : `${num} ${name} · No light · ${before} left`;
  }
  return lang === 'ja'
    ? `${num} ${name}　${deliv}受光・残り ${before}→${after}`
    : `${num} ${name} · ${deliv} light · ${before}→${after} left`;
}

export function formatLaneAllocationOrderLine(
  lang: Language,
  lane: LaneIndex,
  laneOutput: number,
  steps: readonly LaneAllocationStep[],
): string {
  const hdr = formatLanePanelHeader(lang, lane, laneOutput);
  if (steps.length === 0) {
    return lang === 'ja'
      ? `${hdr}：この海路に舟なし（★+${laneOutput}）`
      : `${hdr}: No boats (★+${laneOutput})`;
  }
  const rows = steps.map((st) => formatLaneAllocationStepRow(lang, st));
  return `${hdr} | ${rows.join(' / ')}`;
}

export function formatPlacementBlockedFeedback(
  lang: Language,
  params: {
    reason: 'reel_cap' | 'max_tier' | 'already_same' | 'insufficient_coins';
    partType: OpticalPartId;
    beforePartType: OpticalPartId;
    afterPartType: OpticalPartId | null;
    actualPrice: number;
    intendedAction: 'place' | 'replace' | 'upgrade' | 'blocked';
  },
): string {
  const {
    reason,
    partType,
    beforePartType,
    afterPartType,
    actualPrice,
    intendedAction,
  } = params;
  if (reason === 'max_tier') {
    return formatMaxTierFeedback(lang, beforePartType);
  }
  if (reason === 'reel_cap') {
    return lang === 'ja'
      ? '同種上限(1列4個まで)｜別のリールまたは強化先を選ぶ'
      : 'Reel cap reached (max 4 of same family) | Pick another reel';
  }
  if (reason === 'already_same') {
    const name = PART_TRANSLATIONS[lang][beforePartType].shortLabel;
    return lang === 'ja'
      ? `${name}・同種強化不可｜別のコマを選ぶ`
      : `${name} · Same part (cannot stack) | Pick another slot`;
  }
  // insufficient_coins
  if (intendedAction === 'upgrade' && afterPartType) {
    const fromName = PART_TRANSLATIONS[lang][beforePartType].shortLabel;
    const toTier =
      afterPartType === 'flame2'
        ? '+2'
        : afterPartType === 'flame3'
          ? '+3'
          : afterPartType === 'lens3'
            ? '×3'
            : afterPartType === 'lens4'
              ? '×4'
              : PART_TRANSLATIONS[lang][afterPartType].shortLabel;
    return lang === 'ja'
      ? `${fromName} → ${toTier}・${actualPrice}貨｜残高不足`
      : `${fromName} → ${toTier} · ${actualPrice} | Not enough coins`;
  }
  const partName = PART_TRANSLATIONS[lang][partType].shortLabel;
  return lang === 'ja'
    ? `${partName}・${actualPrice}貨｜残高不足`
    : `${partName} · ${actualPrice} | Not enough coins`;
}

export function formatShopInsufficientFeedback(
  lang: Language,
  part: OpticalPartId,
  newPrice: number,
): string {
  const name = PART_TRANSLATIONS[lang][part].shortLabel;
  return lang === 'ja'
    ? `${name}・${newPrice}貨｜貨幣が足りません`
    : `${name} · ${newPrice} | Not enough coins`;
}

export function formatTestSpinAria(
  lang: Language,
  colIndexOneBased: number,
  dir: 'up' | 'down',
): string {
  if (lang === 'ja') {
    return dir === 'up'
      ? `リール${colIndexOneBased}を上へ1コマ`
      : `リール${colIndexOneBased}を下へ1コマ`;
  }
  return dir === 'up'
    ? `Reel ${colIndexOneBased} step up`
    : `Reel ${colIndexOneBased} step down`;
}

export function formatBoatNeedsTag(
  _lang: Language,
  remaining: number,
  singleShot: boolean,
  reqLight: number,
  _urgent: boolean,
  canSave: boolean,
  kind: BoatKind = 'small',
  absorbedByFog = false,
): string {
  if (canSave) {
    return '✓';
  }
  const value = Math.max(0, Math.trunc(singleShot ? reqLight : remaining));
  if (kind === 'fog') {
    return absorbedByFog ? `≥${value} ✕` : `≥${value}`;
  }
  return `${value}`;
}

export function formatConvoyTagLines(
  lang: Language,
  params: {
    remCount: number;
    nextRem: number;
    afterCount: number;
    afterNextRem: number;
    delivered: number;
    isPreview: boolean;
  },
): {line1: string; line2: string} {
  const {remCount, nextRem, afterCount, afterNextRem, delivered, isPreview} =
    params;

  if (!isPreview || delivered <= 0) {
    return lang === 'ja'
      ? {
          line1: `残り${remCount}隻`,
          line2: `次の1隻まで${nextRem}`,
        }
      : {
          line1: `${remCount} left`,
          line2: `Next: ${nextRem}`,
        };
  }

  if (afterCount <= 0) {
    return lang === 'ja'
      ? {line1: `残り${remCount}隻 → ✓`, line2: ''}
      : {line1: `${remCount} left → ✓`, line2: ''};
  }

  if (afterCount < remCount) {
    return lang === 'ja'
      ? {
          line1: `残り${remCount}→${afterCount}隻`,
          line2: `次の1隻まで${afterNextRem}`,
        }
      : {
          line1: `${remCount}→${afterCount} left`,
          line2: `Next: ${afterNextRem}`,
        };
  }

  return lang === 'ja'
    ? {
        line1: `残り${remCount}隻`,
        line2: `次${nextRem}→${afterNextRem}`,
      }
    : {
        line1: `${remCount} left`,
        line2: `Next ${nextRem}→${afterNextRem}`,
      };
}

export function formatOceanLinerTurnsLeft(
  lang: Language,
  turnsLeft: number,
  urgent = false,
): string {
  const safeTurns = Math.max(0, Math.trunc(turnsLeft));
  const core =
    lang === 'ja'
      ? `客船 あと${safeTurns}手`
      : `Liner ${safeTurns}t`;
  return urgent ? `⚠ ${core}` : core;
}

export function formatLinerLaneBadge(
  _lang: Language,
  rem: number,
  remAfter: number,
  _urgent: boolean,
): string {
  if (rem === 0 || remAfter === 0) {
    return '✓';
  }
  return `${Math.max(0, Math.trunc(rem))}`;
}

export function getBoatRuleSummary(
  lang: Language,
  kind: BoatKind,
  gameMode: GameMode = 'normal',
  nightNumber?: number,
): string {
  if (kind === 'convoy') {
    return lang === 'ja'
      ? '船団：複数の小舟が連なり、1隻ずつ順に帰港。最後の1隻が帰港した時のみ貨幣+3'
      : 'Convoy: A line of small boats rescued front-to-back. Grants 3 Coins when the last boat clears.';
  }
  if (kind === 'liner') {
    const baseReq =
      nightNumber !== undefined && hasNightConfig(nightNumber)
        ? (getNightCampaignConfig(nightNumber).boatSpawns.find(
            (sp) => sp.type === 'liner',
          )?.requiredLight ?? 290)
        : 290;
    const laneReq =
      gameMode === 'rough' ? Math.round(baseReq * 1.5) : baseReq;
    return lang === 'ja'
      ? `大型客船：全3海路（各${laneReq}光）を12手（1手0.5進行）以内に全灯で帰港（0貨・時間切れで即再挑戦）`
      : `Ocean Liner: Spans all 3 lanes (${laneReq} light each). Light all 3 lamps within 12 turns (0.5/turn · 0 Coins) or the night fails.`;
  }
  if (kind === 'twin') {
    return lang === 'ja'
      ? '双胴船：2海路にまたがり各側に必要（1手0.5進行・4貨・満ちた側は通過）'
      : 'Twin Ship: Spans 2 lanes, needs light on each side (0.5/T · 4c · lit side passes).';
  }
  if (kind === 'fast') {
    return lang === 'ja'
      ? '早舟：1手ごとに2マス進む（3貨）'
      : 'Fast Boat: Advances 2 steps per turn (3 Coins).';
  }
  if (kind === 'fog') {
    return lang === 'ja'
      ? '霧の船：1回で「≥数字」以上の光が必要（足りないと霧に全吸収・3貨）'
      : 'Fog Boat: Needs ≥ the shown light in one shot (less is absorbed by fog · 3c).';
  }
  if (kind === 'merchant') {
    return lang === 'ja'
      ? '貨物船：帰港で無料部品を1つ選べる（2貨）'
      : 'Cargo Ship: Grants 1 free optical part on rescue (2 Coins).';
  }
  if (kind === 'flagship') {
    return lang === 'ja'
      ? '母船：一撃で必要光すべてが必要（2貨）'
      : 'Flagship: Must receive all required light in 1 shot (2 Coins).';
  }
  return lang === 'ja'
    ? '小舟：1手ごとに1マス進む（2貨）'
    : 'Small Boat: Advances 1 step per turn (2 Coins).';
}

export function getSeagullRuleText(lang: Language): string {
  return lang === 'ja'
    ? 'カモメ：光を遮る。入力3で追い払う'
    : 'Seagull: Blocks light. Send 3+ light to shoo it away.';
}

export function getSeagullFlewText(lang: Language): string {
  return lang === 'ja' ? 'カモメが飛び去った！' : 'Seagull flew away!';
}

export function getSeagullArrivedText(lang: Language, count = 1): string {
  if (count > 1) {
    return lang === 'ja'
      ? `${count}羽のカモメがリールに止まった！`
      : `${count} Seagulls perched on reel slots!`;
  }
  return lang === 'ja'
    ? 'カモメがリールに止まった！'
    : 'A Seagull perched on a reel slot!';
}

export function formatBoatInspectionLine(
  lang: Language,
  params: {
    nightNumber?: number;
    kind?: BoatKind;
    gameMode?: GameMode;
    isAdjusting?: boolean;
    singleShot: boolean;
    reqLight: number;
    remaining: number;
    deliveredLight: number;
    incoming: number;
    canSave: boolean;
    absorbedByFog?: boolean;
    grace: number;
    convoyUnitLight?: number;
    convoyTotalCount?: number;
    laneRemaining?: [number, number, number];
    laneIncoming?: [number, number, number];
    laneRemainingAfter?: [number, number, number];
    twinLights?: [number, number];
    twinDelivered?: [number, number];
    twinRemainingAfter?: [number, number];
  },
): string {
  const {
    nightNumber,
    kind = 'small',
    gameMode = 'normal',
    isAdjusting = false,
    singleShot,
    reqLight,
    remaining,
    deliveredLight,
    incoming,
    canSave,
    absorbedByFog = false,
    grace,
    convoyUnitLight,
    laneRemaining,
    laneIncoming,
    laneRemainingAfter,
    twinLights,
    twinDelivered,
    twinRemainingAfter,
  } = params;

  if (kind === 'convoy') {
    const unitLight = Math.max(1, Math.trunc(convoyUnitLight ?? reqLight) || 1);
    const remCount = getConvoyRemainingBoats(remaining, unitLight);
    const nextRem = getConvoyNextBoatRemaining(remaining, unitLight);
    const afterTotal = Math.max(0, remaining - incoming);
    const afterCount = getConvoyRemainingBoats(afterTotal, unitLight);
    const afterNextRem = getConvoyNextBoatRemaining(afterTotal, unitLight);
    const showPreview = isAdjusting || incoming > 0;
    if (lang === 'ja') {
      const preview = showPreview
        ? `｜今回+${incoming} → ${
            canSave
              ? '全隻帰港！'
              : `照射後 総残量${afterTotal}・残り${afterCount}隻(次${afterNextRem})`
          }`
        : '';
      return `船団：総残量${remaining}・1隻あたり${unitLight}・残り隻数${remCount}隻・次の1隻まで${nextRem}${preview}／全隻帰港で3貨・猶予${grace}`;
    }
    const preview = showPreview
      ? ` · +${incoming} → ${
          canSave
            ? 'All rescued!'
            : `After Total ${afterTotal} · ${afterCount} left (Next ${afterNextRem})`
        }`
      : '';
    return `Convoy: Total ${remaining} · Per boat ${unitLight} · Remaining ${remCount} · Next boat ${nextRem}${preview} · 3 Coins on full clear · ${grace}T`;
  }

  if (kind === 'twin' && twinLights) {
    const inc = twinDelivered ?? [0, 0];
    const aft = twinRemainingAfter ?? twinLights;
    if (lang === 'ja') {
      return `各側に必要: 上${twinLights[0]}・下${twinLights[1]}（今回 +${inc[0]}/+${inc[1]}）→ ${
        canSave ? '帰港！' : `後 上${aft[0]}・下${aft[1]}`
      }｜両側満了で帰港(0.5/手・4貨) 猶予${grace}`;
    }
    return `Each side needs: Top ${twinLights[0]} · Bot ${twinLights[1]} (+${inc[0]}/+${inc[1]}) → ${
      canSave ? 'Ready for rescue' : `After ${aft[0]}/${aft[1]}`
    } · Fill both sails (0.5/T · 4c) · ${grace}T`;
  }

  if (kind === 'liner' && laneRemaining) {
    const inc = laneIncoming ?? [0, 0, 0];
    const aft = laneRemainingAfter ?? laneRemaining;
    const turnsLeft = getOceanLinerTurnsLeft(grace);
    const turnsText = formatOceanLinerTurnsLeft(lang, turnsLeft, false);
    if (lang === 'ja') {
      return `必要な光: 上${laneRemaining[0]}・中${laneRemaining[1]}・下${laneRemaining[2]}（今回 +${inc[0]}/+${inc[1]}/+${inc[2]}）→ ${
        canSave
          ? '帰港！'
          : `照射後 上${aft[0]}・中${aft[1]}・下${aft[2]}`
      }／${turnsText}（${getBoatRuleSummary(lang, 'liner', gameMode, nightNumber)}）`;
    }
    return `Light needed: T:${laneRemaining[0]} M:${laneRemaining[1]} B:${laneRemaining[2]} (+${inc[0]}/+${inc[1]}/+${inc[2]}) → ${
      canSave ? 'Ready for rescue' : `After T:${aft[0]} M:${aft[1]} B:${aft[2]}`
    } · ${turnsText} (${getBoatRuleSummary(lang, 'liner', gameMode, nightNumber)})`;
  }

  const afterRem = Math.max(0, remaining - incoming);
  const ruleSuffixJa =
    kind === 'fast' ? `（${getBoatRuleSummary(lang, kind)}）` : '';
  const ruleSuffixEn =
    kind === 'fast' ? ` (${getBoatRuleSummary(lang, kind)})` : '';

  if (lang === 'ja') {
    if (kind === 'fog') {
      const showPreview = isAdjusting || incoming > 0 || canSave || absorbedByFog;
      const previewStr = showPreview
        ? `｜届く光 ${incoming} → ${canSave ? '1回で帰港！' : '不足・全吸収'}`
        : '';
      return `1回で ${reqLight}以上 の光が必要（足りないと霧に吸収）${previewStr}／猶予${grace}`;
    }
    if (singleShot) {
      return `必要な光: ${reqLight}（一度に必要）・今回+${incoming} → ${
        canSave ? '帰港！' : '不足'
      }／猶予${grace}${ruleSuffixJa}`;
    }
    return `必要な光: ${remaining}${
      deliveredLight > 0 ? `(済${deliveredLight})` : ''
    }・今回+${incoming} → ${
      canSave ? '帰港！' : `照射後 あと${afterRem}`
    }／猶予${grace}${ruleSuffixJa}`;
  }
  if (kind === 'fog') {
    const showPreview = isAdjusting || incoming > 0 || canSave || absorbedByFog;
    const previewStr = showPreview
      ? ` · Incoming ${incoming} · ${canSave ? 'Clears in one shot!' : 'Too low, absorbed'}`
      : '';
    return `Needs ≥${reqLight} in one shot (less is absorbed)${previewStr} · ${grace}T`;
  }
  if (singleShot) {
    return `Light needed: ${reqLight} (1 shot) · Lane +${incoming} → ${
      canSave ? 'Ready for rescue' : 'Not enough'
    } · ${grace} ${grace === 1 ? 'turn' : 'turns'} left${ruleSuffixEn}`;
  }
  return `Light needed: ${remaining}${
    deliveredLight > 0 ? ` (${deliveredLight} lit)` : ''
  } · Lane +${incoming} → ${
    canSave ? 'Ready for rescue' : `${afterRem} left after shine`
  } · ${grace} ${grace === 1 ? 'turn' : 'turns'} left${ruleSuffixEn}`;
}

export function formatWorkshopReelRule(
  lang: Language,
  lengths: readonly number[],
): string {
  const allSame =
    lengths.length > 0 && lengths.every((len) => len === lengths[0]);
  if (lang === 'ja') {
    if (allSame) {
      return `全${lengths[0]}コマ（明るい枠＝夜に見える3コマ）`;
    }
    return `各${lengths.join('・')}コマ（明るい枠＝夜に見える3コマ）`;
  }
  if (allSame) {
    return `${lengths[0]} slots per reel. The frame marks the 3 visible slots.`;
  }
  return `Slots per reel: ${lengths.join(' · ')}. The frame marks the 3 visible slots.`;
}

export function formatShinePreviewText(
  lang: Language,
  actualRescuedBoats: number,
  rescuedGroups: number,
): string {
  const boats = Math.max(0, Math.trunc(actualRescuedBoats));
  const groups = Math.max(0, Math.trunc(rescuedGroups));
  if (boats <= 0) return UI_TEXT[lang].hintAdjustDefault;
  if (lang === 'ja') {
    const base = `${boats}隻が帰港予定`;
    return groups >= 2 ? `${base}（${groups}組同時・ゼンマイ+1）` : base;
  }
  const base =
    boats === 1
      ? '1 boat ready for rescue'
      : `${boats} boats ready for rescue`;
  return groups >= 2 ? `${base} (${groups} groups · +1 Spring)` : base;
}

export function formatShineResultText(
  lang: Language,
  actualRescuedBoats: number,
  rescuedGroups: number,
): string {
  const boats = Math.max(0, Math.trunc(actualRescuedBoats));
  const groups = Math.max(0, Math.trunc(rescuedGroups));
  if (boats <= 0) return '';
  if (lang === 'ja') {
    const base = `${boats}隻救助！`;
    return groups >= 2 ? `${base}（${groups}組同時・ゼンマイ+1）` : base;
  }
  const base =
    boats === 1 ? '1 boat rescued!' : `${boats} boats rescued!`;
  return groups >= 2 ? `${base} (${groups} groups · +1 Spring)` : base;
}

export function formatVictorySubtitle(
  lang: Language,
  cumulativeStranded: number,
): string {
  const stranded = Math.max(0, Math.trunc(cumulativeStranded || 0));
  if (stranded === 0) {
    return lang === 'ja'
      ? '20夜を照らし、すべての舟を港へ導きました。'
      : 'You guided every vessel home over 20 nights.';
  }
  return lang === 'ja'
    ? '20夜の灯を守り、大型客船を港へ導きました。'
    : 'You kept the light for 20 nights and guided the liner home.';
}

export function formatDynamicAdjustHint(
  lang: Language,
  params: {
    rescuableCount?: number;
    actualRescuedBoats?: number;
    rescuedGroups?: number;
    suggestedNudge?: {
      col: number; // 1-based
      dir: 'up' | 'down';
      lane: number;
      light: number;
      rescuesCount: number;
    } | null;
  },
): string {
  const actualBoats = params.actualRescuedBoats ?? params.rescuableCount ?? 0;
  const groups = params.rescuedGroups ?? params.rescuableCount ?? 0;
  const {suggestedNudge} = params;

  if (actualBoats > 0) {
    return formatShinePreviewText(lang, actualBoats, groups);
  }

  if (suggestedNudge && suggestedNudge.rescuesCount > actualBoats) {
    const laneName = getLaneName(suggestedNudge.lane, lang);
    if (lang === 'ja') {
      return `リール${suggestedNudge.col}を${
        suggestedNudge.dir === 'up' ? '▲' : '▼'
      }にずらすと${laneName}が${suggestedNudge.light}になり${suggestedNudge.rescuesCount}隻が帰港予定になります。`;
    }
    return `Nudge Reel ${suggestedNudge.col} ${suggestedNudge.dir}: the ${laneName} beam reaches ${suggestedNudge.light} light, ready to rescue ${suggestedNudge.rescuesCount} ${suggestedNudge.rescuesCount === 1 ? 'boat' : 'boats'}.`;
  }

  return UI_TEXT[lang].hintAdjustDefault;
}

export function formatDefeatReason(
  lang: Language,
  night: number,
  wreckedBoatIds: string[],
  fallbackNames: string[],
  maxTrust: number,
  reason?: 'liner_timeout' | 'trust_zero',
): string {
  if (reason === 'liner_timeout') {
    return lang === 'ja'
      ? '大型客船の案内時間が終了しました'
      : "The Ocean Liner's guidance time ran out.";
  }
  const nightHdr = getNightTranslation(lang, night).header;
  const names = wreckedBoatIds
    .map((id, i) => getBoatName(id, lang, fallbackNames[i]))
    .join(lang === 'ja' ? '・' : ' & ');
  if (lang === 'ja') {
    return `${nightHdr}で${names}が座礁し、信頼が 0/${maxTrust} になりました。`;
  }
  return `In ${nightHdr}, ${names} ran aground and Trust fell to 0/${maxTrust}.`;
}

export function formatCoinsBalance(lang: Language, coins: number): string {
  return lang === 'ja' ? `所持金 ${coins}貨` : `Coins: ${coins}`;
}

export function formatShopPrice(lang: Language, price: number): string {
  return lang === 'ja' ? `${price}貨` : `${price} Coins`;
}

export function formatCargoQueueLabel(lang: Language, remaining: number): string {
  return lang === 'ja'
    ? `残り積み荷 ${remaining}隻分`
    : `${remaining} deliveries left`;
}

export function formatPartDisplayName(
  lang: Language,
  partId: OpticalPartId,
  emberValue = 1,
): string {
  if (partId === 'ember') {
    const v = clampEmberValue(emberValue);
    return lang === 'ja' ? `種火 +${v}` : `Ember +${v}`;
  }
  return PART_TRANSLATIONS[lang][partId].name;
}

export function formatPartShortLabel(
  lang: Language,
  slot: ReelSlot,
): string {
  const partId = getSlotPartType(slot);
  if (partId === 'ember') {
    const v = getSlotEmberValue(slot);
    return lang === 'ja' ? `種火 +${v}` : `Ember +${v}`;
  }
  return PART_TRANSLATIONS[lang][partId].shortLabel;
}

export function formatPartDescription(
  lang: Language,
  partId: OpticalPartId,
  emberValue = 1,
): string {
  if (partId === 'ember') {
    const v = clampEmberValue(emberValue);
    return lang === 'ja'
      ? `入力0でも＋${v}。照射のたびに＋1成長。`
      : `Adds +${v} light, even from zero.`;
  }
  return PART_TRANSLATIONS[lang][partId].description;
}

export function formatCompactPartLine(
  lang: Language,
  partId: OpticalPartId,
  emberValue = 1,
): string {
  const v = clampEmberValue(emberValue);
  if (partId === 'ember') {
    return lang === 'ja'
      ? `種火 — 入力0でも＋${v}。照射のたびに＋1成長。`
      : `Ember — Adds +${v} light, even from zero.`;
  }
  const label =
    partId === 'glass' && lang === 'ja'
      ? '素通し'
      : PART_TRANSLATIONS[lang][partId].name;
  return `${label} — ${PART_TRANSLATIONS[lang][partId].description}`;
}

export function formatFullPartDetails(
  lang: Language,
  partId: OpticalPartId,
  emberValue = 1,
): string {
  const v = clampEmberValue(emberValue);
  if (lang === 'ja') {
    switch (partId) {
      case 'glass':
        return '入った光をそのまま同じ段の次の列へ真っ直ぐ通します。ゾロ目の対象外で、部品を置くときの空き枠として使えます。';
      case 'flame1':
        return '入った光に +1 を加えて直進させます（入力が0でも光1を生み出します）。工房で炎を重ねると +1 → +2（3貨）→ +3（6貨）まで強化できます（1列の炎は最大4個）。';
      case 'flame2':
        return '入った光に +2 を加えて直進させます（入力が0でも光2を生み出します）。工房で炎を重ねると +3（6貨）まで強化できます。';
      case 'flame3':
        return '炎系統の最大段階です。入った光に +3 を加えて直進させます（入力が0でも光3を生み出します）。';
      case 'ember':
        return `現在の値は +${v} です。入った光に +${v} を加えます（入力が0でも光${v}を生みます）。夜の照射確定時に3段の窓内にあり、このコマへの入力光が ${v} 以上なら照射後に +1 成長します（最大+9）。新しい種火で上書きすると +1 に戻ります。`;
      case 'lens2':
        return '入った光の強さを 2倍 にして直進させます（入力が0のときは0のままです）。工房でレンズを重ねると ×2 → ×3（6貨）→ ×4（12貨）まで強化できます（1列のレンズは最大4個）。';
      case 'lens3':
        return '入った光の強さを 3倍 にして直進させます（入力が0のときは0のままです）。工房でレンズを重ねると ×4（12貨）まで強化できます。';
      case 'lens4':
        return 'レンズ系統の最大段階です。入った光の強さを 4倍 にして直進させます（入力が0のときは0のままです）。';
      case 'mirrorUp':
        return '入った光を次の列の1段上へ曲げます。最上段（Ⅰ）に置いた場合は上へはみ出さずそのまま直進します。1列に最大4個まで配置できます。';
      case 'mirrorDown':
        return '入った光を次の列の1段下へ曲げます。最下段（Ⅲ）に置いた場合は下へはみ出さずそのまま直進します。1列に最大4個まで配置できます。';
      case 'prism':
        return '入った光を直進させつつ、上下に隣接する段へも同じ強さで全量分配します（例：中段のプリズムに光4が入ると、上・中・下のすべてに4届きます。入力0なら0）。';
      case 'collector':
        return `同じ列の上下に隣接する段へ入ってきた光を自段に集め（元の段は0になり）、合計を${COLLECTOR_MULTIPLIER}倍（×${COLLECTOR_MULTIPLIER}）にして直進させます。`;
    }
  }
  switch (partId) {
    case 'glass':
      return 'Passes incoming light straight forward unchanged. Excluded from Row Matches and acts as an open slot for placing new parts.';
    case 'flame1':
      return 'Adds +1 to incoming light (creates 1 light even from 0). Stack another Flame in the Workshop to upgrade +1 → +2 (3c) → +3 (6c). Max 4 Flames per reel.';
    case 'flame2':
      return 'Adds +2 to incoming light (creates 2 light even from 0). Stack another Flame in the Workshop to upgrade to +3 (6c).';
    case 'flame3':
      return 'Max-tier Flame. Adds +3 to incoming light (creates 3 light even from 0).';
    case 'ember':
      return `Currently +${v}. Adds +${v} to incoming light (creates ${v} even from 0). On a confirmed Shine while visible in the 3-row window, if incoming light to this slot is ≥ ${v}, it permanently grows +1 (up to +9). Replacing it with a fresh Ember resets it to +1.`;
    case 'lens2':
      return 'Doubles incoming light (0 stays 0). Stack another Lens in the Workshop to upgrade ×2 → ×3 (6c) → ×4 (12c). Max 4 Lenses per reel.';
    case 'lens3':
      return 'Triples incoming light (0 stays 0). Stack another Lens in the Workshop to upgrade to ×4 (12c).';
    case 'lens4':
      return 'Max-tier Lens. Quadruples incoming light (0 stays 0).';
    case 'mirrorUp':
      return 'Bends incoming light one lane up into the next column. When placed in the top lane (I), it goes straight instead of leaving the board. Max 4 per reel.';
    case 'mirrorDown':
      return 'Bends incoming light one lane down into the next column. When placed in the bottom lane (III), it goes straight instead of leaving the board. Max 4 per reel.';
    case 'prism':
      return 'Sends the full incoming light straight ahead and to all adjacent lanes (e.g. light 4 into the middle lane sends 4 to top, middle, and bottom each; 0 stays 0).';
    case 'collector':
      return `Gathers incoming light from adjacent upper/lower rows in the same column into its own row (setting donor rows to 0), then doubles the total (×${COLLECTOR_MULTIPLIER}) straight ahead.`;
  }
}

export function formatReplaceConfirmPrompt(
  lang: Language,
  oldSlot: ReelSlot,
  newPart: OpticalPartId,
  isFree: boolean,
  price = 0,
): string {
  return formatWorkshopConfirmReplaceShort(lang, oldSlot, newPart, price, isFree);
}

export function formatSelectedShopPrompt(
  lang: Language,
  part: OpticalPartId,
  price: number,
): string {
  return formatWorkshopSelectedShort(lang, part, price);
}

export function formatUpgradeConfirmPrompt(
  lang: Language,
  fromPart: OpticalPartId,
  toPart: OpticalPartId,
  isFree: boolean,
  price = 0,
): string {
  return formatWorkshopConfirmUpgradeShort(lang, fromPart, toPart, price, isFree);
}

export function formatMaxTierFeedback(
  lang: Language,
  existingPart: OpticalPartId,
): string {
  const name = PART_TRANSLATIONS[lang][existingPart].shortLabel;
  return lang === 'ja'
    ? `${name}・最大｜別のコマを選ぶ`
    : `${name} · Max | Pick another slot`;
}

export function formatSwapButtonLabel(lang: Language, cost = 0): string {
  if (cost <= 0) {
    return lang === 'ja' ? '入れ替え (無料)' : 'Swap (Free)';
  }
  return lang === 'ja' ? `入れ替え (${cost}貨)` : `Swap (${cost})`;
}

export function formatRemoveButtonLabel(lang: Language, cost = 4): string {
  return lang === 'ja' ? `コマを外す (${cost}貨)` : `Remove Slot (${cost})`;
}

export function formatRestockButtonLabel(lang: Language, cost: number): string {
  return lang === 'ja' ? `品替え (${cost}貨)` : `Restock (${cost})`;
}

export function formatWickButtonLabel(
  lang: Language,
  wickLevel: number,
  maxWickLevel: number,
  cost: number | null,
): string {
  if (wickLevel >= maxWickLevel || cost === null) {
    return lang === 'ja'
      ? `灯芯 ${wickLevel} (最大)`
      : `Wick ${wickLevel} (Max)`;
  }
  return lang === 'ja'
    ? `灯芯 ${wickLevel} → ${wickLevel + 1} (${cost}貨)`
    : `Wick ${wickLevel} → ${wickLevel + 1} (${cost})`;
}

export function formatSpringCapButtonLabel(
  lang: Language,
  springsMax: number,
  maxSpringsMax: number,
  cost: number | null,
): string {
  if (springsMax >= maxSpringsMax || cost === null) {
    return lang === 'ja'
      ? `ゼンマイ上限 ${springsMax} (最大)`
      : `Max Springs ${springsMax} (Max)`;
  }
  return lang === 'ja'
    ? `ゼンマイ上限 ${springsMax} → ${springsMax + 1} (${cost}貨)`
    : `Max Springs ${springsMax} → ${springsMax + 1} (${cost})`;
}

export function formatMaxLockTitle(lang: Language, maxLocks: number): string {
  return lang === 'ja'
    ? `最大${maxLocks}列まで固定できます`
    : `Up to ${maxLocks} reels can be locked`;
}

export function formatWorkshopWickSpringsBadge(
  lang: Language,
  wickLevel: number,
  springsMax: number,
): string {
  return lang === 'ja'
    ? `灯芯 ${wickLevel} · ゼンマイ上限 ${springsMax}`
    : `Wick ${wickLevel} · Springs ${springsMax}`;
}

export function formatFailureStipend(lang: Language, stipend: number): string {
  return lang === 'ja'
    ? `差し入れ ＋${stipend}貨`
    : `Care Package +${stipend} Coins`;
}

export function formatRetryWorkshopBadge(
  lang: Language,
  night: number,
  retryNum: number,
): string {
  return lang === 'ja'
    ? `第${night}夜へ向けた立て直し・再挑戦 ${retryNum}回目`
    : `Rebuilding for Night ${night} · Retry #${retryNum}`;
}

export function formatRetryNightButton(lang: Language, night: number): string {
  return lang === 'ja' ? `第${night}夜に再挑戦` : `Retry Night ${night}`;
}

export function formatVoyageRetriesCount(lang: Language, count: number): string {
  return lang === 'ja' ? `${count}回` : `${count}`;
}

export function getPartFamilyLabel(
  lang: Language,
  family: OpticalPartFamily,
): string {
  switch (family) {
    case 'flame':
      return lang === 'ja' ? '炎' : 'Flame';
    case 'ember':
      return lang === 'ja' ? '種火' : 'Ember';
    case 'lens':
      return lang === 'ja' ? 'レンズ' : 'Lens';
    case 'mirror_up':
      return lang === 'ja' ? '鏡↑' : 'Mirror↑';
    case 'mirror_down':
      return lang === 'ja' ? '鏡↓' : 'Mirror↓';
    case 'prism':
      return lang === 'ja' ? 'プリズム' : 'Prism';
    case 'collector':
      return lang === 'ja' ? '集光器' : 'Collector';
  }
}

export function formatReelHeaderAria(
  lang: Language,
  colOneBased: number,
  slotCount: number,
): string {
  return lang === 'ja'
    ? `リール${colOneBased}（全${slotCount}コマ）の内訳を見る`
    : `View Reel ${colOneBased} (${slotCount} slots) breakdown`;
}

export function formatReelBreakdownTitle(
  lang: Language,
  colOneBased: number,
  slotCount: number,
): string {
  return lang === 'ja'
    ? `リール${colOneBased}（全${slotCount}コマ）`
    : `Reel ${colOneBased} (${slotCount} slots)`;
}

export function formatReelBreakdownRow(
  lang: Language,
  family: OpticalPartFamily,
  count: number,
  visibleStops: number,
  totalStops: number,
): string {
  const familyLabel = getPartFamilyLabel(lang, family);
  return lang === 'ja'
    ? `${familyLabel}　${count}個 ｜ ${totalStops}通り中${visibleStops}通りで見える（${visibleStops}/${totalStops}）`
    : `${familyLabel} · ${count} | Visible in ${visibleStops} of ${totalStops} stops (${visibleStops}/${totalStops})`;
}

export function formatNightRecordRow(
  lang: Language,
  nightNumber: number,
  record: NightRecord | null | undefined,
): string {
  const nightShort = getNightTranslation(lang, nightNumber).short;
  if (!record) {
    return `${nightShort}: ${UI_TEXT[lang].nightRecordUnrecorded}`;
  }
  if (lang === 'ja') {
    return `${nightShort}: 救助${record.rescued} / 難破${record.stranded} · ${record.turns}手 · +${record.coinReward}貨`;
  }
  return `${nightShort}: ${record.rescued} rescued / ${record.stranded} stranded · ${record.turns}T · +${record.coinReward}c`;
}

export type HelpSectionKey = 'boats' | 'parts' | 'workshop';

export interface HelpBulletItem {
  label?: string;
  text: string;
}

export interface HelpSectionGroup {
  heading: string;
  items: readonly HelpBulletItem[];
}

export interface HelpSectionData {
  key: HelpSectionKey;
  title: string;
  groups: readonly HelpSectionGroup[];
}

export interface HelpModalContent {
  flowTitle: string;
  flowLines: readonly [string, string, string];
  sections: readonly [HelpSectionData, HelpSectionData, HelpSectionData];
}

export const HELP_CONTENT: Record<Language, HelpModalContent> = {
  ja: {
    flowTitle: '1手の流れ',
    flowLines: [
      '・まわす　リールを回して、光の通り道を作ろう。',
      '・たしかめる　舟の札で照射後の残りを確認。必要なら▲▼でリールをずらそう。',
      '・照射する　光は岩礁に近い舟から届く。必要な光がたまると帰港！',
    ],
    sections: [
      {
        key: 'boats',
        title: '舟と海路',
        groups: [
          {
            heading: '登場する舟と帰港報酬',
            items: [
              {
                label: '小舟（2貨）',
                text: '1手ごとに1マス進み、届いた光は翌手へ残ります。',
              },
              {
                label: '貨物船（2貨）',
                text: '帰港すると部品が3つ届き、1つを無料で選べる。',
              },
              {
                label: '早舟（3貨）',
                text: '1手ごとに2マス進みます。届いた光は翌手へ残ります。',
              },
              {
                label: '霧の船（3貨）',
                text: '「≥数字」は1回の照射でその値以上の光が必要。足りない光は霧に吸収され、後方の舟にも届きません。',
              },
              {
                label: '双胴船（4貨）',
                text: '隣り合う2海路にまたがり、左右（上下）それぞれの帆に光をためます（満ちた側は✓になり、余光は後ろへ通過）。1手ごとに0.5マス進みます。',
              },
              {
                label: '船団（3貨）',
                text: '複数の小舟が連なり、手前から順に光を消費して帰港します。最後の小舟を導いたときに船団全体で3貨を得ます。札には残りの隻数と次の1隻の必要光が表示されます。',
              },
              {
                label: '大型客船（0貨・第8夜／第20夜）',
                text: '上・中・下の3海路それぞれに光をため、全3海路が満ちると1隻として帰港します（満ちた海路の余剰光は後ろの舟へ通過）。1手ごとに0.5マス進み、全3海路が満ちる前に岩礁（距離0）へ達すると信頼が残っていてもその夜は失敗になります。',
              },
            ],
          },
          {
            heading: '信頼と海路の星（★）',
            items: [
              {
                label: '信頼（各夜最大3）',
                text: '舟が岩礁へ達して座礁すると信頼が1減り、0になるとその夜は失敗です（大型客船の到達は即失敗）。',
              },
              {
                label: '余剰光と★星',
                text: '各海路（Ⅰ・Ⅱ・Ⅲ）ですべての舟を通り抜けた余剰光は、1光＝★1の星になります。',
              },
            ],
          },
        ],
      },
      {
        key: 'parts',
        title: '部品とゼンマイ',
        groups: [
          {
            heading: '光の通り道と光学部品',
            items: [
              {
                label: '灯芯（左端の光源）',
                text: '全3段の左端から各段へ元光を送ります（初期値1）。',
              },
              {
                label: '素通しガラス',
                text: '入った光をそのまま真っ直ぐ次列へ通します。',
              },
              {
                label: '炎（+1 / +2 / +3）',
                text: '入った光に +1 / +2 / +3 します（入力0でも光を生みます）。',
              },
              {
                label: 'レンズ（×2 / ×3 / ×4）',
                text: '入った光を 2倍 / 3倍 / 4倍 に増幅します（入力0なら0）。',
              },
              {
                label: '上向き鏡・下向き鏡',
                text: '次の列の上段または下段へ光を曲げます（上下の端では水平になり直進）。停止後にタップで一時反転できます。',
              },
              {
                label: 'プリズム',
                text: '入力光を各方向に同じ強さで送ります（例：中央のプリズムに光4が入ると、上・中・下にそれぞれ4届く）。',
              },
              {
                label: '種火（+1〜+9）',
                text: '入った光に現在値 +n を加えます（入力0でも +n）。照射時に3段の窓内にあり、入力光が現在値 n 以上なら照射後に +1 成長します（最大+9）。',
              },
              {
                label: '集光器（第9夜以降で解禁）',
                text: `同じ列の上下に隣接する段の入力光を自段に集め（元の段は0）、合計を${COLLECTOR_MULTIPLIER}倍（×${COLLECTOR_MULTIPLIER}）にして直進させます。`,
              },
            ],
          },
          {
            heading: 'カモメ',
            items: [
              {
                text: '第3夜以降の一部の夜に出現し、止まったコマの光とゾロ目を遮ります。そのコマに入る光が3以上の状態で照射すると、その回の光を遮ってから飛び去ります（照射前の予告だけでは飛び去りません）。',
              },
            ],
          },
          {
            heading: '固定・ずらし・鏡の一時反転・ゾロ目・同時救助',
            items: [
              {
                label: '固定（固定-1）',
                text: '「まわす」前に1列につきゼンマイ1でリールを固定できます（最低1列は回す必要があります）。',
              },
              {
                label: '▲▼ずらし',
                text: '停止後のリールを±3コマまで動かせます。照射時に正味のずれ合計分のゼンマイを消費します（0へ戻せば消費なし）。',
              },
              {
                label: '鏡の一時反転（1個無料）',
                text: 'リール停止後から照射前まで、窓内のカモメが付いていない上向き鏡・下向き鏡（固定列を含む）をタップすると、その回の照射のみ曲げ方向を反転できます（再タップで解除・照射後に元へ戻ります）。1個目は無料（ゼンマイ0でも可）、2個目以降は1個につきゼンマイ1（ずらし分と合算して照射時に消費）。ずらしで窓外に出ると解除され、ゾロ目は元の刻印で判定されます。',
              },
              {
                label: 'ゼンマイの補充',
                text: '各夜の開始時に上限まで満タンになり、上限未満で手番を終えると2手ごとにゼンマイ+1回復します。',
              },
              {
                label: 'ゾロ目',
                text: '横1段に同系統の光学部品（素通しを除く・カモメなし）がそろうと全海路が増幅（3本リール：×2 / ×4 / ×8、4本リール：×3 / ×9 / ×27）し、照射時にゼンマイが+1回復します。',
              },
              {
                label: '同時救助（ゼンマイ+1）',
                text: '同じ照射で2組以上が帰港するとゼンマイが+1回復します。通常の舟は1隻で1組ですが、船団は途中の小舟を何隻導いても単独では回復せず、最後の小舟を導いた照射でのみ1組として数えます。',
              },
            ],
          },
        ],
      },
      {
        key: 'workshop',
        title: '工房と航海記録',
        groups: [
          {
            heading: '灯芯の強化と第4リール',
            items: [
              {
                label: '灯芯の購入上限',
                text: '初期光量は1。購入上限は第8夜まで最大4、第9夜へ向かう工房で5、第13夜で6、第17夜で7へ解禁されます（価格：10 / 18 / 26 / 34 / 42 / 50貨）。上限が上がると、工房で次の段階を購入できる。',
              },
              {
                label: '4本目のリール',
                text: '第5夜へ出航する際に4本目のリール（8コマ）が無料で追加されます。',
              },
            ],
          },
          {
            heading: '部品の購入・入れ替え・工房の道具',
            items: [
              {
                label: '入れ替え（無料・0貨）',
                text: '同じまたは別のリールの2コマを無料（0貨）で入れ替えられ、↶／↷で1手ずつ取り消し・やり直しができます。',
              },
              {
                label: '配置と重ね強化',
                text: '新規配置・他系統への上書き価格は基本価格（炎3・レンズ6・鏡↑2・鏡↓2・プリズム7・種火5・集光器8）に全リール所持数×12%が加算（四捨五入）。同系統の重ね強化は固定価格（炎 +1→+2: 3貨 / +2→+3: 6貨、レンズ ×2→×3: 6貨 / ×3→×4: 12貨）。素通し以外の部品は1列に同系統最大4個まで。',
              },
              {
                label: '工房の道具',
                text: '「コマを外す（4貨・最小5コマまで）」「品替え（同工房内 1貨→2貨→3貨…）」「ゼンマイ上限を増やす（6 / 10 / 14貨・最大6）」「工房をやり直す（無料）」が使えます。',
              },
              {
                label: '夜クリア報酬・仕切り直しの工房',
                text: '各夜をクリアすると「3＋残り信頼」貨を獲得します。敗北時は「仕切り直しの工房」から差し入れ（5貨、同じ夜の再挑戦ごとに+3貨：5, 8, 11…）を受け取って同じ夜に再挑戦できます。',
              },
            ],
          },
          {
            heading: '称号・自己ベスト・荒海',
            items: [
              {
                label: '灯台守の称号',
                text: '全5章・全20夜クリア時の通算難破数（再挑戦で巻き戻した試行を除く）で決まります（0隻：伝説の灯台守／1〜2隻：名うての灯台守／3〜5隻：頼れる灯台守／6隻以上：見習い灯台守）。',
              },
              {
                label: '自己ベスト・荒海モード',
                text: '通常航海と「荒海」で別に記録され、難破数が少ないほど上位（同数なら★星が多い方が上位）です。通常航海をクリアすると全舟の必要光量が1.5倍（四捨五入）になる高難度「荒海」が解放されます。',
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    flowTitle: 'One-Turn Flow',
    flowLines: [
      '・Spin — Spin the reels to form light paths.',
      '・Check — The label above each boat shows how much light it will still need. Use ▲/▼ to adjust a reel.',
      '・Shine — Light reaches the boat closest to the reef first. Fill its light requirement to guide it home.',
    ],
    sections: [
      {
        key: 'boats',
        title: 'Boats & Lanes',
        groups: [
          {
            heading: 'Vessel Types & Rescue Rewards',
            items: [
              {
                label: 'Small Boat (2 Coins)',
                text: 'Advances 1 step per turn; delivered light carries over across turns.',
              },
              {
                label: 'Cargo Ship (2 Coins)',
                text: 'When it returns to harbor, 3 parts arrive and you can choose 1 for free.',
              },
              {
                label: 'Fast Boat (3 Coins)',
                text: 'Advances 2 steps per turn; delivered light carries over across turns.',
              },
              {
                label: 'Fog Boat (3 Coins)',
                text: '≥N means it needs at least that much light in one shot; any lesser light is absorbed by fog and blocked from boats behind it.',
              },
              {
                label: 'Twin Ship (4 Coins)',
                text: 'Spans 2 adjacent lanes and accumulates each side separately (shows ✓ when full; excess on a filled side passes through behind). Advances 0.5 steps per turn.',
              },
              {
                label: 'Convoy (3 Coins)',
                text: 'Multiple small boats sailing together, filled front-to-back; grants 3 Coins for the whole convoy when the last small boat in it is guided home. Its label shows remaining ships & the next ship’s light.',
              },
              {
                label: 'Ocean Liner (0 Coins · Nights 8 & 20)',
                text: 'Accumulates light separately in the Upper, Middle, and Lower lanes, returning home as 1 ship once all 3 lanes are filled. Surplus in an already-filled lane passes through to boats behind it in that lane. Advances 0.5 steps per turn; if it reaches the reef (0 distance) before all 3 lanes are filled, that night fails even if Trust remains.',
              },
            ],
          },
          {
            heading: 'Trust & ★ Stars',
            items: [
              {
                label: 'Trust (max 3 per night)',
                text: 'Each stranding deducts 1 Trust; reaching 0 fails the night (Ocean Liner stranding fails immediately).',
              },
              {
                label: 'Leftover Light → ★ Stars',
                text: 'Any light in a lane (Ⅰ · Ⅱ · Ⅲ) that passes all boats converts 1:1 into ★ Stars.',
              },
            ],
          },
        ],
      },
      {
        key: 'parts',
        title: 'Parts & Springs',
        groups: [
          {
            heading: 'Light Source & Optical Parts',
            items: [
              {
                label: 'Wick (Left-end light source)',
                text: 'Sends base light into all 3 rows from the left (starts at 1).',
              },
              {
                label: 'Clear Glass',
                text: 'Lets incoming light pass straight through unchanged.',
              },
              {
                label: 'Flame (+1 / +2 / +3)',
                text: 'Adds +1 / +2 / +3 to incoming light (creates light even from 0).',
              },
              {
                label: 'Lens (×2 / ×3 / ×4)',
                text: 'Multiplies incoming light by 2 / 3 / 4 (0 stays 0).',
              },
              {
                label: 'Up / Down Mirror',
                text: 'Redirects light 1 lane up or down on the next column (horizontal/straight at top/bottom edge). Can be tapped after spinning to flip temporarily.',
              },
              {
                label: 'Prism',
                text: 'Sends the full amount to each connected lane (example: if light 4 enters a Prism in the middle row, 4 reaches top, middle, and bottom each).',
              },
              {
                label: 'Ember (+1 to +9)',
                text: 'Starts at +1, adds +n (even from 0), and grows +1 (max +9) each Shine it is in the 3-row window with incoming light ≥ n.',
              },
              {
                label: 'Collector (Unlocked Night 9+)',
                text: `Gathers incoming light from adjacent upper/lower rows in the same column (leaving donors at 0) and doubles the total (×${COLLECTOR_MULTIPLIER}) straight ahead.`,
              },
            ],
          },
          {
            heading: 'Seagulls',
            items: [
              {
                text: 'Appear on certain nights from Night 3 onward, blocking light and Row Matches on their slot. Shining while the light entering that slot is 3 or more blocks that turn’s light and then drives the seagull away; previewing before Shining does not drive it away.',
              },
            ],
          },
          {
            heading: 'Locks, Nudges, Mirror Flipping, Matches & Rescue',
            items: [
              {
                label: 'Lock',
                text: 'Holds a reel before spinning for 1 Spring per reel (at least 1 reel must spin).',
              },
              {
                label: '▲/▼ Nudge',
                text: 'Shifts stopped reels up to ±3 slots, spending Springs equal to the net shift sum on Shine (nudging back toward 0 refunds Springs).',
              },
              {
                label: 'Temporary Mirror Flip (1st Free)',
                text: 'After reels stop and before Shining, tap any visible Up/Down Mirror without a Seagull (including on locked reels) to flip its direction for that single Shine (tap again to undo; reverts after Shine). The 1st flip is free (even at 0 Springs); each additional flip costs 1 Spring (charged with nudges on Shine). Nudging a flipped mirror out of the 3-row window cancels its flip, and Row Matches keep the original engraving.',
              },
              {
                label: 'Spring Recovery',
                text: 'Springs refill to cap each night (starts at 3, max 6 via Tools). Ending a turn below cap recovers +1 Spring every 2 turns.',
              },
              {
                label: 'Row Match',
                text: 'Aligning identical-family optical parts across a horizontal row (Clear Glass excluded, no Seagulls on that row) multiplies all lanes (3 reels: ×2 / ×4 / ×8; 4 reels: ×3 / ×9 / ×27) and recovers +1 Spring on Shine.',
              },
              {
                label: 'Simultaneous Rescue (+1 Spring)',
                text: 'Requires 2 or more groups rescued in the same Shine. Normal boats count as 1 group each; guiding 2 small boats mid-way within the same Convoy does not recover a Spring on its own—a Convoy counts as 1 group only on the Shine that rescues its final small boat.',
              },
            ],
          },
        ],
      },
      {
        key: 'workshop',
        title: 'Workshop & Records',
        groups: [
          {
            heading: 'Wick Upgrades & 4th Reel',
            items: [
              {
                label: 'Wick Cap & Prices',
                text: 'Starts at light 1. Purchase cap is 4 initially (up to Night 8), rising to 5 from the workshop heading to Night 9, 6 from Night 13, and 7 from Night 17 (costs: 10 / 18 / 26 / 34 / 42 / 50 Coins). As the cap rises, you can buy the next tier in the workshop.',
              },
              {
                label: '4th Reel',
                text: 'A 4th reel (8 slots) is added for free when setting sail for Night 5.',
              },
            ],
          },
          {
            heading: 'Workshop Economy & Tools',
            items: [
              {
                label: 'Swap (Free · 0 Coins)',
                text: 'Swapping any 2 reel slots on the same or different reels is Free (0 Coins) and can be undone/redone step-by-step (↶ / ↷).',
              },
              {
                label: 'Placing, Replacing & Stacking',
                text: 'Base prices (Flame 3, Lens 6, Mirror↑ 2, Mirror↓ 2, Prism 7, Ember 5, Collector 8) rise by +12% per owned part of that family across all reels (rounded). Stacking upgrades cost a flat fee (Flame +1→+2: 3 / +2→+3: 6; Lens ×2→×3: 6 / ×3→×4: 12). Max 4 same-family non-glass parts per reel.',
              },
              {
                label: 'Workshop Tools',
                text: 'Remove Slot (4 Coins, min 5 slots per reel), Restock (1 Coin, +1 per restock in that workshop), Increase Spring Capacity (6 / 10 / 14 Coins, max 6), and Reset Workshop (Free).',
              },
              {
                label: 'Clear Reward & Retry Workshop',
                text: 'Clearing a night awards 3 + remaining Trust Coins. On defeat, enter the Retry Workshop with relief Coins (5 Coins, +3 per additional retry on that night: 5, 8, 11…) to rebuild and retry.',
              },
            ],
          },
          {
            heading: 'Voyage Records & Rough Seas',
            items: [
              {
                label: 'Keeper Titles',
                text: 'Awarded on clearing all 5 Chapters (20 Nights) by total strandings excluding retried attempts (0: Legendary, 1–2: Renowned, 3–5: Dependable, 6+: Apprentice Lighthouse Keeper).',
              },
              {
                label: 'Personal Best & Rough Seas',
                text: 'Saved separately per mode (fewer strandings wins; ties broken by higher Stars). Clearing Normal unlocks Rough Seas, where all boat light requirements are ×1.5 rounded.',
              },
            ],
          },
        ],
      },
    ],
  },
};

