import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { initialTheme } from "../lib/theme";
import "./globals.css";
import "./travel.css";
import "./account.css";
import "./mobile.css";
import "./guest.css";
import "./header.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  title: "Gojo — Stays, events & tours in Ethiopia",
  description: "Discover stays, local events, guided hikes and tour companies across Ethiopia.",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script id="gojo-theme" dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
