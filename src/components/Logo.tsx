import logoImage from '../assets/logo.png';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'white';
}

export function Logo({ className = "h-14", variant = 'default' }: LogoProps) {

  return (
    <a
      href="/"
      className="flex items-center"
      aria-label="FAZEX Wholesale Home"
    >
      <img
        src={logoImage}
        alt="FAZEX Wholesale Logo"
        className={`${className} w-auto object-contain`}
      />
    </a>
  );
}
