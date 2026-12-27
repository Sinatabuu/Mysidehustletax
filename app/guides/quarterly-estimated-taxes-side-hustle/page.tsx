import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Quarterly Estimated Taxes for Side Hustlers: A Plain-English Guide (2027) | GigTaxKit",
  description:
    "Who must pay quarterly estimated taxes, the 2027 due dates, how much to set aside, the safe harbor rule, and how to pay - explained simply for gig workers.",
};

const DATES = [
  { period: "Jan 1 - Mar 31, 2027", due: "April 15, 2027" },
  { period: "Apr 1 - May 31, 2027", due: "June 15, 2027" },
  { period: "Jun 1 - Aug 31, 2027", due: "September 15, 2027" },
  { period: "Sep 1 - Dec 31, 2027", due: "January 18, 2028" },
];

const WAYS = [
  {
    title: "IRS Direct Pay",
    body: "Free, straight from your bank account, no sign-in required. The simplest option for most people.",
  },
  {
    title: "EFTPS",
    body: "The Electronic Federal Tax Payment System - good if you want to schedule payments ahead of time.",
  },
  {
    title: "IRS2Go app or phone",
    body: "Pay from your mobile device or by phone through an approved payment processor.",
  },
  {
    title: "Mail Form 1040-ES",
    body: "The paper route: send a check or money order with the 1040-ES voucher.",
  },
];

const FAQS = [
  {
    q: "Do I have to pay quarterly if I only have a small side hustle?",
    a: "Generally you must pay estimated taxes if you expect to owe $1,000 or more when you file. If your gig profit is small and you owe less than that, you usually do not need quarterly payments.",
  },
  {
    q: "What is the safe harbor rule?",
    a: "You avoid the underpayment penalty by paying at least 90% of this year's tax, or 100% of last year's tax (110% if your prior-year income was above $150,000). It is a predictable target if your income is steady.",
  },
  {
    q: "What if I also have a W-2 job?",
    a: "You can increase your W-4 withholding at your day job to cover the gig tax. Withholding is treated as paid evenly through the year, which can replace quarterly payments entirely.",
  },
  {
    q: "Is there a penalty for missing a payment?",
    a: "There can be an underpayment penalty (calculated on Form 2210), but no penalty applies if you owe less than $1,000 after withholding. Paying on time and using the safe harbor avoids it.",
  },
];

export default function QuarterlyTaxes() {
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
          Quarterly Estimated Taxes for Side Hustlers
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 6 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          Nobody withholds taxes from gig pay - so the IRS expects you to send
          it in yourself, four times a year. If you expect to owe $1,000 or
          more, quarterly payments keep you out of penalty territory. Here is
          the whole system in plain English.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            Quick answer
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">Who pays:</strong> anyone who
              expects to owe $1,000+ when they file.
            </li>
            <li>
              <strong className="text-brand-teal-deep">When:</strong> April 15,
              June 15, Sept 15, and mid-January.
            </li>
            <li>
              <strong className="text-brand-purple">The habit:</strong> set
              aside 25-30% of every gig payment.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The 2027 due dates
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          Estimated payments cover income in four uneven periods. For the 2027
          tax year they fall on:
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-purple text-white">
              <tr>
                <th className="p-4 font-semibold">Income period</th>
                <th className="p-4 font-semibold">Payment due</th>
              </tr>
            </thead>
            <tbody>
              {DATES.map((d) => (
                <tr key={d.due} className="border-t border-line">
                  <td className="p-4 text-gray-600">{d.period}</td>
                  <td className="p-4 font-mono font-bold text-brand-purple">{d.due}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-gray-500">
          The fourth payment lands on January 18, 2028 because the 15th falls on
          a weekend/holiday. Dates shift when the 15th is a weekend or holiday -
          always confirm on{" "}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand-teal-deep underline"
          >
            IRS.gov
          </a>
          . If you are filing 2026 taxes, the fourth 2026 payment is due January
          15, 2027.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          How much should you pay?
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          Two approaches work. The simple habit: <strong>set aside 25-30% of
          your net gig profit</strong> and send it each quarter. The precise
          method is the <strong>safe harbor</strong> - pay at least 90% of this
          year&apos;s tax, or 100% of last year&apos;s tax (110% if your
          prior-year income was above $150,000). Hit the safe harbor and you
          owe no underpayment penalty even if you end up owing more at filing.
        </p>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            Lower your profit first - it lowers every payment.
          </p>
          <p className="mt-2 text-sm text-gray-600">
            Your biggest deduction is mileage. Run your numbers before you
            estimate what to set aside.
          </p>
          <Link
            href="/#calculator"
            className="mt-4 inline-block rounded-lg bg-brand-teal px-5 py-2.5 font-bold text-brand-ink transition-all hover:-translate-y-0.5"
          >
            Open the mileage calculator &rarr;
          </Link>
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">How to pay</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {WAYS.map((w) => (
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
          The W-2 shortcut most people miss
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          If you also have a day job with a W-2, you can skip quarterly payments
          entirely: ask your employer to withhold more by updating your W-4.
          Withholding is treated as paid evenly across the year, so extra
          withholding at your job can cover your gig tax - no quarterly
          vouchers, no deadlines to remember.
        </p>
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
          <Link href="/guides/400-rule-side-hustle-taxes" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            The $400 rule &rarr;
          </Link>
          <Link href="/guides/gig-worker-deductions-checklist" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Deductions checklist &rarr;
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