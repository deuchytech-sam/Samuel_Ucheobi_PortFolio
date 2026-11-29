// Slides elements in as they scroll into view.
import { countUp } from './count-up.js';

const TARGETS = '.stat, section.block h2, .intro, .project, .row, .card, .line';

export function initReveal() {
  const observer = new IntersectionObserver((entries) => {
    let order = 0;
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const element = entry.target;
      observer.unobserve(element);

      element.animate(
        [{ opacity: 0, translate: '0 44px' }, { opacity: 1, translate: '0 0' }],
        { duration: 750, delay: order++ * 110, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'backwards' },
      );

      if (element.matches('.stat')) countUp(element.querySelector('b'));
    });
  }, { threshold: 0.15 });

  document.querySelectorAll(TARGETS).forEach((element) => observer.observe(element));
}
