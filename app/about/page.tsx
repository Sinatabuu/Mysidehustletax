import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About My Side Hustle Tax | Plain-English Tax Help",
  description: "Learn about our mission to simplify taxes for gig workers and side hustlers.",
};

export default function AboutPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-brand-purple hover:underline mb-6 inline-block">
        ← Back to Home
      </Link>
      <h1 className="mt-2 text-3xl font-extrabold text-brand-purple">About My Side Hustle Tax</h1>
      <p className="mt-6 text-lg text-gray-700">
        My Side Hustle Tax was created to cut through the confusion of self-employment taxes. 
        No jargon, no scare tactics — just clear, actionable guidance for people who drive for Uber, 
        deliver for DoorDash, freelance, or run any side hustle.
      </p>
      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-900">Who We Are</h2>
        <p className="mt-3 text-gray-700">
          Run by Sammy, a teacher, mentor, and longtime resident of Roysambu, Nairobi. 
          Understanding your taxes shouldn&apos;t require a degree in accounting.
        </p>
      </section>
      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-900">Our Mission</h2>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-gray-700">
          <li>Explain complex tax rules in plain English</li>
          <li>Compare tax software honestly, highlighting real trade-offs</li>
          <li>Help you maximize deductions (especially mileage)</li>
          <li>Save you time and money during tax season</li>
        </ul>
      </section>
      <section className="mt-8 rounded-xl border-l-4 border-brand-teal bg-gray-50 p-5">
        <h2 className="font-bold text-brand-purple">Get in Touch</h2>
        <p className="mt-2 text-gray-700">Email: <a href="mailto:hello@mysidehustletax.com" className="text-brand-purple underline">hello@mysidehustletax.com</a></p>
      </section>
    </article>
  );
}
