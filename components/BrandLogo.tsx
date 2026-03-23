import EnergyBoltIcon from "@/components/EnergyBoltIcon";

type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <div className={`flex items-center gap-0.5 sm:gap-1 ${className}`.trim()}>
      <span className="block h-11 w-11 shrink-0 text-primary sm:h-14 sm:w-14">
        <EnergyBoltIcon />
      </span>

      <div className="-ml-0.5 leading-none sm:-ml-1">
        <p className="font-russo text-[1.55rem] tracking-[-0.04em] text-background sm:text-[2rem]">
          POWERPRO
        </p>
        <p className="mt-1 font-roboto text-[0.62rem] font-bold tracking-[0.34em] text-primary sm:text-[0.78rem]">
          CONTRACTORS
        </p>
      </div>
    </div>
  );
}
