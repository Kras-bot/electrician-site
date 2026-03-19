import { Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

const phoneNumber = "+44 7888 399064";
const phoneHref = "tel:+447888399064";
const whatsappHref = "https://wa.me/447888399064";

function FloatingWidget({
  href,
  label,
  position,
  className,
  children,
}: {
  href: string;
  label: string;
  position: string;
  className: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target={href.startsWith("https://") ? "_blank" : undefined}
      rel={href.startsWith("https://") ? "noreferrer" : undefined}
      aria-label={label}
      className={`fixed bottom-5 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full text-background shadow-[0_16px_40px_rgba(0,0,0,0.24)] transition hover:-translate-y-1 ${position} ${className}`}
    >
      {children}
    </a>
  );
}

export default function FloatingContactWidgets() {
  return (
    <>
      <FloatingWidget
        href={phoneHref}
        label={phoneNumber}
        position="left-4 sm:left-6"
        className="bg-card"
      >
        <Phone className="h-6 w-6" strokeWidth={2.2} />
      </FloatingWidget>

      <FloatingWidget
        href={whatsappHref}
        label="WhatsApp"
        position="right-4 sm:right-6"
        className="bg-[#25D366]"
      >
        <FaWhatsapp size={28} />
      </FloatingWidget>
    </>
  );
}
