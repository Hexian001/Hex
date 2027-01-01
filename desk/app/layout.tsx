import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hexvi Desk",
  description: "A paper-trading strategy service built on the Hexvi playbooks.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <div className="wrap">
          <header className="top">
            <Link className="brand" href="/">Hexvi Desk</Link>
            <nav className="nav">
              <Link href="/strategies">Strategies</Link>
              <Link href="/desk">Paper desk</Link>
              <Link href="/performance">Performance</Link>
              <Link href="/pricing">Pricing</Link>
              <Link href="/risk">Risk</Link>
            </nav>
          </header>
          {children}
          <footer className="footer">
            Paper trading only. Past bot results are not a promise of future profit.
          </footer>
        </div>
      </body>
    </html>
  );
}
