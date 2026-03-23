type EnergyBoltIconProps = {
  className?: string;
};

export default function EnergyBoltIcon({
  className = "h-full w-full",
}: EnergyBoltIconProps) {
  return (
    <svg
      viewBox="0 0 34 62"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        fill="currentColor"
        d="M33.8253 29.5949L7.09365 61.7534C6.59199 62.3213 5.66032 61.8243 5.87532 61.1144L12.9703 38.2557C13.1137 37.7587 12.7553 37.3328 12.2537 37.3328L0.786987 38.1847C0.141987 38.2557 -0.216346 37.5458 0.141988 37.0488L30.0987 0.276024C30.6003 -0.362886 31.6036 0.205034 31.317 0.985924L21.4986 28.2461C21.3553 28.743 21.7136 29.2399 22.2153 29.1689L33.252 28.3881C33.8253 28.3881 34.2553 29.098 33.8253 29.5949Z"
      />
    </svg>
  );
}
