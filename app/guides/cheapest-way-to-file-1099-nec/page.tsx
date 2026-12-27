import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Cheapest Way to File Taxes With 1099-NEC Income (2027) | GigTaxKit",
  description:
    "File self-employment income for $0 federal. A teacher walks through the cheapest correct way to file 1099-NEC gig income, step by step.",
};

const ftu = products.find((p) => p.name.toLowerCase().includes("freetaxusa"));
const ts = products.find((p) => p.name.toLowerCase().includes("taxslayer"));
const tt = products.find((p) => p.name.toLowerCase().includes("turbotax"));

const ftuHref =
  ftu && ftu.affiliateUrl && ftu.affiliateUrl !== "#"
    ? ftu.affiliateUrl
    : "https://www.freetaxusa.com/";
const tsHref =
  ts && ts.affiliateUrl && ts.affiliateUrl !== "#"
    ? ts.affiliateUrl
    : "https://www.taxslayer.com/";

const STEPS = [
  {
    n: "1",
    title: "Gather your numbers",
    body: "Collect every 1099-NEC and 1099-K, plus your own records of income that never got a form. Add your mileage log and receipts for business expenses. All of it is taxable even without paperwork.",
  },
  {
    n: "2",
    title: "Pick a free-federal program",
    body: "FreeTaxUSA files federal for free and includes Schedule C - the self-employment form. You only pay a small flat fee for the state return. This is the cheapest correct path for most gig workers.",
  },
  {
    n: "3",
    title: "Enter income and expenses",
    body: "Report your gross gig income, then subtract legitimate business expenses: miles, phone mount, insulated bags, a share of your phone bill. The result is your taxable profit.",
  },
  {
    n: "4",
    title: "Claim the mileage deduction",
    body: "This is the biggest lever. The 2026 rate changed mid-year (72.5 cents Jan-Jun, 76 cents Jul-Dec), so split your miles into two buckets. Run the numbers in our free calculator first.",
  },
  {
    n: "5",
    title: "Review and e-file",
    body: "The program fills Schedule C and Schedule SE for you. Double-check the profit figure, then e-file. If your net profit is $400 or more, you owe self-employment tax on top of income tax.",
  },
];

const FAQS = [
  {
    q: "Is free federal filing really enough for 1099-NEC income?",
    a: "Yes. FreeTaxUSA includes Schedule C at no federal cost, which is exactly the form 1099-NEC gig income needs. You pay only a small state fee. Confirm current pricing on the official site.",
  },
  {
    q: "What if I got no 1099 at all?",
    a: "You still owe tax on every dollar of profit. The form threshold only decides whether a client or platform sends paperwork - it never decides whether income is taxable.",
  },
  {
    q: "When is paying for software worth it?",
    a: "Only if you want guided, interview-style hand-holding or expert-help add-ons. The tax outcome is identical. If you can follow plain instructions, the free path gets you to the same refund.",
  },
  {
    q: "Do I need to pay quarterly?",
    a: "If you expect to owe $1,000 or more for the year, plan for estimated payments - typically April 15, June 15, September 15 and January 15 - to avoid penalties.",
  },
];

export default function Cheapest1099Nec() {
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
          Cheapest Way to File Taxes With 1099-NEC Income (2027)
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 6 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          You do not need expensive software to file gig income correctly. The
          cheapest correct path is free federal filing with a program that
          handles Schedule C - and keeping every deduction you are entitled to.
          Here is the whole thing, step by step.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            The cheapest correct path
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">$0 federal:</strong> FreeTaxUSA
              includes Schedule C for free.
            </li>
            <li>
              <strong className="text-brand-teal-deep">Low flat price:</strong>{" "}
              TaxSlayer Self-Employed if you prefer a paid budget option.
            </li>
            <li>
              <strong className="text-brand-purple">Skip the premium:</strong>{" "}
              TurboTax changes the guidance, not your refund.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          What 1099-NEC actually means
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          NEC stands for <em>nonemployee compensation</em>. It is the form a
          client or platform sends when they paid you as an independent
          contractor rather than an employee. Nobody withheld taxes from that
          money - so you report it yourself on Schedule C, and you pay both
          income tax and self-employment tax on your <em>profit</em>.
        </p>
        <p className="mt-4 leading-relaxed text-gray-700">
          The key word is profit. Every legitimate business expense lowers the
          number you are taxed on. That is why the cheapest filing is not just
          about the software price - it is about claiming every deduction.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The price of doing it right
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-purple text-white">
              <tr>
                <th className="p-4 font-semibold">Option</th>
                <th className="p-4 font-semibold">Price</th>
                <th className="p-4 font-semibold">Best for</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <td className="p-4 font-semibold text-money">{ftu?.name ?? "FreeTaxUSA"}</td>
                <td className="p-4 font-mono font-bold text-money">{ftu?.price ?? "Free federal"}</td>
                <td className="p-4 text-gray-600">{ftu?.bestFor ?? "Budget filers"}</td>
              </tr>
              <tr className="border-t border-line">
                <td className="p-4 font-semibold text-brand-teal-deep">{ts?.name ?? "TaxSlayer"}</td>
                <td className="p-4 font-mono font-bold text-brand-teal-deep">{ts?.price ?? "Low flat price"}</td>
                <td className="p-4 text-gray-600">{ts?.bestFor ?? "Value filers"}</td>
              </tr>
              <tr className="border-t border-line">
                <td className="p-4 font-semibold text-brand-purple">{tt?.name ?? "TurboTax"}</td>
                <td className="p-4 font-mono font-bold text-brand-purple">{tt?.price ?? "Premium"}</td>
                <td className="p-4 text-gray-600">{tt?.bestFor ?? "Guided filers"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-gray-500">
          Prices are approximate and change during filing season - always
          confirm on the provider&apos;s official site.
        </p>
        <div className="mt-6 flex flex-col gap-4 sm:flex-row">
          <AffiliateButton href={ftuHref} label="Try FreeTaxUSA free" />
          <AffiliateButton href={tsHref} label="Check TaxSlayer price" />
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The free path, step by step
        </h2>
        <ol className="mt-6 space-y-5">
          {STEPS.map((s) => (
            <li key={s.n} className="rounded-2xl border border-line bg-white p-5 shadow-sm">
              <div className="flex items-start gap-4">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-purple font-mono font-bold text-white">
                  {s.n}
                </span>
                <div>
                  <h3 className="font-bold text-brand-ink">{s.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-gray-600">{s.body}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            Run your mileage numbers before you file.
          </p>
          <p className="mt-2 text-sm text-gray-600">
            The deduction is worth real money and the 2026 rate changed
            mid-year. Our calculator splits it for you.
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
          <Link href="/reviews/turbotax-self-employed" className="font-semibold text-brand-purple underline-offset-4 hover:underline">
            TurboTax Self-Employed review &rarr;
          </Link>
          <Link
            href="/best/uber-doordash"
            className="font-semibold text-brand-purple underline-offset-4 hover:underline"
          >
            Full driver guide &rarr;
          </Link>
          <Link
            href="/compare/freetaxusa-vs-turbotax"
            className="font-semibold text-brand-purple underline-offset-4 hover:underline"
          >
            FreeTaxUSA vs TurboTax &rarr;
          </Link>
        </div>
        <p className="mt-6 text-xs italic text-gray-500">
          Educational content, not tax advice. Consult a CPA for your situation.
        </p>
      </Reveal>
    </div>
  );
}