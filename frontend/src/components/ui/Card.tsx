import { ReactNode } from 'react';
import clsx from 'clsx';

type CardProps = {
  children: ReactNode;
  className?: string;
};

export const Card = ({ children, className }: CardProps) => (
  <div className={clsx('rounded-3xl bg-white p-6 shadow-lg', className)}>{children}</div>
);
