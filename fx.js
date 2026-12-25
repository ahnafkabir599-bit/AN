// 3D and motion effects. Skipped when the device asks for reduced motion.
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const page = document.getElementById('app');
  // Flip the page in on every navigation
  addEventListener('hashchange', () => page.animate(
    [{opacity: 0, transform: 'perspective(900px) rotateX(8deg) translateY(24px)'}, {opacity: 1, transform: 'none'}],
    {duration: 450, easing: 'ease-out'}));
  // Product cards tilt toward the finger or mouse
  let tilted;
  const reset = () => { if (tilted) tilted.style.transform = ''; tilted = null; };
  document.addEventListener('pointermove', e => {
    const card = e.target.closest('.card');
    if (card !== tilted) reset();
    if (!card) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    card.style.transform = `perspective(500px) rotateX(${-y * 14}deg) rotateY(${x * 14}deg) scale(1.03)`;
    tilted = card;
  });
  ['pointerup', 'pointercancel'].forEach(n => document.addEventListener(n, reset));
  // The cart link jumps when a product is added
  document.addEventListener('click', e => {
    if (e.target.closest('[onclick^="add("]') && me()) document.querySelector('.bar [href="#cart"]').animate(
      [{transform: 'none'}, {transform: 'translateY(-12px) rotateY(360deg) scale(1.3)'}, {transform: 'none'}], 700);
  });
}
