import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Kalam | Academic Portfolio",
  description: "Academic portfolio of Abdul Kalam, Assistant Professor with 15 years of experience.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
