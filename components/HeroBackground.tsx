"use client";

import Image from "next/image";
import { useState } from "react";
import electricianWorkingImage from "@/public/Images/electrician_at_work.webp";
import lightBulbsImage from "@/public/Images/indoor_ceiling_lights.webp";

type LoadedImageKey = "mobile" | "desktop" | "accent";

export default function HeroBackground() {
  const [loadedImages, setLoadedImages] = useState<Record<LoadedImageKey, boolean>>({
    mobile: false,
    desktop: false,
    accent: false,
  });

  const handleLoad = (key: LoadedImageKey) => {
    setLoadedImages((current) =>
      current[key] ? current : { ...current, [key]: true }
    );
  };

  return (
    <>
      <Image
        src={electricianWorkingImage}
        alt=""
        onLoad={() => handleLoad("mobile")}
        className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out -z-10 2xl:hidden"
        style={{ opacity: loadedImages.mobile ? 0.05 : 0 }}
      />
      <Image
        src={lightBulbsImage}
        alt=""
        onLoad={() => handleLoad("desktop")}
        className="absolute inset-0 hidden h-full w-full object-cover object-right transition-opacity duration-700 ease-out -z-10 2xl:block"
        style={{ opacity: loadedImages.desktop ? 1 : 0 }}
      />
      <div className="absolute inset-y-0 left-0 hidden w-[72%] bg-background [clip-path:polygon(0_0,100%_0,72%_100%,0_100%)] sm:w-[66%] 2xl:block">
        <Image
          src={electricianWorkingImage}
          alt=""
          onLoad={() => handleLoad("accent")}
          className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out"
          style={{ opacity: loadedImages.accent ? 0.05 : 0 }}
        />
      </div>
    </>
  );
}
