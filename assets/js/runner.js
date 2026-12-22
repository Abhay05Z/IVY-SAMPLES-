/**
 * IVY STUDIO — AESTHETIC POOKIE BUNNY CURSOR COMPANION
 * Follows mouse gently; spawns soft pastel sparkle particles;
 * Sits and cutely sips boba/strawberry when reaching cursor;
 * NO TEXT popups per user instructions.
 */

class PookieBunnyFollower {
  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d');
    this.canvas.id = 'pookie-follower-canvas';
    this.canvas.style.position = 'fixed';
    this.canvas.style.top = '0';
    this.canvas.style.left = '0';
    this.canvas.style.width = '100vw';
    this.canvas.style.height = '100vh';
    this.canvas.style.pointerEvents = 'none';
    this.canvas.style.zIndex = '99990';
    document.body.appendChild(this.canvas);

    this.x = window.innerWidth * 0.7;
    this.y = window.innerHeight * 0.7;
    this.targetX = this.x;
    this.targetY = this.y;
    this.isFacingRight = true;
    this.animFrame = 0;
    this.isSitting = false;
    this.snackType = 0; // 0: Boba Cup, 1: Strawberry, 2: Iced Matcha
    this.particles = [];

    this.resize();
    window.addEventListener('resize', () => this.resize());

    // Mouse tracking
    window.addEventListener('mousemove', (e) => {
      this.targetX = e.clientX;
      this.targetY = e.clientY;
    });

    // Touch tracking
    window.addEventListener('touchmove', (e) => {
      if (e.touches.length > 0) {
        this.targetX = e.touches[0].clientX;
        this.targetY = e.touches[0].clientY;
      }
    }, { passive: true });

