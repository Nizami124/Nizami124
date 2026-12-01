import type { Metadata, Viewport } from "next";
import { Geist, Grand_Hotel } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const grandHotel = Grand_Hotel({
  variable: "--font-brand",
  weight: "400",
  subsets: ["latin", "latin-ext"],
});

export const metadata: Metadata = {
  title: "Tasgitran — Daxil ol və ya qeydiyyatdan keç",
  description:
    "Tasgitran — dostlarının foto və videolarını gör, anlarını paylaş.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="az"
      className={`${geistSans.variable} ${grandHotel.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-neutral-50 font-sans text-neutral-900">
        {children}
      </body>
    </html>
  );
}
