import Link from "next/link";
import { ArrowRight, ExternalLink, FileText, Star } from "lucide-react";

const googleReviewsHref = "#";

export default function HeroSidePanel() {
  return (
    <aside className="w-[min(42vw,34rem)] min-w-[28rem]">
      <div className="rounded-sm border border-background/10 bg-card/92 p-5 text-background shadow-[0_18px_50px_rgba(0,0,0,0.28)] backdrop-blur-sm">
        <div className="grid gap-4">
          <a
            href={googleReviewsHref}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center justify-between rounded-sm border border-background/10 bg-background/5 px-5 py-4 transition hover:border-primary/40 hover:bg-background/10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 text-primary">
                <Star className="h-5 w-5 fill-current" strokeWidth={1.8} />
              </span>
              <div>
                <p className="font-russo text-lg text-background">
                  Read Google Reviews
                </p>
                <p className="mt-1 font-roboto text-sm text-background/65">
                  See what customers say
                </p>
              </div>
            </div>

            <ExternalLink className="h-5 w-5 text-background/60 transition group-hover:text-primary" strokeWidth={2} />
          </a>

          <Link
            href="/electrical-services"
            className="group flex items-center justify-between rounded-sm border border-background/10 bg-background/5 px-5 py-4 transition hover:border-primary/40 hover:bg-background/10"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary/12 text-primary">
                <ArrowRight className="h-5 w-5" strokeWidth={2.1} />
              </span>
              <div>
                <p className="font-russo text-lg text-background">
                  See All Services
                </p>
                <p className="mt-1 font-roboto text-sm text-background/65">
                  Browse every service
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-background/60 transition group-hover:text-primary" strokeWidth={2.1} />
          </Link>

          <Link
            href="/contact-us"
            className="group flex items-center justify-between rounded-sm bg-primary px-5 py-4 transition hover:bg-primary/90"
          >
            <div className="flex items-center gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-background/12 text-background">
                <FileText className="h-5 w-5" strokeWidth={2} />
              </span>
              <div>
                <p className="font-russo text-lg text-background">
                  Get A Quote
                </p>
                <p className="mt-1 font-roboto text-sm text-background/80">
                  Start your enquiry
                </p>
              </div>
            </div>

            <ArrowRight className="h-5 w-5 text-background" strokeWidth={2.1} />
          </Link>
        </div>
      </div>
    </aside>
  );
}
