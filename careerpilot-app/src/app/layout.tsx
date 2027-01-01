import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "./editorial.css";
import Navbar from "../components/careerpilot/Navbar";
import Footer from "../components/careerpilot/Footer";

export const metadata: Metadata = { title: {default:"CareerPilot — Find your direction", template:"%s | CareerPilot"}, description:"Explore career paths, build relevant skills and track your learning journey." };
export default function RootLayout({children}:{children:ReactNode}){
 return <html lang="en"><body><a className="cp-skip" href="#main">Skip to content</a><Navbar/><main id="main">{children}</main><Footer/></body></html>;
}
