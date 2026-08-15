import type { Metadata } from "next";
import "./globals.css";

const siteUrl = process.env.GITHUB_ACTIONS === "true"
  ? "https://wonpro.github.io/doobidoo/"
  : "https://doobidoo-kids-official.wooner01.chatgpt.site/";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "DOOBIDOO | Big Adventures, Funny Battles & Endless Imagination",
  description: "Welcome to DOOBIDOO — a colorful world of dinosaurs, animals, machines, robots and playful animated adventures for kids around the world.",
  icons: { icon: "/channel-profile.jpg", shortcut: "/channel-profile.jpg" },
  openGraph: {
    title: "DOOBIDOO | Big Adventures. Funny Battles. Endless Imagination.",
    description: "Meet dinosaurs, animals, machines and more in the playful world of DOOBIDOO.",
    images: [{ url: `${siteUrl}og.png`, width: 1200, height: 630, alt: "DOOBIDOO animated adventure world" }],
    type: "website",
  },
  twitter: { card: "summary_large_image", title: "DOOBIDOO", description: "Big Adventures. Funny Battles. Endless Imagination.", images: [`${siteUrl}og.png`] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
