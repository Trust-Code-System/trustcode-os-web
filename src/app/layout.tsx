import type { Metadata } from "next";
import { JetBrains_Mono, Manrope } from "next/font/google";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";

import { Providers } from "./providers";
import "./globals.css";
import "../styles/dashboard.css";
import "../styles/reference-ui.css";
import { themeBootstrap } from "@/lib/ui/theme-bootstrap";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });

export const metadata: Metadata = {
  title: { default: "TrustCode OS", template: "%s · TrustCode OS" },
  description: "Agency operations workspace for TrustCode System Limited",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en" className={`${manrope.variable} ${jetbrains.variable}`} suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: themeBootstrap }} />
        <a className="skip-link" href="#main-content">Skip to main content</a>
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
