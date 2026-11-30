import Link from 'next/link';
import DotGrid from '../../components/DotGrid';
export default function BlogLayout({children}) {
  return <>
    <DotGrid />
    <div className="page blog-page">
      <nav className="blog-nav" aria-label="Blog navigation">
        <Link href="/">Aaditya Kumar</Link>
        <div><Link href="/">Portfolio</Link><span aria-hidden="true">/</span><Link href="/blog/">Blog</Link></div>
      </nav>
      <main className="blog-main">{children}</main>
      <footer>Common sense isn&#39;t so common after all</footer>
    </div>
  </>;
}
