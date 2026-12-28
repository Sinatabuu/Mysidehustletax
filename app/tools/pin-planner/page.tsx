import type { Metadata } from "next";
import Link from "next/link";
import PinPlanner from "@/components/PinPlanner";

export const metadata: Metadata = {
  title: "30-Day Pinterest Pin Planner | GigTaxKit",
  description: "A persisted 30-day pin schedule: what to post each day, one-click captions, and mark-as-posted tracking.",
};

export default function PlannerPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline">&larr; Back to home</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink sm:text-5xl">30-Day Pin Planner</h1>
        <p className="mt-4 text-lg text-gray-600">Your daily posting schedule. Make the pin, copy the caption, post it, mark it done.</p>
      </div>
      <div className="mt-10"><PinPlanner /></div>
    </div>
  );
}