import React, {useId} from 'react';
import {COLLECTOR_MULTIPLIER} from './constants';
import {OPTICAL_PARTS, OpticalPartId, clampEmberValue} from './gameLogic';
import {Language, formatPartDisplayName} from './i18n';

export interface OpticalPartIconProps {
  partId: OpticalPartId;
  emberValue?: number;
  boostFlash?: number; // 0..1 momentary wavefront boost brightness
  hideValueBadge?: boolean;
  effectiveRow?: 0 | 1 | 2;
  isFlipped?: boolean;
  interactiveMirror?: boolean;
  className?: string;
  size?: number | string;
  lang?: Language;
}

export function getOpticalPartValueBadge(
  partId: OpticalPartId,
  emberValue = 1,
): {text: string; color: string} | null {
  const safeEmberVal = clampEmberValue(emberValue);
  switch (partId) {
    case 'flame1':
      return {text: '+1', color: '#fef3c7'};
    case 'flame2':
      return {text: '+2', color: '#fef3c7'};
    case 'flame3':
      return {text: '+3', color: '#fef08a'};
    case 'ember':
      return {text: `+${safeEmberVal}`, color: '#ffe4e6'};
    case 'lens2':
      return {text: '×2', color: '#e0f2fe'};
    case 'lens3':
      return {text: '×3', color: '#e0f2fe'};
    case 'lens4':
      return {text: '×4', color: '#e0f2fe'};
    case 'collector':
      return {text: `×${COLLECTOR_MULTIPLIER}`, color: '#fef08a'};
    default:
      return null;
  }
}

const VALUE_BADGE_FONT =
  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

/**
 * Single source of truth for all optical part graphics across:
 * 1. Main Night Phase reels
 * 2. Dawn / Retry Workshop reels & shop cards
 * 3. Cargo delivery offers
 */
