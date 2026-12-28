import type { Metadata } from "next";
import Link from "next/link";
import MileageLog from "@/components/MileageLog";

export const metadata: Metadata = {
  title: "Free Mileage Log for Gig Drivers (2026 Split Rates) | GigTaxKit",
  description:
    "Log business miles in your browser, split at the 2026 mid-year rate change, see your deduction live, and export a CSV for tax time.",
};

export default function MileageLogPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline">&larr; Back to home</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink sm:text-5xl">Mileage Log</h1>
        <p className="mt-4 text-lg text-gray-600">Track every business mile. Saved in your browser, split at the 2026 mid-year rate, exportable for tax time.</p>
      </div>
      <div className="mt-10"><MileageLog /></div>
      <p className="mx-auto mt-8 max-w-3xl text-xs italic text-gray-500">Keep a contemporaneous log with date, miles and business purpose. Educational tool, not tax advice.</p>
    </div>
  );
}