import {profile} from "@/data/portfolio";
import {projects} from "@/data/projects";
export default function sitemap(){return ["","/about",...projects.map(p=>`/work/${p.slug}`)].map(p=>({url:profile.url+p}))}
