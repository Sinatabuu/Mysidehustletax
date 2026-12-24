import type { Metadata } from "next";
import Link from "next/link";
import AffiliateButton from "@/components/AffiliateButton";
import ComparisonTable from "@/components/ComparisonTable";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Best Tax Software for Uber & DoorDash Drivers (2027) | My Side Hustle Tax",
  description: "Plain-English guide to filing gig-work taxes: which software fits your budget, mileage rates, and the $400 rule.",
};

const byId = (id: string) => products.find((p) => p.id === id);

export default function UberDoorDashGuide() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <div className="rounded-lg bg-brand-purple/5 border-l-4 border-brand-purple p-4 text-sm text-gray-700 mb-8">
        <p><strong>Transparency:</strong> We may earn a commission from links on this page at no extra cost to you. This never influences our rankings. <Link href="/disclosure" className="text-brand-purple underline font-medium">Read full disclosure</Link></p>
      </div>

      <h1 className="text-4xl font-extrabold text-brand-purple leading-tight">Best Tax Software for Uber &amp; DoorDash Drivers (2027)</h1>
      <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
        <span>Updated December 2026</span><span className="w-1 h-1 rounded-full bg-gray-300"></span><span>By Sammy, Teacher &amp; Mentor</span>
      </div>

      <p className="mt-8 text-xl text-gray-700 leading-relaxed">
        Driving for Uber or delivering for DoorDash means nobody withholds taxes from your pay — <strong>you are the payroll department now.</strong> The right software handles Schedule C and Schedule SE for you, and your biggest deduction — miles — is worth real money this year.
      </p>

      <div className="mt-10 rounded-xl border border-brand-teal/30 bg-gradient-to-br from-white to-brand-teal/5 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-brand-purple">⚡ Quick Answer</h2>
        <ul className="mt-4 space-y-3 text-gray-700">
          <li className="flex gap-3"><span className="font-bold text-brand-purple min-w-[140px]">Tightest Budget:</span><span><strong>FreeTaxUSA</strong> — free federal filing with Schedule C.</span></li>
          <li className="flex gap-3"><span className="font-bold text-brand-purple min-w-[140px]">Most Hand-Holding:</span><span><strong>TurboTax Self-Employed</strong> — best guided experience.</span></li>
          <li className="flex gap-3"><span className="font-bold text-brand-purple min-w-[140px]">Middle Ground:</span><span><strong>TaxSlayer Self-Employed</strong> — low flat price, full support.</span></li>
        </ul>
      </div>

      <h2 className="mt-12 text-2xl font-bold text-brand-purple">The Comparison at a Glance</h2>
      <div className="mt-4"><ComparisonTable /></div>

      <h2 className="mt-12 text-2xl font-bold text-brand-purple">Our Picks, With Honest Trade-offs</h2>
      {[
        { id: "freetaxusa", rank: 1, badge: "Best for Most Drivers", highlight: "Free federal filing that actually includes Schedule C", cta: "Try FreeTaxUSA Free" },
        { id: "turbotax", rank: 2, badge: "Best Guidance", highlight: "Interview-style flow is the calmest first-filing experience", cta: "Check TurboTax Price" },
        { id: "taxslayer", rank: 3, badge: "Best Middle Ground", highlight: "Low flat price with full self-employment support", cta: "Check TaxSlayer Price" },
      ].map((product) => {
        const data = byId(product.id);
        if (!data) return null;
        return (
          <section key={product.id} className="mt-8 rounded-xl border border-gray-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between flex-wrap gap-3">
              <div>
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-brand-teal bg-brand-teal/10 px-2 py-1 rounded mb-2">#{product.rank} Pick · {product.badge}</span>
                <h3 className="text-xl font-bold text-brand-purple">{data.name}</h3>
                <p className="text-sm text-gray-600 mt-1">{data.price} · {data.bestFor}</p>
              </div>
              <AffiliateButton href={data.affiliateUrl} label={product.cta} />
            </div>
            <div className="px-6 py-5">
              <p className="text-gray-700 leading-relaxed">{product.highlight}. The trade-off:{" "}
                {product.id === "freetaxusa" && "no live phone hand-holding, and state returns cost a small fee."}
                {product.id === "turbotax" && "it is the most expensive option by far, and watch for upsells at checkout."}
                {product.id === "taxslayer" && "less guidance than TurboTax, more structure than a spreadsheet."}
              </p>
              <div className="mt-4">
                <h4 className="text-sm font-bold text-gray-900 mb-2">Why We Recommend It:</h4>
                <ul className="space-y-1.5">
                  {data.pros.map((pro, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <span className="text-brand-teal mt-0.5">✓</span>{pro}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        );
      })}

      <div className="mt-10 rounded-xl bg-gradient-to-r from-brand-purple to-[#1e1b8a] p-6 text-white text-center">
        <h3 className="text-xl font-bold">Bottom Line</h3>
        <p className="mt-2 text-white/90 max-w-2xl mx-auto">
          Most drivers should start with FreeTaxUSA and keep a mileage log from day one. Pay for TurboTax only if you want the guided experience. Prices change during filing season — always confirm on the provider&apos;s site.
        </p>
        <div className="mt-4">
          <AffiliateButton href={byId("freetaxusa")?.affiliateUrl || "#"} label="Start Filing for Free →" className="bg-white text-brand-purple hover:bg-gray-100" />
        </div>
      </div>

      <p className="mt-8 text-xs italic text-gray-500 text-center">Educational content, not tax advice. Consult a CPA for your specific situation.</p>
    </article>
  );
}