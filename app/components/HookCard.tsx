import { Hook, HookCategory } from '@/types/hook';

const categoryStyles: Record<HookCategory, string> = {
  formatting:    'bg-blue-100 text-blue-700',
  security:      'bg-red-100 text-red-700',
  notifications: 'bg-amber-100 text-amber-700',
  logging:       'bg-purple-100 text-purple-700',
  testing:       'bg-green-100 text-green-700',
  context:       'bg-orange-100 text-orange-700',
  workflow:      'bg-teal-100 text-teal-700',
};

const categoryLabels: Record<HookCategory, string> = {
  formatting:    'Formatting',
  security:      'Security',
  notifications: 'Notifications',
  logging:       'Logging',
  testing:       'Testing',
  context:       'Context',
  workflow:      'Workflow',
};

export default function HookCard({ hook }: { hook: Hook }) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <span
          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${categoryStyles[hook.category]}`}
        >
          {categoryLabels[hook.category]}
        </span>
        <span className="shrink-0 rounded bg-zinc-100 px-2 py-0.5 font-mono text-xs text-zinc-500">
          {hook.event}
        </span>
      </div>

      <div>
        <h2 className="text-base font-semibold text-zinc-900">{hook.name}</h2>
        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-zinc-500">
          {hook.description}
        </p>
      </div>

      <div className="mt-auto flex items-center justify-between pt-1">
        <span className="text-xs text-zinc-400">@{hook.author}</span>
        <a
          href={hook.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 transition-colors hover:border-zinc-400 hover:text-zinc-900"
        >
          GitHub →
        </a>
      </div>
    </div>
  );
}
