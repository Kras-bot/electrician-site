import type { Metadata } from "next";
import Button from "@/components/Button";
import CertificationsBanner from "@/components/CertificationsBanner";
import FaqSection from "@/components/FaqSection";
import HeroBackground from "@/components/HeroBackground";
import HeroHeadline from "@/components/HeroHeadline";
import HeroSidePanel from "@/components/HeroSidePanel";
import ProjectsGallery from "@/components/ProjectsGallery";
import ServiceAreasSection from "@/components/ServiceAreasSection";
import ServicesCarousel from "@/components/ServicesCarousel";
import StructuredData from "@/components/StructuredData";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import WhyChooseUsSection from "@/components/WhyChooseUsSection";
import { certifications } from "@/data/certifications";
import { phoneHref, phoneNumber } from "@/data/contact";
import { faqs } from "@/data/faqs";
import { projects } from "@/data/projects";
import { serviceAreas } from "@/data/serviceAreas";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import { whyUsItems } from "@/data/whyUs";
import { buildPageMetadata } from "@/lib/seo";
import { buildElectricianSchema, buildFaqSchema } from "@/lib/schema";
import { Clock3, MapPin, Phone, Star } from "lucide-react";

export const metadata: Metadata = buildPageMetadata({
  title: "Electrician in Luton",
  description:
    "PowerPro Contractors provides electrical repairs, installations, inspections, rewires, and same-day electrician callouts in Luton and surrounding areas.",
  path: "/",
  image: "/Images/electrician-working.jpg",
  keywords: [
    "electrician in Luton",
    "Luton electrician",
    "domestic electrician Luton",
    "same day electrician Luton",
    "electrical repairs Luton",
    "electrical installations Luton",
  ],
});

export default function Home() {
  return (
    <main className="relative">
      <StructuredData
        data={[buildElectricianSchema(), buildFaqSchema(faqs)]}
      />
      {/* Main Content */}
      <div className="relative">
        <div className="relative overflow-hidden">
          <HeroBackground />
          {/* Hero CTA Section */}
          <section className="relative z-10 flex flex-col text-nowrap
                            min-h-[clamp(285px,84vw,760px)] sm:min-h-160 md:min-h-150 lg:min-h-130
                            ">
          <div className="hero-intro-fade relative z-10 flex flex-col mt-[clamp(50px,10vw,5rem)] mx-auto w-[92%] max-w-400
          lg:gap-10 gap-5
          ">
            {/* Hero Text Section */}
            <div className="flex flex-col gap-5">
            {/* Hero SuperText */}
            <p className="font-cinzel text-[clamp(15px,4.2vw,1.4rem)]">Licensed & Insured in the UK</p>
            {/* Hero Title */}
            <HeroHeadline />
            {/* Hero Subtext */}
            <p className="flex flex-col font-roboto font-light text-[clamp(10px,2.5vw,1.2rem)]">
              Get safe, reliable electrical work from experienced professionals who show 
              <br />
              up on time and get the job done right.
            </p>
            </div>

            <Button />
          </div>

          <div className="pointer-events-none absolute inset-0 z-10 hidden 2xl:block">
            <div className="relative mx-auto h-full w-[90%] max-w-400">
              <div className="pointer-events-auto absolute right-[8%] top-1/2 -translate-y-1/2">
                <HeroSidePanel />
              </div>
            </div>
          </div>
          </section>

        {/* Hero Card Section */}
        <section className="relative z-10 mt-2 sm:mt-0">
          <div className="mx-auto grid w-[90%] max-w-400 overflow-hidden bg-card text-white shadow-xl md:min-h-[14rem] md:grid-cols-[1.05fr_1.45fr]">
            <div className="order-2 flex items-center bg-card px-4 py-6 sm:px-6 sm:py-8 lg:px-10 xl:px-14 md:order-1">
              <div className="grid w-full grid-cols-3 gap-3 sm:gap-4 lg:gap-6 xl:gap-8">
                <div className="group flex flex-col items-center text-center transition-transform duration-300 ease-out hover:scale-105">
                    <MapPin className="h-7 w-7 text-primary transition-transform duration-300 ease-out group-hover:scale-110 sm:h-8 sm:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12" strokeWidth={1.9} />
                    <p className="mt-3 font-russo text-lg leading-none text-white sm:mt-4 sm:text-xl lg:text-2xl xl:text-[2rem]">
                      Luton
                    </p>
                    <p className="mt-1 font-roboto text-[10px] uppercase tracking-[0.12em] text-white/72 sm:mt-2 sm:text-xs lg:text-sm xl:text-base">
                      Local Area
                    </p>
                  </div>

                  <div className="group flex flex-col items-center text-center transition-transform duration-300 ease-out hover:scale-105">
                    <Star
                      className="h-7 w-7 fill-primary text-primary transition-transform duration-300 ease-out group-hover:scale-110 sm:h-8 sm:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12"
                      strokeWidth={1.9}
                    />
                    <p className="mt-3 font-russo text-lg leading-none text-white sm:mt-4 sm:text-xl lg:text-2xl xl:text-[2rem]">
                      5 Star
                    </p>
                    <p className="mt-1 font-roboto text-[10px] uppercase tracking-[0.12em] text-white/72 sm:mt-2 sm:text-xs lg:text-sm xl:text-base">
                      Google Rated
                    </p>
                  </div>

                  <div className="group flex flex-col items-center text-center transition-transform duration-300 ease-out hover:scale-105">
                    <Clock3
                      className="h-7 w-7 text-primary transition-transform duration-300 ease-out group-hover:scale-110 sm:h-8 sm:w-8 lg:h-10 lg:w-10 xl:h-12 xl:w-12"
                      strokeWidth={1.9}
                    />
                    <p className="mt-3 font-russo text-sm leading-tight text-white sm:mt-4 sm:text-base lg:text-lg xl:text-xl">
                      Same-Day
                      <br />
                      Slots
                    </p>
                    <p className="mt-1 font-roboto text-[10px] uppercase tracking-[0.12em] text-white/72 sm:mt-2 sm:text-xs lg:text-sm xl:text-base">
                      Available
                    </p>
                  </div>
                </div>
              </div>
            
              <div className="order-1 flex flex-col items-center justify-center px-6 py-8 text-center sm:px-8 lg:px-10 xl:px-14 md:order-2">
                <a
                  href={phoneHref}
                  className="group order-1 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm text-white transition hover:bg-primary/90 sm:gap-3 sm:text-base md:order-2 lg:px-9 lg:py-4"
                >
                  <Phone
                    className="h-4 w-4 transition-transform duration-300 ease-out group-hover:scale-130 group-hover:-rotate-12 sm:h-5 sm:w-5"
                    strokeWidth={2.1}
                  />
                  <span>Call Us Now</span>
                </a>
                <p className="order-2 mt-5 font-russo text-primary text-[clamp(1.6rem,3.6vw,4.2rem)] whitespace-nowrap md:order-1 md:mt-0">
                  {phoneNumber}
                </p>
              </div>
            </div>
          </section>
        </div>

        <CertificationsBanner certifications={certifications} />

        <ServicesCarousel services={services} />

        <ServiceAreasSection areas={serviceAreas} />

        <WhyChooseUsSection items={whyUsItems} />

        <FaqSection faqs={faqs} />

        <TestimonialsCarousel testimonials={testimonials} />

        <ProjectsGallery projects={projects} />

      </div>
    </main>
  );
}
