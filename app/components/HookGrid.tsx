'use client';

import { useState } from 'react';
import { Hook, HookCategory } from '@/types/hook';
import HookCard from '@/app/components/HookCard';
import CategoryFilter from '@/app/components/CategoryFilter';

type Category = HookCategory | 'all';

export default function HookGrid({ hooks }: { hooks: Hook[] }) {
  const [active, setActive] = useState<Category>('all');

  const filtered = active === 'all' ? hooks : hooks.filter(h => h.category === active);

  return (
    <div className="flex flex-col gap-6">
      <CategoryFilter active={active} onSelect={setActive} />

      {filtered.length === 0 ? (
        <p className="py-16 text-center text-sm text-zinc-400">No hooks in this category yet.</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map(hook => (
            <HookCard key={hook.id} hook={hook} />
          ))}
        </div>
      )}
    </div>
  );
}
