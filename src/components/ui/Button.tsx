import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  className?: string;
  disabled?: boolean;
  href?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  href,
  size = 'md',
}: ButtonProps) => {
  const sizeStyles = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  const variantStyles = {
    primary: 'btn-glow text-white font-semibold rounded-xl',
    secondary: 'bg-surface-700/60 text-surface-100 font-semibold rounded-xl border border-surface-600/50 hover:bg-surface-700 hover:border-brand-500/30 hover:shadow-glow transition-all duration-300',
    outline: 'bg-transparent text-brand-400 font-semibold rounded-xl border border-brand-500/40 hover:bg-brand-500/10 hover:border-brand-400 hover:shadow-glow transition-all duration-300',
    ghost: 'bg-transparent text-surface-300 font-medium rounded-xl hover:text-brand-400 hover:bg-brand-500/10 transition-all duration-300',
  };

  const baseStyles = `inline-flex items-center justify-center gap-2 ${sizeStyles[size]} ${variantStyles[variant]} ${className} ${disabled ? 'opacity-40 cursor-not-allowed pointer-events-none' : 'cursor-pointer'
    }`;

  if (href) {
    return (
      <a href={href} className={baseStyles} onClick={onClick}>
        <span className="relative z-10 flex items-center gap-2">{children}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      className={baseStyles}
      onClick={onClick}
      disabled={disabled}
    >
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </button>
  );
};

export default Button;