import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import MileageCalculator from "@/components/MileageCalculator";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Best Tax Software for Uber & DoorDash Drivers (2027) | GigTaxKit",
  description:
    "A teacher's plain-English guide to filing 2026 gig-work taxes: which software fits your budget, the mid-year mileage rate change, and the $400 rule.",
};

const officialFor = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("freetaxusa")) return "https://www.freetaxusa.com/";
  if (n.includes("turbotax")) return "https://turbotax.intuit.com/";
  if (n.includes("taxslayer")) return "https://www.taxslayer.com/";
  if (n.includes("h&r") || n.includes("hrblock") || n.includes("block"))
    return "https://www.hrblock.com/";
  return "https://www.irs.gov/freefile";
};

const hrefFor = (p: { name: string; affiliateUrl: string }) =>
  p.affiliateUrl && p.affiliateUrl !== "#" ? p.affiliateUrl : officialFor(p.name);

const reviewFor = (name: string) => {
  const n = name.toLowerCase();
  if (n.includes("freetaxusa"))
    return {
      verdict: "Best for most drivers",
      body: "Free federal filing that actually includes Schedule C - the form gig drivers need. Answer questions on screen, claim your mileage deduction, and file without paying a cent for federal. The trade-off: no live phone hand-holding, and state returns cost a small fee. If you are comfortable reading plain instructions, this is the value pick.",
      label: "Try FreeTaxUSA free",
      best: true,
    };
  if (n.includes("turbotax"))
    return {
      verdict: "Best guidance",
      body: "The interview-style flow is the calmest first filing experience, and its expense finder is built for gig work. If tax forms make you anxious, the hand-holding may be worth it. The trade-off: it is the most expensive option by far, and you should watch for upsells at checkout.",
      label: "Check TurboTax price",
      best: false,
    };
  if (n.includes("taxslayer"))
    return {
      verdict: "Best middle ground",
      body: "A low flat price with full self-employment support. Less guidance than TurboTax, more structure than a spreadsheet. A good fit if you have filed once before and just need Schedule C handled correctly without paying premium prices.",
      label: "Check TaxSlayer price",
      best: false,
    };
  if (n.includes("h&r") || n.includes("hrblock") || n.includes("block"))
    return {
      verdict: "Best human backup",
      body: "Solid online self-employment tier with a unique advantage: physical offices. If you get stuck, you can talk to a real person in your neighborhood. The trade-off: the online self-employed tier costs more than the budget options, so you are paying for that safety net.",
      label: "Check H&R Block price",
      best: false,
    };
  return {
    verdict: "Worth a look",
    body: "Compare this option against your budget and filing needs. Confirm current features, state filing fees and self-employment support on the provider's official site before you buy.",
    label: "Check price",
    best: false,
  };
};

const FAQS = [
  {
    q: "I earned under $20,000 and got no 1099. Do I still file?",
    a: "If your net gig profit is $400 or more, yes. No form is required for the income to be taxable - the reporting threshold only decides whether the platform sends paperwork.",
  },
  {
    q: "Do I pay the 15.3% on everything I earned?",
    a: "No - on your profit after deductions. That is why tracking miles matters so much: the mileage deduction can erase thousands of dollars of taxable profit.",
  },
  {
    q: "Which miles count as business miles?",
    a: "Miles driven while working: trips with passengers, deliveries, and driving between gigs. Your commute from home to your regular workplace does not count. Keep a log with dates, miles and purpose.",
  },
  {
    q: "When are quarterly estimated taxes due?",
    a: "Typically April 15, June 15, September 15 and January 15. If you expect to owe $1,000 or more for the year, plan for these payments to avoid penalties.",
  },
];

