/**
 * JavaScript only used to update sparkler position 😅
 */ const root = document.documentElement;
const update = e => {
  const { clientX: x, clientY: y } =
    e.touches && e.touches.length ? e.touches[0] : e;
  root.style.setProperty('--x', x);
  root.style.setProperty('--y', y);
};
update({
  x: innerWidth / 2,
  y: innerHeight / 2,
  changedTouches: [{ pageX: innerWidth / 2, pageY: innerHeight / 2 }]
});
window.addEventListener('mousemove', update);
window.addEventListener('touchmove', update);
window.addEventListener('mousedown', update);
window.addEventListener('touchstart', update);