export const OpticalPartIcon: React.FC<OpticalPartIconProps> = ({
  partId,
  emberValue = 1,
  boostFlash = 0,
  hideValueBadge = false,
  effectiveRow,
  isFlipped = false,
  interactiveMirror = false,
  className = '',
  size = '100%',
  lang = 'en' as Language,
}) => {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const safeEmberVal = clampEmberValue(emberValue);
  const part = OPTICAL_PARTS[partId];
  const isMirror = partId === 'mirrorUp' || partId === 'mirrorDown';
  const effectiveMirrorType: 'mirrorUp' | 'mirrorDown' | null = isMirror
    ? isFlipped
      ? partId === 'mirrorUp'
        ? 'mirrorDown'
        : 'mirrorUp'
      : partId
    : null;
  const mirrorOrientation: 'up' | 'down' | 'straight' | null =
    effectiveMirrorType === null
      ? null
      : effectiveRow === undefined
        ? effectiveMirrorType === 'mirrorUp'
          ? 'up'
          : 'down'
        : effectiveMirrorType === 'mirrorUp'
          ? effectiveRow === 0
            ? 'straight'
            : 'up'
          : effectiveRow === 2
            ? 'straight'
            : 'down';
  const basePartName = formatPartDisplayName(lang, partId, safeEmberVal);
  const partName =
    isMirror && isFlipped
      ? `${basePartName} (${lang === 'ja' ? '反転中' : 'Flipped'})`
      : basePartName;
  const flash = Math.max(0, Math.min(1, boostFlash));

  const valueBadge = getOpticalPartValueBadge(partId, safeEmberVal);
  const valueText = hideValueBadge ? null : (valueBadge?.text ?? null);
  const valueColor = valueBadge?.color ?? '#f8fafc';

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      data-boost-flash={flash > 0.05 ? 'true' : undefined}
      data-mirror-orientation={mirrorOrientation ?? undefined}
      data-mirror-flipped={isMirror ? (isFlipped ? 'true' : 'false') : undefined}
      style={
        flash > 0.02
          ? {
              filter: `brightness(${(1 + 0.52 * flash).toFixed(2)}) drop-shadow(0 0 ${(6 * flash).toFixed(1)}px rgba(254, 240, 138, ${(0.88 * flash).toFixed(2)}))`,
            }
          : undefined
      }
      className={`block select-none pointer-events-none ${className}`}
      role="img"
      aria-label={partName}>
      <defs>
        {/* Concentrated center glow (never fills the whole cell) */}
        <radialGradient id={`glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={part.glowColor} stopOpacity="0.82" />
          <stop offset="55%" stopColor={part.glowColor} stopOpacity="0.28" />
          <stop offset="100%" stopColor={part.glowColor} stopOpacity="0" />
        </radialGradient>

        <radialGradient id={`flame-core-${uid}`} cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#fbbf24" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#ea580c" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`flame1-${uid}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#ea580c" />
          <stop offset="52%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        <linearGradient id={`flame2-${uid}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#dc2626" />
          <stop offset="48%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fde047" />
        </linearGradient>

        <linearGradient id={`flame3-${uid}`} x1="50%" y1="100%" x2="50%" y2="0%">
          <stop offset="0%" stopColor="#9f1239" />
          <stop offset="42%" stopColor="#ef4444" />
          <stop offset="78%" stopColor="#f97316" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>

        <radialGradient id={`ember-core-${uid}`} cx="50%" cy="58%" r="50%">
          <stop offset="0%" stopColor="#fff1f2" />
          <stop offset="42%" stopColor="#fb7185" />
          <stop offset="78%" stopColor="#e11d48" />
          <stop offset="100%" stopColor="#881337" stopOpacity="0" />
        </radialGradient>

        {/* Pale sky-blue glow concentrated in the center of the convex lens */}
        <radialGradient id={`lens-sky-glow-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
          <stop offset="45%" stopColor="#bae6fd" stopOpacity="0.72" />
          <stop offset="80%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`lens2-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.88" />
          <stop offset="50%" stopColor="#7dd3fc" stopOpacity="0.44" />
          <stop offset="100%" stopColor="#0284c7" stopOpacity="0.78" />
        </linearGradient>

        <linearGradient id={`lens3-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
          <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.82" />
        </linearGradient>

        <linearGradient id={`lens4-${uid}`} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#f0f9ff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#38bdf8" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.86" />
        </linearGradient>

        <linearGradient id={`prism-${uid}`} x1="20%" y1="10%" x2="80%" y2="90%">
          <stop offset="0%" stopColor="#ecfeff" stopOpacity="0.85" />
          <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0891b2" stopOpacity="0.74" />
        </linearGradient>

        <linearGradient
          id={`mirror-face-${uid}`}
          x1="0%"
          y1="0%"
          x2="100%"
          y2="100%">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="50%" stopColor="#bae6fd" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>

        <radialGradient id={`collector-core-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fffbeb" stopOpacity="1" />
          <stop offset="40%" stopColor="#fde047" stopOpacity="0.88" />
          <stop offset="75%" stopColor="#d97706" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#92400e" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`collector-brass-${uid}`} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="50%" stopColor="#d97706" />
          <stop offset="100%" stopColor="#78350f" />
        </linearGradient>
      </defs>

      {partId === 'glass' && (
        <g opacity="0.42">
          {/* Restrained thin glass frame outline that reads cleanly on deep navy */}
          <line
            x1="14"
            y1="50"
            x2="86"
            y2="50"
            stroke="#93c5fd"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeDasharray="3 3"
            strokeOpacity="0.5"
          />
          <rect
            x="36"
            y="20"
            width="28"
            height="60"
            rx="4"
            fill="#bae6fd"
            fillOpacity="0.04"
            stroke="#8cb4dc"
            strokeWidth="1.5"
            strokeOpacity="0.52"
          />
          <line
            x1="42"
            y1="28"
            x2="52"
            y2="38"
            stroke="#e0f2fe"
            strokeWidth="1.3"
            strokeLinecap="round"
            strokeOpacity="0.42"
          />
          <line
            x1="48"
            y1="62"
            x2="58"
            y2="72"
            stroke="#e0f2fe"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeOpacity="0.32"
          />
        </g>
      )}

      {partId === 'flame1' && (
        <g>
          {/* Warm glowing core concentrated at flame center */}
          <circle cx="48" cy="54" r="28" fill={`url(#flame-core-${uid})`} />
          <path
            d="M49 12 C54 25, 69 35, 69 55 C69 71, 59 83, 47 83 C33 83, 24 71, 24 55 C24 41, 33 32, 38 24 C37 30, 41 35, 44 35 C44 26, 46 19, 49 12 Z"
            fill={`url(#flame1-${uid})`}
            stroke="#fef3c7"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path
            d="M47 36 C53 44, 58 50, 58 59 C58 67, 53 74, 47 74 C41 74, 36 67, 36 59 C36 51, 41 44, 47 36 Z"
            fill="#fef9c3"
            fillOpacity="0.94"
          />
        </g>
      )}

      {partId === 'flame2' && (
        <g>
          <circle cx="47" cy="54" r="30" fill={`url(#flame-core-${uid})`} />
          <path
            d="M40 10 C45 21, 51 25, 55 16 C63 26, 73 37, 73 55 C73 72, 61 84, 47 84 C32 84, 21 72, 21 55 C21 41, 29 31, 32 22 C35 28, 37 29, 39 29 C38 21, 39 15, 40 10 Z"
            fill={`url(#flame2-${uid})`}
            stroke="#ffe4e6"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <path
            d="M47 33 C55 43, 62 50, 62 59 C62 68, 55 75, 47 75 C39 75, 33 68, 33 59 C33 50, 40 42, 47 33 Z"
            fill="#fef08a"
            fillOpacity="0.96"
          />
        </g>
      )}

      {partId === 'flame3' && (
        <g>
          <circle cx="47" cy="54" r="32" fill={`url(#flame-core-${uid})`} />
          <path
            d="M47 8 C52 18, 55 24, 59 13 C66 24, 75 37, 75 55 C75 73, 62 85, 47 85 C31 85, 19 73, 19 55 C19 39, 27 29, 30 18 C33 25, 36 28, 39 26 C39 18, 42 13, 47 8 Z"
            fill={`url(#flame3-${uid})`}
            stroke="#fef08a"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <path
            d="M47 28 C56 40, 63 48, 63 59 C63 69, 55 76, 47 76 C38 76, 31 69, 31 59 C31 49, 39 40, 47 28 Z"
            fill="#fef9c3"
            fillOpacity="0.96"
          />
          <circle cx="47" cy="59" r="6" fill="#ffffff" fillOpacity="0.95" />
        </g>
      )}

      {partId === 'ember' && (
        <g>
          {/* Glowing crimson-red core centered on charcoal bed */}
          <circle cx="47" cy="58" r="29" fill={`url(#ember-core-${uid})`} />
          <polygon
            points="16,72 24,54 39,52 46,67 37,80 21,80"
            fill="#1f0d12"
            stroke="#f43f5e"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <polygon
            points="41,68 51,49 69,53 74,70 62,80 44,79"
            fill="#240e14"
            stroke="#fb7185"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <polygon
            points="30,58 41,44 56,48 55,65 39,68"
            fill="#2e1018"
            stroke="#fda4af"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          <path
            d="M24 70 L38 64 L46 72 L60 63 L69 70"
            fill="none"
            stroke="#ffe4e6"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M35 58 L44 62 L52 54"
            fill="none"
            stroke="#fda4af"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Rising sparks */}
          <polygon
            points="31,22 35,29 31,36 27,29"
            fill="#fda4af"
            stroke="#fff1f2"
            strokeWidth="1.2"
          />
          <polygon
            points="48,10 53,18 48,26 43,18"
            fill="#fef08a"
            stroke="#ffffff"
            strokeWidth="1.3"
          />
          <polygon
            points="66,23 70,30 66,37 62,30"
            fill="#fb7185"
            stroke="#ffe4e6"
            strokeWidth="1.2"
          />
          <circle cx="24" cy="39" r="3" fill="#fecdd3" />
          <circle cx="57" cy="35" r="3.2" fill="#fef08a" />
          <circle cx="41" cy="34" r="2.4" fill="#ffffff" />
        </g>
      )}

      {partId === 'lens2' && (
        <g>
          {/* Optical rays */}
          <g stroke="#bae6fd" strokeWidth="2.8" strokeLinecap="round" opacity="0.78">
            <line x1="8" y1="29" x2="34" y2="29" />
            <line x1="8" y1="49" x2="30" y2="49" />
            <line x1="8" y1="69" x2="34" y2="69" />
            <line x1="60" y1="29" x2="88" y2="49" />
            <line x1="64" y1="49" x2="88" y2="49" />
            <line x1="60" y1="69" x2="88" y2="49" />
          </g>
          <circle cx="87" cy="49" r="3.5" fill="#e0f2fe" />
          {/* Convex glass lens */}
          <path
            d="M47 12 C69 28, 69 70, 47 86 C25 70, 25 28, 47 12 Z"
            fill={`url(#lens2-${uid})`}
            stroke="#bae6fd"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          {/* Concentrated pale sky-blue glow at center of convex lens */}
          <circle cx="47" cy="49" r="21" fill={`url(#lens-sky-glow-${uid})`} />
          <path
            d="M39 23 C33 38, 33 60, 39 75"
            fill="none"
            stroke="#f0f9ff"
            strokeWidth="2"
            strokeLinecap="round"
            strokeOpacity="0.78"
          />
        </g>
      )}

      {partId === 'lens3' && (
        <g>
          <g stroke="#bae6fd" strokeWidth="3.1" strokeLinecap="round" opacity="0.82">
            <line x1="7" y1="25" x2="33" y2="28" />
            <line x1="7" y1="49" x2="28" y2="49" />
            <line x1="7" y1="73" x2="33" y2="70" />
            <line x1="61" y1="28" x2="89" y2="49" />
            <line x1="66" y1="49" x2="89" y2="49" />
            <line x1="61" y1="70" x2="89" y2="49" />
          </g>
          <circle cx="88" cy="49" r="4" fill="#e0f2fe" />
          <path
            d="M47 10 C71 27, 71 71, 47 88 C23 71, 23 27, 47 10 Z"
            fill={`url(#lens3-${uid})`}
            stroke="#93c5fd"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="49" r="23" fill={`url(#lens-sky-glow-${uid})`} />
          <path
            d="M47 19 C60 33, 60 65, 47 79 C34 65, 34 33, 47 19 Z"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="1.8"
            strokeOpacity="0.72"
          />
        </g>
      )}

      {partId === 'lens4' && (
        <g>
          <g stroke="#bae6fd" strokeWidth="3.4" strokeLinecap="round" opacity="0.88">
            <line x1="6" y1="21" x2="32" y2="27" />
            <line x1="6" y1="49" x2="26" y2="49" />
            <line x1="6" y1="77" x2="32" y2="71" />
            <line x1="62" y1="27" x2="90" y2="49" />
            <line x1="67" y1="49" x2="90" y2="49" />
            <line x1="62" y1="71" x2="90" y2="49" />
          </g>
          <circle cx="89" cy="49" r="4.2" fill="#f0f9ff" />
          <path
            d="M47 8 C73 26, 73 72, 47 90 C21 72, 21 26, 47 8 Z"
            fill={`url(#lens4-${uid})`}
            stroke="#bae6fd"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="47" cy="49" r="24" fill={`url(#lens-sky-glow-${uid})`} />
          <path
            d="M47 17 C62 32, 62 66, 47 81 C32 66, 32 32, 47 17 Z"
            fill="none"
            stroke="#f0f9ff"
            strokeWidth="2"
            strokeOpacity="0.82"
          />
          <circle cx="47" cy="49" r="4.5" fill="#ffffff" fillOpacity="0.9" />
        </g>
      )}

      {isMirror && mirrorOrientation === 'up' && (
        <g data-mirror-plate="slash-up">
          <circle cx="48" cy="48" r="24" fill={`url(#glow-${uid})`} />
          {/* Brass mirror backing & reflective plate angled ／ (bottom-left to top-right) */}
          <polygon
            points="21,81 79,23 86,30 28,88"
            fill="#854d0e"
            stroke="#d97706"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line
            x1="21"
            y1="81"
            x2="79"
            y2="23"
            stroke={`url(#mirror-face-${uid})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Crisp directional reflection arrow pointing UP */}
          <path
            d="M8 50 L49 50 L49 27"
            fill="none"
            stroke="#08101c"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 50 L49 50 L49 27"
            fill="none"
            stroke="#fde047"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points="49,8 31,32 67,32"
            fill="#fef08a"
            stroke="#08101c"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="50" r="4.2" fill="#ffffff" />
        </g>
      )}

      {isMirror && mirrorOrientation === 'down' && (
        <g data-mirror-plate="backslash-down">
          <circle cx="48" cy="52" r="24" fill={`url(#glow-${uid})`} />
          {/* Brass mirror backing & reflective plate angled ＼ (top-left to bottom-right) */}
          <polygon
            points="21,19 79,77 86,70 28,12"
            fill="#854d0e"
            stroke="#d97706"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <line
            x1="21"
            y1="19"
            x2="79"
            y2="77"
            stroke={`url(#mirror-face-${uid})`}
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Crisp directional reflection arrow pointing DOWN */}
          <path
            d="M8 50 L49 50 L49 73"
            fill="none"
            stroke="#08101c"
            strokeWidth="11"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8 50 L49 50 L49 73"
            fill="none"
            stroke="#fde047"
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <polygon
            points="49,92 31,68 67,68"
            fill="#fef08a"
            stroke="#08101c"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="50" r="4.2" fill="#ffffff" />
        </g>
      )}

      {isMirror && mirrorOrientation === 'straight' && (
        <g data-mirror-plate="horizontal-straight">
          <circle cx="50" cy="50" r="24" fill={`url(#glow-${uid})`} />
          {/* Horizontal reflective mirror plate ─ aligned to the blocking edge (top for row 0, bottom for row 2) */}
          {effectiveMirrorType === 'mirrorUp' ? (
            <>
              <rect
                x="14"
                y="16"
                width="72"
                height="9"
                rx="3"
                fill="#854d0e"
                stroke="#d97706"
                strokeWidth="1.6"
              />
              <line
                x1="15"
                y1="26"
                x2="85"
                y2="26"
                stroke={`url(#mirror-face-${uid})`}
                strokeWidth="5.8"
                strokeLinecap="round"
              />
            </>
          ) : (
            <>
              <rect
                x="14"
                y="75"
                width="72"
                height="9"
                rx="3"
                fill="#854d0e"
                stroke="#d97706"
                strokeWidth="1.6"
              />
              <line
                x1="15"
                y1="74"
                x2="85"
                y2="74"
                stroke={`url(#mirror-face-${uid})`}
                strokeWidth="5.8"
                strokeLinecap="round"
              />
            </>
          )}
          {/* Straight pass-through light cue */}
          <path
            d="M8 50 L72 50"
            fill="none"
            stroke="#08101c"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <path
            d="M8 50 L72 50"
            fill="none"
            stroke="#fde047"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <polygon
            points="92,50 67,34 67,66"
            fill="#fef08a"
            stroke="#08101c"
            strokeWidth="2.6"
            strokeLinejoin="round"
          />
          <circle cx="49" cy="50" r="4" fill="#ffffff" />
        </g>
      )}

      {/* Subtle tap-to-flip cue on unflipped interactive Night mirrors */}
      {isMirror && interactiveMirror && !isFlipped && (
        <g opacity="0.62" data-mirror-tap-cue="true">
          <circle
            cx="84"
            cy="16"
            r="11"
            fill="#071525"
            fillOpacity="0.82"
            stroke="#94a3b8"
            strokeWidth="1.6"
          />
          <path
            d="M81.8 20.6 A5 5 0 1 1 88.7 14.3"
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <polygon points="89.8,17.2 85.8,15.2 89.6,12.2" fill="#e2e8f0" />
        </g>
      )}

      {/* Crisp small rotate/flip badge (↻) when mirror is temporarily flipped */}
      {isMirror && isFlipped && (
        <g data-mirror-flip-badge="true">
          <circle
            cx="82"
            cy="18"
            r="15"
            fill="#071728"
            fillOpacity="0.96"
            stroke="#67e8f9"
            strokeWidth="2.8"
          />
          <path
            d="M79.3 23.9 A6.5 6.5 0 1 1 88.1 15.8"
            fill="none"
            stroke="#fde047"
            strokeWidth="2.8"
            strokeLinecap="round"
          />
          <polygon
            points="89.6,19.4 84.4,16.8 89.4,12.6"
            fill="#fde047"
          />
        </g>
      )}

      {partId === 'prism' && (
        <g>
          <circle cx="45" cy="52" r="26" fill={`url(#glow-${uid})`} />
          <line
            x1="6"
            y1="52"
            x2="30"
            y2="52"
            stroke="#fef08a"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <g stroke="#cffafe" strokeWidth="2.5" strokeLinecap="round" opacity="0.82">
            <line x1="30" y1="52" x2="58" y2="43" />
            <line x1="30" y1="52" x2="62" y2="53" />
            <line x1="30" y1="52" x2="66" y2="65" />
          </g>
          <line
            x1="58"
            y1="43"
            x2="86"
            y2="22"
            stroke="#fde047"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <polygon points="94,16 79,18 87,29" fill="#fde047" />

          <line
            x1="62"
            y1="53"
            x2="87"
            y2="53"
            stroke="#67e8f9"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <polygon points="95,53 83,46 83,60" fill="#67e8f9" />

          <line
            x1="66"
            y1="65"
            x2="86"
            y2="82"
            stroke="#a5f3fc"
            strokeWidth="4.6"
            strokeLinecap="round"
          />
          <polygon points="94,88 80,85 88,74" fill="#a5f3fc" />

          <polygon
            points="44,14 71,82 17,82"
            fill={`url(#prism-${uid})`}
            stroke="#a5f3fc"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <line
            x1="44"
            y1="21"
            x2="25"
            y2="75"
            stroke="#ecfeff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.65"
          />
        </g>
      )}

      {partId === 'collector' && (
        <g>
          {/* Warm amber focal glow in center */}
          <circle cx="46" cy="50" r="30" fill={`url(#collector-core-${uid})`} />

          {/* Upper & lower parabolic brass collector dishes focusing inward */}
          <path
            d="M 21 20 Q 46 33 71 20"
            fill="none"
            stroke={`url(#collector-brass-${uid})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M 21 80 Q 46 67 71 80"
            fill="none"
            stroke={`url(#collector-brass-${uid})`}
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Top inward converging light arrow pointing down into central core */}
          <line
            x1="46"
            y1="6"
            x2="46"
            y2="30"
            stroke="#fef08a"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <polygon
            points="46,38 35,24 57,24"
            fill="#fef08a"
            stroke="#08101c"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Bottom inward converging light arrow pointing up into central core */}
          <line
            x1="46"
            y1="94"
            x2="46"
            y2="70"
            stroke="#fef08a"
            strokeWidth="5.2"
            strokeLinecap="round"
          />
          <polygon
            points="46,62 35,76 57,76"
            fill="#fef08a"
            stroke="#08101c"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Left intake ray & bright right-facing focused output beam */}
          <line
            x1="8"
            y1="50"
            x2="34"
            y2="50"
            stroke="#fde68a"
            strokeWidth="4.4"
            strokeLinecap="round"
            opacity="0.78"
          />
          <line
            x1="54"
            y1="50"
            x2="86"
            y2="50"
            stroke="#fef08a"
            strokeWidth="6.4"
            strokeLinecap="round"
          />
          <polygon
            points="95,50 81,41 81,59"
            fill="#fffbeb"
            stroke="#08101c"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          {/* Central brass-ringed amber crystal condenser */}
          <polygon
            points="46,35 61,50 46,65 31,50"
            fill="#f59e0b"
            stroke="#fef3c7"
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          <circle cx="46" cy="50" r="6.5" fill="#fffbeb" />
        </g>
      )}

      {/* Single crisp dark pill badge in bottom-right with bright bold sans-serif tabular numerals */}
      {valueText !== null && (() => {
        const isWideBadge = valueText.length >= 4;
        const rectX = isWideBadge ? 44 : 51;
        const rectW = isWideBadge ? 53 : 46;
        const textX = rectX + rectW / 2;
        const badgeCenterY = 79.5;
        const badgeScale = flash > 0.02 ? 1 + 0.1 * flash : 1;
        return (
          <g
            transform={
              badgeScale !== 1
                ? `translate(${textX}, ${badgeCenterY}) scale(${badgeScale.toFixed(3)}) translate(${-textX}, ${-badgeCenterY})`
                : undefined
            }>
            {flash > 0.05 && (
              <rect
                x={rectX - 2.5}
                y="59.5"
                width={rectW + 5}
                height="40"
                rx="11"
                fill="#fde047"
                fillOpacity={0.34 * flash}
              />
            )}
            <rect
              x={rectX}
              y="62"
              width={rectW}
              height="35"
              rx="9"
              fill={flash > 0.15 ? '#2c1e09' : '#08101c'}
              fillOpacity={flash > 0.15 ? 0.98 : 0.92}
              stroke={flash > 0.08 ? '#fef08a' : '#ffffff'}
              strokeOpacity={flash > 0.08 ? Math.min(1, 0.5 + 0.5 * flash) : 0.18}
              strokeWidth={flash > 0.08 ? 2.8 + flash * 1.4 : 2.4}
            />
            <text
              x={textX}
              y="80"
              textAnchor="middle"
              dominantBaseline="central"
              fontFamily={VALUE_BADGE_FONT}
              fontSize={isWideBadge ? '19' : '24'}
              fontWeight={flash > 0.15 ? '900' : '700'}
              fill={flash > 0.15 ? '#ffffff' : valueColor}
              style={{fontVariantNumeric: 'tabular-nums'}}>
              {valueText}
            </text>
          </g>
        );
      })()}
    </svg>
  );
};

export interface SeagullSvgProps {
  className?: string;
  size?: number | string;
  label?: string;
}

/**
 * Editable small SVG Seagull perched on a reel slot (`hasSeagull === true`).
 */
export const SeagullSvg: React.FC<SeagullSvgProps> = ({
  className = '',
  size = '100%',
  label = 'Seagull',
}) => {
  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={`block select-none pointer-events-none ${className}`}
      role="img"
      aria-label={label}>
      <ellipse cx="50" cy="83" rx="22" ry="6" fill="rgba(2, 6, 23, 0.55)" />
      <path
        d="M44 68 L41 81 M37 82 L45 82 M56 68 L58 81 M54 82 L62 82"
        stroke="#f59e0b"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M20 55 C24 44, 42 40, 58 43 C70 46, 76 55, 74 63 C71 71, 56 74, 40 72 C27 70, 17 63, 20 55 Z"
        fill="#f8fafc"
        stroke="#0f172a"
        strokeWidth="3.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 58 C24 47, 46 46, 61 54 C52 64, 32 66, 14 58 Z"
        fill="#94a3b8"
        stroke="#0f172a"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <path
        d="M14 58 C19 55, 25 56, 29 61 C22 62, 17 61, 14 58 Z"
        fill="#1e293b"
      />
      <circle
        cx="65"
        cy="34"
        r="14"
        fill="#ffffff"
        stroke="#0f172a"
        strokeWidth="3.2"
      />
      <polygon
        points="76,31 95,37 76,41"
        fill="#fbbf24"
        stroke="#0f172a"
        strokeWidth="2.8"
        strokeLinejoin="round"
      />
      <circle cx="88" cy="37" r="2.2" fill="#ef4444" />
      <circle cx="69" cy="31" r="2.8" fill="#0f172a" />
      <circle cx="69.8" cy="30.2" r="0.9" fill="#ffffff" />
    </svg>
  );
};

export default OpticalPartIcon;
