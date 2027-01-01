"use client";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { careers } from "../../lib/careerpilot";
import { Arrow } from "./Shell";
type Progress = Record<string, number[]>;
const storageKey = "careerpilot-progress-v1";
export default function RoadmapDashboard(){
 const params=useSearchParams();
 const [selected,setSelected]=useState("frontend");
 const [progress,setProgress]=useState<Progress>({});
 const [filter,setFilter]=useState("All");
 const [query,setQuery]=useState("");
 const [startedOnly,setStartedOnly]=useState(false);
 const [ready,setReady]=useState(false);
 const [name,setName]=useState("");
 const [storageAvailable,setStorageAvailable]=useState(true);
 useEffect(()=>{
  try {
   const data=JSON.parse(localStorage.getItem(storageKey)||"{}");
   if(data && typeof data==="object" && !Array.isArray(data)){
    const clean:Progress={}; for(const c of careers){const v=data[c.id]; if(Array.isArray(v)) clean[c.id]=[...new Set<number>(v.filter((n:unknown)=>typeof n==="number"&&Number.isInteger(n)&&n>=0&&n<c.milestones.length))];} setProgress(clean);
   }
   const saved=localStorage.getItem("careerpilot-selected");
   if(careers.some(c=>c.id===saved))setSelected(saved!);
   setName(sessionStorage.getItem("careerpilot-demo-name")||"");
  }catch{setStorageAvailable(false);}
  setReady(true);
 },[]);
 useEffect(()=>{const id=params.get("career"); if(careers.some(c=>c.id===id))setSelected(id!);},[params]);
 useEffect(()=>{if(ready){try{localStorage.setItem(storageKey,JSON.stringify(progress));localStorage.setItem("careerpilot-selected",selected);}catch{setStorageAvailable(false);}}},[progress,selected,ready]);
 const career=careers.find(c=>c.id===selected)||careers[0];
 const completed=progress[career.id]||[];
 const percent=Math.round(completed.length/career.milestones.length*100);
 const visible=careers.filter(c=>(!startedOnly||(progress[c.id]||[]).length>0)&&(filter==="All"||c.category===filter)&&[c.title,c.description,...c.skills].join(" ").toLowerCase().includes(query.trim().toLowerCase()));
 function toggle(index:number){setProgress(prev=>{const current=prev[career.id]||[];return {...prev,[career.id]:current.includes(index)?current.filter(i=>i!==index):[...current,index]};});}
 return <div className="cp-container cp-workspace">
  <aside className="cp-sidebar"><div className="cp-side-label">YOUR WORKSPACE</div><a href="#roadmap" className="cp-side-active"><span className="cp-outline-grid" aria-hidden="true"/> My roadmap <Arrow/></a><a href="#explore" className="cp-side-link">Explore pathways <Arrow/></a><div className="cp-side-divider"/><span className="cp-side-label">CURRENT PATHWAY</span><strong>{career.title}</strong><div className="cp-progress"><span style={{width:percent+"%"}}/></div><small>{percent}% complete</small><div className="cp-side-info">Your progress is {storageAvailable?"saved on this browser.":"available for this visit only."}</div></aside>
  <div className="cp-work-main"><div className="cp-work-heading"><span className="cp-eyebrow">LEARNING WORKSPACE</span><h1>{name?"Welcome, "+name+".":"Your career workspace."}</h1><p>Find your focus and make steady progress, one milestone at a time.</p></div>
  <section id="explore" className="cp-explore"><div className="cp-work-title"><h2>Explore pathways</h2><span>{visible.length} available</span></div><div className="cp-filters"><div className="cp-filter-buttons">{["All","Engineering","Data & AI","Design"].map(f=><button type="button" key={f} className={filter===f?"cp-filter active":"cp-filter"} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f}</button>)}</div><label className="cp-ed-dashboard-switch"><input type="checkbox" role="switch" checked={startedOnly} onChange={e=>setStartedOnly(e.target.checked)}/><span className="cp-ed-toggle-track" aria-hidden="true"/><span>Started only</span></label><input type="search" aria-label="Search careers" placeholder="Search careers…" value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <div className="cp-dash-grid">{visible.map(c=><button type="button" key={c.id} className={"cp-select-card "+(selected===c.id?"selected":"")} aria-pressed={selected===c.id} onClick={()=>setSelected(c.id)}><span className="cp-card-top"><span className="cp-tag">{c.category}</span><span>{selected===c.id?"✓":"↗"}</span></span><strong>{c.title}</strong><span className="cp-select-description">{c.description}</span><small>{c.duration} · {c.milestones.length} milestones</small><span className="cp-progress block" aria-hidden="true"><span style={{width:Math.round((progress[c.id]||[]).length/c.milestones.length*100)+"%"}}/></span><small>{(progress[c.id]||[]).length} / {c.milestones.length} complete</small></button>)}</div>{visible.length===0&&<p className="cp-empty">{startedOnly?"No matching started pathways. Complete a milestone or turn off the switch.":"No matching pathways. Try a different search or category."}</p>}
  </section>
  <section id="roadmap" className="cp-roadmap"><div className="cp-work-title"><h2>Your roadmap</h2><button type="button" className="cp-text-btn" disabled={completed.length===0} onClick={()=>{if(window.confirm("Reset progress for this pathway?"))setProgress(prev=>({...prev,[career.id]:[]}));}}>Reset progress</button></div><div className="cp-roadmap-banner"><div><span className="cp-eyebrow">SELECTED PATHWAY</span><h2>{career.title}</h2><p>{career.description}</p><span>{career.duration} · Flexible pace</span></div><div className="cp-roadmap-progress"><strong>{percent}%</strong><div className="cp-progress" role="progressbar" aria-label="Roadmap progress" aria-valuemin={0} aria-valuemax={100} aria-valuenow={percent}><span style={{width:percent+"%"}}/></div><small aria-live="polite">{completed.length} of {career.milestones.length} milestones completed</small></div></div>
   <div className="cp-milestones">{career.milestones.map((m,i)=><article className={"cp-milestone "+(completed.includes(i)?"done":"")} key={career.id+i}><label className="cp-check"><input type="checkbox" checked={completed.includes(i)} onChange={()=>toggle(i)} aria-label={"Mark "+m.title+" complete"}/><span aria-hidden="true">{completed.includes(i)?"✓":i+1}</span></label><div><div className="cp-milestone-title"><h3>{m.title}</h3>{completed.includes(i)&&<span className="cp-completed">Completed</span>}</div><p>{m.description}</p><div className="cp-tags">{m.skills.map(s=><span key={s}>{s}</span>)}</div><details><summary>Project & learning resource</summary><p><strong>Practice:</strong> {m.project}</p><a href={m.url} target="_blank" rel="noreferrer">{m.resource} <Arrow diagonal/></a></details></div></article>)}</div>
  </section></div></div>
}
