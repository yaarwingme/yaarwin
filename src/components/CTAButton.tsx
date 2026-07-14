import { Link } from 'react-router-dom';

type CTAButtonProps = {
  href?: string;
  to?: string;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
  className?: string;
  external?: boolean;
};

const base =
  'inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300 whitespace-nowrap';

const variants = {
  primary:
    'bg-yaar-green text-yaar-black shadow-glow-btn hover:shadow-glow-lg hover:scale-105 hover:bg-yaar-green-dark',
  secondary:
    'bg-yaar-gray-700 text-yaar-white border border-yaar-green/40 hover:border-yaar-green hover:shadow-glow-sm hover:scale-105',
  outline:
    'bg-transparent text-yaar-green border-2 border-yaar-green hover:bg-yaar-green hover:text-yaar-black hover:shadow-glow-btn',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
};

export default function CTAButton({
  href,
  to,
  type = 'button',
  variant = 'primary',
  size = 'md',
  children,
  className = '',
  external = false,
}: CTAButtonProps) {
  const classes = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      >
        {children}
      </a>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes}>
      {children}
    </button>
  );
}
