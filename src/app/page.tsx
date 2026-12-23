import Link from "next/link";
import {profile,services} from "@/data/portfolio";
import {projects} from "@/data/projects";
import {About,Experience,How,Journey,Note,Ticker,Work} from "@/components/ui";
export default function Home(){
  const person={"@context":"https://schema.org","@type":"Person",name:profile.name,jobTitle:profile.role,url:profile.url,sameAs:Object.values(profile.socials)};
  return <>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(person)}}/>
  <section className="hero">
    <Note className="float a">UI/UX</Note><Note className="float b">Branding</Note><Note className="float c">Graphics</Note><Note className="float d">Web layouts</Note>
    <p className="note rise">oh, hello!</p>
    <h1 className="rise">I’m Aayush<span className="select">Basnet</span></h1>
    <p className="lead rise">A creative designer in {profile.location}, making interfaces and visuals that are clear first and fun to look at.</p>
    <div className="flex flex-wrap gap-3 rise"><Link className="btn mag" href="/#work">Explore my work</Link><Link className="btn alt mag" href="/about">About me</Link></div>
    <p className="status rise">{profile.status}</p>
  </section>
  <Ticker items={services}/><About/><How/><Experience/><Journey/>
  <section id="work"><Note>explore my work!</Note><h2 className="huge echo" data-text="Featured work">Featured work</h2><Work list={projects}/></section>
  </>;
}
