import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Recruiter Pipeline Copilot",
  description: "Upload your pipeline CSVs to get a clean dashboard with next steps"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${spaceGrotesk.className} bg-slate-50 text-slate-900`}>{children}</body>
    </html>
  );
}
