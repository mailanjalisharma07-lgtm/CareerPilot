"use client";
import { useState } from "react";
import Card from "./Card";
import { careers } from "../../lib/careerpilot";

const filters = ["All", "Engineering", "Data & AI", "Design"];
export default function CareerExplorer() {
 const [category,setCategory]=useState("All");
 const shown=careers.filter(c=>category==="All" || c.category===category);
 return <section id="career-paths" className="cp-container cp-ed-explore cp-ed-reveal">
  <div className="cp-ed-section-heading"><div><span className="cp-ed-kicker">Explore possibilities</span><h2>What would you <em>like to do?</em></h2></div><p>Start with an interest, choose a career, and see the milestones that will get you there.</p></div>
  <div className="cp-ed-explore-controls"><div className="cp-ed-tabs flex flex-wrap gap-2" role="group" aria-label="Career categories">{filters.map(f=><button type="button" className={category===f?"active":""} aria-pressed={category===f} key={f} onClick={()=>setCategory(f)}>{f}</button>)}</div><span aria-live="polite">{shown.length} {shown.length===1?"pathway":"pathways"}</span></div>
  <div className="cp-career-grid cp-ed-card-grid" key={category}>{shown.map(c=><Card key={c.id} title={c.title} description={c.description} category={c.category} skills={c.skills} duration={c.duration} milestoneCount={c.milestones.length} action={{href:"/dashboard?career="+c.id,label:"Explore "+c.title}}/>)}</div>
 </section>
}
