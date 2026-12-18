"use client";

import { useEffect, useRef } from 'react';
import { createListeners } from '../lib/listeners';

const cell = 10;
const shades = ['#666', '#999', '#bbb', '#ddd', '#fff'];

export default function BlogGrid() {
  const grid = useRef(null);

  useEffect(() => {
    const layer = grid.current;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const { on, dispose } = createListeners();
    let previous = null;

    function light(x, y, dim) {
      const tile = document.createElement('span');
      tile.style.left = x * cell + 'px';
      tile.style.top = y * cell + 'px';
      tile.style.background = shades[Math.floor(Math.random() * shades.length)];
      tile.style.opacity = dim ? '0.22' : '1';
      layer.append(tile);
      const animation = tile.animate([
        { transform: 'scale(1)' },
        { transform: 'scale(1)', offset: 0.5 },
        { transform: 'scale(0)', opacity: 0 },
      ], { duration: 350 + Math.random() * 180, fill: 'forwards' });
      animation.onfinish = () => tile.remove();
    }

    function move(event) {
      if (reduced.matches || event.pointerType === 'touch') return;
      const x = Math.floor(event.clientX / cell);
      const y = Math.floor(event.clientY / cell);
      const dim = event.target.closest?.('p, li, a, h1, h2, h3, pre, blockquote, nav');
      const dx = previous ? x - previous.x : 0;
      const dy = previous ? y - previous.y : 0;
      const steps = Math.max(Math.abs(dx), Math.abs(dy));
      // Fill gaps during fast moves without drawing a line across the whole page.
      if (!previous || steps > 16) light(x, y, dim);
      else for (let i = 1; i <= steps; i++) {
        light(previous.x + Math.round(dx * i / steps), previous.y + Math.round(dy * i / steps), dim);
      }
      previous = { x, y };
    }

    const reset = () => { previous = null; };
    on(window, 'pointermove', move, { passive: true });
    on(document.documentElement, 'pointerleave', reset);
    on(window, 'blur', reset);
    on(reduced, 'change', () => { reset(); layer.replaceChildren(); });
    return () => { dispose(); layer.replaceChildren(); };
  }, []);

  return <div ref={grid} className="blog-grid" style={{ '--cell': cell + 'px' }} aria-hidden="true" />;
}
