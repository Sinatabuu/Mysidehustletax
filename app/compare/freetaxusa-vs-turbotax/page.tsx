import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "FreeTaxUSA vs TurboTax for Side Hustlers (2027) | GigTaxKit",
  description:
    "Is TurboTax worth 5x the price of FreeTaxUSA for gig workers? A teacher compares cost, guidance, Schedule C support and who should pick which.",
};

const ftu = products.find((p) => p.name.toLowerCase().includes("freetaxusa"));
const tt = products.find((p) => p.name.toLowerCase().includes("turbotax"));

const ftuHref =
  ftu && ftu.affiliateUrl && ftu.affiliateUrl !== "#"
    ? ftu.affiliateUrl
    : "https://www.freetaxusa.com/";
const ttHref =
  tt && tt.affiliateUrl && tt.affiliateUrl !== "#"
    ? tt.affiliateUrl
    : "https://turbotax.intuit.com/";

const ROWS = [
  {
    feature: "Federal filing (with Schedule C)",
    ftu: "Free",
    tt: "Paid self-employed tier",
  },
  {
    feature: "State return",
    ftu: "Small flat fee",
    tt: "Per-state fee",
  },
  {
    feature: "1099-NEC / 1099-K income",
    ftu: "Supported",
    tt: "Supported",
  },
  {
    feature: "Guidance style",
    ftu: "Plain questions, you drive",
    tt: "Interview-style, hand-holding",
  },
  {
    feature: "Live human help",
    ftu: "Limited (email / add-ons)",
    tt: "Expert help add-ons",
  },
  {
    feature: "Mileage deduction",
    ftu: "Built in",
    tt: "Built in + expense finder",
  },
];

const FAQS = [
  {
    q: "Will I owe less tax if I use TurboTax?",
    a: "No. Both programs file the same forms under the same rules. Your tax comes from your income and deductions, not the logo on the software. You are paying for guidance and experience, not a different outcome.",
  },
  {
    q: "Does FreeTaxUSA really handle self-employment for free?",
    a: "Yes - federal filing is free and includes Schedule C, the form gig workers need. State returns cost a small flat fee. Always confirm current pricing on the official site before you file.",
  },
  {
    q: "What if I get stuck halfway through?",
    a: "Your numbers belong to you. You can stop and restart in another program, or use the expert-help add-ons some paid tiers offer. If forms make you anxious, that safety net is the main reason to pay more.",
  },
  {
    q: "Which one is better for a first-time filer?",
    a: "If it is your first time filing self-employment income and you want to be walked through every question, TurboTax is the calmer experience. If you are comfortable reading plain instructions, FreeTaxUSA gets you to the same result for far less.",
  },
];

