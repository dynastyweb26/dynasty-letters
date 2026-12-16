import type { Metadata } from "next";
import { RoughFilter } from "@/components/RoughFilter";
import { caveat, cormorant, inter } from "./fonts";
import "./globals.css";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Dynasty Letters | Words of Life",
    template: "%s | Dynasty Letters",
  },
  description:
    "Hand-designed greeting cards embedded with custom, powerful poetry.",
  applicationName: "Dynasty Letters",
  icons: {
    icon: [
      { url: "/brand/icons/favicon.ico", sizes: "16x16 32x32 48x48 64x64" },
      { url: "/brand/icons/icon-192.png", type: "image/png", sizes: "192x192" },
      { url: "/brand/icons/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    shortcut: "/brand/icons/favicon.ico",
    apple: [
      { url: "/brand/icons/apple-icon.png", type: "image/png", sizes: "180x180" },
    ],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${inter.variable} ${caveat.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <RoughFilter />
        {children}
      </body>
    </html>
  );
}
