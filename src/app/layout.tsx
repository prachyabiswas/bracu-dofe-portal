import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = { title: "The Duke of Edinburgh's International Award at BRAC University" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
