"use client";
import Link from "next/link";
import { useState } from "react";
import { Arrow } from "./Shell";
import { careers } from "../../lib/careerpilot";

const focus = [
 {label:"Build", id:"frontend", caption:"Create experiences that make an impact."},
 {label:"Discover", id:"ai", caption:"Turn curiosity into intelligent solutions."},
 {label:"Design", id:"design", caption:"Shape the way people experience technology."}
];
export default function Hero(){
 const [active,setActive] = useState(0);
 const selected=focus[active];
 const career=careers.find(c=>c.id===selected.id)!;
 return <section className="cp-ed-hero">
   <div className="cp-ed-hero-photo" role="img" aria-label="Students working together in a university library"/>
   <div className="cp-ed-hero-shade" aria-hidden="true"/>
   <div className="cp-container cp-ed-hero-inner">
     <div className="cp-ed-hero-content">
       <span className="cp-ed-kicker"><span/> A better way to begin</span>
       <h1>Find your <em>direction.</em><br/>Make it yours.</h1>
       <p>Explore meaningful career paths, discover what to learn next, and build a future that feels like you.</p>
       <div className="cp-ed-hero-actions flex flex-wrap items-center gap-4">
         <Link className="cp-ed-button cp-ed-button-light" href="/dashboard">Explore careers <Arrow diagonal/></Link>
         <Link className="cp-ed-inline-link" href="#career-paths">Discover your focus <Arrow/></Link>
       </div>
     </div>
     <aside className="cp-ed-focus" aria-label="Interactive career spotlight">
       <div className="cp-ed-focus-top"><span>Find your focus</span><span className="cp-ed-live"><i/> Explore</span></div>
       <div className="cp-ed-switches flex gap-1" role="group" aria-label="Career interests">
        {focus.map((item,i)=><button key={item.id} type="button" aria-pressed={active===i} className={active===i?"cp-ed-switch active":"cp-ed-switch"} onClick={()=>setActive(i)}>{item.label}</button>)}
       </div>
       <div className="cp-ed-focus-body" key={career.id} aria-live="polite"><div className="cp-ed-focus-kicker">{career.category}</div><h2>{career.title}</h2><p>{selected.caption}</p><div className="cp-ed-focus-skills">{career.skills.map(skill=><span key={skill}>{skill}</span>)}</div><div className="cp-ed-focus-foot"><span>{career.duration}</span><Link href={"/dashboard?career="+career.id} aria-label={"Open "+career.title+" roadmap"}>View roadmap <Arrow diagonal/></Link></div></div>
     </aside>
   </div>
   <div className="cp-container cp-ed-hero-bottom"><span>Built for curious minds.</span><a href="#career-paths">Scroll to explore <span aria-hidden="true">↓</span></a></div>
 </section>;
}
