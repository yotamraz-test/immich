export type Color = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
export type TextColor = Color | 'default' | 'muted';
export type Size = 'tiny' | 'small' | 'medium' | 'large' | 'giant';

export const colorVariables: Record<Color, string> = {
  primary: '[--c:var(--primary)] [--c-fg:var(--primary-foreground)]',
  secondary: '[--c:var(--secondary-foreground)] [--c-fg:var(--secondary-foreground)] [--c-bg:var(--secondary)]',
  success: '[--c:var(--success)] [--c-fg:var(--success-foreground)]',
  danger: '[--c:var(--destructive)] [--c-fg:var(--destructive-foreground)]',
  warning: '[--c:var(--warning)] [--c-fg:var(--warning-foreground)]',
  info: '[--c:var(--info)] [--c-fg:var(--info-foreground)]',
};

export const textColors: Record<TextColor, string> = {
  default: '',
  muted: 'text-muted-foreground',
  primary: 'text-(color:--primary)',
  secondary: 'text-(color:--secondary-foreground)',
  success: 'text-(color:--success)',
  danger: 'text-(color:--destructive)',
  warning: 'text-(color:--warning)',
  info: 'text-(color:--info)',
};