export default function UberDoorDashGuide() {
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
          you. It never changes our rankings.
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-brand-ink">
          Best Tax Software for Uber &amp; DoorDash Drivers (2027)
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 8 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          Driving for Uber or delivering for DoorDash means nobody withholds
          taxes from your pay - you are the payroll department now. The good
          news: the right software handles the scary forms (Schedule C and
          Schedule SE) for you, and the biggest deduction - your miles - is
          worth real money this year.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            Quick answer
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">Tightest budget:</strong>{" "}
              FreeTaxUSA - free federal filing, even with self-employment income.
            </li>
            <li>
              <strong className="text-brand-purple">Most hand-holding:</strong>{" "}
              TurboTax Self-Employed - best guided experience, highest price.
            </li>
            <li>
              <strong className="text-brand-teal-deep">Middle ground:</strong>{" "}
              TaxSlayer Self-Employed - low flat price, full Schedule C support.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Why gig taxes are different (in plain English)
        </h2>
        <ol className="mt-6 space-y-5">
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-brand-teal-deep">
              1. No form does not mean no tax
            </h3>
            <p className="mt-2 text-gray-600">
              Platforms only send a 1099-K if you earned over $20,000 with more
              than 200 transactions. Earned less? You still owe tax on every
              dollar - the threshold is about paperwork, not liability.{" "}
              <a
                href="https://www.irs.gov/newsroom/filing-tips-and-updates-for-gig-economy-workers"
                target="_blank"
                rel="noopener"
                className="font-semibold text-brand-purple underline"
              >
                IRS gig-worker guidance
              </a>
            </p>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-brand-purple">2. The $400 rule</h3>
            <p className="mt-2 text-gray-600">
              If your net gig profit is $400 or more, you must file and pay
              self-employment tax (about 15.3% for Social Security and
              Medicare) on top of regular income tax.{" "}
              <a
                href="https://www.irs.gov/businesses/small-businesses-self-employed/manage-taxes-for-your-gig-work"
                target="_blank"
                rel="noopener"
                className="font-semibold text-brand-purple underline"
              >
                IRS: manage taxes for gig work
              </a>
            </p>
          </li>
          <li className="rounded-2xl border border-line bg-white p-5 shadow-sm">
            <h3 className="font-bold text-money">3. Deductions are your friend</h3>
            <p className="mt-2 text-gray-600">
              Every legitimate business expense - miles, phone mount, insulated
              bags, a share of your phone bill - lowers the profit you are
              taxed on. Track them from day one.
            </p>
          </li>
        </ol>
      </Reveal>

      <Reveal className="mt-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-extrabold text-brand-ink">
            The 2026 mileage twist most drivers will miss
          </h2>
          <p className="mt-4 leading-relaxed text-gray-700">
            The IRS changed the business mileage rate <em>mid-year</em> in
            2026: <strong>72.5 cents per mile from January 1 to June 30</strong>,
            then <strong>76 cents per mile from July 1 onward</strong>. When you
            file in 2027, split your miles into two buckets. At 20,000 business
            miles, this deduction is worth roughly $15,000 off your taxable
            profit - do not skip it. Confirm final numbers on the{" "}
            <a
              href="https://www.irs.gov/tax-professionals/standard-mileage-rates"
              target="_blank"
              rel="noopener"
              className="font-semibold text-brand-purple underline"
            >
              official IRS mileage page
            </a>
            .
          </p>
        </div>
        <div className="mt-8">
          <MileageCalculator />
        </div>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Our picks, with honest trade-offs
        </h2>
        <div className="mt-8 space-y-6">
          {products.map((p, i) => {
            const r = reviewFor(p.name);
            return (
              <section
                key={p.id}
                className={`rounded-2xl border bg-white p-6 shadow-sm ${
                  r.best
                    ? "border-2 border-money ring-4 ring-money/10"
                    : "border-line"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-brand-ink">
                    {i + 1}. {p.name}
                  </h3>
                  <span className="rounded-full bg-paper-warm px-3 py-1 text-xs font-bold uppercase tracking-wider text-brand-teal-deep">
                    {r.verdict}
                  </span>
                </div>
                <p className="mt-2 font-mono text-sm font-bold text-brand-purple">
                  {p.price} &middot; {p.bestFor}
                </p>
                <p className="mt-3 leading-relaxed text-gray-600">{r.body}</p>
                <ul className="mt-4 space-y-1.5 text-sm text-gray-600">
                  {p.pros.map((pro) => (
                    <li key={pro} className="flex gap-2">
                      <span className="font-bold text-money">+</span>
                      {pro}
                    </li>
                  ))}
                </ul>
                <div className="mt-5">
                  <AffiliateButton href={hrefFor(p)} label={r.label} />
                </div>
              </section>
            );
          })}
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

        <div className="mt-10 rounded-2xl bg-paper-warm p-6">
          <p className="leading-relaxed text-gray-700">
            <strong className="text-brand-ink">Bottom line:</strong> most drivers
            should start with FreeTaxUSA and keep a mileage log from day one.
            Pay for TurboTax only if you want the guided experience. Prices
            change during filing season - always confirm on the provider&apos;s
            site.
          </p>
        </div>
        <p className="mt-6 text-xs italic text-gray-500">
          Educational content, not tax advice. Consult a CPA for your situation.
        </p>
      </Reveal>
    </div>
  );
}