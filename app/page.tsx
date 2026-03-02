import hooks from '@/data/hooks.json';
import { Hook } from '@/types/hook';
import HookGrid from '@/app/components/HookGrid';

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-8">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">HookHub</h1>
          <p className="mt-1 text-zinc-500">Discover open-source Claude Code hooks</p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-10">
        <HookGrid hooks={hooks as Hook[]} />
      </main>

      <footer className="mt-16 border-t border-zinc-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-6 text-center text-sm text-zinc-400">
          <a
            href="https://docs.anthropic.com/en/docs/claude-code/hooks"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-zinc-700 underline underline-offset-2"
          >
            Claude Hooks docs
          </a>
          <span className="mx-3">·</span>
          <span>Submit a hook — coming soon</span>
        </div>
      </footer>
    </div>
  );
}
