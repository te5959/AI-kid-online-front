import clsx from 'clsx';

type BadgeChipProps = {
  title: string;
  active?: boolean;
};

export const BadgeChip = ({ title, active }: BadgeChipProps) => (
  <div
    className={clsx(
      'rounded-full px-4 py-2 text-sm font-semibold',
      active ? 'bg-sunshine-300 text-sky-900' : 'bg-sky-100 text-sky-700'
    )}
  >
    {title}
  </div>
);
