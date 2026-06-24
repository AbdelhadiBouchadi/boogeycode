import type { Command } from './types';

export const COMMANDS: Command[] = [
  {
    name: 'new',
    description: 'Start a new conversation',
    value: '/new',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'agents',
    description: 'Switch agents',
    value: '/agents',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'models',
    description: 'Select AI model for generation',
    value: '/models',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'sessions',
    description: 'Browse past sessions',
    value: '/sessions',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'theme',
    description: 'Change color theme',
    value: '/theme',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'login',
    description: 'Sign in with your browser',
    value: '/login',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'logout',
    description: 'Sign out of your account',
    value: '/logout',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'upgrade',
    description: 'Buy more credits',
    value: '/upgrade',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'usage',
    description: 'Open billing portal in your browser',
    value: '/usage',
    action: (ctx) => {
      ctx.exit();
    },
  },
  {
    name: 'exit',
    description: 'Quit the application',
    value: '/exit',
    action: (ctx) => {
      ctx.exit();
    },
  },
];
