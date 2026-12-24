import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Mileage Deduction Guide for Gig Drivers | My Side Hustle Tax",
  description: "How to track your miles and maximize your tax deduction for Uber, DoorDash, and freelance work.",
};

export default function MileagePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10">
      <Link href="/" className="text-sm text-brand-purple hover:underline mb-6 inline-block">? Back to Home</Link>
      <h1 className="mt-2 text-3xl font-extrabold text-brand-purple">Mileage Deduction Guide (2027)</h1>
      <p className="mt-6 text-lg text-gray-700">
        Your vehicle is your biggest business expense. The IRS allows you to deduct a standard rate for every business mile driven. 
        For 2026/2027, staying organized is the key to keeping more of your money.
      </p>
      
      <section className="mt-8">
        <h2 className="text-xl font-bold text-gray-900">The Standard Mileage Rate</h2>
        <p className="mt-3 text-gray-700">
          Instead of tracking gas, oil, and repairs, you can use the IRS standard rate. 
          This simplifies your filing and often results in a larger deduction for newer vehicles.
        </p>
      </section>

      <section className="mt-8 rounded-xl border-l-4 border-brand-teal bg-gray-50 p-5">
        <h2 className="font-bold text-brand-purple">Pro Tip</h2>
        <p className="mt-2 text-gray-700">
          Use an app like Everlance or Stride to track miles automatically. A simple notebook works too, but consistency is key!
        </p>
      </section>
    </article>
  );
}
