// Two poses baked from the model below. Keep the motion path and hit-testing
// intact on phones and embedded browsers that cannot create a WebGL context.
export function spriteRenderer(canvas, caps, redraw) {
  const ctx = canvas.getContext('2d');
  const atlas = new Image();
  atlas.onload = redraw;
  atlas.src = new URL('./keycaps.webp', import.meta.url).href;
  return {
    resize(width, height) {
      canvas.width = width;
      canvas.height = height;
      ctx.setTransform(width / 1600, 0, 0, height / 1200, 0, 0);
    },
    update(index, x, y, size, pitch, yaw, roll, depth, t) {
      if (!index) ctx.clearRect(0, 0, 1600, 1200);
      if (!atlas.naturalWidth) return;
      const side = size * 1.6;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(-roll * t);
      // Blend the baked poses in both directions while the key turns.
      const fraction = Math.max(0, Math.min(1, (t - .33) / .3));
      const blend = fraction * fraction * (3 - 2 * fraction);
      if (blend < 1) {
        ctx.globalAlpha = 1 - blend;
        ctx.drawImage(atlas, index * 320, 0, 320, 320, -side / 2, -side / 2, side, side);
      }
      if (blend > 0) {
        ctx.globalAlpha = blend;
        ctx.drawImage(atlas, index * 320, 320, 320, 320, -side / 2, -side / 2, side, side);
      }
      ctx.restore();
    },
    render() {},
    dispose() { atlas.onload = null; },
  };
}
