import {existsSync} from "node:fs";
import Link from "next/link";
import Image from "next/image";
import {awards,chapters,education,experience,how,profile,tools} from "@/data/portfolio";
import type {Project} from "@/data/projects";

export const Note=({children,className=""}:{children:React.ReactNode;className?:string})=><span className={`note ${className}`}>{children}</span>;

export function Work({list}:{list:Project[]}){return <>{list.map((p,i)=>
  <article key={p.slug} className="project" data-reveal={i%2?"right":"left"}>
    <div><p className="note">project {i+1}</p><h3>{p.title}</h3><p>{p.summary}</p><p className="opacity-70">{p.category}</p>
    <Link className="btn mag" href={`/work/${p.slug}`}>View {p.title}</Link></div>
    <Link href={`/work/${p.slug}`} className="shot" style={{background:p.color}} tabIndex={-1} aria-hidden>
      <Image src={p.shots[0][0]} alt="" width={1600} height={1000} sizes="(max-width:768px) 100vw, 60vw"/><span className="cursor">View project</span></Link>
  </article>)}</>}

export function About(){return <section>
  <div className="grid gap-12 md:grid-cols-2 items-center">
    <div className="frame taped" data-reveal="tilt"><Image src={profile.photo} alt="Portrait of Aayush Basnet" width={900} height={1000} sizes="(max-width:768px) 100vw, 45vw"/></div>
    <div data-reveal="right"><Note>what’s up</Note><h2>About me</h2><p className="lead">I’m a curious person who likes design, technology and telling stories with visuals. These days, my ideas usually take shape in <mark className="figma">Figma</mark>.</p>
    <ul className="chips">{tools.map(t=><li key={t} className={t==="Figma"?"hot":""}>{t}</li>)}</ul></div></div>
  <ol className="story">{chapters.map(([y,h,t],i)=><li key={y} data-reveal={i%2?"right":"left"}><span className="year">{y}</span><h3>{h}</h3><p>{t}</p></li>)}</ol>
  <p className="lead" data-reveal="drop">Next chapter? I treat every challenge as a chance to get better.</p></section>}

export function How(){return <section><h2 data-reveal="left">How I work</h2><div className="grid gap-8 md:grid-cols-3">{how.map(([h,t],i)=>
  <div key={h} data-reveal="drop" style={{transitionDelay:`${i*180}ms`}}><div className="sticky-note"><span className={`doodle d${i}`} aria-hidden>{["?","↻","◎"][i]}</span><h3>{h}</h3><p>{t}</p></div></div>)}</div></section>}

export function Experience(){return <section><h2 data-reveal="left">Where I’ve been</h2><p className="note">scroll to stack the layers</p>
<ol className="deck">{[...experience].reverse().map(([r,c,d,t],i)=>
  <li key={c} className="layer" style={{top:`${5+i*3.5}rem`,rotate:`${i%2?1.2:-1.2}deg`}}><p className="tag">Layer {i+1}{i===experience.length-1&&", where I am now"}</p><time>{d}</time><h3>{r}</h3><p className="font-extrabold">{c}</p><p>{t}</p></li>)}</ol></section>}

export function Journey(){return <>
<section><h2 data-reveal="left">Education</h2><div className="pass" data-reveal="tilt"><p className="note">student pass</p><h3>{education.degree}</h3><p className="font-extrabold">{education.school}</p><p>{education.years}</p><span className="stamp">{education.state}</span></div></section>
<section><h2 data-reveal="left">Awards</h2>{awards.map(a=><div key={a.title} className="certificate" data-reveal="drop">
{existsSync(`public${a.photo}`)?<Image src={a.photo} alt={`Aayush’s ${a.title.toLowerCase()} for applyes.com`} width={800} height={600}/>:<p className="photo-slot">photo goes here</p>}
<div><span className="seal" aria-hidden>★</span><h3>{a.title}</h3><p className="lead">{a.for}</p><a className="btn alt mag" href={a.link} target="_blank" rel="noreferrer">Visit applyes.com</a></div></div>)}</section></>}

export const Ticker=({items}:{items:string[]})=><div className="ticker" aria-hidden><div>{[...items,...items].map((t,i)=><span key={i}>{t} ✦</span>)}</div></div>;
