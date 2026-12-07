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
  const particleRefs = useRef([]);
  const particleCount = Math.min(Math.round(clamp(count, 1, 900)), 180);

  useEffect(() => {
    const container = containerRef.current;
    const particles = particleRefs.current.filter(Boolean);
    if (!container || particles.length === 0) return undefined;

    const settings = {
      size: clamp(size, 0.5, 16),
      spread: clamp(spread, 20, 400),
      speed: clamp(speed, 0, 4),
      swirl: clamp(swirl, 0, 1),
      tail: clamp(tail, 0, 1),
      trail: clamp(trail, 0, 3),
      wander: clamp(wander, 0, 2),
      depth: clamp(depth, 0, 1),
      idle,
      clickEffect,
      intro,
      enabled,
    };
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    const pointer = { x: 0, y: 0, inside: false };
    const points = particles.map((_, index) => ({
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
      const rect = container.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      if (seeded) return;
      const centerX = width * 0.5;
      const centerY = height * 0.5;
      points.forEach((point, index) => {
        const angle = (index / points.length) * Math.PI * 2;
        const distance = settings.spread * Math.sqrt(index / points.length);
        point.x = centerX + Math.cos(angle) * distance;
        point.y = centerY + Math.sin(angle) * distance;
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

    const frame = (now) => {
      const dt = last ? clamp((now - last) / 1000, 0.001, 1 / 30) : 1 / 60;
      last = now;
      elapsed += dt;
      const roam = {
        x: width * (0.5 + 0.25 * Math.sin(elapsed * 0.21)),
        y: height * (0.5 + 0.2 * Math.sin(elapsed * 0.29 + 0.8)),
      };
      const anchor = pointer.inside ? pointer : settings.idle === 'gather' ? { x: width * 0.5, y: height * 0.5 } : roam;
      const introEase = settings.intro ? clamp(elapsed / 1.4, 0, 1) : 1;
      const ease = introEase * introEase * (3 - 2 * introEase);

      points.forEach((point, index) => {
        const element = particles[index];
        const dx = anchor.x - point.x;
        const dy = anchor.y - point.y;
        const distance = Math.hypot(dx, dy) || 1;
        const edge = Math.max(0, distance - settings.spread);
        const orbit = settings.swirl * 28 / distance;
        const drift = settings.wander * 16;
        point.vx += (dx / distance) * (10 + edge * 0.32) * dt;
        point.vy += (dy / distance) * (10 + edge * 0.32) * dt;
        point.vx += (-dy / distance) * orbit * dt + Math.sin(elapsed * 1.4 + point.phase) * drift * dt;
        point.vy += (dx / distance) * orbit * dt + Math.cos(elapsed * 1.1 + point.phase) * drift * dt;
        if (burst) {
          const burstDx = point.x - burst.x;
          const burstDy = point.y - burst.y;
          const burstDistance = Math.hypot(burstDx, burstDy) || 1;
          const burstForce = Math.max(0, 1 - burstDistance / (settings.spread * 2.2));
          point.vx += (burstDx / burstDistance) * burstForce * 860 * dt;
          point.vy += (burstDy / burstDistance) * burstForce * 860 * dt;
        }
        const damping = Math.pow(0.001, dt * (0.9 + settings.speed * 0.35));
        point.vx *= damping;
        point.vy *= damping;
        point.x += point.vx * dt;
        point.y += point.vy * dt;
        if (point.x < 0 || point.x > width) point.vx *= -0.45;
        if (point.y < 0 || point.y > height) point.vy *= -0.45;
        const velocity = Math.hypot(point.vx, point.vy);
        const scale = (1 + settings.depth * 0.45 * Math.sin(point.phase + elapsed)) * point.radius;
        const length = settings.shape === 'streak' ? Math.min(18, velocity * settings.trail * 0.04 + settings.size * 1.5) : 0;
        const angle = velocity > 0.01 ? Math.atan2(point.vy, point.vx) : 0;
        const translateX = point.x - Math.cos(angle) * length;
        const translateY = point.y - Math.sin(angle) * length;
        element.style.transform = `translate3d(${translateX}px, ${translateY}px, 0) scale(${scale}) rotate(${angle}rad)`;
        element.style.opacity = `${(0.35 + point.radius * 0.55) * ease}`;
        element.style.backgroundColor = velocity > 24 || burst ? accentColor : color;
        element.style.boxShadow = velocity > 24 || burst ? `0 0 ${settings.size * 4}px ${accentColor}` : 'none';
        element.style.width = `${Math.max(1.5, settings.size * (settings.shape === 'streak' ? 1.7 : 1))}px`;
        element.style.height = `${Math.max(1.5, settings.size * (settings.shape === 'streak' ? 0.65 : 1))}px`;
      });
      if (burst) {
        burst.age += dt;
        if (burst.age > 1.3) burst = null;
      }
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
  }, [accentColor, clickEffect, color, depth, enabled, idle, intro, shape, size, spread, speed, swirl, tail, trail, wander]);

  return (
    <div ref={containerRef} className={`swarm-cursor${className ? ` ${className}` : ''}`} style={style} {...rest}>
      {Array.from({ length: particleCount }, (_, index) => (
        <span
          key={index}
          ref={(node) => { particleRefs.current[index] = node; }}
          className="swarm-cursor-particle"
          style={{
            backgroundColor: color,
            borderRadius: shape === 'square' ? '2px' : '50%',
          }}
          aria-hidden="true"
        />
      ))}
      {children ? <div className="swarm-cursor-content">{children}</div> : null}
    </div>
  );
};

export default SwarmCursor;

