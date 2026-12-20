import type { Metadata, Viewport } from "next";
import "./globals.css";
import RegisterSW from "@/components/RegisterSW";

export const metadata: Metadata = {
  title: "All-in-One Hub",
  description: "All apps and websites in one place",
  manifest: "/manifest.webmanifest",
  icons: {
    icon: "/pwa-icon?size=192",
    apple: "/pwa-icon?size=192",
  },
  appleWebApp: {
    capable: true,
    title: "All-in-One",
    statusBarStyle: "black-translucent",
  },
};

export const viewport: Viewport = {
  themeColor: "#7c3aed",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <RegisterSW />
        {children}
      </body>
    </html>
  );
}