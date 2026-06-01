import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "React Component Usage Tracker",
  description: "Track which React components are actually used. Scan your codebase for unused components and get detailed usage statistics."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="93529abc-534c-40c7-aadc-0df15c481c0d"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
