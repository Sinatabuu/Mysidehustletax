import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/data/products";
import AffiliateButton from "@/components/AffiliateButton";
import MileageCalculator from "@/components/MileageCalculator";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Stop Overpaying Taxes on Your Side Hustle | GigTaxKit",
  description:
    "Plain-English tax software comparisons and a live 2026 mileage deduction calculator for Uber drivers, DoorDash couriers, freelancers and side hustlers.",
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

const isBestValue = (name: string) => name.toLowerCase().includes("freetaxusa");

const RULES = [
  { kicker: "Rule 01", title: "No form does not mean no tax", body: "Platforms only send a 1099-K above $20,000 with 200+ transactions. Earned less? Every dollar is still taxable - the threshold is paperwork, not liability.", tone: "text-brand-teal-deep", ring: "border-brand-teal/50" },
  { kicker: "Rule 02", title: "The $400 rule", body: "Net gig profit of $400 or more means you file and pay self-employment tax (about 15.3%) on top of income tax. Side job, part-time, weekend - it all counts.", tone: "text-brand-purple", ring: "border-brand-purple/40" },
  { kicker: "Rule 03", title: "Deductions are your friend", body: "Miles, phone mounts, insulated bags, a share of your phone bill - every legitimate expense lowers the profit you are taxed on. Free options that work exist.", tone: "text-money", ring: "border-money/40" },
];

const FAQS = [
  { q: "I earned under $20,000 and got no 1099. Do I still file?", a: "If your net gig profit is $400 or more, yes. No form is required for income to be taxable - the reporting threshold only decides whether the platform sends paperwork." },
  { q: "Do I pay the 15.3% on everything I earned?", a: "No - on your profit after deductions. That is exactly why tracking miles matters: the mileage deduction can erase thousands of dollars of taxable profit." },
  { q: "Why are there two mileage rates for 2026?", a: "The IRS raised the business rate mid-year: 72.5 cents per mile January through June, then 76 cents from July 1. Split your log into two buckets when you file." },
  { q: "When are quarterly estimated taxes due?", a: "Typically April 15, June 15, September 15 and January 15. If you expect to owe $1,000 or more for the year, plan for these payments." },
];

const STATS = [
  { big: <>72.5&cent; &rarr; 76&cent;</>, small: "2026 mileage rate changed mid-year" },
  { big: <>$400</>, small: "net profit triggers filing" },
  { big: <>$0</>, small: "federal filing with Schedule C exists" },
];

