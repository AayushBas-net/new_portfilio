export type Project={slug:string;title:string;summary:string;category:string;color:string;context:string;problem:string[];solution:string;shots:[string,string][]};
const shots=(s:string,l:[string,string][])=>l.map(([f,c]):[string,string]=>[`/${s}/${f}.png`,c]);
export const projects:Project[]=[
{slug:"binhero",title:"BinHero",category:"UI/UX case study",color:"#c6f24e",summary:"Making recycling easier, and a bit more rewarding.",
context:"A smart waste management platform designed to make recycling easier, more accessible and more engaging.",
problem:["Waste mismanagement keeps harming the environment.","Recycling apps struggle to hold attention or encourage consistent action.","People lack incentives and motivation to dispose of waste correctly."],
solution:"Waste identification, recycling information, location discovery and challenges, brought into one simple experience.",
shots:shots("binhero",[["hero","Overview"],["logos","Logo and illustration"],["designsystem","Design system"],["wireframe","Low-fidelity wireframes"],["hifi","High-fidelity screens"]])},
{slug:"mustvisitnepal",title:"MustVisitNepal",category:"UI/UX case study",color:"#ffb08a",summary:"One clear place for travellers to discover Nepal.",
context:"A web gateway to Nepal’s tourism, meant to connect global travellers with authentic local adventures.",
problem:["Information is scattered across disconnected sources, so planning is hard.","Cluttered, outdated legacy tourism sites create friction.","Without category-based navigation, destinations are hard to discover."],
solution:"A clean, modern website with custom imagery, clear navigation, categorised travel styles and a streamlined journey.",
shots:shots("mustvisitnepal",[["hero","Website"],["overview","Responsive overview"],["designsystem","Design system"],["hifi","High-fidelity screens"]])}];
