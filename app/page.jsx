import Link from 'next/link';
import DotGrid from '../components/DotGrid';
import TypingName from '../components/TypingName';
import FloatingCat from '../components/FloatingCat';
export default function Home() {
  return <>
    <DotGrid />
    <div className="page">
<header>
    <TypingName />
    <p className="email">aadityakumar at ucla dot edu</p>
    <p>
      <a href="https://github.com/kumarsaaditya" target="_blank" rel="noopener noreferrer"><svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M12 .8a11.4 11.4 0 0 0-3.6 22.2c.6.1.8-.2.8-.5v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.6-1.3-1.6-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-6a4.7 4.7 0 0 1 1.2-3.2c-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.7.2 2.9.1 3.2a4.7 4.7 0 0 1 1.2 3.2c0 4.7-2.8 5.7-5.5 6 .4.4.8 1.1.8 2.2v3.3c0 .3.2.6.8.5A11.4 11.4 0 0 0 12 .8Z"/></svg>GitHub</a>
      <span className="separator" aria-hidden="true">/</span>
      <a href="https://www.linkedin.com/in/kumarsaaditya" target="_blank" rel="noopener noreferrer"><svg className="social-icon" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor"><path d="M20.5 2h-17A1.5 1.5 0 0 0 2 3.5v17A1.5 1.5 0 0 0 3.5 22h17a1.5 1.5 0 0 0 1.5-1.5v-17A1.5 1.5 0 0 0 20.5 2ZM8 19H5V9h3ZM6.5 7.7a1.7 1.7 0 1 1 0-3.4 1.7 1.7 0 0 1 0 3.4ZM19 19h-3v-5c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6V19h-3V9h2.9v1.4h.1a3.2 3.2 0 0 1 2.9-1.6c3.1 0 3.8 2 3.8 4.5Z"/></svg>LinkedIn</a>
      <span className="separator" aria-hidden="true">/</span>
      <span title="Résumé coming soon">Résumé</span>
      <span className="separator" aria-hidden="true">/</span>
      <Link href="/blog/">Blog</Link>
    </p>
  </header>

  <main>
    <section>
      <h2>About Me</h2>
      <p>Mathematics of Computation @ UCLA</p>
    </section>
    <section>
      <h2>Highlights</h2>
      <ul>
        <li>SWE @ UCLA Daily Bruin</li>
        <li>ML + Quant Researcher @ UCLA Mathematics</li>
        <li>Cloud Architect @ UCLA AWS Cloud Club</li>
      </ul>
    </section>
    <section>
      <h2>Favorite Professors</h2>
      <ul><li>Mihai Cucuringu & Derek Hoare - Supervised research</li></ul>
      <ul><li>Kelvin Kan - MATH 32A</li></ul>
    </section>
    <section>
      <h2>Projects</h2>
      <ul><li><a href="https://github.com/hgovi/Fall-Math-199-Research" target="_blank" rel="noopener noreferrer">Signal Aggregation research</a> — ML models to jointly group stocks and combine trading signals to improve return forecasts across market conditions</li></ul>
      <ul><li><a href="https://github.com/dailybruin/meow" target="_blank" rel="noopener noreferrer">Meow</a> — Daily Bruin's Twitter and Facebook post scheduler</li></ul>
      <ul><li><a href="https://github.com/kumarsaaditya/BruinCast" target="_blank" rel="noopener noreferrer">BruinCast</a> — AI-powered UCLA weather and commute planner using AWS services </li></ul>
    </section>
  </main>
  <footer>Common sense isn&#39;t so common after all</footer>
  </div>
    <FloatingCat />
  </>;
}
