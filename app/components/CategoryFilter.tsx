import { HookCategory } from '@/types/hook';

const ALL = 'all' as const;

const categories: { value: HookCategory | typeof ALL; label: string }[] = [
  { value: ALL,            label: 'All' },
  { value: 'formatting',   label: 'Formatting' },
  { value: 'security',     label: 'Security' },
  { value: 'notifications', label: 'Notifications' },
  { value: 'logging',      label: 'Logging' },
  { value: 'testing',      label: 'Testing' },
  { value: 'context',      label: 'Context' },
  { value: 'workflow',     label: 'Workflow' },
];

type Props = {
  active: HookCategory | typeof ALL;
  onSelect: (category: HookCategory | typeof ALL) => void;
};

export default function CategoryFilter({ active, onSelect }: Props) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(({ value, label }) => (
        <button
          key={value}
          onClick={() => onSelect(value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            active === value
              ? 'bg-zinc-900 text-white'
              : 'border border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-900'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
