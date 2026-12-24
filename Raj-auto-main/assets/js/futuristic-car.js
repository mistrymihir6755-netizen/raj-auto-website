/**
 * RAJ AUTO - Futuristic Car Background Animation
 * High-performance Canvas rendering of digital highway, neon speed trails, and cyber particle glow
 */

class FuturisticCarAnimation {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.speed = 1.0;
    this.particles = [];
    this.gridLines = [];
    this.lightStreaks = [];
    this.carX = 0;
    this.carY = 0;
    this.targetCarX = 0;
    this.targetCarY = 0;
    this.carGlow = 0;

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Mouse parallax
    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        this.targetCarX = ((e.clientX - rect.left) / rect.width - 0.5) * 40;
        this.targetCarY = ((e.clientY - rect.top) / rect.height - 0.5) * 20;
      }
    });

    // Generate speed particles
    for (let i = 0; i < 60; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        length: 20 + Math.random() * 60,
        speed: 4 + Math.random() * 8,
        opacity: 0.2 + Math.random() * 0.6,
        color: Math.random() > 0.6 ? '#DC2626' : (Math.random() > 0.5 ? '#0284C7' : '#F59E0B')
      });
    }

    // Generate light streaks
    for (let i = 0; i < 15; i++) {
      this.lightStreaks.push({
        x: Math.random() * this.width,
        y: this.height * 0.45 + Math.random() * (this.height * 0.5),
        length: 80 + Math.random() * 180,
        speed: 8 + Math.random() * 14,
        color: i % 2 === 0 ? 'rgba(220, 38, 38, 0.7)' : 'rgba(2, 132, 199, 0.7)',
        width: 1.5 + Math.random() * 2
      });
    }

    this.animate();
  }

  resize() {
    if (!this.canvas) return;
    const parent = this.canvas.parentElement;
    this.width = this.canvas.width = parent ? parent.offsetWidth : window.innerWidth;
    this.height = this.canvas.height = parent ? parent.offsetHeight : 450;
  }

  drawCyberGrid() {
    const ctx = this.ctx;
    const horizon = this.height * 0.52;
    
    // Gradient vanishing glow
    const horizonGrad = ctx.createLinearGradient(0, horizon - 80, 0, horizon + 100);
    horizonGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    horizonGrad.addColorStop(0.5, 'rgba(220, 38, 38, 0.08)');
    horizonGrad.addColorStop(1, 'rgba(2, 132, 199, 0.05)');
    ctx.fillStyle = horizonGrad;
    ctx.fillRect(0, horizon - 50, this.width, this.height - horizon + 50);

    // Perspective perspective road lines
    ctx.strokeStyle = 'rgba(220, 38, 38, 0.12)';
    ctx.lineWidth = 1;
    const centerX = this.width * 0.5;

    for (let i = -10; i <= 10; i++) {
      const xEnd = centerX + i * (this.width * 0.12);
      ctx.beginPath();
      ctx.moveTo(centerX, horizon);
      ctx.lineTo(xEnd, this.height);
      ctx.stroke();
    }

    // Horizontal grid wave
    const time = Date.now() * 0.002;
    for (let y = horizon; y < this.height; y += 18 + (y - horizon) * 0.4) {
      const alpha = Math.min(0.2, (y - horizon) / (this.height - horizon) * 0.25);
      ctx.strokeStyle = `rgba(15, 23, 42, ${alpha})`;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(this.width, y);
      ctx.stroke();
    }
  }

  drawLightStreaks() {
    const ctx = this.ctx;
    for (let s of this.lightStreaks) {
      s.x -= s.speed;
      if (s.x + s.length < 0) {
        s.x = this.width + Math.random() * 100;
        s.y = this.height * 0.45 + Math.random() * (this.height * 0.5);
      }

      ctx.save();
      const grad = ctx.createLinearGradient(s.x, s.y, s.x + s.length, s.y);
      grad.addColorStop(0, 'transparent');
      grad.addColorStop(0.5, s.color);
      grad.addColorStop(1, 'transparent');

      ctx.strokeStyle = grad;
      ctx.lineWidth = s.width;
      ctx.beginPath();
      ctx.moveTo(s.x, s.y);
      ctx.lineTo(s.x + s.length, s.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawParticles() {
    const ctx = this.ctx;
    for (let p of this.particles) {
      p.x -= p.speed;
      if (p.x < -p.length) {
        p.x = this.width + 10;
        p.y = Math.random() * this.height;
      }

      ctx.save();
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = p.opacity;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.length, p.y);
      ctx.stroke();
      ctx.restore();
    }
  }

  drawFuturisticCarSilhouette() {
    const ctx = this.ctx;
    
    // Smooth interpolation to target
    this.carX += (this.targetCarX - this.carX) * 0.05;
    this.carY += (this.targetCarY - this.carY) * 0.05;

    // Hover floating effect
    const hoverOffset = Math.sin(Date.now() * 0.003) * 6;

    const cx = this.width * 0.68 + this.carX;
    const cy = this.height * 0.62 + this.carY + hoverOffset;
    const scale = Math.min(1, Math.max(0.65, this.width / 1200));

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // 1. Aerodynamic underglow neon ground shadow
    const groundGlow = ctx.createRadialGradient(0, 45, 10, 0, 45, 180);
    groundGlow.addColorStop(0, 'rgba(220, 38, 38, 0.45)');
    groundGlow.addColorStop(0.5, 'rgba(2, 132, 199, 0.2)');
    groundGlow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = groundGlow;
    ctx.beginPath();
    ctx.ellipse(0, 45, 200, 25, 0, 0, Math.PI * 2);
    ctx.fill();

    // 2. Futuristic sports coupe aerodynamic contour (Cyber body)
    ctx.beginPath();
    // Front splitter
    ctx.moveTo(180, 25);
    ctx.bezierCurveTo(170, 22, 140, 10, 110, 5);
    // Hood to windshield
    ctx.bezierCurveTo(80, 0, 30, -18, -10, -42);
    // Roofline to rear spoiler
    ctx.bezierCurveTo(-45, -48, -110, -42, -150, -10);
    // Rear diffuser
    ctx.bezierCurveTo(-175, 5, -185, 20, -180, 28);
    // Bottom chassis
    ctx.lineTo(-110, 30);
    // Rear wheel arch
    ctx.arc(-80, 30, 28, Math.PI, 0, true);
    ctx.lineTo(60, 30);
    // Front wheel arch
    ctx.arc(90, 30, 28, Math.PI, 0, true);
    ctx.lineTo(180, 25);
    ctx.closePath();

    // Body Fill (Sleek deep charcoal metal gradient)
    const bodyGrad = ctx.createLinearGradient(-180, -50, 180, 40);
    bodyGrad.addColorStop(0, '#0F172A');
    bodyGrad.addColorStop(0.4, '#1E293B');
    bodyGrad.addColorStop(0.7, '#334155');
    bodyGrad.addColorStop(1, '#0F172A');
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // High-tech Neon Edge Contour
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 2.5;
    ctx.shadowColor = '#DC2626';
    ctx.shadowBlur = 12;
    ctx.stroke();

    // 3. Glowing LED Headlight Beam (Laser Sky Blue)
    ctx.save();
    ctx.shadowColor = '#00E5FF';
    ctx.shadowBlur = 20;
    ctx.strokeStyle = '#00E5FF';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(140, 8);
    ctx.lineTo(178, 16);
    ctx.stroke();

    // Light projection beam ahead
    const beamGrad = ctx.createLinearGradient(178, 16, 360, 40);
    beamGrad.addColorStop(0, 'rgba(0, 229, 255, 0.4)');
    beamGrad.addColorStop(0.8, 'rgba(0, 229, 255, 0.05)');
    beamGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(178, 16);
    ctx.lineTo(380, -10);
    ctx.lineTo(360, 70);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 4. Futuristic Taillight Strip (Crimson Red Laser)
    ctx.save();
    ctx.shadowColor = '#DC2626';
    ctx.shadowBlur = 18;
    ctx.strokeStyle = '#DC2626';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-150, -8);
    ctx.lineTo(-182, 14);
    ctx.stroke();

    // Red trail streaming behind
    const tailTrail = ctx.createLinearGradient(-182, 14, -340, 14);
    tailTrail.addColorStop(0, 'rgba(220, 38, 38, 0.8)');
    tailTrail.addColorStop(0.5, 'rgba(220, 38, 38, 0.25)');
    tailTrail.addColorStop(1, 'transparent');
    ctx.strokeStyle = tailTrail;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-182, 14);
    ctx.lineTo(-320, 14);
    ctx.stroke();
    ctx.restore();

    // 5. High-tech Cyber Wheels with Glowing Rims
    const drawCyberWheel = (wx, wy) => {
      ctx.save();
      ctx.translate(wx, wy);
      const angle = Date.now() * 0.008;

      // Tire
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(0, 0, 25, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(220, 38, 38, 0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Rim glow
      ctx.shadowColor = '#0284C7';
      ctx.shadowBlur = 10;
      ctx.strokeStyle = '#38BDF8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.stroke();

      // Rotating Cyber Spokes
      for (let j = 0; j < 5; j++) {
        const spokeAngle = angle + (j * (Math.PI * 2 / 5));
        ctx.strokeStyle = j % 2 === 0 ? '#DC2626' : '#F59E0B';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(spokeAngle) * 16, Math.sin(spokeAngle) * 16);
        ctx.stroke();
      }
      ctx.restore();
    };

    drawCyberWheel(-80, 30);
    drawCyberWheel(90, 30);

    // 6. Futuristic HUD status text floating over car
    ctx.save();
    ctx.font = '700 9px "Outfit", sans-serif';
    ctx.fillStyle = 'rgba(15, 23, 42, 0.7)';
    ctx.letterSpacing = '1px';
    ctx.fillText('RAJ AUTO CYBERLINE // 5000+ DELIVERIES', -120, -60);
    ctx.fillStyle = '#DC2626';
    ctx.fillText('STATUS: VERIFIED QUALITY [OK]', -120, -72);
    ctx.restore();

    ctx.restore();
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawCyberGrid();
    this.drawLightStreaks();
    this.drawParticles();
    this.drawFuturisticCarSilhouette();

    requestAnimationFrame(() => this.animate());
  }
}

document.addEventListener('DOMContentLoaded', () => {
  new FuturisticCarAnimation('futuristicCarCanvas');
});
