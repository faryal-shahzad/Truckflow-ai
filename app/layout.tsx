import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";

export const metadata: Metadata = {
  title: "TruckFlow AI — AI Operations for Modern Carriers",
  description:
    "From available truck to completed load — coordinated by AI. Find better loads, analyze profitability, negotiate smarter, and automate the repetitive work between booking and delivery.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
