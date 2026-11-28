"use client";
import { useEffect, useState } from 'react';
const fullName = 'Aaditya Kumar';
export default function TypingName() {
  const [name, setName] = useState(fullName);
  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let timer, cycle;
    function stop() { clearTimeout(timer); clearInterval(cycle); setName(fullName); }
    function retype() {
      let count = fullName.length;
      function erase() {
        setName(fullName.slice(0, --count));
        timer = setTimeout(count > 0 ? erase : type, count > 0 ? 65 : 350);
      }
      function type() {
        setName(fullName.slice(0, ++count));
        if (count < fullName.length) timer = setTimeout(type, 110);
      }
      erase();
    }
    function start() {
      stop();
      if (!preference.matches && !document.hidden) cycle = setInterval(retype, 15000);
    }
    preference.addEventListener('change', start);
    document.addEventListener('visibilitychange', start);
    start();
    return () => {
      clearTimeout(timer); clearInterval(cycle);
      preference.removeEventListener('change', start);
      document.removeEventListener('visibilitychange', start);
    };
  }, []);
  return <h1 aria-label={fullName}><span className="name-line" aria-hidden="true"><span id="typed-name">{name}</span><span className="typing-cursor" /></span></h1>;
}
