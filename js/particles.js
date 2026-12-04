/**
 * BharatVerse — Golden Stardust & Constellation Particle Canvas Engine
 * Renders multi-layer floating golden particles, glowing bokeh embers,
 * and an interactive constellation map of the Indian subcontinent.
 */

class ParticleEngine {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.bokehParticles = [];
    this.constellationPoints = [];
    this.numParticles = 110;
    this.numBokeh = 18;
    this.mouse = { x: null, y: null, radius: 150 };

    this.initConstellationMap();
    this.resize();
    this.createParticles();
    this.bindEvents();
    this.animate();
  }

  initConstellationMap() {
    this.baseMapCoords = [
      { x: 0.38, y: 0.12, name: 'Kashmir' },
      { x: 0.44, y: 0.15 },
      { x: 0.40, y: 0.22, name: 'Punjab' },
      { x: 0.35, y: 0.28, name: 'Rajasthan' },
      { x: 0.28, y: 0.38, name: 'Kutch Gujarat' },
      { x: 0.31, y: 0.45, name: 'Saurashtra' },
      { x: 0.36, y: 0.50, name: 'Maharashtra' },
      { x: 0.38, y: 0.62, name: 'Karnataka' },
      { x: 0.42, y: 0.74, name: 'Kerala Coast' },
      { x: 0.46, y: 0.84, name: 'Kanyakumari' },
      { x: 0.51, y: 0.76, name: 'Tamil Nadu' },
      { x: 0.55, y: 0.62, name: 'Andhra Coast' },
      { x: 0.60, y: 0.52, name: 'Odisha' },
      { x: 0.65, y: 0.44, name: 'Bengal' },
      { x: 0.76, y: 0.40, name: 'Assam' },
      { x: 0.82, y: 0.35, name: 'Arunachal' },
      { x: 0.72, y: 0.42, name: 'Meghalaya' },
      { x: 0.58, y: 0.36, name: 'Bihar' },
      { x: 0.48, y: 0.32, name: 'Uttar Pradesh' },
      { x: 0.42, y: 0.25, name: 'Himachal' },
      { x: 0.45, y: 0.45, name: 'Madhya Pradesh' },
      { x: 0.50, y: 0.52, name: 'Deccan' },
      { x: 0.44, y: 0.60, name: 'Vijayanagara' }
    ];
  }

  resize() {
    const container = this.canvas.parentElement || document.documentElement;
    this.width = container.clientWidth;
    this.height = container.clientHeight;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = this.width * this.dpr;
    this.canvas.height = this.height * this.dpr;
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.canvas.style.width = `${this.width}px`;
    this.canvas.style.height = `${this.height}px`;

    this.updateConstellationPositions();
  }

  updateConstellationPositions() {
    const isMobile = this.width < 768;
    const mapWidth = isMobile ? this.width * 0.85 : Math.min(this.width * 0.48, 540);
    const mapHeight = isMobile ? this.height * 0.58 : Math.min(this.height * 0.86, 640);
    const offsetX = isMobile ? (this.width - mapWidth) / 2 : this.width * 0.52;
    const offsetY = (this.height - mapHeight) / 2 + 15;

    this.constellationPoints = this.baseMapCoords.map(pt => ({
      x: offsetX + pt.x * mapWidth,
      y: offsetY + pt.y * mapHeight,
      originX: offsetX + pt.x * mapWidth,
      originY: offsetY + pt.y * mapHeight,
      vx: (Math.random() - 0.5) * 0.3,
      vy: (Math.random() - 0.5) * 0.3,
      size: Math.random() * 2 + 2.4,
      pulse: Math.random() * Math.PI * 2,
      name: pt.name || ''
    }));
  }

  createParticles() {
    this.particles = [];
    this.bokehParticles = [];
    const count = this.width < 768 ? 55 : this.numParticles;

    // Standard fine golden stardust
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -Math.random() * 0.65 - 0.15,
        size: Math.random() * 2.2 + 0.8,
        alpha: Math.random() * 0.75 + 0.25,
        baseAlpha: Math.random() * 0.75 + 0.25,
        color: Math.random() > 0.28 ? '#D4AF37' : (Math.random() > 0.5 ? '#00E5FF' : '#FF9933')
      });
    }

    // Larger out-of-focus bokeh embers
    for (let i = 0; i < this.numBokeh; i++) {
      this.bokehParticles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -Math.random() * 0.35 - 0.1,
        radius: Math.random() * 32 + 16,
        alpha: Math.random() * 0.12 + 0.04,
        color: Math.random() > 0.5 ? '#D4AF37' : '#00E5FF'
      });
    }
  }

  bindEvents() {
    window.addEventListener('resize', () => this.resize());

    // Listen on the hero section so overlayed hero content never blocks particle interaction
    const interactionTarget = this.canvas.parentElement || this.canvas;

    interactionTarget.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
    });

    interactionTarget.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    interactionTarget.addEventListener('click', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.burstGoldenDust(e.clientX - rect.left, e.clientY - rect.top);
    });
  }

  burstGoldenDust(x, y) {
    for (let i = 0; i < 30; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 4.5 + 1.8;
      this.particles.push({
        x: x,
        y: y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        size: Math.random() * 3 + 1.2,
        alpha: 1,
        baseAlpha: 1,
        decay: Math.random() * 0.02 + 0.015,
        color: Math.random() > 0.3 ? '#FFF6D6' : '#D4AF37'
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw large background out-of-focus bokeh embers
    this.drawBokeh();

    // 2. Draw glowing constellation mesh of India
    this.drawConstellationMap();

    // 3. Draw floating golden stardust particles
    this.drawParticles();

    requestAnimationFrame(() => this.animate());
  }

  drawBokeh() {
    for (let i = 0; i < this.bokehParticles.length; i++) {
      const b = this.bokehParticles[i];
      b.x += b.vx;
      b.y += b.vy;

      if (b.y < -50) b.y = this.height + 50;
      if (b.x < -50) b.x = this.width + 50;
      if (b.x > this.width + 50) b.x = -50;

      const grad = this.ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.radius);
      grad.addColorStop(0, b.color === '#D4AF37' ? 'rgba(212, 175, 55, ' + b.alpha + ')' : 'rgba(0, 229, 255, ' + b.alpha + ')');
      grad.addColorStop(1, 'rgba(0,0,0,0)');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  drawConstellationMap() {
    const pts = this.constellationPoints;
    if (!pts.length) return;

    // Draw connection lines
    this.ctx.lineWidth = 0.8;
    for (let i = 0; i < pts.length; i++) {
      const p1 = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const p2 = pts[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 115) {
          const alpha = (1 - dist / 115) * 0.38;
          this.ctx.strokeStyle = `rgba(212, 175, 55, ${alpha})`;
          this.ctx.beginPath();
          this.ctx.moveTo(p1.x, p1.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.stroke();
        }
      }
    }

    // Draw nodes
    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      p.pulse += 0.032;
      const glowScale = Math.sin(p.pulse) * 0.5 + 1;

      // Mouse repulsion
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (1 - dist / this.mouse.radius) * 14;
          p.x += (dx / dist) * force * 0.12;
          p.y += (dy / dist) * force * 0.12;
        }
      }

      p.x += (p.originX - p.x) * 0.05;
      p.y += (p.originY - p.y) * 0.05;

      const grad = this.ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size * 3.8 * glowScale);
      grad.addColorStop(0, 'rgba(255, 246, 214, 0.95)');
      grad.addColorStop(0.35, 'rgba(212, 175, 55, 0.65)');
      grad.addColorStop(1, 'rgba(212, 175, 55, 0)');

      this.ctx.fillStyle = grad;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size * 3.5 * glowScale, 0, Math.PI * 2);
      this.ctx.fill();

      this.ctx.fillStyle = '#FFFDF5';
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size * 0.85, 0, Math.PI * 2);
      this.ctx.fill();
    }
  }

  drawParticles() {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;

      if (p.decay) {
        p.alpha -= p.decay;
        if (p.alpha <= 0) {
          this.particles.splice(i, 1);
          continue;
        }
      } else {
        if (p.y < -10) p.y = this.height + 10;
        if (p.x < -10) p.x = this.width + 10;
        if (p.x > this.width + 10) p.x = -10;
      }

      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 110) {
          p.x += (dx / dist) * 1.6;
          p.y += (dy / dist) * 1.6;
        }
      }

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.fillStyle = p.color;
      this.ctx.shadowBlur = 9;
      this.ctx.shadowColor = p.color;
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      this.ctx.fill();
      this.ctx.restore();
    }
  }
}

window.ParticleEngine = ParticleEngine;
