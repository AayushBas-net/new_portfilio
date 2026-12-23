import {mkdir,writeFile} from "node:fs/promises";
const files=["images/2.png",...["hero","logos","designsystem","wireframe","hifi"].map(n=>`binhero/${n}.png`),...["hero","overview","designsystem","hifi"].map(n=>`mustvisitnepal/${n}.png`)];
for(const f of files){
  const r=await fetch("https://basnet-aayush.com.np/"+f);
  if(!r.ok){console.warn("MISSING",f,r.status);continue}
  await mkdir("public/"+f.split("/")[0],{recursive:true});
  await writeFile("public/"+f,Buffer.from(await r.arrayBuffer()));
  console.log("saved",f);
}
