import Link from "next/link";

export function Brand() {
 return <Link href="/" className="cp-brand" aria-label="CareerPilot home"><span className="cp-mark" aria-hidden="true"><i/></span>Career<span>Pilot</span></Link>;
}
export function Arrow({diagonal=false}:{diagonal?:boolean}){return <span aria-hidden="true" className="cp-arrow">{diagonal?"↗":"→"}</span>;}
