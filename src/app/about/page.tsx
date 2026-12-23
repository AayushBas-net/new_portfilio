import {About,Experience,How,Journey} from "@/components/ui";
import {profile,services} from "@/data/portfolio";
export const metadata={title:"About",alternates:{canonical:"/about"}};
export default function Page(){return <><section><h1>From curiosity to design</h1><p className="lead">{profile.story}</p></section><About/>
<section><h2>What I love designing</h2><ul className="chips big">{services.map(s=><li key={s} data-reveal="tilt">{s}</li>)}</ul></section><How/><Experience/><Journey/></>}
