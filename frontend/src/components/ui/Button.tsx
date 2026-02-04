import { ButtonHTMLAttributes } from 'react';
import clsx from 'clsx';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export const Button = ({ className, variant = 'primary', ...props }: ButtonProps) => (
  <button
    className={clsx(
      'rounded-full px-6 py-3 text-lg font-semibold transition focus-visible:shadow-glow',
      variant === 'primary' && 'bg-sky-500 text-white hover:bg-sky-600',
      variant === 'secondary' && 'bg-sunshine-400 text-sky-900 hover:bg-sunshine-500',
      variant === 'ghost' && 'bg-transparent text-sky-700 hover:bg-sky-100',
      className
    )}
    {...props}
  />
);
