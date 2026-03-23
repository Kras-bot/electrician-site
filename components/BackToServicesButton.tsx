import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function BackToServicesButton() {
  return (
    <Link
      href="/electrical-services"
      className="inline-flex items-center gap-3 rounded-sm bg-primary px-5 py-3 font-roboto text-sm font-medium uppercase tracking-[0.14em] text-background transition hover:bg-primary/90"
    >
      <ArrowLeft className="h-5 w-5" strokeWidth={2.2} />
      <span>Back to Services</span>
    </Link>
  );
}
