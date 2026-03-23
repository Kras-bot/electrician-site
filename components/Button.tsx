import Image from "next/image";
import Link from "next/link";

const Button = () => {
  return (
    <Link
      href="/request-a-quote"
      className="inline-flex w-fit items-center justify-center gap-3 rounded-full bg-primary py-3.5 pl-6 pr-4 text-background transition hover:bg-primary/90 sm:gap-4 sm:py-4 sm:pl-7 sm:pr-4.5 lg:py-4.5 lg:pl-8 lg:pr-5"
    >
      <div className="font-roboto text-base leading-none sm:text-lg lg:text-xl">
        Book Your Service
      </div>
      <Image
        src="/Icons/arrow-up-right.svg"
        alt=""
        width={48}
        height={48}
        className="h-10 w-10 sm:h-11 sm:w-11 lg:h-12 lg:w-12"
      />
    </Link>
  );
};

export default Button;
