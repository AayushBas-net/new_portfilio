"use client";
import {useState} from "react";
export default function CopyEmail({email}:{email:string}){
  const [msg,set]=useState("Copy email");
  return <button className="btn mag" aria-live="polite" onClick={async()=>{try{await navigator.clipboard.writeText(email);set("Copied!")}catch{set(email)}setTimeout(()=>set("Copy email"),2000)}}>{msg}</button>;
}
