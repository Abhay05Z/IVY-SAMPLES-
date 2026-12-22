/**
 * IVY STUDIO — BUNNY CURSOR COMPANION
 * Follows mouse gently; NO trailing particles;
 * Sits and cutely sips boba/strawberry/matcha when reaching cursor;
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

  loop() {
    this.ctx.clearRect(0, 0, this.width, this.height);

    const dx = this.targetX - this.x;
    const dy = this.targetY - this.y;
    const dist = Math.hypot(dx, dy);

    // Smooth gentle easing towards target (clean, zero trail left behind)
    if (dist > 18) {
      this.isSitting = false;
      const speed = 0.055;
      this.x += dx * speed;
      this.y += dy * speed;
      this.isFacingRight = dx > 0;
      this.animFrame += 0.25;
    } else {
      this.isSitting = true;
      this.animFrame += 0.06;
    }

    // Draw bunny only (no trail / no particles)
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

    const accentPrimary = getComputedStyle(document.documentElement).getPropertyValue('--accent-primary').trim() || '#6E9462';
    const accentDark = getComputedStyle(document.documentElement).getPropertyValue('--accent-dark').trim() || '#4A6E3F';

    // Soft Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.10)';
    ctx.beginPath();
    ctx.ellipse(0, hop + 24, 18, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy Tail
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(-18, 10, 6, 0, Math.PI * 2);
    ctx.fill();

    // Bunny Body (Chubby & Soft)
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#E2E0DC';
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

    // Bunny Ears (Soft Inner)
    const earWiggle = Math.sin(frame * 2) * 2;
    // Back Ear
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(-1, -24 + earWiggle, 4.5, 12, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EAD7DA';
    ctx.beginPath();
    ctx.ellipse(-1, -24 + earWiggle, 2.5, 8, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Front Ear
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.ellipse(6, -26 - earWiggle, 5, 13, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#EAD7DA';
    ctx.beginPath();
    ctx.ellipse(6, -26 - earWiggle, 2.8, 9, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Workout Headband with Cute Bow (matches active theme cleanly)
    ctx.fillStyle = accentPrimary;
    ctx.beginPath();
    ctx.roundRect(-4, -13, 20, 4.5, 2);
    ctx.fill();

    // Cute Ribbon Bow on Headband
    ctx.fillStyle = accentDark;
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

    // Cheeks (Subtle Blush)
    ctx.fillStyle = 'rgba(218, 165, 175, 0.40)';
    ctx.beginPath();
    ctx.arc(3, -2, 3.5, 0, Math.PI * 2);
    ctx.arc(14, -2, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = '#2B2B2B';
    if (isSitting && Math.sin(frame * 1.5) > 0.85) {
      // Happy blink arc
      ctx.lineWidth = 1.8;
      ctx.strokeStyle = '#2B2B2B';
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
    ctx.fillStyle = '#C98A97';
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
