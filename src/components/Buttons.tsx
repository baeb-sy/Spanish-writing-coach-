import type { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  fullWidth?: boolean;
}

export function PrimaryButton({ children, fullWidth = false, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`button button--primary${fullWidth ? " button--full" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function SecondaryButton({ children, fullWidth = false, className = "", ...props }: ButtonProps) {
  return (
    <button
      className={`button button--secondary${fullWidth ? " button--full" : ""} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
}

export function TextButton({ children, className = "", ...props }: ButtonProps) {
  return (
    <button className={`button button--text ${className}`.trim()} {...props}>
      {children}
    </button>
  );
}
