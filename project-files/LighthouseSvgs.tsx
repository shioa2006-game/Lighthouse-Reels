import React, {useId} from 'react';
import {
  MAX_WICK_LEVEL,
  computeLaneBoatTagLayouts,
  computeLaneVerticalBands,
  estimateTagTextWidth,
  type ComputeLaneBoatTagLayoutsOptions,
  type ComputeLaneBoatTagLayoutsResult,
  type LaneAllocationStep,
  type LaneBoatTagInput,
  type LaneBoatTagLayout,
  type LaneTagSlotBinding,
  type LaneVerticalBand,
  type SkyTagRect,
} from './gameLogic';
import {Language, UI_TEXT, formatOutputWindowAria} from './i18n';

export {
  computeLaneBoatTagLayouts,
  computeLaneVerticalBands,
  estimateTagTextWidth,
  type ComputeLaneBoatTagLayoutsOptions,
  type ComputeLaneBoatTagLayoutsResult,
  type LaneAllocationStep,
  type LaneBoatTagInput,
  type LaneBoatTagLayout,
  type LaneTagSlotBinding,
  type LaneVerticalBand,
  type SkyTagRect,
};

export const LANE_SYMBOLS: readonly ['Ⅰ', 'Ⅱ', 'Ⅲ'] = ['Ⅰ', 'Ⅱ', 'Ⅲ'];
export const SEA_LANE_Y_FRACTIONS: readonly [number, number, number] = [
  0.32, 0.58, 0.84,
];

export interface LighthouseGeometry {
  canvasW: number;
  canvasH: number;
  svgW: number;
  svgH: number;
  laneY: [number, number, number];
  towerLeft: number;
  towerWidth: number;
  towerRight: number;
  towerCenterX: number;
  halfLantern: number;
  halfTop: number;
  halfBase: number;
  lanternTop: number;
  lanternBot: number;
  corniceTop: number;
  corniceH: number;
  roofPeakY: number;
  spireTopY: number;
  galleryBot: number;
  shaftTop: number;
  shaftBot: number;
  shaftH: number;
  wallLeftAtY: [number, number, number];
  wallRightAtY: [number, number, number];
  emitterEmbed: number;
  hornStartX: number;
  emitterTipX: number;
  nozzleHalfH: number;
  conduitH: number;
}

/**
 * Single authoritative pixel-space geometry solver for the Lighthouse Tower,
 * its 3 right-wall brass emitter nozzles (I, II, III), and left-side optical
 * intake conduits. Used by BOTH LighthouseSvg and App.tsx's Sea Canvas so the
 * tower, emitters, conduits, beams, and reefs stay physically welded at every
 * viewport size and aspect ratio.
 */
export function computeLighthouseGeometry(
  canvasW: number,
  canvasH: number,
  laneYFractions: readonly [number, number, number] = SEA_LANE_Y_FRACTIONS,
  isLandscapeSideBySide = true,
): LighthouseGeometry {
  const safeW = Math.max(240, canvasW);
  const safeH = Math.max(160, canvasH);

  // Exact sea lane Ys in CSS pixels (never shifted away from measured reel row centers)
  const y0 = safeH * laneYFractions[0];
  const y1 = safeH * laneYFractions[1];
  const y2 = safeH * laneYFractions[2];
  const laneY: [number, number, number] = [y0, y1, y2];
  const laneGap = Math.max(24, Math.min(Math.abs(y1 - y0), Math.abs(y2 - y1)));

  // Derive vertical tower geometry directly from laneY[0..2]
  const lanternHalfH = Math.max(
    10,
    Math.min(laneGap * 0.34, Math.max(10, (y0 - 18) * 0.48), 26),
  );
  const lanternTop = Math.max(15, y0 - lanternHalfH);
  const lanternBot = y0 + lanternHalfH;
  const corniceH = Math.max(4, Math.min(7, lanternHalfH * 0.32));
  const corniceTop = Math.max(9, lanternTop - corniceH);
  const roofH = Math.max(8, Math.min(26, corniceTop - 6.5));
  const roofPeakY = Math.max(6, corniceTop - roofH);
  const spireLen = Math.max(4, Math.min(12, roofPeakY - 2.5));
  const spireTopY = Math.max(2.5, roofPeakY - spireLen);
  const galleryH = Math.max(5, Math.min(9, lanternHalfH * 0.38));
  const galleryBot = lanternBot + galleryH;
  const shaftTop = galleryBot;
  const maxShaftBot = safeH - Math.max(8, Math.min(26, safeH * 0.045));
  const desiredShaftBot = Math.max(
    y2 + Math.max(14, Math.min(44, laneGap * 0.28)),
    safeH * 0.875,
  );
  const shaftBot = Math.max(
    shaftTop + 40,
    Math.min(maxShaftBot, desiredShaftBot),
  );
  const shaftH = Math.max(40, shaftBot - shaftTop);

  // Clean non-distorted tower width clamped safely across mobile, desktop, and ultrawide fullscreen
  const towerBodyH = Math.max(90, shaftBot - roofPeakY);
  const maxTowerW = Math.min(130, safeW * 0.165);
  const minTowerW = Math.min(44, safeW * 0.125);
  const towerWidth = Math.round(
    Math.max(minTowerW, Math.min(maxTowerW, towerBodyH * 0.25)),
  );

  // Tight clamped left offset so fullscreen never opens a gaping void between reels and tower
  const towerLeft = isLandscapeSideBySide
    ? Math.round(Math.min(18, Math.max(10, safeW * 0.014)))
    : Math.round(Math.min(14, Math.max(6, safeW * 0.02)));
  const towerRight = towerLeft + towerWidth;
  const towerCenterX = towerLeft + towerWidth * 0.5;

  const halfBase = towerWidth * 0.5;
  const halfTop = towerWidth * 0.38;
  const halfLantern = towerWidth * 0.37;

  const wallHalfAtY = (y: number): number => {
    if (y <= shaftTop) return halfLantern;
    const t = Math.max(0, Math.min(1, (y - shaftTop) / shaftH));
    return halfTop + (halfBase - halfTop) * t;
  };

  const wallLeftAtY: [number, number, number] = [
    towerCenterX - wallHalfAtY(y0),
    towerCenterX - wallHalfAtY(y1),
    towerCenterX - wallHalfAtY(y2),
  ];
  const wallRightAtY: [number, number, number] = [
    towerCenterX + wallHalfAtY(y0),
    towerCenterX + wallHalfAtY(y1),
    towerCenterX + wallHalfAtY(y2),
  ];

  // Weld all 3 brass emitters flush to the tower's right wall, projecting cleanly to a shared seafront tip X
  const emitterEmbed = Math.max(4, Math.round(towerWidth * 0.08));
  const hornProtrusion = Math.round(
    Math.max(24, Math.min(38, towerWidth * 0.38)),
  );
  const hornLen = Math.round(hornProtrusion * 0.68);
  const emitterTipX = Math.round(towerRight + hornProtrusion);
  const hornStartX = emitterTipX - hornLen;
  const nozzleHalfH = Math.max(9.5, Math.min(14.5, towerWidth * 0.16, laneGap * 0.24));
  const conduitH = Math.max(9, Math.min(12.5, nozzleHalfH * 0.88));
  const svgW = Math.min(safeW, Math.ceil(emitterTipX + 24));

  return {
    canvasW: safeW,
    canvasH: safeH,
    svgW,
    svgH: safeH,
    laneY,
    towerLeft,
    towerWidth,
    towerRight,
    towerCenterX,
    halfLantern,
    halfTop,
    halfBase,
    lanternTop,
    lanternBot,
    corniceTop,
    corniceH,
    roofPeakY,
    spireTopY,
    galleryBot,
    shaftTop,
    shaftBot,
    shaftH,
    wallLeftAtY,
    wallRightAtY,
    emitterEmbed,
    hornStartX,
    emitterTipX,
    nozzleHalfH,
    conduitH,
  };
}

