import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Do I Owe Taxes on My Side Hustle? The $400 Rule Explained (2027) | GigTaxKit",
  description:
    "The $400 rule in plain English: when your side hustle must file, what self-employment tax is, and why it is based on profit not gross income.",
};

const FAQS = [
  {
    q: "Is the $400 threshold based on gross or net income?",
    a: "Net. It is your profit after legitimate business expenses - not your total earnings. Subtract miles, supplies and other costs first, then compare the result to $400.",
  },
  {
    q: "I made $300 net profit. Do I owe anything?",
    a: "You owe no self-employment tax below $400 net. But if you file a return for other reasons (like a W-2 job), that $300 is still taxable income and must be reported.",
  },
  {
    q: "Does the $400 count include my W-2 job?",
    a: "No. The $400 rule applies only to your net self-employment earnings. Your W-2 wages are separate and already have taxes withheld.",
  },
  {
    q: "What exactly is the self-employment tax rate?",
    a: "About 15.3% - 12.4% for Social Security and 2.9% for Medicare. It is calculated on your net profit via Schedule SE, on top of regular income tax.",
  },
];

export default function FortyDollarRule() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/"
          className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline"
        >
          &larr; Back to home
        </Link>
        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-brand-ink">
          Do I Owe Taxes on My Side Hustle? The $400 Rule Explained
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 5 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          One number decides whether your side hustle has to file: <strong>$400</strong>.
          But it is $400 of <em>profit</em>, not $400 of earnings - and that
          difference trips up a lot of new gig workers. Here is the whole rule
          in plain English.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            Quick answer
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">$400+ net profit:</strong> you must
              file and pay self-employment tax.
            </li>
            <li>
              <strong className="text-brand-teal-deep">Under $400 net:</strong> no
              self-employment tax, but income tax can still apply.
            </li>
            <li>
              <strong className="text-brand-purple">Remember:</strong> it is net
              (after expenses), not gross.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          What the $400 rule actually says
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          If your <strong>net earnings from self-employment are $400 or more</strong>,
          you must file a return and pay self-employment tax. You calculate it on
          Schedule SE and attach it to your Form 1040. This applies whether the
          gig is full-time, part-time, or a weekend hustle.{" "}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/manage-taxes-for-your-gig-work"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand-purple underline"
          >
            (IRS: manage taxes for gig work)
          </a>
        </p>
        <p className="mt-4 leading-relaxed text-gray-700">
          The key word is <em>net</em>. The IRS looks at your profit after
          ordinary and necessary business expenses - not the gross amount that
          hit your account.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Two different taxes, one profit number
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-brand-purple">Income tax</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              Based on your total taxable income and bracket. Applies even to
              small gig profits if you file a return for other reasons.
            </p>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold text-money">Self-employment tax</h3>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              About 15.3% for Social Security and Medicare. Only kicks in at
              $400+ net self-employment profit. This is the one the $400 rule
              controls.
            </p>
          </div>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Net, not gross - a quick example
        </h2>
        <div className="mt-6 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <p className="text-sm text-gray-600">Illustrative example, not tax advice:</p>
          <ul className="mt-4 space-y-2 font-mono text-sm">
            <li className="flex justify-between border-b border-dashed border-line pb-2">
              <span>Gig earnings (gross)</span><span className="font-bold">$600</span>
            </li>
            <li className="flex justify-between border-b border-dashed border-line pb-2">
              <span>Business expenses (miles, supplies)</span><span className="font-bold text-money">-$250</span>
            </li>
            <li className="flex justify-between pt-1">
              <span className="font-bold text-brand-ink">Net profit</span>
              <span className="font-bold text-brand-purple">$350</span>
            </li>
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-gray-600">
            $350 net is below $400, so no self-employment tax. But if this
            person also files a return for a W-2 job, the $350 is still taxable
            income. Track expenses from day one - they decide which side of the
            line you land on.
          </p>
        </div>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            Your biggest expense lever is mileage.
          </p>
          <p className="mt-2 text-sm text-gray-600">
            The 2026 rate changed mid-year. See what your miles deduct before
            you estimate profit.
          </p>
          <Link
            href="/#calculator"
            className="mt-4 inline-block rounded-lg bg-brand-teal px-5 py-2.5 font-bold text-brand-ink transition-all hover:-translate-y-0.5"
          >
            Open the mileage calculator &rarr;
          </Link>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          What to do next
        </h2>
        <ol className="mt-6 space-y-4">
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-brand-ink">1. Track every expense</h3>
            <p className="mt-1 text-sm text-gray-600">Miles, supplies, a share of your phone bill. These lower your net profit and your tax.</p>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-brand-ink">2. Set aside 25-30% of profit</h3>
            <p className="mt-1 text-sm text-gray-600">A simple rule of thumb to cover income tax plus self-employment tax so filing season is not a surprise.</p>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-brand-ink">3. Plan quarterly if you will owe $1,000+</h3>
            <p className="mt-1 text-sm text-gray-600">Estimated payments are typically due April 15, June 15, September 15 and January 15.</p>
          </li>
        </ol>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">FAQ</h2>
        <div className="mt-6 space-y-4">
          {FAQS.map((f) => (
            <details key={f.q} className="faq rounded-xl border border-line bg-white p-5 shadow-sm">
              <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-brand-ink">
                {f.q}
                <span className="faq-icon shrink-0 font-mono text-xl font-bold text-brand-purple">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{f.a}</p>
            </details>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/guides/gig-worker-deductions-checklist" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Gig worker deductions checklist &rarr;
          </Link>
          <Link href="/guides/cheapest-way-to-file-1099-nec" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Cheapest way to file &rarr;
          </Link>
          <Link href="/compare/freetaxusa-vs-turbotax" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            FreeTaxUSA vs TurboTax &rarr;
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