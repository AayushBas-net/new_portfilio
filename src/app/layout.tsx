import type {Metadata} from "next";
import Link from "next/link";
import {profile} from "@/data/portfolio";
import Motion from "@/components/Motion";
import CopyEmail from "@/components/CopyEmail";
import "./globals.css";
const title=`${profile.name} — ${profile.role}`,description=`UI/UX and graphic designer based in ${profile.location}. ${profile.status}.`;
export const metadata:Metadata={metadataBase:new URL(profile.url),title:{default:title,template:`%s | ${profile.name}`},description,
openGraph:{title,description,type:"website",images:["/images/2.png"]},twitter:{card:"summary_large_image"},icons:{icon:"/icon.svg"}};
const nav=[["About","/about"],["Work","/#work"],["Contact","#contact"]];
export default function Layout({children}:{children:React.ReactNode}){
  return <html lang="en" suppressHydrationWarning><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400;12..96,800&family=Caveat:wght@600&display=swap"/></head>
  <body><script dangerouslySetInnerHTML={{__html:"try{if(sessionStorage.hi)document.documentElement.classList.add('seen');sessionStorage.hi=1}catch(e){}"}}/>
  <div className="loader" aria-hidden><p>oh, hello<i>.</i><i>.</i></p></div>
  <a href="#main" className="skip">Skip to content</a><div className="progress" aria-hidden/>
  <header><Link href="/" className="font-extrabold">Aayush</Link><nav aria-label="Main">{nav.map(([l,h])=><Link key={l} href={h}>{l}</Link>)}</nav></header>
  <main id="main">{children}</main>
  <footer id="contact"><div data-reveal="drop"><p className="note">got an idea?</p><h2 className="huge">Let’s talk</h2><p className="lead">Tell me what you’re making. A rough idea is a fine place to start.</p>
  <div className="flex flex-wrap gap-3"><CopyEmail email={profile.email}/><a className="btn alt mag" href={`mailto:${profile.email}`}>{profile.email}</a></div>
  <p className="links"><a href={`tel:${profile.phone.replaceAll(" ","")}`}>{profile.phone}</a>{Object.entries(profile.socials).map(([n,u])=><a key={n} href={u} target="_blank" rel="noreferrer">{n}</a>)}</p></div>
  <p>© {new Date().getFullYear()} {profile.name}, {profile.role}. <span className="note">no layers were left unnamed (ok, maybe two)</span></p></footer>
  <Motion/></body></html>;
}