export default function FreeTaxUsaVsTurboTax() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-14">
      <div className="mx-auto max-w-3xl">
        <Link
          href="/best/uber-doordash"
          className="text-sm font-semibold text-brand-teal-deep underline-offset-4 hover:underline"
        >
          &larr; Back to the driver guide
        </Link>
        <p className="mt-4 text-xs italic text-gray-500">
          We may earn a commission from links on this page, at no extra cost to
          you. It never changes our verdict.
        </p>
        <h1 className="mt-3 text-4xl font-extrabold leading-tight text-brand-ink">
          FreeTaxUSA vs TurboTax for Side Hustlers (2027)
        </h1>
        <p className="mt-3 text-sm text-gray-500">
          Updated December 2026 &middot; By Sammy, teacher &amp; mentor &middot; 6 min read
        </p>
        <p className="mt-6 text-lg leading-relaxed text-gray-700">
          The question every gig driver asks: is TurboTax worth roughly five
          times the price of FreeTaxUSA? Short answer - the tax you owe is
          identical either way. What you are really buying is guidance. Here is
          how to decide without overpaying.
        </p>

        <div className="receipt mt-8 rounded-2xl p-6">
          <h2 className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-brand-purple">
            The verdict
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <strong className="text-money">Most side hustlers:</strong>{" "}
              FreeTaxUSA - free federal Schedule C, same tax outcome.
            </li>
            <li>
              <strong className="text-brand-purple">First-timers who want guidance:</strong>{" "}
              TurboTax - the calmest interview-style flow.
            </li>
            <li>
              <strong className="text-brand-teal-deep">The honest truth:</strong>{" "}
              same forms, same rules, same refund. Pay for help, not magic.
            </li>
          </ul>
        </div>
      </div>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          Side by side
        </h2>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-brand-purple text-white">
              <tr>
                <th className="p-4 font-semibold">Feature</th>
                <th className="p-4 font-semibold">{ftu?.name ?? "FreeTaxUSA"}</th>
                <th className="p-4 font-semibold">{tt?.name ?? "TurboTax"}</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-t border-line">
                <td className="p-4 font-semibold text-brand-ink">Price</td>
                <td className="p-4 font-mono font-bold text-money">{ftu?.price ?? "Free federal"}</td>
                <td className="p-4 font-mono font-bold text-brand-purple">{tt?.price ?? "Paid tier"}</td>
              </tr>
              {ROWS.map((r) => (
                <tr key={r.feature} className="border-t border-line">
                  <td className="p-4 font-semibold text-brand-ink">{r.feature}</td>
                  <td className="p-4 text-gray-600">{r.ftu}</td>
                  <td className="p-4 text-gray-600">{r.tt}</td>
                </tr>
              ))}
              <tr className="border-t border-line">
                <td className="p-4 font-semibold text-brand-ink">Best for</td>
                <td className="p-4 text-gray-600">{ftu?.bestFor ?? "Budget filers"}</td>
                <td className="p-4 text-gray-600">{tt?.bestFor ?? "Guided filers"}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs italic text-gray-500">
          Prices are approximate and change during filing season - always
          confirm on the provider&apos;s official site.
        </p>
      </Reveal>

      <Reveal className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-3xl font-extrabold text-brand-ink">
          The tax math nobody tells you
        </h2>
        <p className="mt-4 leading-relaxed text-gray-700">
          Both programs ask for the same three things: what you earned, how
          many business miles you drove, and what you spent to earn it. Both
          put those numbers on the same Schedule C and the same Schedule SE.
          The IRS does not care which logo was on the screen.
        </p>
        <p className="mt-4 leading-relaxed text-gray-700">
          So the real decision is not <em>which software saves me more tax</em> -
          it is <em>how much hand-holding do I need, and what is that worth to
          me?</em> If you can read plain instructions, the free option gets you
          to the exact same refund. If tax forms make you anxious, paying for
          the guided flow is a reasonable trade.
        </p>
        <div className="mt-6 rounded-2xl bg-paper-warm p-6">
          <p className="font-semibold text-brand-ink">
            Do not skip the mileage deduction in either program.
          </p>
          <p className="mt-2 text-sm text-gray-600">
            It is the single biggest lever for gig drivers - and the 2026 rate
            changed mid-year. Run your numbers in our free calculator first.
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
          Who should pick which
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border-2 border-money bg-white p-6 shadow-sm ring-4 ring-money/10">
            <h3 className="text-xl font-bold text-money">Pick FreeTaxUSA if&hellip;</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You want the lowest cost to file correctly</li>
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You are comfortable answering plain questions</li>
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You have filed before, or like reading instructions</li>
              <li className="flex gap-2"><span className="font-bold text-money">+</span>You would rather keep the fee in your pocket</li>
            </ul>
            <div className="mt-5">
              <AffiliateButton href={ftuHref} label="Try FreeTaxUSA free" />
            </div>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h3 className="text-xl font-bold text-brand-purple">Pick TurboTax if&hellip;</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-600">
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>It is your first time filing self-employment income</li>
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>You want to be walked through every question</li>
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>You value expert-help add-ons for peace of mind</li>
              <li className="flex gap-2"><span className="font-bold text-brand-purple">+</span>The guided flow is worth the premium to you</li>
            </ul>
            <div className="mt-5">
              <AffiliateButton href={ttHref} label="Check TurboTax price" />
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

        <div className="mt-10 rounded-2xl bg-paper-warm p-6">
          <p className="leading-relaxed text-gray-700">
            <strong className="text-brand-ink">Bottom line:</strong> start with
            FreeTaxUSA and keep a mileage log from day one. Upgrade to TurboTax
            only if you genuinely want the guided experience - not because you
            think it will change your refund. It will not.
          </p>
        </div>
        <p className="mt-6 text-xs italic text-gray-500">
          Educational content, not tax advice. Consult a CPA for your situation.
        </p>
      </Reveal>
    </div>
  );
}