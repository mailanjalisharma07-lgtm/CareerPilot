import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Header, Footer } from "../components/careerpilot/Shell";

export const metadata: Metadata = { title: {default:"CareerPilot — Find your direction", template:"%s | CareerPilot"}, description:"Explore career paths, build relevant skills and track your learning journey." };
export default function RootLayout({children}:{children:ReactNode}){
 return <html lang="en"><body><a className="cp-skip" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/></body></html>;
}
