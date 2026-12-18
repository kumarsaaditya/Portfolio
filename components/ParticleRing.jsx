"use client";

import { useEffect, useRef } from 'react';
import { mountParticleRing } from '../lib/particle-ring';

export default function ParticleRing() {
  const canvas = useRef(null);
  useEffect(() => mountParticleRing(canvas.current), []);
  return <canvas ref={canvas} className="particle-ring" aria-hidden="true" />;
}
