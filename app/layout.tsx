import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Abdul Kalam | Academic Portfolio",
  description:
    "Academic profile of Abdul Kalam, Assistant Professor, educator, researcher and academic mentor.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