export interface LighthouseSvgProps {
  activeNozzles: [boolean, boolean, boolean];
  laneRescuable: [boolean, boolean, boolean];
  lanePowers: [number, number, number];
  isSpinning: boolean;
  canvasW: number;
  canvasH: number;
  isLandscapeSideBySide: boolean;
  laneYFractions?: readonly [number, number, number];
  highlightedLanePulses?: readonly [number, number, number];
  activeLanePulses?: readonly [boolean, boolean, boolean];
  lensShineIntensities?: readonly [number, number, number];
  conduitShineIntensities?: readonly [number, number, number];
  lang?: Language;
}

/**
 * Pixel-exact SVG Lighthouse Tower with red & ivory stripes, teal/blue-green roof,
 * left-side brass optical intake conduits (landscape side-by-side), and 3 right-facing
 * brass emitter nozzles physically welded flush onto the tower wall at exact sea lane Ys.
 */
export const LighthouseSvg: React.FC<LighthouseSvgProps> = ({
  activeNozzles,
  laneRescuable,
  lanePowers,
  isSpinning,
  canvasW,
  canvasH,
  isLandscapeSideBySide,
  laneYFractions = SEA_LANE_Y_FRACTIONS,
  highlightedLanePulses = [0, 0, 0],
  activeLanePulses,
  lensShineIntensities = [0, 0, 0],
  conduitShineIntensities = [0, 0, 0],
  lang = 'en',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const g = computeLighthouseGeometry(
    canvasW,
    canvasH,
    laneYFractions,
    isLandscapeSideBySide,
  );

  const [y0, y1, y2] = g.laneY;
  const cx = g.towerCenterX;

  const corniceHalfW = g.halfLantern + Math.max(4, g.towerWidth * 0.11);
  const roofHalfW = g.halfLantern + Math.max(2.5, g.towerWidth * 0.06);
  const galleryHalfW = Math.min(
    g.halfBase + 2,
    g.halfLantern + Math.max(6, g.towerWidth * 0.14),
  );

  const shaftTopL = cx - g.halfTop;
  const shaftTopR = cx + g.halfTop;
  const shaftBotL = cx - g.halfBase;
  const shaftBotR = cx + g.halfBase;

  const winW = Math.max(5.5, Math.min(11, g.towerWidth * 0.13));
  const winH = Math.max(8, Math.min(16, winW * 1.45));
  const win1Y = Math.max(
    g.shaftTop + winH,
    Math.min(g.shaftBot - winH * 2.2, (y0 + y1) * 0.52),
  );
  const win2Y = Math.max(
    win1Y + winH * 1.6,
    Math.min(g.shaftBot - winH * 1.1, (y1 + y2) * 0.52),
  );

  const pierTopL = Math.max(0, g.towerLeft - Math.max(5, g.towerWidth * 0.1));
  const pierTopR = g.towerRight + Math.max(7, g.towerWidth * 0.12);
  const pierBotR = pierTopR + Math.max(5, g.towerWidth * 0.08);
  const badgeR = Math.max(8.0, Math.min(11, g.nozzleHalfH * 0.82));
  const badgeFontSize = Math.max(10.2, Math.min(13.2, badgeR * 1.24));

  return (
    <svg
      viewBox={`0 0 ${g.svgW} ${g.svgH}`}
      width={g.svgW}
      height={g.svgH}
      style={{width: `${g.svgW}px`, height: `${g.svgH}px`}}
      className="block select-none pointer-events-none overflow-visible"
      aria-label={UI_TEXT[lang].lighthouseAria}>
      <defs>
        <linearGradient id={`roof-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#5eead4" />
          <stop offset="45%" stopColor="#0f766e" />
          <stop offset="100%" stopColor="#134e4a" />
        </linearGradient>
        <linearGradient id={`ivory-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="55%" stopColor="#f5e6c8" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`redstripe-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#ef4444" />
          <stop offset="55%" stopColor="#b91c1c" />
          <stop offset="100%" stopColor="#7f1d1d" />
        </linearGradient>
        <linearGradient id={`stone-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <radialGradient id={`lantern-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef9c3" stopOpacity="0.98" />
          <stop offset="60%" stopColor="#f59e0b" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#b45309" stopOpacity="0.2" />
        </radialGradient>
        <linearGradient id={`brass-h-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="48%" stopColor="#c89b4f" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
        <clipPath id={`shaft-clip-${uid}`}>
          <polygon
            points={`${shaftTopL},${g.shaftTop} ${shaftTopR},${g.shaftTop} ${shaftBotR},${g.shaftBot} ${shaftBotL},${g.shaftBot}`}
          />
        </clipPath>
      </defs>

      {/* Left-edge horizontal brass optical conduits entering directly into the lighthouse wall (landscape side-by-side) */}
      {isLandscapeSideBySide &&
        g.laneY.map((ly, idx) => {
          const conduitGlow = Math.max(0, Math.min(1, conduitShineIntensities[idx] ?? 0));
          const isLit = activeNozzles[idx] || conduitGlow > 0.15;
          const hasLight = !isSpinning && lanePowers[idx] > 0;
          const wallL = g.wallLeftAtY[idx];
          const pipeEnd = wallL + g.emitterEmbed;
          return (
            <g key={`intake-${idx}`}>
              {/* Brass conduit pipe */}
              <rect
                x={0}
                y={ly - g.conduitH / 2}
                width={Math.max(4, pipeEnd)}
                height={g.conduitH}
                fill={`url(#brass-h-${uid})`}
                stroke={conduitGlow > 0.2 ? '#fde68a' : '#271406'}
                strokeWidth={conduitGlow > 0.2 ? '1.5' : '1.2'}
              />
              {/* Inner optical light core */}
              <line
                x1={0}
                y1={ly}
                x2={Math.max(2, wallL + 2)}
                y2={ly}
                stroke={
                  isLit
                    ? '#fffbeb'
                    : hasLight
                      ? '#fde047'
                      : 'rgba(15, 23, 42, 0.72)'
                }
                strokeWidth={
                  conduitGlow > 0.15
                    ? 2.8 + conduitGlow * 1.6
                    : isLit
                      ? 3.4
                      : hasLight
                        ? 2.4
                        : 2
                }
                opacity={
                  conduitGlow > 0.15
                    ? 0.8 + conduitGlow * 0.2
                    : isLit
                      ? 0.98
                      : hasLight
                        ? 0.85
                        : 0.7
                }
              />
              {/* Left bulkhead seam grommet */}
              <rect
                x={0}
                y={ly - g.conduitH / 2 - 2}
                width={3.5}
                height={g.conduitH + 4}
                rx="1"
                fill="#d4a359"
                stroke={conduitGlow > 0.2 ? '#fef08a' : '#271406'}
                strokeWidth="1"
              />
            </g>
          );
        })}

      {/* Teal / Blue-green roof & attached lightning spire */}
      <line
        x1={cx}
        y1={g.spireTopY}
        x2={cx}
        y2={g.roofPeakY + 2.5}
        stroke="#fde68a"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx={cx} cy={g.spireTopY} r="2.6" fill="#fef08a" />
      <path
        d={`M ${cx - roofHalfW} ${g.corniceTop + 1} Q ${cx - roofHalfW * 0.45} ${g.roofPeakY + 2} ${cx} ${g.roofPeakY} Q ${cx + roofHalfW * 0.45} ${g.roofPeakY + 2} ${cx + roofHalfW} ${g.corniceTop + 1} Z`}
        fill={`url(#roof-${uid})`}
        stroke="#0f2928"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <ellipse
        cx={cx}
        cy={g.roofPeakY + 0.5}
        rx="4"
        ry="2"
        fill="#c89b4f"
        stroke="#451a03"
        strokeWidth="1.2"
      />
      <rect
        x={cx - corniceHalfW}
        y={g.corniceTop}
        width={corniceHalfW * 2}
        height={g.corniceH}
        rx="2"
        fill="#c89b4f"
        stroke="#451a03"
        strokeWidth="1.4"
      />

      {/* Lantern glass room (centered exactly at laneY[0]) */}
      <rect
        x={cx - g.halfLantern}
        y={g.lanternTop}
        width={g.halfLantern * 2}
        height={g.lanternBot - g.lanternTop}
        fill="#0f172a"
        stroke="#c89b4f"
        strokeWidth="1.9"
      />
      <rect
        x={cx - g.halfLantern + 2.5}
        y={g.lanternTop + 2.5}
        width={Math.max(6, g.halfLantern * 2 - 5)}
        height={Math.max(6, g.lanternBot - g.lanternTop - 5)}
        fill={`url(#lantern-${uid})`}
        opacity="0.88"
      />
      <line
        x1={cx - g.halfLantern * 0.34}
        y1={g.lanternTop}
        x2={cx - g.halfLantern * 0.34}
        y2={g.lanternBot}
        stroke="#c89b4f"
        strokeWidth="1.4"
      />
      <line
        x1={cx + g.halfLantern * 0.34}
        y1={g.lanternTop}
        x2={cx + g.halfLantern * 0.34}
        y2={g.lanternBot}
        stroke="#c89b4f"
        strokeWidth="1.4"
      />

      {/* Gallery walkway */}
      <rect
        x={cx - galleryHalfW}
        y={g.lanternBot}
        width={galleryHalfW * 2}
        height={g.galleryBot - g.lanternBot}
        rx="2"
        fill="#b48334"
        stroke="#271406"
        strokeWidth="1.4"
      />

      {/* Red & ivory striped lighthouse shaft */}
      <polygon
        points={`${shaftTopL},${g.shaftTop} ${shaftTopR},${g.shaftTop} ${shaftBotR},${g.shaftBot} ${shaftBotL},${g.shaftBot}`}
        fill={`url(#ivory-${uid})`}
        stroke="#1e293b"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <g clipPath={`url(#shaft-clip-${uid})`}>
        <rect
          x={g.towerLeft - 4}
          y={g.shaftTop}
          width={g.towerWidth + 8}
          height={g.shaftH * 0.21}
          fill={`url(#redstripe-${uid})`}
        />
        <rect
          x={g.towerLeft - 4}
          y={g.shaftTop + g.shaftH * 0.4}
          width={g.towerWidth + 8}
          height={g.shaftH * 0.2}
          fill={`url(#redstripe-${uid})`}
        />
        <rect
          x={g.towerLeft - 4}
          y={g.shaftTop + g.shaftH * 0.79}
          width={g.towerWidth + 8}
          height={g.shaftH * 0.22}
          fill={`url(#redstripe-${uid})`}
        />
      </g>

      {/* Small tower windows */}
      <rect
        x={cx - winW / 2}
        y={win1Y - winH / 2}
        width={winW}
        height={winH}
        rx={winW / 2}
        fill="#fde68a"
        stroke="#451a03"
        strokeWidth="1.3"
      />
      <rect
        x={cx - (winW * 1.1) / 2}
        y={win2Y - (winH * 1.05) / 2}
        width={winW * 1.1}
        height={winH * 1.05}
        rx={winW * 0.55}
        fill="#fde68a"
        stroke="#451a03"
        strokeWidth="1.3"
      />

      {/* Stone pier & dark cliff base */}
      <polygon
        points={`${pierTopL},${g.shaftBot} ${pierTopR},${g.shaftBot} ${pierBotR},${g.canvasH} 0,${g.canvasH}`}
        fill={`url(#stone-${uid})`}
        stroke="#0f172a"
        strokeWidth="1.8"
      />
      <rect
        x={Math.max(1, pierTopL + 2)}
        y={g.shaftBot - 3}
        width={Math.max(12, pierTopR - pierTopL - 4)}
        height={6.5}
        rx="2"
        fill="#94a3b8"
        stroke="#1e293b"
        strokeWidth="1.4"
      />

      {/* Bolted brass intake flanges on the left wall of the tower (landscape side-by-side) */}
      {isLandscapeSideBySide &&
        g.laneY.map((ly, idx) => {
          const wallL = g.wallLeftAtY[idx];
          const isLit = activeNozzles[idx];
          const isReady = laneRescuable[idx];
          return (
            <rect
              key={`intake-flange-${idx}`}
              x={wallL - 2.5}
              y={ly - g.conduitH / 2 - 2.2}
              width={5.5}
              height={g.conduitH + 4.4}
              rx="1.5"
              fill="#d4a359"
              stroke={isLit || isReady ? '#fef08a' : '#271406'}
              strokeWidth="1.2"
            />
          );
        })}

      {/* 3 Right-Facing Brass Emitter Nozzles physically welded flush to the lighthouse right wall */}
      {g.laneY.map((ly, idx) => {
        const lensShine = Math.max(0, Math.min(1, lensShineIntensities[idx] ?? 0));
        const isLit = activeNozzles[idx] || lensShine > 0.12;
        const isRescuable = laneRescuable[idx];
        const hasLight = !isSpinning && lanePowers[idx] > 0;
        const symbol = LANE_SYMBOLS[idx];
        const pulseNonce = highlightedLanePulses[idx] ?? 0;
        const isRimPulsing =
          pulseNonce > 0 &&
          (activeLanePulses ? Boolean(activeLanePulses[idx]) : true);

        const wallR = g.wallRightAtY[idx];
        const pipeStartX = wallR - g.emitterEmbed;
        const pipeHalfH = Math.max(4.5, g.nozzleHalfH * 0.44);
        const hornStartX = g.hornStartX;
        const tipX = g.emitterTipX;
        const hornHalfH = g.nozzleHalfH;
        const lensRx = Math.max(3.4, hornHalfH * 0.34);
        const lensRy = hornHalfH * 0.9;
        const badgeX = Math.max(
          wallR + badgeR * 0.3,
          Math.min(hornStartX + 1.5, tipX - 2 - lensRx - badgeR - 1.2),
        );

        return (
          <g
            key={symbol}
            data-testid={`lighthouse-lens-${idx}`}
            data-lane-symbol={symbol}
            data-rim-pulsing={isRimPulsing ? 'true' : 'false'}
            data-lens-shine={lensShine > 0.12 ? 'true' : 'false'}
            data-pulse-nonce={pulseNonce}>
            {/* Nozzle warm-gold flare glow (Phase 2 Shine flare or subtle rescue-ready halo) */}
            {(lensShine > 0.04 || isLit || isRescuable) && (
              <>
                {lensShine > 0.04 && (
                  <circle
                    cx={tipX - 1}
                    cy={ly}
                    r={hornHalfH * (1.25 + lensShine * 1.15)}
                    fill="#f59e0b"
                    opacity={lensShine * 0.34}
                  />
                )}
                <circle
                  cx={tipX - 1}
                  cy={ly}
                  r={
                    lensShine > 0.04
                      ? hornHalfH * (1.05 + lensShine * 0.55)
                      : isLit
                        ? hornHalfH * 1.35
                        : hornHalfH * 0.92
                  }
                  fill={lensShine > 0.04 || isLit ? '#fef08a' : '#f59e0b'}
                  opacity={
                    lensShine > 0.04
                      ? 0.28 + lensShine * 0.58
                      : isLit
                        ? 0.65
                        : 0.3
                  }
                />
              </>
            )}
            {/* Horizontal brass mounting barrel embedded flush into the tower wall */}
            <rect
              x={pipeStartX}
              y={ly - pipeHalfH}
              width={Math.max(8, hornStartX - pipeStartX + 3)}
              height={pipeHalfH * 2}
              rx="2"
              fill={`url(#brass-h-${uid})`}
              stroke={lensShine > 0.2 ? '#fde68a' : '#271406'}
              strokeWidth="1.3"
            />
            {/* Bolted brass mounting flange seated directly along the tower right wall */}
            <rect
              x={wallR - 2.5}
              y={ly - pipeHalfH - 2.6}
              width={5.5}
              height={(pipeHalfH + 2.6) * 2}
              rx="1.5"
              fill="#d4a359"
              stroke={lensShine > 0.25 ? '#fef08a' : '#271406'}
              strokeWidth="1.2"
            />
            {/* Flared brass emitter horn facing right */}
            <polygon
              points={`${hornStartX},${ly - pipeHalfH - 1.5} ${tipX - 2},${ly - hornHalfH} ${tipX - 2},${ly + hornHalfH} ${hornStartX},${ly + pipeHalfH + 1.5}`}
              fill={`url(#brass-h-${uid})`}
              stroke={
                lensShine > 0.15 || isLit || isRimPulsing ? '#fef08a' : '#451a03'
              }
              strokeWidth={lensShine > 0.35 ? '2.0' : '1.5'}
              strokeLinejoin="round"
            />
            {/* Optical lens bezel rim & warm-gold core */}
            <ellipse
              cx={tipX - 2}
              cy={ly}
              rx={lensRx}
              ry={lensRy}
              fill={
                lensShine > 0.35 || isLit
                  ? '#fffbeb'
                  : hasLight
                    ? '#fde047'
                    : '#334155'
              }
              stroke={
                lensShine > 0.15 || isLit || isRimPulsing ? '#fffbeb' : '#c99b43'
              }
              strokeWidth={
                lensShine > 0.35 ? '2.2' : isLit || isRimPulsing ? '1.8' : '1.4'
              }
            />
            {lensShine > 0.15 && (
              <ellipse
                cx={tipX - 2}
                cy={ly}
                rx={lensRx + 2.2 * lensShine}
                ry={lensRy + 2.6 * lensShine}
                fill="none"
                stroke="#fde047"
                strokeWidth={1.8 + lensShine * 1.4}
                opacity={lensShine * 0.85}
              />
            )}
            {/* Matching deep-navy & brass Roman numeral medallion (Ⅰ, Ⅱ, Ⅲ) beside lens */}
            <circle
              cx={badgeX}
              cy={ly}
              r={badgeR}
              fill={lensShine > 0.25 || isLit ? '#6b3e0a' : '#0b182c'}
              stroke={
                lensShine > 0.15 || isLit || isRimPulsing
                  ? '#fffbeb'
                  : isRescuable
                    ? '#e6be6a'
                    : '#c99b43'
              }
              strokeWidth={
                lensShine > 0.25 || isLit || isRimPulsing ? '1.8' : '1.35'
              }
            />
            <text
              x={badgeX}
              y={ly + 0.65}
              textAnchor="middle"
              dominantBaseline="middle"
              fontFamily="system-ui, -apple-system, sans-serif"
              fontSize={badgeFontSize}
              fontWeight="800"
              fill={
                lensShine > 0.15 || isLit || isRimPulsing
                  ? '#ffffff'
                  : '#faf3e0'
              }>
              {symbol}
            </text>
            {/* Synchronized one-shot bright golden-ivory rim pulse on reel adjustment */}
            {isRimPulsing && (
              <g
                key={`lens-pulse-${idx}-${pulseNonce}`}
                data-testid={`lighthouse-lens-pulse-${idx}`}
                className="animate-lens-rim-pulse">
                <ellipse
                  cx={tipX - 2}
                  cy={ly}
                  rx={lensRx + 3.6}
                  ry={lensRy + 3.8}
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="3.2"
                  opacity="0.62"
                />
                <ellipse
                  cx={tipX - 2}
                  cy={ly}
                  rx={lensRx + 0.9}
                  ry={lensRy + 1.0}
                  fill="none"
                  stroke="#fffbeb"
                  strokeWidth="2.4"
                />
                <circle
                  cx={badgeX}
                  cy={ly}
                  r={badgeR + 2.5}
                  fill="none"
                  stroke="#fde047"
                  strokeWidth="2.4"
                  opacity="0.58"
                />
                <circle
                  cx={badgeX}
                  cy={ly}
                  r={badgeR + 0.5}
                  fill="none"
                  stroke="#fffbeb"
                  strokeWidth="2.0"
                />
              </g>
            )}
          </g>
        );
      })}
    </svg>
  );
};

export interface PilotFlameSvgProps {
  isGlowing?: boolean;
  wickLevel?: number;
  compact?: boolean;
  lang?: Language;
}

/**
 * Editable SVG for the 3 Pilot Flames (種火) aligned with each row on the left edge of the reel panel.
 */
export const PilotFlameSvg: React.FC<PilotFlameSvgProps> = ({
  isGlowing = false,
  wickLevel = 1,
  compact = false,
  lang = 'en',
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const safeWick = Math.max(
    1,
    Math.min(MAX_WICK_LEVEL, Math.trunc(wickLevel) || 1),
  );
  const flameScale = 1 + (safeWick - 1) * 0.08;

  return (
    <svg
      viewBox="0 0 42 42"
      className={`${
        compact ? 'w-6 h-6 sm:w-8 sm:h-8' : 'w-7 h-7 sm:w-9 sm:h-9'
      } max-w-full max-h-full shrink-0 overflow-visible transition-transform duration-150 ${
        isGlowing ? 'scale-115' : ''
      }`}
      aria-label={`${UI_TEXT[lang].pilotFlameAria} ${safeWick}`}>
      <defs>
        <radialGradient id={`pilot-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity={isGlowing ? 0.95 : 0.65 + (safeWick - 1) * 0.08} />
          <stop offset="60%" stopColor="#f59e0b" stopOpacity={isGlowing ? 0.45 : 0.2 + (safeWick - 1) * 0.06} />
          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`pilot-brass-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#fde68a" />
          <stop offset="100%" stopColor="#92400e" />
        </linearGradient>
      </defs>

      <circle
        cx="21"
        cy="19"
        r={(isGlowing ? 21 : 16) + (safeWick - 1) * 1.5}
        fill={`url(#pilot-glow-${uid})`}
      />

      {/* Brass burner cup */}
      <path
        d="M 8 27 L 32 27 L 28 38 L 12 38 Z"
        fill={`url(#pilot-brass-${uid})`}
        stroke="#271406"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <rect x="30" y="18" width="10" height="6" rx="1.5" fill="#c89b4f" stroke="#271406" strokeWidth="1.2" />

      {/* Pilot flame scaled subtly with wickLevel */}
      <g transform={`translate(20, 27) scale(${flameScale}) translate(-20, -27)`}>
        <path
          d="M 20 6 C 24 12, 29 17, 29 22 C 29 27, 25 30, 20 30 C 15 30, 11 27, 11 22 C 11 17, 16 12, 20 6 Z"
          fill={safeWick >= 3 ? '#f97316' : '#f59e0b'}
          stroke="#fef3c7"
          strokeWidth="1.4"
        />
        <path
          d="M 20 13 C 23 17, 25 20, 25 23 C 25 26, 23 28, 20 28 C 17 28, 15 26, 15 23 C 15 20, 17 17, 20 13 Z"
          fill="#fef9c3"
        />
      </g>
      <text
        x="20"
        y="35"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="900"
        fill="#1e293b">
        {safeWick}
      </text>
    </svg>
  );
};

export interface OutputWindowSvgProps {
  laneIndex: 0 | 1 | 2;
  power: number;
  willRescue: boolean;
  isSpinning: boolean;
  isGlowing: boolean;
  shineIntensity?: number;
  pulseNonce?: number;
  isRimPulsing?: boolean;
  compact?: boolean;
  shortLandscape?: boolean;
  lang?: Language;
  onClick?: () => void;
}

/**
 * Refined deep-navy, thin brass-bordered Output Window (出力窓) on the right edge
 * of the Night Reel Panel with a crisp top-edge Roman numeral (Ⅰ/Ⅱ/Ⅲ), bold ivory
 * centered numeral (~22px at 390px mobile width), and synchronized one-shot rim pulse.
 */
export const OutputWindowSvg: React.FC<OutputWindowSvgProps> = ({
  laneIndex,
  power,
  willRescue,
  isSpinning,
  isGlowing,
  shineIntensity = 0,
  pulseNonce = 0,
  isRimPulsing = false,
  compact = false,
  shortLandscape = false,
  lang = 'en' as Language,
  onClick,
}) => {
  const symbol = LANE_SYMBOLS[laneIndex];
  const displayValue = isSpinning ? '?' : power;
  const isPulsingNow = isRimPulsing && pulseNonce > 0;
  const glowAmt = Math.max(0, Math.min(1, shineIntensity || (isGlowing ? 1 : 0)));
  const isWarmLit = glowAmt > 0.12;

  const valueSizeClass =
    !isSpinning && power >= 1000
      ? 'text-[13px] sm:text-[14px]'
      : !isSpinning && power >= 100
        ? compact
          ? 'text-[15px] sm:text-[17px]'
          : 'text-[17px] sm:text-[18px]'
        : compact
          ? 'text-[20px] min-[380px]:text-[22px] sm:text-[23px]'
          : 'text-[22px] sm:text-[24px]';

  const dynamicShineStyle: React.CSSProperties | undefined = isWarmLit
    ? {
        backgroundColor: `rgba(${Math.round(11 + 52 * glowAmt)}, ${Math.round(24 + 28 * glowAmt)}, ${Math.round(44 - 22 * glowAmt)}, 0.98)`,
        borderColor: glowAmt > 0.55 ? '#fffbeb' : '#fde047',
        boxShadow: `0 0 ${Math.round(8 + 14 * glowAmt)}px rgba(253, 224, 71, ${(0.35 + 0.55 * glowAmt).toFixed(2)}), inset 0 0 ${Math.round(8 + 8 * glowAmt)}px rgba(254, 240, 138, ${(0.18 + 0.32 * glowAmt).toFixed(2)})`,
        transform: `scale(${(1 + 0.055 * glowAmt).toFixed(3)})`,
      }
    : undefined;

  return (
    <div
      role={onClick ? 'button' : 'status'}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      data-testid={`output-window-${laneIndex}`}
      data-lane-symbol={symbol}
      data-rim-pulsing={isPulsingNow ? 'true' : 'false'}
      data-shine-active={isWarmLit ? 'true' : 'false'}
      data-pulse-nonce={pulseNonce}
      aria-label={formatOutputWindowAria(lang, symbol, displayValue)}
      style={dynamicShineStyle}
      className={`relative w-full ${onClick ? 'cursor-pointer active:scale-95' : ''} ${
        compact ? 'max-w-[52px]' : 'max-w-[54px]'
      } ${
        shortLandscape ? 'h-[42px] sm:h-[48px]' : 'h-[46px] sm:h-[52px]'
      } rounded-lg bg-[#0b182c] border flex items-center justify-center pt-[4px] select-none transition-transform duration-100 ${
        isWarmLit
          ? 'border-[#fef08a]'
          : willRescue && !isSpinning
            ? 'border-[#e6be6a] shadow-[inset_0_0_9px_rgba(245,158,11,0.22)]'
            : 'border-[#c99b43]/75'
      }`}>
      {/* Crisp top-edge Roman numeral matching its Lighthouse emitter lens (Ⅰ / Ⅱ / Ⅲ) */}
      <span
        aria-hidden="true"
        data-testid={`output-window-label-${laneIndex}`}
        className={`absolute -top-[7px] left-1/2 -translate-x-1/2 z-[2] px-1.5 py-[1px] rounded-full bg-[#0b182c] border text-[9px] sm:text-[10px] leading-none font-sans font-bold tracking-tight whitespace-nowrap transition-colors duration-100 ${
          isWarmLit || isPulsingNow
            ? 'border-[#fffbeb] text-[#fffbeb]'
            : willRescue && !isSpinning
              ? 'border-[#e6be6a] text-[#fef3c7]'
              : 'border-[#c99b43]/80 text-[#e8cf96]'
        }`}>
        {symbol}
      </span>

      {/* Centered bold ivory output value (~22px for 1-2 digits at 390px width) */}
      <span
        data-testid={`output-window-value-${laneIndex}`}
        className={`font-sans font-bold tabular-nums leading-none tracking-tight ${valueSizeClass} ${
          isWarmLit
            ? 'text-[#fffbeb]'
            : isSpinning
              ? 'text-[#faf3e0]/65'
              : 'text-[#faf3e0]'
        }`}>
        {displayValue}
      </span>

      {/* Synchronized one-shot golden-ivory rim pulse on reel adjustment */}
      {isPulsingNow && (
        <span
          key={`rim-pulse-${pulseNonce}`}
          data-testid={`output-rim-pulse-${laneIndex}`}
          aria-hidden="true"
          className="pointer-events-none absolute -inset-[1px] rounded-lg z-[3] animate-output-rim-pulse"
        />
      )}
    </div>
  );
};

export interface FogBoatMistOptions {
  cx: number;
  sailCenterY: number;
  hullBottomY: number;
  drawW: number;
  drawH: number;
  boatScale: number;
  timeSec: number;
  seedOffset: number;
  absorbedPreview: boolean;
  willRescue: boolean;
}

/**
 * Renders soft, gently drifting translucent silver-teal mist clouds behind and
 * around a Fog Boat's sail & rigging (strictly behind numeral tags).
 */
export function drawFogBoatMistBack(
  ctx: CanvasRenderingContext2D,
  opts: FogBoatMistOptions,
): void {
  const {
    cx,
    sailCenterY,
    hullBottomY,
    drawW,
    drawH,
    boatScale,
    timeSec,
    seedOffset,
    absorbedPreview,
    willRescue,
  } = opts;
  const fogRx = Math.max(8, drawW * 0.56);
  const fogRy = Math.max(6, drawH * 0.44);
  const pulse = 0.78 + 0.22 * Math.sin(timeSec * 2.4 + seedOffset);
  const driftA = Math.sin(timeSec * 1.15 + seedOffset) * 4.2 * boatScale;
  const driftB = Math.cos(timeSec * 0.9 + seedOffset * 1.7) * 5.0 * boatScale;

  ctx.save();
  // Broad silver-teal mist shroud behind sail & rigging
  const shroudY = (sailCenterY + hullBottomY) * 0.52;
  const shroudGrad = ctx.createRadialGradient(
    cx + driftA * 0.3,
    shroudY,
    Math.max(1, fogRx * 0.16),
    cx + driftA * 0.3,
    shroudY,
    fogRx,
  );
  if (willRescue) {
    shroudGrad.addColorStop(0, `rgba(254, 243, 199, ${0.28 * pulse})`);
    shroudGrad.addColorStop(0.55, `rgba(186, 230, 253, ${0.2 * pulse})`);
    shroudGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
  } else {
    shroudGrad.addColorStop(
      0,
      absorbedPreview
        ? `rgba(165, 243, 252, ${0.34 * pulse})`
        : `rgba(203, 224, 238, ${0.24 * pulse})`,
    );
    shroudGrad.addColorStop(
      0.62,
      absorbedPreview
        ? `rgba(103, 232, 249, ${0.24 * pulse})`
        : `rgba(148, 192, 212, ${0.18 * pulse})`,
    );
    shroudGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
  }
  ctx.fillStyle = shroudGrad;
  ctx.beginPath();
  ctx.ellipse(cx + driftA * 0.3, shroudY, fogRx, fogRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Soft drifting back mist puffs behind the sail wings
  const puffs: ReadonlyArray<readonly [number, number, number, number]> = [
    [-0.24 * drawW + driftA, -0.04 * drawH, 0.24 * drawW, 0.14 * drawH],
    [0.23 * drawW + driftB, -0.02 * drawH, 0.23 * drawW, 0.13 * drawH],
  ];
  for (const [ox, oy, rx, ry] of puffs) {
    const px = cx + ox;
    const py = sailCenterY + oy;
    const g = ctx.createRadialGradient(px, py, 1, px, py, Math.max(4, rx));
    g.addColorStop(
      0,
      absorbedPreview
        ? 'rgba(186, 230, 253, 0.32)'
        : 'rgba(207, 229, 242, 0.24)',
    );
    g.addColorStop(1, 'rgba(148, 184, 206, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(px, py, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Subtle swirling mist arc cue around the shroud
  const rot = timeSec * 0.85 + seedOffset * 0.4;
  ctx.strokeStyle = willRescue
    ? 'rgba(253, 224, 71, 0.72)'
    : absorbedPreview
      ? 'rgba(125, 211, 252, 0.78)'
      : 'rgba(203, 213, 225, 0.56)';
  ctx.lineWidth = 2.0 * boatScale;
  ctx.setLineDash([7 * boatScale, 5.5 * boatScale]);
  ctx.beginPath();
  ctx.ellipse(
    cx,
    shroudY,
    Math.max(0, fogRx * 0.88),
    Math.max(0, fogRy * 0.84),
    0,
    rot,
    rot + Math.PI * 1.55,
  );
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();
}

/**
 * Renders drifting silver-teal mist clouds/wisps curling in front of a Fog Boat's
 * lower hull & waterline (strictly below and behind the deep-navy numeral tags).
 */
export function drawFogBoatMistFront(
  ctx: CanvasRenderingContext2D,
  opts: FogBoatMistOptions,
): void {
  const {
    cx,
    hullBottomY,
    drawW,
    drawH,
    boatScale,
    timeSec,
    seedOffset,
    absorbedPreview,
    willRescue,
  } = opts;
  const swayA = Math.sin(timeSec * 1.45 + seedOffset) * 4.5 * boatScale;
  const swayB = Math.cos(timeSec * 1.2 + seedOffset * 1.3) * 3.8 * boatScale;
  const alphaMult = willRescue ? 0.45 : absorbedPreview ? 1.15 : 0.92;

  ctx.save();
  const lobes: ReadonlyArray<readonly [number, number, number, number, number]> =
    [
      [-0.23 * drawW + swayA, -0.02 * drawH, 0.24 * drawW, 0.1 * drawH, 0.38],
      [0.02 * drawW + swayB, -0.01 * drawH, 0.27 * drawW, 0.11 * drawH, 0.44],
      [0.24 * drawW - swayA * 0.7, -0.02 * drawH, 0.22 * drawW, 0.095 * drawH, 0.36],
    ];
  for (const [ox, oy, rx, ry, baseAlpha] of lobes) {
    const px = cx + ox;
    const py = hullBottomY + oy;
    const g = ctx.createRadialGradient(px, py, 1, px, py, Math.max(4, rx));
    const a = Math.min(0.68, baseAlpha * alphaMult);
    g.addColorStop(
      0,
      absorbedPreview
        ? `rgba(207, 250, 254, ${a.toFixed(2)})`
        : `rgba(224, 242, 254, ${a.toFixed(2)})`,
    );
    g.addColorStop(
      0.58,
      `rgba(148, 196, 218, ${(a * 0.56).toFixed(2)})`,
    );
    g.addColorStop(1, 'rgba(148, 184, 206, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(px, py, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Thin curling mist wisp strokes across the lower hull
  ctx.lineCap = 'round';
  ctx.strokeStyle = willRescue
    ? 'rgba(254, 240, 138, 0.45)'
    : absorbedPreview
      ? 'rgba(165, 243, 252, 0.78)'
      : 'rgba(224, 242, 254, 0.58)';
  ctx.lineWidth = Math.max(1.1, 1.5 * boatScale);
  ctx.beginPath();
  ctx.moveTo(cx - 0.32 * drawW + swayA * 0.5, hullBottomY - 0.03 * drawH);
  ctx.quadraticCurveTo(
    cx - 0.1 * drawW + swayB,
    hullBottomY - 0.09 * drawH,
    cx + 0.08 * drawW + swayA * 0.4,
    hullBottomY - 0.02 * drawH,
  );
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 0.04 * drawW + swayB * 0.5, hullBottomY - 0.01 * drawH);
  ctx.quadraticCurveTo(
    cx + 0.2 * drawW - swayA * 0.5,
    hullBottomY - 0.08 * drawH,
    cx + 0.34 * drawW + swayB * 0.3,
    hullBottomY - 0.03 * drawH,
  );
  ctx.stroke();
  ctx.restore();
}

/**
 * Renders the brief mist swirl & absorption puff when an insufficient Shine
 * beam is swallowed by a Fog Boat's shroud (instead of warm sail glow).
 */
export function drawFogAbsorptionPuff(
  ctx: CanvasRenderingContext2D,
  params: {
    cx: number;
    cy: number;
    drawW: number;
    drawH: number;
    boatScale: number;
    progress: number; // 0..1
  },
): void {
  const {cx, cy, drawW, drawH, boatScale, progress} = params;
  const t = Math.max(0, Math.min(1, progress));
  const env =
    t < 0.22
      ? t / 0.22
      : Math.max(0, 1 - Math.pow((t - 0.22) / 0.78, 1.25));
  if (env <= 0.01) return;

  ctx.save();
  // Expanding silver-cyan absorption cloud
  const puffRx = Math.max(6, drawW * (0.32 + 0.28 * t));
  const puffRy = Math.max(5, drawH * (0.26 + 0.22 * t));
  const mistGrad = ctx.createRadialGradient(
    cx,
    cy,
    2,
    cx,
    cy,
    Math.max(4, puffRx),
  );
  mistGrad.addColorStop(0, `rgba(224, 242, 254, ${(0.52 * env).toFixed(2)})`);
  mistGrad.addColorStop(0.55, `rgba(125, 211, 252, ${(0.34 * env).toFixed(2)})`);
  mistGrad.addColorStop(1, 'rgba(148, 163, 184, 0)');
  ctx.fillStyle = mistGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy, puffRx, puffRy, 0, 0, Math.PI * 2);
  ctx.fill();

  // Twin swirling mist curl arcs swallowing the incoming beam
  const rotBase = t * Math.PI * 1.4;
  ctx.strokeStyle = `rgba(186, 230, 253, ${(0.86 * env).toFixed(2)})`;
  ctx.lineWidth = Math.max(1.4, (2.4 - 0.8 * t) * boatScale);
  ctx.lineCap = 'round';
  for (let i = 0; i < 2; i++) {
    const a0 = rotBase + i * Math.PI;
    ctx.beginPath();
    ctx.ellipse(
      cx,
      cy,
      Math.max(4, puffRx * 0.76),
      Math.max(4, puffRy * 0.76),
      0,
      a0,
      a0 + Math.PI * 0.72,
    );
    ctx.stroke();
  }
  ctx.restore();
}
