export type HookCategory =
  | 'formatting'
  | 'security'
  | 'notifications'
  | 'logging'
  | 'testing'
  | 'context'
  | 'workflow';

export type HookEvent =
  | 'PreToolUse'
  | 'PostToolUse'
  | 'Stop'
  | 'SessionStart'
  | 'SessionEnd'
  | 'Notification'
  | 'UserPromptSubmit'
  | 'PreCompact'
  | 'ConfigChange';

export type Hook = {
  id: string;
  name: string;
  description: string;
  category: HookCategory;
  event: HookEvent;
  repoUrl: string;
  author: string;
};
