import Button from "@/components/Button";
import CertificationsBanner from "@/components/CertificationsBanner";
import HeroSidePanel from "@/components/HeroSidePanel";
import Navbar from "@/components/Navbar";
import ServicesCarousel from "@/components/ServicesCarousel";
import TestimonialsCarousel from "@/components/TestimonialsCarousel";
import { certifications } from "@/data/certifications";
import { services } from "@/data/services";
import { testimonials } from "@/data/testimonials";
import Image from "next/image";

export default function Home() {
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Main Content */}
      <div className="relative flex-1">
        {/* Hero CTA Section */}
        <section className="relative flex flex-col text-nowrap overflow-hidden
                            min-h-[clamp(300px,100vw,760px)] sm:min-h-160 md:min-h-150 lg:min-h-130
                            ">
          <Image 
            src="/Images/electrician-working.jpg" alt="" width={4000} height={2670}
            className="absolute inset-0 h-full w-full object-cover opacity-5 -z-10"
          />
          <div className="flex flex-col mt-[clamp(50px,10vw,5rem)] mx-auto w-[90%] max-w-400
          lg:gap-10 gap-5
          ">
            {/* Hero Text Section */}
            <div className="flex flex-col gap-5">
            {/* Hero SuperText */}
            <p className="font-cinzel text-[clamp(15px,4.2vw,1.4rem)]">Licensed & Insured in the UK</p>
            {/* Hero Title */}
            <h1 className="flex flex-col font-russo text-primary text-[clamp(20px,10vw,5rem)] leading-none">
              <div>
                Premium Home
              </div>
              <div>
                Electrical Services
              </div>
            </h1>
            {/* Hero Subtext */}
            <p className="flex flex-col font-roboto font-light text-[clamp(10px,2.5vw,1.2rem)]">
              Get safe, reliable electrical work from experienced professionals who show 
              <br />
              up on time and get the job done right.
            </p>
            </div>

            <Button />
          </div>

          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            <div className="relative mx-auto h-full w-[90%] max-w-400">
              <div className="pointer-events-auto absolute right-[8%] top-1/2 -translate-y-1/2">
                <HeroSidePanel />
              </div>
            </div>
          </div>
        </section>

        {/* Hero Card Section */}
        <section className="relative">
          <div className="grid overflow-hidden bg-card text-white shadow-xl md:min-h-60 md:grid-cols-[1.1fr_1.6fr]
           w-[90%] max-w-400 mx-auto">
            <div className="order-2 flex items-center bg-primary px-6 py-8 md:order-1">
              <div className="grid w-full grid-cols-3 gap-4">
                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/Icons/trust-icon.svg"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11"
                  />
                  <p className="mt-4 font-roboto text-base leading-tight text-white">
                    Certified &amp; Trusted
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/Icons/lightning-icon.svg"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11"
                  />
                  <p className="mt-4 font-roboto text-base leading-tight text-white">
                    Fast Response
                    <br />
                    Times
                  </p>
                </div>

                <div className="flex flex-col items-center text-center">
                  <Image
                    src="/Icons/house-icon.svg"
                    alt=""
                    width={44}
                    height={44}
                    className="h-11 w-11"
                  />
                  <p className="mt-4 font-roboto text-base leading-tight text-white">
                    Residential Electrical
                    <br />
                    Services
                  </p>
                </div>
              </div>
            </div>
            
            <div className="order-1 flex flex-col items-center justify-center px-6 py-8 text-center md:order-2">
              <p className="font-russo text-primary text-2xl sm:text-3xl lg:text-5xl whitespace-nowrap">
                +44 7888 399064
              </p>
              <button className="mt-6 rounded-full bg-primary px-6 py-3 text-white">
                Call Now
              </button>
            </div>
          </div>
        </section>

        <CertificationsBanner certifications={certifications} />

        {/* Services Section */}
        <ServicesCarousel services={services} />

        {/* Testimonials Section */}
        <TestimonialsCarousel testimonials={testimonials} />

      </div>
    </div>
  );
}
