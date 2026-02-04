import { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  error?: string;
};

export const InputField = ({ label, error, className, ...props }: InputFieldProps) => (
  <label className="flex flex-col gap-2 text-sm font-semibold text-sky-700">
    {label}
    <input
      className={clsx(
        'rounded-2xl border border-sky-100 px-4 py-3 text-base text-sky-900 shadow-sm focus-visible:shadow-glow',
        error && 'border-red-400',
        className
      )}
      {...props}
    />
    {error && <span className="text-xs text-red-500">{error}</span>}
  </label>
);
