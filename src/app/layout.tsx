import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FORMORA — The creative space for designers",
  description: "Learn, connect and grow with a community built for designers.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
