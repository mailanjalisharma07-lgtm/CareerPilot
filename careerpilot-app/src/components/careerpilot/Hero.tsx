import Link from "next/link";
import { Arrow } from "./Shell";

export default function Hero(){
 return <section className="cp-container cp-hero relative">
  <div className="cp-hero-copy min-w-0"><div className="cp-eyebrow"><span className="cp-dot"/> CAREER PLANNING, MADE CLEAR</div><h1>Your ambition.<br/><em>A clear direction.</em></h1><p>Find a career that fits you, learn the skills that matter, and turn your next move into a plan.</p><div className="cp-hero-actions flex flex-wrap"><Link href="/dashboard" className="cp-btn">Explore career paths <Arrow diagonal/></Link><Link href="/about" className="cp-secondary">How it works <Arrow/></Link></div><div className="cp-hero-note"><span className="cp-mini-check">✓</span> Free to explore. Start at your own pace.</div></div>
  <div className="cp-hero-visual" role="img" aria-label="Students collaborating on their future at a study table"><div className="cp-photo-overlay"><span>YOUR CAREER, YOUR PACE</span></div><div className="cp-float-card"><div className="cp-float-top"><span className="cp-float-icon"><span/></span><div><strong>Your learning journey</strong><small>Example roadmap</small></div></div><div className="cp-progress"><span style={{width:"50%"}}/></div><div className="cp-float-bottom"><span>2 of 4 milestones</span><strong>50%</strong></div></div></div>
 </section>;
}