    // Optional click to switch snacks
    window.addEventListener('click', (e) => {
      const dx = e.clientX - this.x;
      const dy = e.clientY - this.y;
      if (Math.hypot(dx, dy) < 45) {
        this.snackType = (this.snackType + 1) % 3;
        this.addSparkles(this.x, this.y, 8);
      }
    });

    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = this.width * window.devicePixelRatio;
    this.canvas.height = this.height * window.devicePixelRatio;
    this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
  }

  addSparkles(x, y, count = 1) {
    const emojis = ['✨', '🌸', '💖', '💗', '🎀'];
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x: x + (Math.random() - 0.5) * 24,
        y: y + (Math.random() - 0.5) * 16,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -Math.random() * 1.8 - 0.5,
        char: emojis[Math.floor(Math.random() * emojis.length)],
        alpha: 1,
        size: 11 + Math.random() * 5,
        life: 0
      });
    }
  }

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.hypot(dx, dy);

    // Smooth gentle easing towards target
    if (dist > 18) {
      this.isSitting = false;
      const speed = 0.055;
      this.x += dx * speed;
      this.y += dy * speed;
      this.isFacingRight = dx > 0;
      this.animFrame += 0.25;

      // Spawn soft pastel sparkles while moving
      if (Math.random() < 0.25) {
        this.addSparkles(this.x, this.y + 10, 1);
      }
    } else {
      this.isSitting = true;
      this.animFrame += 0.06;
    }

    // Update and draw sparkles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life++;
      p.alpha = Math.max(0, 1 - p.life / 32);

      this.ctx.save();
      this.ctx.globalAlpha = p.alpha;
      this.ctx.font = `${p.size}px sans-serif`;
      this.ctx.fillText(p.char, p.x, p.y);
      this.ctx.restore();

      if (p.alpha <= 0) {
        this.particles.splice(i, 1);
      }
    }

    // Draw Pookie Bunny
    this.drawBunny(this.x, this.y, this.isFacingRight, this.animFrame, this.isSitting);

    requestAnimationFrame(this.loop);
  }

  drawBunny(x, y, facingRight, frame, isSitting) {
    const ctx = this.ctx;
    ctx.save();
    ctx.translate(x, y);

    // Compact aesthetic scale
    const scale = 0.62;
    ctx.scale(facingRight ? scale : -scale, scale);

    const hop = isSitting ? Math.sin(frame * 2) * 1.5 : Math.abs(Math.sin(frame)) * 9;
    ctx.translate(0, -hop);

    // Soft Shadow
    ctx.fillStyle = 'rgba(212, 43, 103, 0.12)';
    ctx.beginPath();
    ctx.ellipse(0, hop + 24, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy Tail
    ctx.fillStyle = '#FFF5F8';
    ctx.beginPath();
    ctx.arc(-18, 10, 6, 0, Math.PI * 2);
    ctx.fill();

    // Bunny Body (Chubby & Soft)
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#FAD0DC';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(0, 8, 17, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bunny Head
    ctx.beginPath();
    ctx.arc(6, -6, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Bunny Ears (Soft Pink Inner)
    const earWiggle = Math.sin(frame * 2) * 2;
    // Back Ear
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-1, -24 + earWiggle, 4.5, 12, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB5D5';
    ctx.beginPath();
    ctx.ellipse(-1, -24 + earWiggle, 2.5, 8, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Front Ear
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(6, -26 - earWiggle, 5, 13, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#FFB5D5';
    ctx.beginPath();
    ctx.ellipse(6, -26 - earWiggle, 2.8, 9, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // 🎀 Workout Headband with Cute Bow
    ctx.fillStyle = '#FF5A92';
    ctx.beginPath();
    ctx.roundRect(-4, -13, 20, 4.5, 2);
    ctx.fill();

    // Cute Ribbon Bow on Headband
    ctx.fillStyle = '#FF2E74';
    ctx.beginPath();
    ctx.arc(14, -12, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, -12);
    ctx.lineTo(19, -15);
    ctx.lineTo(19, -9);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(14, -12);
    ctx.lineTo(9, -15);
    ctx.lineTo(9, -9);
    ctx.closePath();
    ctx.fill();

    // Cheeks (Pastel Blush)
    ctx.fillStyle = 'rgba(255, 111, 163, 0.45)';
    ctx.beginPath();
    ctx.arc(3, -2, 3.5, 0, Math.PI * 2);
    ctx.arc(14, -2, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyes (Anime / Pookie Sparkle)
    ctx.fillStyle = '#3A1E29';
    if (isSitting && Math.sin(frame * 1.5) > 0.85) {
      // Happy blink arc
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#3A1E29';
      ctx.beginPath();
      ctx.arc(9, -6, 3, Math.PI, 0);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.ellipse(9, -6, 2.2, 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
      // White highlight
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(8.2, -7.2, 1, 0, Math.PI * 2);
      ctx.fill();
    }

    // Cute Tiny Nose
    ctx.fillStyle = '#FF6FA3';
    ctx.beginPath();
    ctx.arc(14, -4, 1.4, 0, Math.PI * 2);
    ctx.fill();

    // Snack in hand when sitting or hopping
    if (isSitting) {
      this.drawSnack(ctx, 16, 4, this.snackType);
    }

    ctx.restore();
  }

  drawSnack(ctx, sx, sy, type) {
    if (type === 0) {
      // 🧋 Boba Tea Cup
      ctx.fillStyle = 'rgba(255, 230, 240, 0.9)';
      ctx.strokeStyle = '#FF85B3';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(sx - 4, sy - 6, 8, 12, [1, 1, 3, 3]);
      ctx.fill();
      ctx.stroke();
      // Straw
      ctx.strokeStyle = '#FF2E74';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy - 6);
      ctx.lineTo(sx - 2, sy - 11);
      ctx.stroke();
      // Boba pearls
      ctx.fillStyle = '#5A2A38';
      ctx.beginPath();
      ctx.arc(sx - 2, sy + 3, 1, 0, Math.PI * 2);
      ctx.arc(sx + 1, sy + 4, 1, 0, Math.PI * 2);
      ctx.fill();
    } else if (type === 1) {
      // 🍓 Cute Strawberry
      ctx.fillStyle = '#FF3366';
      ctx.beginPath();
      ctx.moveTo(sx, sy - 4);
      ctx.bezierCurveTo(sx + 6, sy - 4, sx + 6, sy + 6, sx, sy + 7);
      ctx.bezierCurveTo(sx - 6, sy + 6, sx - 6, sy - 4, sx, sy - 4);
      ctx.fill();
      // Green Leaf
      ctx.fillStyle = '#78B868';
      ctx.beginPath();
      ctx.arc(sx, sy - 4, 2.5, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // 🍵 Iced Matcha Cup
      ctx.fillStyle = '#A3C89B';
      ctx.strokeStyle = '#6E9462';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(sx - 4, sy - 6, 8, 11, [1, 1, 3, 3]);
      ctx.fill();
      ctx.stroke();
      // White Foam Top
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(sx - 4.5, sy - 7.5, 9, 3, 2);
      ctx.fill();
    }
  }
}

// Initialize on DOM ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => new PookieBunnyFollower());
} else {
  new PookieBunnyFollower();
}
