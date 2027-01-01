import Link from "next/link";
import { Arrow } from "../components/careerpilot/Shell";
import Hero from "../components/careerpilot/Hero";
import CareerExplorer from "../components/careerpilot/CareerExplorer";
import Reveal from "../components/careerpilot/Reveal";
export default function Home(){
 return <>
  <Hero/>
  <div className="cp-ed-statband"><section className="cp-container cp-stat-strip"><div><strong>6</strong><span>Career pathways</span></div><div><strong>24</strong><span>Practical milestones</span></div><div><strong>One</strong><span>Personal learning workspace</span></div></section></div>
  <CareerExplorer/>
  <section className="cp-ed-method cp-ed-reveal">
    <div className="cp-container cp-ed-method-inner"><div className="cp-ed-method-title"><span className="cp-ed-kicker">A plan, not just an idea</span><h2>Little steps.<br/><em>Lasting direction.</em></h2><p>Move beyond career confusion and give your ambition somewhere to go.</p><Link className="cp-ed-button cp-ed-button-light" href="/dashboard">Build your roadmap <Arrow diagonal/></Link></div><div className="cp-ed-method-list">{[{title:"Discover",desc:"Compare roles and pick a direction that matches your interests."},{title:"Learn",desc:"Follow a structured roadmap with skills, resources and hands-on projects."},{title:"Progress",desc:"Complete milestones and keep track of how far you’ve come."}].map((x,i)=><article key={x.title}><span aria-hidden="true" className="cp-ed-method-dot">{i+1}</span><div><h3>{x.title}</h3><p>{x.desc}</p></div></article>)}</div></div>
  </section>
  <section className="cp-container cp-ed-final cp-ed-reveal"><div><span className="cp-ed-kicker">Your next chapter</span><h2>Start wherever you are.</h2></div><Link className="cp-ed-button" href="/dashboard">Find your roadmap <Arrow diagonal/></Link></section>
  <Reveal/>
 </>;
}
