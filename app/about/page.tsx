import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About | GigTaxKit",
  description:
    "GigTaxKit is written by a teacher who explains confusing money topics in plain English for gig workers and side hustlers.",
};

const PROMISES = [
  {
    title: "Plain English, always",
    body: "Every guide is written the way a teacher would explain it to a student: what the rule is, why it matters, and what to do next. No jargon without a translation.",
    tone: "text-brand-purple",
  },
  {
    title: "Honest trade-offs",
    body: "Every tool we recommend comes with its downsides spelled out. If the cheapest option is the right one for you, we will tell you - even when it pays us less.",
    tone: "text-money",
  },
  {
    title: "Free tools first",
    body: "Our mileage calculator is free, our guides are free, and our top budget pick has free federal filing. You should not have to pay to understand your taxes.",
    tone: "text-brand-teal-deep",
  },
];

export default function About() {
  return (
    <div>
      <section className="hero-mesh relative overflow-hidden text-white">
        <div className="grain" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center">
          <p className="animate-rise text-xs font-bold uppercase tracking-[0.25em] text-brand-teal">
            About GigTaxKit
          </p>
          <h1
            className="animate-rise mt-4 text-4xl font-extrabold sm:text-5xl"
            style={{ animationDelay: "0.1s" }}
          >
            Written by a teacher, not a tax salesperson
          </h1>
          <p
            className="animate-rise mt-5 text-lg text-white/80"
            style={{ animationDelay: "0.2s" }}
          >
            Hi, I am Sammy - a teacher and mentor. I spend my days explaining
            complicated things in plain English. Taxes turned out to be just
            another one of those things.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-4 py-14">
        <Reveal>
          <p className="text-lg leading-relaxed text-gray-700">
            GigTaxKit exists because gig workers and side hustlers deserve
            clear answers, not upsells. Driving for Uber, delivering for
            DoorDash, freelancing on weekends - the tax rules are the same for
            everyone, but nobody explains them simply. So I do: the $400 rule,
            the mileage deduction, the forms that matter, and which software
            actually fits your budget.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {PROMISES.map((p) => (
            <Reveal key={p.title}>
              <div className="h-full rounded-2xl border border-line bg-white p-6 shadow-sm">
                <h2 className={`text-lg font-bold ${p.tone}`}>{p.title}</h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{p.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-12 rounded-2xl bg-paper-warm p-6">
            <h2 className="text-xl font-bold text-brand-ink">How this site stays free</h2>
            <p className="mt-3 leading-relaxed text-gray-600">
              Some links on this site are affiliate links - if you buy through
              them, we earn a small commission at no extra cost to you. That
              never changes what we recommend. Read the{" "}
              <Link href="/disclosure" className="font-semibold text-brand-purple underline">
                full disclosure
              </Link>
              .
            </p>
            <p className="mt-4 text-sm italic text-gray-500">
              We are educators, not tax professionals. Content is educational;
              consult a CPA for advice about your specific situation.
            </p>
          </div>
        </Reveal>

        <Reveal>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/best/uber-doordash"
              className="rounded-lg bg-brand-purple px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-brand-purple-deep hover:shadow-md"
            >
              Read the driver guide &rarr;
            </Link>
            <Link
              href="/#calculator"
              className="font-semibold text-brand-teal-deep underline-offset-4 hover:underline"
            >
              Try the free mileage calculator
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
