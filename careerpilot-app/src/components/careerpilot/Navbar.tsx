"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Brand, Arrow } from "./Shell";

export default function Navbar(){
 const path=usePathname(); const [open,setOpen]=useState(false);
 const links=[["/","Home"],["/dashboard","Roadmaps"],["/about","About"]];
 return <header className="cp-header relative z-10"><div className="cp-container cp-nav flex items-center justify-between"><Brand/><button type="button" className="cp-menu" aria-label={open?"Close navigation":"Open navigation"} aria-expanded={open} onClick={()=>setOpen(!open)}><span/><span/></button><nav className={open?"cp-navlinks is-open":"cp-navlinks"} aria-label="Main navigation">{links.map(([href,label])=><Link key={href} href={href} onClick={()=>setOpen(false)} aria-current={path===href?"page":undefined}>{label}</Link>)}<Link className="cp-mobile-login" href="/login" onClick={()=>setOpen(false)}>Sign in</Link></nav><div className="cp-nav-actions"><Link href="/login" className="cp-link inline-flex items-center gap-2"><span aria-hidden="true" className="inline-flex h-5 w-5 items-center justify-center rounded-full border border-current text-xs">○</span>Sign in</Link><Link href="/dashboard" className="cp-btn cp-btn-small">Get started <Arrow diagonal/></Link></div></div></header>
}
