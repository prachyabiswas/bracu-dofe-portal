import type { Metadata, Viewport } from "next";
import "@fontsource-variable/national-park";
import "@fontsource-variable/public-sans";
import "@fontsource/hind-siliguri/400.css";
import "@fontsource/hind-siliguri/600.css";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "The Duke of Edinburgh's International Award at BRAC University",
    template: "%s | The Award at BRAC University",
  },
  description:
    "A proposal for one website that runs the Bronze and Silver Award at BRAC University, from the first week at TARC to the certificate.",
  // This is a proposal. Search engines should not list it as if it were the University's own site.
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#54b3f2" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
