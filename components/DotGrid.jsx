"use client";
import { useEffect, useRef } from 'react';
import { mountDotGrid } from '../lib/dot-grid';
export default function DotGrid() {
  const ref = useRef(null);
  useEffect(() => mountDotGrid(ref.current), []);
  return <canvas ref={ref} id="dot-grid" aria-hidden="true" />;
}
