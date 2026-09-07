"use client";

import { DemoProvider, useDemo } from "@/lib/demo-context";
import Nav from "./Nav";
import Footer from "./Footer";
import DemoModal from "./DemoModal";

function Shell({ children }: { children: React.ReactNode }) {
  const { isOpen, openDemo, closeDemo } = useDemo();
  return (
    <>
      <Nav onWatchDemo={openDemo} />
      <main className="min-h-screen">{children}</main>
      <Footer />
      {isOpen && <DemoModal onClose={closeDemo} />}
    </>
  );
}

export default function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <DemoProvider>
      <Shell>{children}</Shell>
    </DemoProvider>
  );
}
