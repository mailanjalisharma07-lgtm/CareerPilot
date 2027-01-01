"use client";
import { useEffect } from "react";

export default function Reveal() {
 useEffect(()=>{
  if(!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const nodes=document.querySelectorAll<HTMLElement>(".cp-ed-reveal");
  const observer=new IntersectionObserver(entries=>{
   entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.remove("cp-ed-waiting");entry.target.classList.add("cp-ed-revealed");observer.unobserve(entry.target);}});
  },{threshold:0.08});
  nodes.forEach(node=>{if(node.getBoundingClientRect().top>window.innerHeight){node.classList.add("cp-ed-waiting");observer.observe(node);}});
  return ()=>{observer.disconnect();nodes.forEach(node=>node.classList.remove("cp-ed-waiting"));};
 },[]);
 return null;
}
