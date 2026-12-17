import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "Riley Learns — Your next skill starts here", description: "A playful digital skills adventure. Build typing confidence, computer know-how and online smarts through games made for ages 5–14.", applicationName: "Riley Learns" };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
