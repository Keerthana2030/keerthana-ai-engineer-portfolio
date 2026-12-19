import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Keerthana Velukati | AI Engineer",
  description: "AI Engineer building intelligent applications, agentic workflows, and practical automation systems.",
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "Keerthana Velukati | AI Engineer",
    description: "Building intelligent systems that solve real-world problems.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
