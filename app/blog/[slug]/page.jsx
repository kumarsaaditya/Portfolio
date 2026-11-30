import Link from 'next/link';
import {notFound} from 'next/navigation';
import Markdown from 'react-markdown';
import {getPosts,getPost,formatPostDate} from '../../../lib/posts';
export const dynamicParams=false;
export function generateStaticParams(){return getPosts().map(post=>({slug:post.slug}));}
export async function generateMetadata({params}) {
  const {slug}=await params;
  const post=getPost(slug);
  if(!post)return {};
  return {title:`${post.title} — Aaditya Kumar`,description:post.description,openGraph:{type:'article',title:post.title,description:post.description,publishedTime:`${post.date}T12:00:00Z`}};
}
export default async function BlogPost({params}) {
  const {slug}=await params;
  const post=getPost(slug);
  if(!post)notFound();
  return <article>
    <Link className="back-to-blog" href="/blog/">← All posts</Link>
    <header className="post-heading"><p className="post-meta"><time dateTime={post.date}>{formatPostDate(post.date)}</time><span>·</span>{post.minutes} min read</p><h1>{post.title}</h1></header>
    <div className="prose"><Markdown>{post.content}</Markdown></div>
    <div className="post-end"><Link href="/blog/">← Back to blog</Link></div>
  </article>;
}
