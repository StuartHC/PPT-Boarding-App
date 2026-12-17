import type { Metadata, Viewport } from "next";
import "@fontsource/nunito/latin-400.css";
import "@fontsource/nunito/latin-ext-400.css";
import "@fontsource/nunito/latin-600.css";
import "@fontsource/nunito/latin-ext-600.css";
import "@fontsource/nunito/latin-700.css";
import "@fontsource/nunito/latin-ext-700.css";
import "@fontsource/nunito/latin-800.css";
import "@fontsource/nunito/latin-ext-800.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Premier Pet Travel · Boarding",
  applicationName: "PPT Boarding",
  robots: { index: false, follow: false },
  icons: { icon: "/logo.png", apple: "/logo.png" },
  appleWebApp: { capable: true, title: "PPT Boarding", statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#182435" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
