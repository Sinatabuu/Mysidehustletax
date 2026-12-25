import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About | GigTaxKit",
  description:
    "Who writes GigTaxKit and why: a teacher making US tax tools plain-English for gig workers and side hustlers.",
};

export default function About() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-[#2B27AB]">
        About GigTaxKit
      </h1>
      <p className="mt-6">
        Hi, I&apos;m Sammy - a teacher and mentor. I spend my days explaining
        complicated things in plain English, and taxes are just another one of
        those things.
      </p>
      <p className="mt-4">
        GigTaxKit exists because gig workers and side hustlers deserve clear
        answers, not upsells. Every guide is written the way I would explain it
        to a student: what the rule is, why it matters, and what to do next.
      </p>
      <p className="mt-4">
        We compare the tools we recommend and say plainly when a cheaper option
        is the better choice. Some links are affiliate links - they keep this
        site free at no extra cost to you. Read our{" "}
        <Link href="/disclosure" className="text-[#2B27AB] underline">
          full disclosure
        </Link>
        .
      </p>
      <p className="mt-4 text-sm italic text-gray-500">
        We are educators, not tax professionals. Content is educational;
        consult a CPA for advice about your specific situation.
      </p>
    </div>
  );
}