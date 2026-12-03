import Link from "next/link";
import type { Service } from "@/data/services";

export default function ServiceCardGrid({ services }: { services: Service[] }) {
  return <ul className="svc">
    {services.map((service, index) => (
      <li key={service.slug}><Link href={`/electrical-services/${service.slug}`}>
        <span className="n">{String(index + 1).padStart(2, "0")} <svg viewBox="0 0 62 100" aria-hidden="true"><path fill="currentColor" d="M57.6 2 4 55 53.6 41 31 40.4ZM19 55.4 52 44 2 95.6 28 55.4Z"/></svg></span>
        <h3>{service.title}</h3>
        <p>{service.description}</p>
        <span className="more">View service</span>
      </Link></li>
    ))}
  </ul>;
}
