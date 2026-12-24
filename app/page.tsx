import Link from "next/link";

export default function Home() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-4xl font-extrabold text-brand-purple leading-tight">
        Stop Overpaying Taxes on Your Side Hustle
      </h1>
      <p className="mt-6 text-xl text-gray-700">
        Plain-English tax software comparisons for Uber drivers, DoorDash couriers, 
        freelancers, and every side hustler who refuses to overpay the IRS.
      </p>
      <div className="mt-10">
        <Link
          href="/best/uber-doordash"
          className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-brand-purple text-white font-bold text-lg hover:bg-[#1e1b8a] transition-colors shadow-lg"
        >
          See Best Tax Software for Gig Drivers →
        </Link>
      </div>
      <div className="mt-12 grid sm:grid-cols-3 gap-6 text-left">
        <div className="p-5 rounded-xl border border-gray-200">
          <h3 className="font-bold text-brand-purple">Free Options That Work</h3>
          <p className="mt-2 text-sm text-gray-600">You don't need \ software to file correctly.</p>
        </div>
        <div className="p-5 rounded-xl border border-gray-200">
          <h3 className="font-bold text-brand-purple">Mileage Deduction Guide</h3>
          <p className="mt-2 text-sm text-gray-600">The #1 deduction most drivers miss completely.</p>
        </div>
        <div className="p-5 rounded-xl border border-gray-200">
          <h3 className="font-bold text-brand-purple">No Jargon, Ever</h3>
          <p className="mt-2 text-sm text-gray-600">Written by a teacher, not an accountant.</p>
        </div>
      </div>
    </article>
  );
}
