import Link from "next/link";
import { ArrowUpRight, Zap } from "lucide-react";
import { locationHref, locationPages } from "@/data/locationPages";

type LocationLinksProps = {
  current?: string;
  appearance?: "default" | "index";
};

export default function LocationLinks({ current, appearance = "default" }: LocationLinksProps) {
  return <ul className={`towns${appearance === "index" ? " towns-index" : ""}`}>
    {locationPages.filter((location) => location.name !== current).map((location) => (
      <li key={location.slug}><Link href={locationHref(location)}>{appearance === "index" ? <Zap aria-hidden="true" fill="currentColor"/> : null}{location.name}{appearance === "index" ? null : <ArrowUpRight aria-hidden="true"/>}</Link></li>
    ))}
  </ul>;
}
