// Connected-dots background behind the hero. The dots also link to the pointer.
const LINK_DISTANCE = 120;

export function initNetwork() {
  const canvas = document.getElementById('net');
  const ctx = canvas.getContext('2d');
  const pointer = { x: -999, y: -999 };
  let width = 0;
  let height = 0;
  let dots = [];
  let visible = true;
  let frame;

  function resize() {
    const box = canvas.getBoundingClientRect();
    const scale = Math.min(devicePixelRatio || 1, 2);
    width = box.width;
    height = box.height;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    dots = Array.from({ length: Math.min(80, Math.round((width * height) / 11000)) }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
    }));
  }

  function connect(a, b) {
    const distance = Math.hypot(a.x - b.x, a.y - b.y);
    if (distance >= LINK_DISTANCE) return;
    ctx.strokeStyle = `rgba(111,214,200,${0.28 * (1 - distance / LINK_DISTANCE)})`;
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);
    dots.forEach((dot, i) => {
      dot.x += dot.vx;
      dot.y += dot.vy;
      if (dot.x < 0 || dot.x > width) dot.vx *= -1;
      if (dot.y < 0 || dot.y > height) dot.vy *= -1;

      ctx.fillStyle = i % 6 ? 'rgba(111,214,200,.75)' : 'rgba(230,191,69,.9)';
      ctx.beginPath();
      ctx.arc(dot.x, dot.y, 1.8, 0, Math.PI * 2);
      ctx.fill();

      for (let j = i + 1; j < dots.length; j += 1) connect(dot, dots[j]);
      connect(dot, pointer);
    });
    if (visible) frame = requestAnimationFrame(draw);
  }

  const stage = canvas.parentElement;
  stage.addEventListener('pointermove', (event) => {
    const box = canvas.getBoundingClientRect();
    pointer.x = event.clientX - box.left;
    pointer.y = event.clientY - box.top;
  });
  stage.addEventListener('pointerleave', () => { pointer.x = pointer.y = -999; });

  new ResizeObserver(resize).observe(canvas);
  resize();

  // Pause drawing while the hero is off screen.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    cancelAnimationFrame(frame);
    if (visible) draw();
  }).observe(canvas);
}
