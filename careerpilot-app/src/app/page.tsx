import Link from "next/link";
import { Arrow } from "../components/careerpilot/Shell";
import Hero from "../components/careerpilot/Hero";
import Card from "../components/careerpilot/Card";
import { careers } from "../lib/careerpilot";
export default function Home(){
 return <>
 <Hero/>
 <section className="cp-container cp-stat-strip"><div><strong>6</strong><span>Career pathways</span></div><div><strong>24</strong><span>Practical milestones</span></div><div><strong>One</strong><span>Personal learning workspace</span></div></section>
 <section className="cp-container cp-section"><div className="cp-section-head"><div><span className="cp-eyebrow">FIND YOUR FOCUS</span><h2>Explore career paths.</h2></div><Link href="/dashboard" className="cp-secondary">View all roadmaps <Arrow/></Link></div><div className="cp-career-grid grid gap-4">{careers.slice(0,3).map(c=><Card key={c.id} title={c.title} description={c.description} category={c.category} skills={c.skills} duration={c.duration} milestoneCount={c.milestones.length} action={{href:"/dashboard?career="+c.id,label:"Explore "+c.title}}/>)}</div></section>
 <section className="cp-method"><div className="cp-container cp-section"><div className="cp-section-head"><div><span className="cp-eyebrow">FROM INTEREST TO ACTION</span><h2>Make your next move count.</h2></div></div><div className="cp-three">{[{title:"Discover",desc:"Compare roles and pick a direction that matches your interests."},{title:"Learn",desc:"Follow a structured roadmap with skills, resources and hands-on projects."},{title:"Progress",desc:"Complete milestones and keep track of how far you’ve come."}].map((x,i)=><article key={x.title}><span className="cp-step-number">0{i+1}</span><h3>{x.title}</h3><p>{x.desc}</p></article>)}</div></div></section>
 <section className="cp-container cp-cta"><div><h2>Start building your future.</h2><p>A little clarity today makes the next step easier.</p></div><Link className="cp-btn cp-btn-light" href="/dashboard">Find your roadmap <Arrow diagonal/></Link></section>
 </>;
}
