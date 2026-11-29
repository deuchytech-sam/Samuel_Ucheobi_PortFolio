// Entry point: starts each feature.
import { initTheme } from './theme.js';
import { initClipboard } from './clipboard.js';
import { initScroll } from './scroll.js';
import { initMotion } from './motion/index.js';

initTheme();
initClipboard();
initMotion();
initScroll();
