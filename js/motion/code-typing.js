// Types out the Dart snippet in the hero, keeping its colors.
export function initCodeTyping() {
  const pre = document.querySelector('.code pre');
  pre.style.minHeight = `${pre.offsetHeight}px`; // stop the page jumping

  const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
  const parts = [];
  while (walker.nextNode()) {
    parts.push({ node: walker.currentNode, text: walker.currentNode.textContent });
  }
  parts.forEach((part) => { part.node.textContent = ''; });

  let index = 0;
  let count = 0;
  (function type() {
    if (index >= parts.length) return;
    const { node, text } = parts[index];
    count += 2;
    node.textContent = text.slice(0, count);
    if (count >= text.length) {
      index += 1;
      count = 0;
    }
    setTimeout(type, 18);
  })();
}
