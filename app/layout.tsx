import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import PinItButton from "@/components/PinItButton";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://mysidehustletax.com"),
  other: { "p:domain_verify": "30645d5234afc4a03bf686d34ecbc0e4" },
  title: "GigTaxKit - Tax Tools for Gig Workers & Side Hustlers",
  description:
    "Plain-English tax software comparisons and a live mileage deduction calculator for Uber drivers, DoorDash couriers, freelancers and side hustlers.",
};

const NAV = [
  { href: "/#calculator", label: "Calculator" },
  { href: "/#compare", label: "Compare" },
  { href: "/#rules", label: "The Rules" },
  { href: "/#faq", label: "FAQ" },
  { href: "/resources", label: "Library" },
];

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-paper text-gray-900 antialiased">
        <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <Link href="/" className="text-xl font-extrabold tracking-tight text-brand-purple">
              Gig<span className="text-brand-teal-deep">Tax</span>Kit
            </Link>
            <nav className="hidden items-center gap-6 text-sm font-semibold text-gray-600 md:flex">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition-colors hover:text-brand-purple"
                >
                  {item.label}
                </Link>
              ))}
              <Link href="/about" className="transition-colors hover:text-brand-purple">
                About
              </Link>
            </nav>
            <Link
              href="/best/uber-doordash"
              className="rounded-lg bg-brand-purple px-4 py-2 text-sm font-bold text-white shadow-sm transition-all hover:bg-brand-purple-deep hover:shadow-md"
            >
              Best for drivers
            </Link>
          </div>
        </header>

        <main className="pt-16">{children}</main>

        <footer className="mt-20 border-t border-line bg-paper-warm">
          <div className="mx-auto max-w-6xl px-4 py-10 text-center text-xs text-gray-500">
            <p className="font-semibold text-gray-600">
              &copy; 2026 GigTaxKit &mdash; MySideHustleTax.com
            </p>
            <p className="mx-auto mt-3 max-w-2xl leading-relaxed">
              Affiliate disclosure: we earn commissions from some links at no
              extra cost to you. Prices are approximate &mdash; always confirm
              on the provider&apos;s site. Educational content, not tax advice.
            </p>
            <div className="mt-4 flex justify-center gap-5 font-semibold">
              <Link href="/about" className="text-brand-teal-deep hover:underline">About</Link>
              <Link href="/disclosure" className="text-brand-teal-deep hover:underline">Full disclosure</Link>
              <Link href="/best/uber-doordash" className="text-brand-teal-deep hover:underline">Driver guide</Link>
              <a href="https://www.pinterest.com/TaxGig/" target="_blank" rel="noopener" className="text-brand-teal-deep hover:underline">Pinterest</a>
            </div>
          </div>
        </footer>
            <PinItButton />
    </body>
    </html>
  );
}
