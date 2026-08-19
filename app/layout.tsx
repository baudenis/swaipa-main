import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.scss";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SWAIPA — pasirinkite portalą",
  description:
    "Atraskite Swaipa portalus ir pasiūlymus vienoje vietoje.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="lt" className={geist.variable}>
      <body>{children}</body>
    </html>
  );
}
