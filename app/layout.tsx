import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "KI-Reifegrad-Check | Digital IT Sekretariat",
  description:
    "Finden Sie in wenigen Minuten heraus, auf welcher Stufe Ihr Unternehmen in Sachen KI und Digitalisierung steht.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de">
      <body className="antialiased min-h-screen bg-background text-[#f0f0f5]">
        {children}
      </body>
    </html>
  );
}
