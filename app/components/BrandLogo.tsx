import Link from "next/link";
import Image from "next/image";

interface BrandLogoProps {
  size?: "xxxs" | "xxs" | "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
  linkToHome?: boolean;
}

export default function BrandLogo({
  size = "md",
  className = "",
  linkToHome = true,
}: BrandLogoProps) {
  const sizeClasses = {
    xxxs: 16,
    xxs: 20,
    xs: 24,
    sm: 32,
    md: 40,
    lg: 48,
    xl: 64,
  };

  const logo = (
    <div
      className={`flex items-center justify-center rounded-full bg-white`}
      style={{ padding: `${sizeClasses[size] / 3}px` }}
    >
      <Image
        src="/brand-icon.png"
        alt="GoMenu"
        width={sizeClasses[size]}
        height={sizeClasses[size]}
        className={className}
        priority
      />
    </div>
  );

  if (linkToHome) {
    return (
      <Link href="/" className="inline-block">
        {logo}
      </Link>
    );
  }

  return logo;
}
