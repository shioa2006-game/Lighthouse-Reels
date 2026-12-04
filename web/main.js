import config from '../project-files/playground_config.json';
import './style.css';

// Use the game's single-player SDK when running outside the Playground host.
window.__PLAYGROUND_PREVIEW__ = true;
window.playgroundConfig = config.values;
import('../project-files/index.tsx');
