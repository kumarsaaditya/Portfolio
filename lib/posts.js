import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';

const DIRECTORY=path.join(process.cwd(),'content','blog');
const SLUG=/^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export function parsePost(source,slug) {
  if(!SLUG.test(slug))throw new Error(`Blog filename must use lowercase words separated by hyphens: ${slug}`);
  const {data,content}=matter(source);
  if(data.draft===true)return null;
  if(typeof data.title!=='string'||!data.title.trim())throw new Error(`Missing title in ${slug}.md`);
  if(typeof data.date!=='string')throw new Error(`Put the YYYY-MM-DD date in quotes in ${slug}.md`);
  const date=data.date;
  if(!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(Date.parse(`${date}T12:00:00Z`))||new Date(`${date}T12:00:00Z`).toISOString().slice(0,10)!==date)throw new Error(`Use a valid YYYY-MM-DD date in ${slug}.md`);
  return {slug,title:data.title.trim(),date,description:typeof data.description==='string'?data.description:'',content,minutes:Math.max(1,Math.ceil(content.trim().split(/\s+/).length/220))};
}
export function getPosts() {
  if(!fs.existsSync(DIRECTORY))return [];
  return fs.readdirSync(DIRECTORY).filter(name=>name.endsWith('.md')).map(name=>parsePost(fs.readFileSync(path.join(DIRECTORY,name),'utf8'),name.slice(0,-3))).filter(Boolean).sort((a,b)=>b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug));
}
export function getPost(slug) {
  if(typeof slug!=='string'||!SLUG.test(slug))return null;
  return getPosts().find(post=>post.slug===slug)||null;
}
export function formatPostDate(date) {
  return new Intl.DateTimeFormat('en-US',{month:'short',day:'numeric',year:'numeric',timeZone:'UTC'}).format(new Date(`${date}T12:00:00Z`));
}
