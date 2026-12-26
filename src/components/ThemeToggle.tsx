import {Monitor, Moon, Sun} from 'lucide-react';
import {useTheme, type ThemeMode} from '../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'icon' | 'segmented';
  surface?: 'auto' | 'dark';
  compact?: boolean;
}

export function ThemeToggle({
  variant = 'icon',
  surface = 'auto',
  compact = false,
}: ThemeToggleProps) {
  const {mode, resolvedTheme, setMode, toggleTheme} = useTheme();
  const isDark = resolvedTheme === 'dark';

  if (variant === 'segmented') {
    const options: {value: ThemeMode; label: string; Icon: typeof Sun}[] = [
      {value: 'light', label: 'Light', Icon: Sun},
      {value: 'dark', label: 'Dark', Icon: Moon},
      {value: 'system', label: 'Auto', Icon: Monitor},
    ];

    const containerClasses =
      surface === 'dark'
        ? 'inline-flex items-center gap-0.5 rounded-xl border border-[#FBF9F5]/18 bg-[#0B1222]/80 p-1'
        : 'inline-flex items-center gap-0.5 rounded-xl border border-[#0B1222]/12 bg-[#F4EFE6] p-1 dark:border-[#FBF9F5]/16 dark:bg-[#0E1729]';

    return (
      <div role="group" aria-label="Theme preference" className={containerClasses}>
        {options.map(({value, label, Icon}) => {
          const active = mode === value;
          return (
            <button
              key={value}
              type="button"
              onClick={() => setMode(value)}
              aria-pressed={active}
              title={`${label} theme`}
              className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D6B260] ${
                active
                  ? surface === 'dark'
                    ? 'bg-[#D6B260] text-[#0B1222]'
                    : 'bg-[#0B1222] text-[#FBF9F5] dark:bg-[#D6B260] dark:text-[#0B1222]'
                  : surface === 'dark'
                    ? 'text-[#FBF9F5]/75 hover:text-[#FBF9F5]'
                    : 'text-[#475569] hover:text-[#0B1222] dark:text-[#CBD5E1] dark:hover:text-[#F5F1E8]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={
        mode === 'system'
          ? `Following device (${resolvedTheme}): click to switch`
          : isDark
            ? 'Switch to light mode'
            : 'Switch to dark mode'
      }
      className={`inline-flex items-center justify-center rounded-full border border-[#0B1222]/12 bg-white/80 text-[#0B1222] transition-colors hover:border-[#C59B43]/55 hover:bg-[#F5F1E8] dark:border-[#FBF9F5]/16 dark:bg-[#111C31]/90 dark:text-[#D6B260] dark:hover:border-[#D6B260]/60 dark:hover:bg-[#172542] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9C7625] shrink-0 ${
        compact ? 'h-9 w-9' : 'h-10 w-10'
      }`}
    >
      {isDark ? (
        <Sun className={compact ? 'h-4 w-4' : 'h-4.5 w-4.5'} aria-hidden="true" />
      ) : (
        <Moon className={compact ? 'h-4 w-4' : 'h-4.5 w-4.5'} aria-hidden="true" />
      )}
    </button>
  );
}
