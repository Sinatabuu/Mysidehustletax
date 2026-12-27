import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "TurboTax Self-Employed Review (2027): Worth It for One 1099? | GigTaxKit",
  description:
    "An honest TurboTax Self-Employed review for gig workers: what it does well, where it costs you, and when a free option gets the same refund.",
};

const tt = products.find((p) => p.name.toLowerCase().includes("turbotax"));
const ftu = products.find((p) => p.name.toLowerCase().includes("freetaxusa"));
const ttHref =
  tt && tt.affiliateUrl && tt.affiliateUrl !== "#"
    ? tt.affiliateUrl
    : "https://turbotax.intuit.com/";
const ftuHref =
  ftu && ftu.affiliateUrl && ftu.affiliateUrl !== "#"
    ? ftu.affiliateUrl
    : "https://www.freetaxusa.com/";

const WELL = [
  {
    title: "Guided interview flow",
    body: "The calmest first-filing experience. It asks plain questions and fills the forms for you, which matters if tax forms make you anxious.",
  },
  {
    title: "Gig expense finder",
    body: "Built to surface the deductions gig workers miss - miles, supplies, a share of your phone - so you claim what you are entitled to.",
  },
  {
    title: "Expert-help add-ons",
    body: "Optional live expert help is available if you want a human to review or finish your return, for an added fee.",
  },
];

const SHORT = [
  "The most expensive self-employment option by a wide margin",
  "Upsells and add-ons at checkout can raise the final price",
  "The tax outcome is identical to free federal options",
];

const FAQS = [
  {
    q: "Is TurboTax Self-Employed worth it for a single 1099?",
    a: "Only if you want the guided experience. For one 1099-NEC, a free federal option files the same Schedule C and gets the same refund. Pay for TurboTax if the hand-holding is worth the premium to you.",
  },
  {
    q: "Will TurboTax get me a bigger refund than free software?",
    a: "No. Both file the same forms under the same rules. Your refund comes from your income and deductions, not the software. The difference is guidance, not outcome.",
  },
  {
    q: "What does it actually cost?",
    a: "The self-employed tier starts around $129 for federal, plus a per-state fee, and add-ons can raise the total. Prices change during filing season - confirm on the official site.",
  },
  {
    q: "What is the cheaper alternative?",
    a: "FreeTaxUSA files federal free including Schedule C, with a small flat state fee. For most gig workers it reaches the same result for far less.",
  },
];

export default function TurboTaxReview() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline"
        >
          &larr; Back to home
        </Link>
        <p className="mt-4 text-xs italic text-gray-500">
          We may earn a commission from links on this page, at no extra cost to
          you. It never changes our verdict.
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-brand-ink">
          TurboTax Self-Employed Review (2027)
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 6 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          TurboTax Self-Employed is the most polished way to file gig income -
          and the most expensive. The honest question is not whether it works
          (it does), but whether you need what you are paying for. Here is the
          straight answer.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            The verdict
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">The good:</strong> the calmest
              guided filing experience for gig workers.
            </li>
            <li>
              <strong className="text-brand-teal-deep">The catch:</strong> the
              most expensive option, and the refund is the same.
            </li>
            <li>
              <strong className="text-brand-purple">Verdict:</strong> worth it
              only if you genuinely want hand-holding.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">At a glance</h2>
        <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-brand-ink">
              {tt?.name ?? "TurboTax Self-Employed"}
            </h3>
            <span className="font-mono text-xl font-extrabold text-brand-purple">
              {tt?.price ?? "from ~$129"}
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-600">
            {tt?.bestFor ?? "First-time filers who want hand-holding"}
          </p>
          <ul className="mt-4 space-y-2 text-sm text-gray-600">
            {(tt?.pros ?? []).map((pro) => (
              <li key={pro} className="flex gap-2">
                <span className="font-bold text-money">+</span>
                {pro}
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <AffiliateButton href={ttHref} label="Check TurboTax price" />
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          What it does well
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          {WELL.map((w) => (
            <div
              key={w.title}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-bold text-brand-purple">{w.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{w.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Where it falls short
        </h2>
        <ul className="mt-6 space-y-3">
          {SHORT.map((s) => (
            <li
              key={s}
              className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm text-gray-600"
            >
              <span className="font-bold text-danger">x</span>
              {s}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The honest math
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          TurboTax and a free option put the same numbers on the same Schedule
          C and Schedule SE. The IRS does not care which logo was on the screen.
          You are paying for guidance and peace of mind - not a bigger refund.
          If you can follow plain instructions, the free path reaches the
          identical result.
        </p>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            See the head-to-head before you decide.
          </p>
          <Link
            href="/compare/freetaxusa-vs-turbotax"
            className="mt-4 inline-block rounded-lg bg-brand-teal px-5 py-2.5 font-bold text-brand-ink transition-all hover:-translate-y-0.5"
          >
            FreeTaxUSA vs TurboTax &rarr;
          </Link>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Who should buy, who should skip
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-brand-purple">Buy it if</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>It is your first time filing self-employment income</li>
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>You want to be walked through every question</li>
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>Live expert help is worth the premium to you</li>
            </ul>
          </div>
          <div className="rounded-2xl border-2 border-money bg-white p-6 shadow-sm ring-4 ring-money/10">
            <h3 className="text-lg font-bold text-money">Skip it if</h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You are comfortable reading plain instructions</li>
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You want the lowest cost to file correctly</li>
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You would rather keep the fee in your pocket</li>
            </ul>
            <div className="mt-5">
              <AffiliateButton href={ftuHref} label="Try FreeTaxUSA free" />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">FAQ</h2>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="faq rounded-xl border border-line bg-white p-5 shadow-sm"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-brand-ink">
                {f.q}
                <span className="faq-icon shrink-0 font-mono text-xl font-bold text-brand-purple">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/compare/freetaxusa-vs-turbotax" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            FreeTaxUSA vs TurboTax &rarr;
          </Link>
          <Link href="/guides/cheapest-way-to-file-1099-nec" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Cheapest way to file &rarr;
          </Link>
          <Link href="/best/uber-doordash" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Full driver guide &rarr;
          </Link>
        </div>
        <p className="mt-6 text-xs italic text-gray-500">
          Educational content, not tax advice. Consult a CPA for your situation.
        </p>
      </Reveal>
    </div>
  );
}