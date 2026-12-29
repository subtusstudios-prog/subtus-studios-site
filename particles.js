const canvas = document.createElement('canvas');
canvas.id = 'particle-canvas';
document.body.prepend(canvas);

const ctx = canvas.getContext('2d');
let width, height, particles;

const PARTICLE_COUNT = 65;

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

function createParticles() {
  particles = Array.from({ length: PARTICLE_COUNT }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 2.2 + 0.6,
    speedY: Math.random() * 0.6 + 0.15,
    speedX: (Math.random() - 0.5) * 0.35,
    alpha: Math.random() * 0.55 + 0.2
  }));
}

function animate() {
  ctx.clearRect(0, 0, width, height);

  for (const p of particles) {
    // Move upward like rising embers
    p.y -= p.speedY;
    p.x += p.speedX;

    // Wrap back around when leaving the screen
    if (p.y < -10) {
      p.y = height + 10;
      p.x = Math.random() * width;
    }
    if (p.x < -10) p.x = width + 10;
    if (p.x > width + 10) p.x = -10;

    // Draw glowing red particle
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 45, 45, ${p.alpha})`;
    ctx.shadowColor = 'rgba(255, 20, 20, 0.8)';
    ctx.shadowBlur = 8;
    ctx.fill();
  }

  requestAnimationFrame(animate);
}

window.addEventListener('resize', resize);
resize();
createParticles();
animate();
