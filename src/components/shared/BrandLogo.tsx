import { useState } from "react";
import logoImg from "@/assets/logo.png";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
};

const BrandLogo = ({ className = "", imageClassName = "" }: BrandLogoProps) => {
  const [imageMissing, setImageMissing] = useState(false);

  if (imageMissing) {
    return (
      <span className={`inline-flex items-center gap-3 ${className}`}>
        <img
          src="/favicon.ico"
          alt="Icône Bouakline"
          className="w-9 h-9 rounded-sm object-cover border border-primary/20"
          loading="eager"
        />
        <span className="flex flex-col items-start">
          <span className="font-serif text-2xl tracking-luxury text-foreground">BOUAKLINE</span>
          <span className="text-xs tracking-wide-luxury text-foreground/75 font-sans">JOAILLERIE</span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={logoImg}
      alt="Joaillerie Bouakline"
      className={imageClassName ? `${imageClassName} ${className}` : className}
      loading="eager"
      onError={() => setImageMissing(true)}
    />
  );
};

export default BrandLogo;
