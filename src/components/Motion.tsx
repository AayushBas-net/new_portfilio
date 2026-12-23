"use client";
import {useEffect} from "react";
import {usePathname} from "next/navigation";
export default function Motion(){
  const path=usePathname();
  useEffect(()=>{
    const root=document.documentElement;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    root.classList.add("js");
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.08});
    document.querySelectorAll("[data-reveal]").forEach(el=>io.observe(el));
    const move=(e:PointerEvent)=>{
      if(e.pointerType!=="mouse")return;
      root.style.setProperty("--mx",String(e.clientX/innerWidth-.5));
      root.style.setProperty("--my",String(e.clientY/innerHeight-.5));
      document.querySelectorAll<HTMLElement>(".mag").forEach(m=>{
        const r=m.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
        m.style.translate=Math.hypot(x,y)<90?`${x*.18}px ${y*.25}px`:"0px";
      });
    };
    addEventListener("pointermove",move);
    return()=>{io.disconnect();removeEventListener("pointermove",move)};
  },[path]);
  return null;
}
