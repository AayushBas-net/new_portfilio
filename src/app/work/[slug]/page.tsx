import Image from "next/image";
import Link from "next/link";
import {notFound} from "next/navigation";
import {projects} from "@/data/projects";
type P={params:Promise<{slug:string}>};
export const generateStaticParams=()=>projects.map(p=>({slug:p.slug}));
export async function generateMetadata({params}:P){const {slug}=await params,p=projects.find(x=>x.slug===slug);return p?{title:p.title,description:p.summary,alternates:{canonical:`/work/${slug}`}}:{}}
export default async function Page({params}:P){
  const {slug}=await params,i=projects.findIndex(x=>x.slug===slug);if(i<0)notFound();
  const p=projects[i],next=projects[(i+1)%projects.length];
  const shot=([src,c]:[string,string],n:number)=><figure key={src} className={`frame ${n%2?"w-[88%] ml-auto":""}`} data-reveal="clip"><Image src={src} alt={`${p.title}: ${c}`} width={1600} height={1000} sizes="100vw" priority={n===0}/><figcaption>{c}</figcaption></figure>;
  return <article>
    <section><p className="note">{p.category}</p><h1>{p.title}</h1><p className="lead">{p.summary}</p>{shot(p.shots[0],0)}</section>
    <section className="split"><h2>Context</h2><p className="lead">{p.context}</p></section>
    <section className="split"><h2>The problem</h2><ul>{p.problem.map(x=><li key={x} className="lead" data-reveal="right">{x}</li>)}</ul></section>
    <section className="split"><h2>The solution</h2><p className="lead">{p.solution}</p></section>
    <section className="space-y-16">{p.shots.slice(1).map((s,n)=>shot(s,n+1))}</section>
    <Link href={`/work/${next.slug}`} className="next" style={{background:next.color}}><span className="note">next project</span><span className="huge">{next.title}</span></Link>
  </article>;
}
