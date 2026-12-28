import { memo } from 'react';
import { Check } from 'lucide-react';

interface T0CheckboxProps {
  id?: string;
  checked: boolean;
  onChange: () => void;
  ariaLabel: string;
  disabled?: boolean;
}

/**
 * Class Zero Crimson Codex tactical check seal with genuine 44x44px native
 * <input type="checkbox"> hit target for touch, keyboard, and screen readers.
 */
export const T0Checkbox = memo(function T0Checkbox({
  id,
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: T0CheckboxProps) {
  return (
    <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        aria-label={ariaLabel}
        className="peer absolute inset-0 m-0 h-full w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none inline-flex h-6 w-6 items-center justify-center rounded-[2px] border-2 transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[var(--accent-brass)] ${
          checked
            ? 'border-[var(--accent-crimson-strong)] bg-[var(--accent-crimson)] text-[var(--accent-crimson-ink)]'
            : 'border-[var(--border-control)] bg-[var(--bg-inset)] text-transparent peer-hover:border-[var(--accent-crimson)]'
        }`}
      >
        <Check className="h-3.5 w-3.5 stroke-[3]" />
      </span>
    </span>
  );
});
