import type { Metadata } from "next";
import Link from "next/link";
import PinStudio from "@/components/PinStudio";

export const metadata: Metadata = {
  title: "Pin Studio - create Pinterest pins for your tax site | GigTaxKit",
  description: "Generate downloadable 2:3 Pinterest pins and SEO captions for every GigTaxKit page.",
};

export default function PinStudioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline">&larr; Back to home</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink sm:text-5xl">Pin Studio</h1>
        <p className="mt-4 text-lg text-gray-600">Pick a page, tweak the design, download the pin, copy the caption. Post to Pinterest and drive traffic.</p>
      </div>
      <div className="mt-10"><PinStudio /></div>
    </div>
  );
}