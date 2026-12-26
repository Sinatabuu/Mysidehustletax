import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-24 text-center">
      <p className="animate-rise font-mono text-7xl font-extrabold text-brand-purple">
        404
      </p>
      <h1
        className="animate-rise mt-4 text-3xl font-extrabold text-brand-ink"
        style={{ animationDelay: "0.1s" }}
      >
        This page took a wrong turn
      </h1>
      <p
        className="animate-rise mt-3 max-w-md text-gray-600"
        style={{ animationDelay: "0.2s" }}
      >
        The page you are looking for does not exist - but your deductions
        still do. Let us get you back on track.
      </p>
      <div
        className="animate-rise mt-8 flex flex-col items-center gap-4 sm:flex-row"
        style={{ animationDelay: "0.3s" }}
      >
        <Link
          href="/"
          className="rounded-lg bg-brand-purple px-6 py-3 font-bold text-white shadow-sm transition-all hover:bg-brand-purple-deep hover:shadow-md"
        >
          Back to home
        </Link>
        <Link
          href="/best/uber-doordash"
          className="rounded-lg border border-brand-purple/30 px-6 py-3 font-semibold text-brand-purple transition-colors hover:bg-brand-purple hover:text-white"
        >
          Read the driver guide
        </Link>
        <Link
          href="/#calculator"
          className="font-semibold text-brand-teal-deep underline-offset-4 hover:underline"
        >
          Mileage calculator
        </Link>
      </div>
    </div>
  );
}
