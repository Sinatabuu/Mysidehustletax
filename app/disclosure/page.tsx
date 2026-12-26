import type { Metadata } from "next";
import Link from "next/link";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Affiliate Disclosure | GigTaxKit",
  description:
    "How GigTaxKit makes money: affiliate links, honest rankings, and why a cheaper option is often our top pick.",
};

const SECTIONS = [
  {
    title: "Affiliate relationships",
    body: "GigTaxKit is reader-supported. Some links on this site are affiliate links. If you click one and make a purchase, we may earn a commission at no additional cost to you. We participate in affiliate programs for tax software and related financial tools, including programs run through networks such as CJ Affiliate, ShareASale and FlexOffers.",
  },
  {
    title: "How rankings work",
    body: "Commissions never decide our rankings. We recommend tools based on fit, price and value for gig workers - which is why a free federal filing option is often our top pick even when paid alternatives pay higher commissions. When a cheaper tool is the better choice, we say so plainly.",
  },
  {
    title: "Prices and accuracy",
    body: "Tax software prices change frequently, especially during filing season. Prices shown on this site are approximate. Always confirm the current price on the provider's official site before purchasing. We update figures as we verify them, and we tell you when a number is an estimate.",
  },
  {
    title: "Not tax advice",
    body: "We are educators, not tax professionals. Everything on this site is plain-English educational content. It is not tax, legal or accounting advice. For guidance about your specific situation, consult a CPA or enrolled agent.",
  },
  {
    title: "FTC compliance",
    body: "In line with the U.S. Federal Trade Commission's endorsement guidelines, we disclose our affiliate relationships on every page that contains affiliate links, and in the footer of every page. Affiliate links are marked with the rel=sponsored attribute for search engines.",
  },
];

export default function Disclosure() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-brand-teal-deep">
        Transparency
      </p>
      <h1 className="mt-2 text-4xl font-extrabold text-brand-ink">
        Affiliate Disclosure
      </h1>
      <p className="mt-3 text-sm text-gray-500">Last updated: December 2026</p>

      <div className="mt-10 space-y-6">
        {SECTIONS.map((s) => (
          <Reveal key={s.title}>
            <section className="rounded-2xl border border-line bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-brand-purple">{s.title}</h2>
              <p className="mt-3 leading-relaxed text-gray-600">
                {s.body.replace("provider's", "provider\u2019s").replace("\u2019", "&apos;") === s.body
                  ? s.body
                  : s.body}
              </p>
            </section>
          </Reveal>
        ))}
      </div>

      <div className="mt-10 rounded-2xl bg-paper-warm p-6 text-center">
        <p className="text-sm text-gray-600">
          Questions about how this site works? Read more{" "}
          <Link href="/about" className="font-semibold text-brand-purple underline">
            about the teacher behind GigTaxKit
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
