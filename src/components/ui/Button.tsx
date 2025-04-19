import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  variant?: 'primary' | 'secondary' | 'outline';
  className?: string;
  disabled?: boolean;
  href?: string;
}

const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  className = '',
  disabled = false,
  href,
}: ButtonProps) => {
  const baseStyles = "px-6 py-3 font-bold text-lg border-3 border-black shadow-brutal transition transform hover:-translate-y-1 active:translate-y-0 active:shadow-none";
  
  const variantStyles = {
    primary: "bg-primary text-white hover:bg-primary/90",
    secondary: "bg-white text-black hover:bg-lightGray",
    outline: "bg-transparent text-black hover:bg-lightGray",
  };
  
  const buttonStyles = `${baseStyles} ${variantStyles[variant]} ${className} ${
    disabled ? 'opacity-50 cursor-not-allowed hover:translate-y-0 hover:shadow-brutal' : ''
  }`;
  
  if (href) {
    return (
      <a
        href={href}
        className={buttonStyles}
        onClick={onClick}
      >
        {children}
      </a>
    );
  }
  
  return (
    <button
      type={type}
      className={buttonStyles}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button; 