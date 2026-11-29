// Scroll progress bar and highlighting of the current menu link.
export function initScroll() {
  const root = document.documentElement;
  const bar = document.getElementById('progress');
  const links = [...document.querySelectorAll('nav a')];

  function onScroll() {
    const max = root.scrollHeight - innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;

    let current = null;
    links.forEach((link) => {
      if (document.querySelector(link.hash).getBoundingClientRect().top < innerHeight * 0.4) current = link;
    });
    if (max - scrollY < 4) current = links[links.length - 1];
    links.forEach((link) => link.classList.toggle('on', link === current));
  }

  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}
