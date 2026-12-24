import Link from "next/link";

interface Props {
  href: string;
  label: string;
  className?: string;
}

export default function AffiliateButton({ href, label, className = "" }: Props) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer sponsored"
      className={`inline-flex items-center justify-center px-6 py-3 rounded-lg font-bold text-sm transition-all bg-brand-purple text-white hover:bg-[#1e1b8a] ${className}`}
    >
      {label}
    </Link>
  );
}