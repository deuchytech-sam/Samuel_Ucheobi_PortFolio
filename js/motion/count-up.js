// Counts a figure such as "1,000" or "20%" up from zero.
export function countUp(element, duration = 1600) {
  const final = element.textContent;
  const target = parseInt(final.replace(/,/g, ''), 10);
  const suffix = final.replace(/[\d,]/g, '');
  const startTime = performance.now();

  (function frame(now) {
    const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
    const value = Math.round(target * (1 - (1 - progress) ** 3));
    element.textContent = value.toLocaleString('en-US') + suffix;
    if (progress < 1) requestAnimationFrame(frame);
  })(startTime);
}
