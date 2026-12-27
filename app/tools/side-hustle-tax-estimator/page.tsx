import type { Metadata } from "next";
import Link from "next/link";
import TaxEstimator from "@/components/TaxEstimator";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Side Hustle Tax Estimator (2027): SE + Federal + State, Live | GigTaxKit",
  description:
    "Free interactive estimator: enter gig income, miles and expenses to see self-employment, federal and state tax plus your quarterly set-aside, live.",
};

export default function EstimatorPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <div className="mx-auto max-w-3xl text-center">
        <Link href="/" className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline">&larr; Back to home</Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink sm:text-5xl">
          Side Hustle Tax Estimator
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          Drag the sliders. Watch your self-employment, federal and state tax
          update live - and see exactly what to set aside each quarter.
        </p>
      </div>

      <div className="mt-10">
        <TaxEstimator />
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <div className="rounded-2xl bg-paper-warm p-6">
          <h2 className="text-xl font-bold text-brand-ink">How to read this</h2>
          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Your deductions (miles plus expenses) lower your net profit. That
            profit drives self-employment tax (about 15.3%) and income tax.
            The estimator applies the half-SE-tax adjustment and the 20% QBI
            deduction when toggled. It estimates tax on gig profit only - your
            full return also includes W-2 income, the standard deduction and
            credits. Use it to plan, then confirm with a CPA.
          </p>
          <div className="mt-5 flex flex-wrap gap-4">
            <Link href="/guides/quarterly-estimated-taxes-side-hustle" className="font-semibold text-brand-purple underline-offset-4 hover:underline">Quarterly taxes guide &rarr;</Link>
            <Link href="/guides/gig-worker-deductions-checklist" className="font-semibold text-brand-purple underline-offset-4 hover:underline">Deductions checklist &rarr;</Link>
            <Link href="/compare/freetaxusa-vs-turbotax" className="font-semibold text-brand-purple underline-offset-4 hover:underline">Pick filing software &rarr;</Link>
          </div>
        </div>
      </Reveal>
    </div>
  );
}