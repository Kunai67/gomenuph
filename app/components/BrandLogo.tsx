import Link from 'next/link';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  linkToHome?: boolean;
}

export default function BrandLogo({ 
  size = 'md', 
  className = '',
  linkToHome = true 
}: BrandLogoProps) {
  const sizeClasses = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-3xl',
  };

  const logo = (
    <h1 className={`font-bold text-[--brand-green] ${sizeClasses[size]} ${className}`}>
      GoMenu.ph
    </h1>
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
