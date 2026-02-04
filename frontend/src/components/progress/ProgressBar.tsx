import clsx from 'clsx';

type ProgressBarProps = {
  value: number;
  label?: string;
  className?: string;
};

export const ProgressBar = ({ value, label, className }: ProgressBarProps) => (
  <div className={clsx('flex flex-col gap-2', className)}>
    {label && <span className="text-sm font-semibold text-sky-700">{label}</span>}
    <div className="h-4 w-full rounded-full bg-sky-100">
      <div
        className="h-4 rounded-full bg-sky-500 transition-all"
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  </div>
);
