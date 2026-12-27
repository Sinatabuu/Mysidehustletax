import type { Metadata } from "next";
import ResourceLibrary from "@/components/ResourceLibrary";

export const metadata: Metadata = {
  title: "The Gig Tax Library: Tools, Guides & Comparisons | GigTaxKit",
  description:
    "Search every GigTaxKit tool, guide, comparison and review. Filter by topic, save a reading list, and export it.",
};

export default function ResourcesPage() {
  return (
    <div>
      <section className="hero-mesh relative overflow-hidden text-white">
        <div className="grain" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 text-center">
          <p className="animate-rise text-xs font-bold uppercase tracking-[0.25em] text-brand-teal">
            Everything in one place
          </p>
          <h1 className="animate-rise mt-3 text-4xl font-extrabold sm:text-5xl" style={{ animationDelay: "0.1s" }}>
            The Gig Tax Library
          </h1>
          <p className="animate-rise mx-auto mt-4 max-w-2xl text-white/80" style={{ animationDelay: "0.2s" }}>
            Search the tools, guides, comparisons and reviews. Save what you
            need, then export your reading list.
          </p>
        </div>
      </section>
      <ResourceLibrary />
    </div>
  );
}