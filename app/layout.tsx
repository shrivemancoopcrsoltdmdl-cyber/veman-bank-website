import type { Metadata } from "next";
import "@fontsource/noto-sans-kannada/400.css";
import "@fontsource/noto-sans-kannada/500.css";
import "@fontsource/noto-sans-kannada/600.css";
import "@fontsource/noto-sans-kannada/700.css";
import "./globals.css";
export const metadata: Metadata = {
  title: "Shri Veman Co-op. Credit Society Ltd. | Mudalagi",
  description:
    "Compare deposit and loan rates, calculate estimates, find branches and explore 25 years of Shri Veman in Mudalagi.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body id="home">{children}</body>
    </html>
  );
}
