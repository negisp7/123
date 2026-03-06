
  // Outer glow (large, soft)
  const outerGlow = ctx.createRadialGradient(x, y, 0, x, y, radius * 5);
  outerGlow.addColorStop(0, `rgba(255, 100, 20, ${0.25 * intensity})`);
  outerGlow.addColorStop(0.4, `rgba(255, 60, 10, ${0.12 * intensity})`);
  outerGlow.addColorStop(1, 'rgba(255, 40, 0, 0)');
  ctx.fillStyle = outerGlow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 5, 0, Math.PI * 2);
  ctx.fill();

  // Middle glow
  const midGlow = ctx.createRadialGradient(x, y, 0, x, y, radius * 2.5);
  midGlow.addColorStop(0, `rgba(255, 140, 30, ${0.6 * intensity})`);
  midGlow.addColorStop(0.5, `rgba(255, 80, 10, ${0.3 * intensity})`);
  midGlow.addColorStop(1, 'rgba(200, 50, 0, 0)');
  ctx.fillStyle = midGlow;
  ctx.beginPath();
  ctx.arc(x, y, radius * 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Core ember
  const coreGrad = ctx.createRadialGradient(x, y - 1, 0, x, y, radius);
  coreGrad.addColorStop(0, `rgba(255, 240, 180, ${intensity})`);
  coreGrad.addColorStop(0.3, `rgba(255, 160, 40, ${0.95 * intensity})`);
  coreGrad.addColorStop(0.7, `rgba(220, 80, 10, ${0.85 * intensity})`);
  coreGrad.addColorStop(1, `rgba(180, 40, 0, ${0.6 * intensity})`);
  ctx.fillStyle = coreGrad;
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, Math.PI * 2);
  ctx.fill();

  // Bright hot center spot
  const hotSpot = ctx.createRadialGradient(x, y - 0.5, 0, x, y, radius * 0.5);
  hotSpot.addColorStop(0, `rgba(255, 255, 220, ${intensity})`);
  hotSpot.addColorStop(1, 'rgba(255, 200, 100, 0)');
  ctx.fillStyle = hotSpot;
  ctx.beginPath();
  ctx.arc(x, y, radius * 0.5, 0, Math.PI * 2);
  ctx.fill();
}

function drawSmokeParticles(
  ctx: CanvasRenderingContext2D,
  particles: SmokeParticle[],
  _emberX: number,
  _emberY: number
): void {
  for (const p of particles) {
    if (p.opacity <= 0) continue;

    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
    grad.addColorStop(0, `rgba(220, 215, 210, ${p.opacity})`);
    grad.addColorStop(0.6, `rgba(200, 195, 190, ${p.opacity * 0.5})`);
    grad.addColorStop(1, 'rgba(180, 175, 170, 0)');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

/**
 * Draw the background scene (subtle ambient glow)
 */
export function renderBackground(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  emberY: number,
  emberX: number,
  progress: number,
  isLit: boolean,
  emberIntensity: number
): void {
  // Clear with near-black
  ctx.fillStyle = '#0a0a0a';
  ctx.fillRect(0, 0, width, height);

  // Ambient ember glow on background
  if (isLit && progress < 1) {
    const ambientGlow = ctx.createRadialGradient(emberX, emberY, 0, emberX, emberY, height * 0.5);
    ambientGlow.addColorStop(0, `rgba(255, 80, 10, ${0.04 * emberIntensity})`);
    ambientGlow.addColorStop(0.3, `rgba(200, 50, 0, ${0.02 * emberIntensity})`);
    ambientGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = ambientGlow;
    ctx.fillRect(0, 0, width, height);
  }

  // Subtle vignette
  const vignette = ctx.createRadialGradient(width / 2, height / 2, height * 0.2, width / 2, height / 2, height * 0.8);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.5)');
  ctx.fillStyle = vignette;