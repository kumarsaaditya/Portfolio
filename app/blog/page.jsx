import Link from 'next/link';
import {getPosts,formatPostDate} from '../../lib/posts';
export const metadata={title:'Blog — Aaditya Kumar',description:'Notes on research, machine learning, and building software.'};
export default function Blog() {
  const posts=getPosts();
  return <>
    <header className="blog-heading"><p className="blog-eyebrow">// notes & ideas</p><h1>Blog</h1><p>new projects, tech stuff, and anything else in my mind</p></header>
    {posts.length?<ol className="post-list">{posts.map(post=><li key={post.slug}>
      <p className="post-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span>{post.minutes} min read</p>
      <h2><Link href={`/blog/${post.slug}/`}>{post.title} <span aria-hidden="true">↗</span></Link></h2>
      {post.description&&<p className="post-description">{post.description}</p>}
    </li>)}</ol>:<p className="blog-empty">No posts yet. Check back soon.</p>}
  </>;
}
