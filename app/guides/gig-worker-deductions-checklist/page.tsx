import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "What Can Gig Workers Deduct? The Complete Checklist (2027) | GigTaxKit",
  description:
    "Every deduction Uber, DoorDash and freelance gig workers can claim: mileage, phone, gear, health insurance, retirement and more - in plain English.",
};

const DEDUCTIONS = [
  {
    title: "Mileage & vehicle",
    body: "Usually your biggest write-off. Use the standard mileage rate (72.5 cents/mile Jan-Jun 2026, 76 cents Jul-Dec) or actual expenses. Business tolls and parking add on top.",
  },
  {
    title: "Phone & internet",
    body: "Deduct the business-use share of your phone and data plan. If 60% of use is for gigs, deduct 60%.",
  },
  {
    title: "Gear & supplies",
    body: "Phone mounts, insulated delivery bags, chargers, dashcams, hot bags - ordinary and necessary equipment is deductible.",
  },
  {
    title: "Fees & subscriptions",
    body: "Platform and service fees, business parking and tolls while working, and subscriptions you use for the gig.",
  },
  {
    title: "Health insurance",
    body: "If eligible, deduct 100% of premiums for you, your spouse and dependents as an above-the-line deduction.",
  },
  {
    title: "Retirement contributions",
    body: "A SEP-IRA or Solo 401(k) lets you shelter roughly 20-25% of net earnings, lowering taxable income.",
  },
  {
    title: "Half of self-employment tax",
    body: "You can deduct 50% of what you pay in self-employment tax as an adjustment to income.",
  },
  {
    title: "Home office & QBI",
    body: "A dedicated workspace may qualify for the home office deduction; many gig workers also get the 20% qualified business income deduction.",
  },
];

const CANNOT = [
  "Commuting miles from home to your regular workplace",
  "Personal meals and everyday clothing",
  "Fines and penalties (parking tickets, traffic tickets)",
  "The personal-use portion of your phone or car",
];

const FAQS = [
  {
    q: "What is the single biggest deduction for drivers?",
    a: "Mileage. The standard mileage rate on every business mile is usually the largest write-off - and the 2026 rate changed mid-year, so split your log into two halves.",
  },
  {
    q: "Can I deduct my whole phone bill?",
    a: "Only the business-use portion. If you use the phone 60% for gigs, deduct 60%. Keep a reasonable record of the split.",
  },
  {
    q: "Do I need receipts for everything?",
    a: "Keep receipts for purchases and a contemporaneous mileage log (date, miles, purpose). Good records are what make deductions stick if questioned.",
  },
  {
    q: "Is health insurance really deductible?",
    a: "If you qualify as self-employed with a net profit, you can generally deduct 100% of premiums for yourself, spouse and dependents - above the line. Confirm eligibility for your situation.",
  },
];

export default function DeductionsChecklist() {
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
          What Can Gig Workers Deduct? The Complete Checklist
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 7 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          Every legitimate deduction lowers the profit you are taxed on. Most
          gig workers miss at least a few - and the biggest one, mileage, is
          worth real money. Here is the whole list in plain English, plus what
          you cannot claim.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            Quick answer
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">The rule:</strong> deduct ordinary
              and necessary business expenses.
            </li>
            <li>
              <strong className="text-brand-teal-deep">The biggest:</strong>{" "}
              mileage - track every business mile.
            </li>
            <li>
              <strong className="text-brand-purple">The habit:</strong> keep
              receipts and a mileage log from day one.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The golden rule: ordinary &amp; necessary
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          The IRS lets you deduct expenses that are <em>ordinary</em> (common in
          your line of work) and <em>necessary</em> (helpful and appropriate for
          your business). For a delivery driver that is miles, hot bags and a
          phone mount; for a freelancer it might be software and a home office.
          When in doubt, ask: is this a real cost of earning this income?{" "}
          <a
            href="https://www.irs.gov/businesses/small-businesses-self-employed/manage-taxes-for-your-gig-work"
            target="_blank"
            rel="noopener"
            className="font-semibold text-brand-purple underline"
          >
            (IRS: manage taxes for gig work)
          </a>
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-5xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">The checklist</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          {DEDUCTIONS.map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm transition-transform hover:-translate-y-1"
            >
              <h3 className="text-lg font-bold text-brand-purple">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{d.body}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          What you cannot deduct
        </h2>
        <ul className="mt-6 space-y-3">
          {CANNOT.map((c) => (
            <li
              key={c}
              className="flex gap-3 rounded-xl border border-line bg-white p-4 text-sm text-gray-600"
            >
              <span className="font-bold text-danger">x</span>
              {c}
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Make it stick: keep records
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          A deduction is only as good as your record of it. Keep receipts for
          purchases and a mileage log with the date, miles and business purpose
          of each trip. A simple app or spreadsheet works - the point is to
          capture it when it happens, not reconstruct it in April.
        </p>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            Start with your miles - they are the biggest lever.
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
          <Link href="/guides/quarterly-estimated-taxes-side-hustle" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            Quarterly estimated taxes &rarr;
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
          <Link href="/guides/400-rule-side-hustle-taxes" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            The $400 rule &rarr;
          </Link>
        </div>
        <p className="mt-6 text-xs italic text-gray-500">
          Educational content, not tax advice. Consult a CPA for your situation.
        </p>
      </Reveal>
    </div>
  );
}