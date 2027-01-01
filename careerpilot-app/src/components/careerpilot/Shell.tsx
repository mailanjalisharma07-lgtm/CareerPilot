"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Brand() {
 return <Link href="/" className="cp-brand" aria-label="CareerPilot home"><span className="cp-mark" aria-hidden="true"><i/></span>Career<span>Pilot</span></Link>;
}
export function Arrow({diagonal=false}:{diagonal?:boolean}){return <span aria-hidden="true" className="cp-arrow">{diagonal?"↗":"→"}</span>;}
export function Header(){
 const path=usePathname(); const [open,setOpen]=useState(false);
 const links=[["/","Home"],["/dashboard","Roadmaps"],["/about","About"]];
 return <header className="cp-header"><div className="cp-container cp-nav"><Brand/><button type="button" className="cp-menu" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button><nav className={open?"cp-navlinks is-open":"cp-navlinks"} aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={path===href?"page":undefined}>{label}</Link>)}<Link className="cp-mobile-login" href="/login" onClick={()=>setOpen(false)}>Sign in</Link></nav><div className="cp-nav-actions"><Link href="/login" className="cp-link">Sign in</Link><Link href="/dashboard" className="cp-btn cp-btn-small">Get started <Arrow diagonal/></Link></div></div></header>
}
export function Footer(){return <footer className="cp-footer"><div className="cp-container cp-foot"><Brand/><p>Plan your next chapter with confidence.</p><nav aria-label="Footer navigation"><Link href="/dashboard">Roadmaps</Link><Link href="/about">About</Link><Link href="/login">Sign in</Link></nav></div><div className="cp-container cp-foot-bottom">© CareerPilot · Career planning prototype</div></footer>}
