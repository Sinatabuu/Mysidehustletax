import type { Metadata } from "next";
import Link from "next/link";
import SoftwareFinder from "@/components/SoftwareFinder";

export const metadata: Metadata = {
  title: "Which Tax Software Fits You? 4-Question Finder | GigTaxKit",
  description: "Answer four quick questions and get the right tax software for your gig work and budget - free, budget, or guided.",
};

export default function FinderPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline">&larr; Back to home</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink sm:text-5xl">Which tax software fits you?</h1>
        <p className="mt-4 text-lg text-gray-600">Four questions. One honest recommendation for your gig work and budget.</p>
      </div>
      <div className="mt-10"><SoftwareFinder /></div>
    </div>
  );
}