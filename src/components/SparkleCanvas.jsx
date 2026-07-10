import { useEffect, useRef } from 'react';

export default function SparkleCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let particles = [];
    const colors = ['#ff7597', '#ffb3c6', '#ffe5ec', '#ffccd5', '#f8a5c2'];

    // Resize handler
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    handleResize();

    // Particle constructor helper
    const createParticle = (x, y, isClick = false) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = isClick ? Math.random() * 3 + 1 : Math.random() * 0.4 + 0.1;
      return {
        x: x || Math.random() * canvas.width,
        y: y || (isClick ? y : canvas.height + 20),
        vx: isClick ? Math.cos(angle) * speed : Math.random() * 0.4 - 0.2,
        vy: isClick ? Math.sin(angle) * speed : -speed,
        size: Math.random() * (isClick ? 4 : 3) + 1.5,
        color: colors[Math.floor(Math.random() * colors.length)],
        opacity: Math.random() * 0.5 + 0.3,
        decay: isClick ? Math.random() * 0.02 + 0.015 : Math.random() * 0.002 + 0.001,
        // Shape type: 0 = circle, 1 = star, 2 = heart
        type: Math.random() < 0.2 ? 2 : Math.random() < 0.35 ? 1 : 0,
        wobble: Math.random() * Math.PI,
        wobbleSpeed: Math.random() * 0.02 + 0.01
      };
    };

    // Initialize ambient particles
    const ambientCount = Math.min(60, Math.floor((canvas.width * canvas.height) / 18000));
    for (let i = 0; i < ambientCount; i++) {
      const p = createParticle();
      // Distribute them vertically initially
      p.y = Math.random() * canvas.height;
      particles.push(p);
    }

    // Draw heart path helper
    const drawHeart = (c, x, y, size, color, opacity) => {
      c.save();
      c.globalAlpha = opacity;
      c.fillStyle = color;
      c.beginPath();
      c.moveTo(x, y + size / 4);
      c.quadraticCurveTo(x, y, x - size / 2, y);
      c.quadraticCurveTo(x - size, y, x - size, y + size / 2);
      c.quadraticCurveTo(x - size, y + (size * 3) / 4, x - size / 2, y + size);
      c.lineTo(x, y + size * 1.25);
      c.lineTo(x + size / 2, y + size);
      c.quadraticCurveTo(x + size, y + (size * 3) / 4, x + size, y + size / 2);
      c.quadraticCurveTo(x + size, y, x + size / 2, y);
      c.quadraticCurveTo(x, y, x, y + size / 4);
      c.closePath();
      c.fill();
      c.restore();
    };

    // Draw 4-point star path helper
    const drawStar = (c, x, y, size, color, opacity) => {
      c.save();
      c.globalAlpha = opacity;
      c.fillStyle = color;
      c.shadowBlur = size * 1.5;
      c.shadowColor = color;
      c.beginPath();
      c.moveTo(x, y - size);
      c.quadraticCurveTo(x, y, x + size, y);
      c.quadraticCurveTo(x, y, x, y + size);
      c.quadraticCurveTo(x, y, x - size, y);
      c.quadraticCurveTo(x, y, x, y - size);
      c.closePath();
      c.fill();
      c.restore();
    };

    // Mouse/Touch click sparkler listener
    const handleInteraction = (e) => {
      const clientX = e.clientX || (e.touches && e.touches[0].clientX);
      const clientY = e.clientY || (e.touches && e.touches[0].clientY);
      if (clientX && clientY) {
        for (let i = 0; i < 8; i++) {
          particles.push(createParticle(clientX, clientY, true));
        }
      }
    };

    window.addEventListener('mousedown', handleInteraction);
    window.addEventListener('touchstart', handleInteraction);

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((p, idx) => {
        // Move particle
        p.x += p.vx;
        p.y += p.vy;

        // Apply wobble to ambient particles
        if (p.decay < 0.01) {
          p.wobble += p.wobbleSpeed;
          p.x += Math.sin(p.wobble) * 0.15;
        }

        // Apply decay
        p.opacity -= p.decay;

        // Draw particle based on type
        if (p.opacity <= 0 || p.x < -20 || p.x > canvas.width + 20 || p.y < -20) {
          // Replace ambient particles that float off-screen
          if (p.decay < 0.01) {
            particles[idx] = createParticle();
          } else {
            // Remove click sparkles
            particles.splice(idx, 1);
          }
          return;
        }

        if (p.type === 2) {
          drawHeart(ctx, p.x, p.y, p.size * 2, p.color, p.opacity);
        } else if (p.type === 1) {
          drawStar(ctx, p.x, p.y, p.size * 1.5, p.color, p.opacity);
        } else {
          ctx.save();
          ctx.globalAlpha = p.opacity;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousedown', handleInteraction);
      window.removeEventListener('touchstart', handleInteraction);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return <canvas ref={canvasRef} className="sparkle-canvas" />;
}
