import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "Launch Craft Digital Agency | Build Your Presence. Create Your Growth.",
  description: "Launch Craft helps ambitious businesses grow with professional websites, AI-powered UGC-style video ads, and digital strategy.",
  openGraph: { title: "Launch Craft Digital Agency", description: "Websites and creative AI-powered video ads for growing businesses.", type: "website" }
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