export default function Home() {
  return (
    <div>
      <section className="hero-mesh relative overflow-hidden text-white">
        <div className="animate-glow pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-brand-purple/50 blur-3xl" />
        <div className="animate-glow pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-brand-teal/25 blur-3xl" style={{ animationDelay: "-7s" }} />
        <div className="grain" />
        <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 text-center sm:pt-24">
          <p className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand-teal/40 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">2027 filing season &mdash; 2026 tax year</p>
          <h1 className="animate-rise mx-auto mt-6 max-w-4xl text-4xl font-extrabold leading-tight tracking-tight sm:text-6xl" style={{ animationDelay: "0.1s" }}>Stop <span className="text-brand-teal">Overpaying</span> Taxes on Your Side Hustle</h1>
          <p className="animate-rise mx-auto mt-6 max-w-2xl text-lg text-white/80 sm:text-xl" style={{ animationDelay: "0.2s" }}>Plain-English tax software comparisons for Uber drivers, DoorDash couriers, freelancers, and every side hustler who refuses to overpay the IRS. Written by a teacher, not an accountant.</p>
          <div className="animate-rise mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row" style={{ animationDelay: "0.3s" }}>
            <Link href="/best/uber-doordash" className="inline-flex items-center justify-center rounded-lg bg-brand-teal px-8 py-4 text-lg font-bold text-brand-ink shadow-lg shadow-brand-teal/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-teal/30">See best tax software for gig drivers &rarr;</Link>
            <Link href="#calculator" className="inline-flex items-center justify-center rounded-lg border border-white/30 px-8 py-4 text-lg font-semibold text-white transition-colors hover:border-brand-teal hover:text-brand-teal">Calculate my mileage deduction</Link>
          </div>
          <div className="animate-rise mx-auto mt-14 grid max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3" style={{ animationDelay: "0.45s" }}>
            {STATS.map((s) => (
              <div key={s.small} className="rounded-xl border border-white/15 bg-white/5 px-4 py-4 backdrop-blur-sm">
                <p className="font-mono text-2xl font-extrabold text-brand-teal">{s.big}</p>
                <p className="mt-1 text-xs text-white/70">{s.small}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="calculator" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-teal-deep">The #1 deduction most drivers miss</p>
            <h2 className="mt-2 max-w-2xl text-3xl font-extrabold text-brand-ink sm:text-4xl">Your miles are money. See how much.</h2>
            <p className="mt-3 max-w-2xl text-gray-600">Drag the sliders to match your 2026 driving. The calculator splits your miles at the mid-year rate change and estimates what the deduction saves you.</p>
            <div className="mt-8"><MileageCalculator /></div>
            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-brand-teal/40 bg-brand-teal/10 p-5">
              <p className="text-sm font-semibold text-brand-ink">Want the full picture - SE tax, federal, state, and your quarterly set-aside?</p>
              <Link href="/tools/side-hustle-tax-estimator" className="rounded-lg bg-brand-purple px-5 py-2.5 text-sm font-bold text-white transition-all hover:bg-brand-purple-deep">Open the full tax estimator &rarr;</Link>
            </div>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Link href="/#calculator" className="rounded-xl border border-line bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"><p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Tool</p><p className="mt-1 font-bold text-brand-ink">Mileage Calculator</p></Link>
              <Link href="/tools/side-hustle-tax-estimator" className="rounded-xl border border-line bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"><p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Tool</p><p className="mt-1 font-bold text-brand-ink">Tax Estimator</p></Link>
              <Link href="/tools/mileage-log" className="rounded-xl border border-line bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"><p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Tool</p><p className="mt-1 font-bold text-brand-ink">Mileage Log</p></Link>
              <Link href="/tools/pin-studio" className="rounded-xl border border-line bg-white p-4 text-center shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"><p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Tool</p><p className="mt-1 font-bold text-brand-ink">Pin Studio</p></Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section id="rules" className="scroll-mt-24 border-y border-line bg-paper-warm">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-brand-ink sm:text-4xl">Three rules explain almost everything</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
              {RULES.map((r) => (
                <div key={r.kicker} className={`rounded-2xl border-2 ${r.ring} bg-white p-6 shadow-sm transition-transform hover:-translate-y-1`}>
                  <p className={`font-mono text-xs font-bold uppercase tracking-widest ${r.tone}`}>{r.kicker}</p>
                  <h3 className="mt-2 text-xl font-bold text-brand-ink">{r.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{r.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section id="compare" className="scroll-mt-24">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-teal-deep">2027 comparison</p>
                <h2 className="mt-2 text-3xl font-extrabold text-brand-ink sm:text-4xl">Four tools. Honest trade-offs.</h2>
              </div>
              <Link href="/best/uber-doordash" className="font-semibold text-brand-purple underline-offset-4 hover:underline">Read the full driver guide &rarr;</Link> <Link href="/tools/software-finder" className="font-semibold text-brand-teal-deep underline-offset-4 hover:underline">Not sure? Take the 4-question finder &rarr;</Link>
            </div>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => (
                <div key={p.id} className={`relative flex flex-col rounded-2xl border bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg ${isBestValue(p.name) ? "border-2 border-money ring-4 ring-money/10" : "border-line"}`}>
                  {isBestValue(p.name) && (<span className="absolute -top-3 left-5 rounded-full bg-money px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Best value</span>)}
                  <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">{p.bestFor}</p>
                  <h3 className="mt-2 text-lg font-bold text-brand-ink">{p.name}</h3>
                  <p className="mt-4 font-mono text-xl font-extrabold text-brand-purple">{p.price}</p>
                  <ul className="mt-4 flex-1 space-y-2 text-sm text-gray-600">
                    {p.pros.slice(0, 2).map((pro) => (<li key={pro} className="flex gap-2"><span className="mt-0.5 font-bold text-money">+</span>{pro}</li>))}
                  </ul>
                  <div className="mt-5"><AffiliateButton href={hrefFor(p)} label="Check price" /></div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs italic text-gray-500">We may earn a commission when you buy through links on this site, at no extra cost to you. Prices are approximate &mdash; always confirm on the provider&apos;s site.</p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-teal-deep">Keep reading</p>
          <h2 className="mt-2 text-3xl font-extrabold text-brand-ink sm:text-4xl">Free guides &amp; comparisons</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <Link href="/guides/400-rule-side-hustle-taxes" className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">The basics</p>
              <h3 className="mt-2 text-lg font-bold text-brand-ink group-hover:text-brand-purple">Do I owe taxes? The $400 rule</h3>
              <p className="mt-2 text-sm text-gray-600">The one number that decides if your side hustle must file.</p>
              <span className="mt-4 inline-block font-semibold text-brand-purple">Read &rarr;</span>
            </Link>
            <Link href="/best/uber-doordash" className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Driver guide</p>
              <h3 className="mt-2 text-lg font-bold text-brand-ink group-hover:text-brand-purple">Best tax software for Uber &amp; DoorDash</h3>
              <p className="mt-2 text-sm text-gray-600">The full 2027 breakdown, including the mid-year mileage change.</p>
              <span className="mt-4 inline-block font-semibold text-brand-purple">Read &rarr;</span>
            </Link>
            <Link href="/compare/freetaxusa-vs-turbotax" className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Head to head</p>
              <h3 className="mt-2 text-lg font-bold text-brand-ink group-hover:text-brand-purple">FreeTaxUSA vs TurboTax</h3>
              <p className="mt-2 text-sm text-gray-600">Is the premium worth it? Same refund, different guidance.</p>
              <span className="mt-4 inline-block font-semibold text-brand-purple">Compare &rarr;</span>
            </Link>
            <Link href="/guides/cheapest-way-to-file-1099-nec" className="group rounded-2xl border border-line bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <p className="text-[11px] font-bold uppercase tracking-wider text-brand-teal-deep">Budget filing</p>
              <h3 className="mt-2 text-lg font-bold text-brand-ink group-hover:text-brand-purple">Cheapest way to file 1099-NEC income</h3>
              <p className="mt-2 text-sm text-gray-600">File self-employment income for $0 federal, step by step.</p>
              <span className="mt-4 inline-block font-semibold text-brand-purple">Read &rarr;</span>
            </Link>
          </div>
        </Reveal>
      </section>

      <section id="faq" className="scroll-mt-24 border-y border-line bg-paper-warm">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:py-20">
          <Reveal>
            <h2 className="text-3xl font-extrabold text-brand-ink sm:text-4xl">Questions drivers actually ask</h2>
            <div className="mt-8 space-y-4">
              {FAQS.map((f) => (
                <details key={f.q} className="faq group rounded-xl border border-line bg-white p-5 shadow-sm">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-brand-ink">{f.q}<span className="faq-icon shrink-0 font-mono text-xl font-bold text-brand-purple">+</span></summary>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">{f.a}</p>
                </details>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:py-20">
        <Reveal>
          <div className="hero-mesh relative overflow-hidden rounded-3xl px-6 py-12 text-center text-white sm:px-12">
            <div className="grain" />
            <div className="relative">
              <h2 className="text-3xl font-extrabold sm:text-4xl">Driving for Uber or DoorDash?</h2>
              <p className="mx-auto mt-4 max-w-xl text-white/80">The full 2027 guide covers the mid-year mileage rate change, the $400 rule, and which software fits your budget &mdash; in plain English, the way a teacher would explain it.</p>
              <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/best/uber-doordash" className="rounded-lg bg-brand-teal px-8 py-4 text-lg font-bold text-brand-ink shadow-lg transition-all hover:-translate-y-0.5">Read the guide &rarr;</Link>
                <Link href="/about" className="font-semibold text-white/80 underline-offset-4 hover:text-brand-teal hover:underline">Meet the teacher behind the site</Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}