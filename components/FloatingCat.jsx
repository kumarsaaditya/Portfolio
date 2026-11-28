"use client";
import { useEffect, useRef } from 'react';
import { mountFloatingCat } from '../lib/floating-cat';
export default function FloatingCat() {
  const ref = useRef(null);
  useEffect(() => mountFloatingCat(ref.current), []);
  return <div ref={ref} id="ascii-cat" role="img" aria-label="Floating ASCII cat. Drag to move, or use arrow keys." tabIndex={0}>
    <pre aria-hidden="true">{" /\\_/\\\n( o.o )\n > ^ <"}</pre>
  </div>;
}
