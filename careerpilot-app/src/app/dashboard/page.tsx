import type { Metadata } from "next";
import { Suspense } from "react";
import RoadmapDashboard from "../../components/careerpilot/RoadmapDashboard";
export const metadata: Metadata = {title:"Your roadmaps"};
export default function Dashboard(){return <Suspense fallback={<div className="cp-container cp-section">Loading your workspace…</div>}><RoadmapDashboard/></Suspense>}
