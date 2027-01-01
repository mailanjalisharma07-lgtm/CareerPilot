import Link from "next/link";
import { Brand } from "./Shell";

export default function Footer(){
 return <footer className="cp-footer">
   <div className="cp-container cp-foot flex flex-wrap items-center justify-between">
     <Brand/><p>Plan your next chapter with confidence.</p>
     <nav aria-label="Footer navigation">
       <Link href="/dashboard">Roadmaps</Link>
       <Link href="/about">About</Link>
       <Link href="/login">Sign in</Link>
     </nav>
     <div className="flex items-center gap-3">
       <a href="https://github.com/mailanjalisharma07-lgtm/CareerPilot" target="_blank" rel="noreferrer" aria-label="CareerPilot on GitHub" className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#dbe2db] text-[#173e32] hover:bg-[#e3ebe3]">
         <svg aria-hidden="true" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.8c0-1.1.1-1.6-.5-2.2 3-.3 6-1.5 6-6.7a5.2 5.2 0 0 0-1.4-3.6c.1-.4.6-1.7-.1-3.5 0 0-1.1-.4-3.7 1.4a13 13 0 0 0-6.6 0C6.1 1.8 5 2.2 5 2.2c-.7 1.8-.2 3.1-.1 3.5A5.2 5.2 0 0 0 3.5 9.3c0 5.2 3 6.4 6 6.7-.5.5-.6 1.1-.5 2.2V22"/></svg>
       </a>
       <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn website" className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-[#dbe2db] text-[#173e32] hover:bg-[#e3ebe3] font-semibold text-xs">in</a>
     </div>
   </div>
   <div className="cp-container cp-foot-bottom">© CareerPilot · Career planning prototype</div>
 </footer>
}
