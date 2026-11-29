// Starts the animations, unless the visitor has asked for reduced motion.
import { initRoles } from './roles.js';
import { initCodeTyping } from './code-typing.js';
import { initReveal } from './reveal.js';
import { initTilt } from './tilt.js';
import { initNetwork } from './network.js';

export function initMotion() {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  initRoles();
  initCodeTyping();
  initReveal();
  initTilt();
  initNetwork();
}
