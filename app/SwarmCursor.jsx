'use client';

import { useEffect, useRef } from 'react';
import './SwarmCursor.css';

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

const SwarmCursor = ({
  count = 800,
  size = 2.6,
  shape = 'dot',
  color = '#ffffff',
  accentColor = color,
  spread = 90,
  speed = 1,
  swirl = 0.6,
  tail = 0.5,
  trail = 0.6,
  wander = 0.5,
  depth = 0.7,
  idle = 'roam',
  clickEffect = 'burst',
  intro = true,
  enabled = true,
  children,
  className = '',
  style,
  ...rest
}) => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!container || !canvas || !context) return undefined;

    const settings = {
      count: Math.round(clamp(count, 1, 900)),
      size: clamp(size, 0.5, 16),
      spread: clamp(spread, 20, 400),
      speed: clamp(speed, 0, 4),
      swirl: clamp(swirl, 0, 1),
      tail: clamp(tail, 0, 1),
      trail: clamp(trail, 0, 3),
      wander: clamp(wander, 0, 2),
      depth: clamp(depth, 0, 1),
      shape,
      color,
      accentColor,
      idle,
      clickEffect,
      intro,
      enabled,
    };
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: 0, y: 0, inside: false };
    const particles = Array.from({ length: settings.count }, (_, index) => ({
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      phase: index * 0.73,
      radius: 0.45 + ((index * 17) % 100) / 100,
    }));
    let width = 1;
    let height = 1;
    let raf = 0;
    let last = 0;
    let elapsed = 0;
    let burst = null;
    let seeded = false;

    const resize = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, container.clientWidth);
      height = Math.max(1, container.clientHeight);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (seeded) return;
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      particles.forEach((particle, index) => {
        const angle = (index / particles.length) * Math.PI * 2;
        const distance = settings.spread * Math.sqrt(index / particles.length);
        particle.x = centerX + Math.cos(angle) * distance;
        particle.y = centerY + Math.sin(angle) * distance;
      });
      pointer.x = centerX;
      pointer.y = centerY;
      seeded = true;
    };

    const locate = (event) => {
      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      return { x, y, inside: x >= 0 && y >= 0 && x <= rect.width && y <= rect.height };
    };

    const onPointerMove = (event) => {
      const next = locate(event);
      pointer.x = next.x;
      pointer.y = next.y;
      pointer.inside = next.inside;
    };

    const onPointerLeave = () => {
      pointer.inside = false;
    };

    const onPointerDown = (event) => {
      const next = locate(event);
      if (!next.inside || !settings.enabled || reduce || settings.clickEffect === 'none') return;
      burst = { age: 0, x: next.x, y: next.y };
    };

    const draw = (dt) => {
      context.clearRect(0, 0, width, height);
      if (!settings.enabled) return;
      const motion = pointer.inside ? { x: pointer.x, y: pointer.y } : {
        x: width * (0.5 + 0.25 * Math.sin(elapsed * 0.21)),
        y: height * (0.5 + 0.2 * Math.sin(elapsed * 0.29 + 0.8)),
      };
      if (settings.idle === 'gather' && !pointer.inside) {
        motion.x = width * 0.5;
        motion.y = height * 0.5;
      }
      const introEase = settings.intro ? clamp(elapsed / 1.4, 0, 1) : 1;
      const ease = introEase * introEase * (3 - 2 * introEase);
      particles.forEach((particle) => {
        const dx = motion.x - particle.x;
        const dy = motion.y - particle.y;
        const distance = Math.hypot(dx, dy) || 1;
        const edge = Math.max(0, distance - settings.spread);
        const orbit = settings.swirl * 28 / distance;
        const drift = settings.wander * 16;
        particle.vx += (dx / distance) * (10 + edge * 0.32) * dt;
        particle.vy += (dy / distance) * (10 + edge * 0.32) * dt;
        particle.vx += (-dy / distance) * orbit * dt + Math.sin(elapsed * 1.4 + particle.phase) * drift * dt;
        particle.vy += (dx / distance) * orbit * dt + Math.cos(elapsed * 1.1 + particle.phase) * drift * dt;
        if (burst) {
          const burstDx = particle.x - burst.x;
          const burstDy = particle.y - burst.y;
          const burstDistance = Math.hypot(burstDx, burstDy) || 1;
          const burstForce = Math.max(0, 1 - burstDistance / (settings.spread * 2.2));
          particle.vx += (burstDx / burstDistance) * burstForce * 860 * dt;
          particle.vy += (burstDy / burstDistance) * burstForce * 860 * dt;
        }
        const damping = Math.pow(0.001, dt * (0.9 + settings.speed * 0.35));
        particle.vx *= damping;
        particle.vy *= damping;
        particle.x += particle.vx * dt;
        particle.y += particle.vy * dt;
        if (particle.x < 0 || particle.x > width) particle.vx *= -0.45;
        if (particle.y < 0 || particle.y > height) particle.vy *= -0.45;
        const depthScale = 1 + settings.depth * 0.45 * Math.sin(particle.phase + elapsed);
        const particleSize = settings.size * particle.radius * depthScale;
        const velocity = Math.hypot(particle.vx, particle.vy);
        const tint = clamp(velocity / 280 + (burst ? Math.max(0, 1 - burst.age * 2) : 0), 0, 1);
        context.globalAlpha = (0.35 + particle.radius * 0.55) * ease;
        context.fillStyle = tint > 0.35 ? settings.accentColor : settings.color;
        context.strokeStyle = context.fillStyle;
        context.lineWidth = Math.max(0.8, particleSize * 0.7);
        if (settings.shape === 'streak' || settings.trail > 0.1) {
          const length = Math.min(18, velocity * settings.trail * 0.04 + particleSize * 1.5);
          const direction = velocity > 0.01 ? { x: particle.vx / velocity, y: particle.vy / velocity } : { x: 1, y: 0 };
          context.beginPath();
          context.moveTo(particle.x - direction.x * length, particle.y - direction.y * length);
          context.lineTo(particle.x, particle.y);
          context.stroke();
        } else if (settings.shape === 'square') {
          context.fillRect(particle.x - particleSize, particle.y - particleSize, particleSize * 2, particleSize * 2);
        } else {
          context.beginPath();
          context.arc(particle.x, particle.y, particleSize, 0, Math.PI * 2);
          context.fill();
        }
      });
      context.globalAlpha = 1;
      if (burst) {
        burst.age += dt;
        if (burst.age > 1.3) burst = null;
      }
    };

    const frame = (now) => {
      const dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;
      elapsed += dt;
      draw(dt);
      if (!reduce) raf = requestAnimationFrame(frame);
    };

    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    observer?.observe(container);
    resize();
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerdown', onPointerDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onPointerLeave);
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      observer?.disconnect();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerdown', onPointerDown);
      document.documentElement.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [accentColor, clickEffect, color, count, depth, enabled, idle, intro, shape, size, spread, speed, swirl, tail, trail, wander]);

  return (
    <div ref={containerRef} className={`swarm-cursor${className ? ` ${className}` : ''}`} style={style} {...rest}>
      <canvas ref={canvasRef} className="swarm-cursor-canvas" aria-hidden="true" />
      {children ? <div className="swarm-cursor-content">{children}</div> : null}
    </div>
  );
};

export default SwarmCursor;

