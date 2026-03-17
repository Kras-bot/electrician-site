import Button from "@/components/Button";
import Navbar from "@/components/Navbar";
import ServicesCarousel from "@/components/ServicesCarousel";
import Image from "next/image";
import { services } from "@/data/services"

export default function Home() {
  
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      {/* Main Content */}
      <div className="relative flex-1">
        {/* Hero CTA Section */}
        <section className="relative flex flex-col text-nowrap overflow-hidden
                            h-[clamp(500px,90vw,600px)] sm:h-140 md:h-130 lg:h-150
                            ">
          <Image 
            src="/Images/electrician-working.jpg" alt="" width={4000} height={2670}
            className="absolute w-full h-150 object-cover opacity-5 -z-10 inset-0"
          />
          <div className="flex flex-col mt-[clamp(100px,30vw,10rem)] ml-[clamp(5px,5vw,4rem)] mx-auto w-[92%] max-w-6xl
          lg:gap-10 gap-5
          ">
            {/* Hero Text Section */}
            <div className="md:gap-15 gap-5">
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
        </section>

        {/* Hero Card Section */}
        <section className="relative">
          <div className="h-60 grid overflow-hidden bg-card text-white shadow-xl md:grid-cols-[1.1fr_1.6fr]
           w-[92%] mx-auto">
            <div className="bg-primary px-6 py-8">
              FEATURE ICONS
            </div>
            
            <div className="flex flex-col items-center justify-center px-6 py-8 text-center">
              <p className="font-russo text-primary text-3xl sm:text-4xl lg:text-5xl">
                +44 7888399064
              </p>
              <button className="mt-6 rounded-full bg-primary px-6 py-3 text-white">
                Call Now
              </button>
            </div>
          </div>
        </section>

        {/* Services Section */}
        <ServicesCarousel services={services} />

      </div>
    </div>
  );
}
