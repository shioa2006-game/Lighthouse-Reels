import bgDawnWorkshopUrl from './assets/images/bg_dawn_workshop.svg';
import bgNightSeaUrl from './assets/images/bg_night_sea.svg';
import boatConvoyUrl from './assets/images/boat_convoy.svg';
import boatFlagshipUrl from './assets/images/boat_flagship.svg';
import boatFogUrl from './assets/images/boat_fog.svg';
import boatMerchantUrl from './assets/images/boat_merchant.svg';
import boatOceanLinerUrl from './assets/images/boat_ocean_liner.svg';
import boatSmallUrl from './assets/images/boat_small.svg';
import boatTwinUrl from './assets/images/boat_twin.svg';
import harborGateUrl from './assets/images/harbor_gate.svg';
import reefRockUrl from './assets/images/reef_rock.svg';

/**
 * Bundled Vite asset URLs for all code-editable SVG assets.
 * Works identically in `vite dev` and `dist/` production builds.
 */
export const IMAGE_ASSETS_MANIFEST: Record<string, string> = {
  bg_night_sea: bgNightSeaUrl,
  bg_dawn_workshop: bgDawnWorkshopUrl,
  reef_rock: reefRockUrl,
  harbor_gate: harborGateUrl,
  boat_small: boatSmallUrl,
  boat_convoy: boatConvoyUrl,
  boat_merchant: boatMerchantUrl,
  boat_fog: boatFogUrl,
  boat_flagship: boatFlagshipUrl,
  boat_ocean_liner: boatOceanLinerUrl,
  boat_twin: boatTwinUrl,
};
