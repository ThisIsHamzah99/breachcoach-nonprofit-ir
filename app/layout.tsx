import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata={title:"BreachCoach | Nonprofit Incident-Response Simulator",description:"A decision-driven cybersecurity incident-response tabletop simulator for community-serving organizations."};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="en"><body>{children}</body></html>}
