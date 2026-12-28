import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://mysidehustletax.com";
  return [
    { url: base, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 1 },
    { url: `${base}/resources`, lastModified: "2026-12-27", changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/tools/side-hustle-tax-estimator`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/tools/mileage-log`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tools/pin-studio`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/tools/software-finder`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/tools/pin-planner`, lastModified: "2026-12-28", changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/best/uber-doordash`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/compare/freetaxusa-vs-turbotax`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.9 },
    { url: `${base}/reviews/turbotax-self-employed`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/cheapest-way-to-file-1099-nec`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/guides/400-rule-side-hustle-taxes`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/guides/gig-worker-deductions-checklist`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/guides/quarterly-estimated-taxes-side-hustle`, lastModified: "2026-12-27", changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/disclosure`, lastModified: "2026-12-27", changeFrequency: "yearly", priority: 0.3 },
  ];
}