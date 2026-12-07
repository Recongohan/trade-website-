import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/sora";
import "./globals.css";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name}: India to the World`,
  description: "Import, export, sourcing and distribution from Goa, India: fragrances, garments, gypsum and interiors. A division of R GROUP OF COMPANIES.",
  openGraph: { title: `${site.name}: India to the World`, description: "Sourcing, import and export from Goa, India.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#0B1B3F", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
