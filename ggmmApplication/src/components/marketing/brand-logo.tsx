import Image from "next/image";
import Link from "next/link";

import { ggmmAssets } from "@/lib/content/assets";
import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { box: "size-9", img: 36, text: "text-lg" },
  md: { box: "size-10", img: 40, text: "text-xl" },
  lg: { box: "size-14", img: 56, text: "text-2xl" },
};

export function BrandLogo({ className, showWordmark = true, size = "md" }: BrandLogoProps) {
  const s = sizes[size];
  return (
    <Link href="/" className={cn("flex items-center gap-2.5", className)}>
      <Image
        src={ggmmAssets.logo}
        alt="Logo GGMM"
        width={s.img}
        height={s.img}
        className={cn(s.box, "rounded-md object-contain")}
        priority
      />
      {showWordmark ? (
        <span className={cn("font-display font-semibold tracking-tight text-primary", s.text)}>
          GGMM
        </span>
      ) : null}
    </Link>
  );
}
