import { ReactNode } from 'react';
import { Mascot } from '../mascot/Mascot';

type PageLayoutProps = {
  title: string;
  description?: string;
  children: ReactNode;
};

export const PageLayout = ({ title, description, children }: PageLayoutProps) => (
  <div className="min-h-screen bg-sky-50 px-4 py-8 md:px-8">
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8">
      <header className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-lg">
        <Mascot message="Hi! I'm Byte, your learning buddy." />
        <div>
          <h1 className="text-3xl font-extrabold text-sky-900 md:text-4xl">{title}</h1>
          {description && <p className="mt-2 text-base text-sky-700">{description}</p>}
        </div>
      </header>
      {children}
    </div>
  </div>
);
