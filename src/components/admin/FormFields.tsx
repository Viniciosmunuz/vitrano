'use client';

import { cn } from '@/lib/utils';

export function Field({
  label,
  name,
  error,
  hint,
  children,
  className,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={name} className="label">
        {label}
      </label>
      {children}
      {hint && !error ? <p className="mt-1.5 text-[12.5px] text-graphite/55">{hint}</p> : null}
      {error ? (
        <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-amber-deep">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function TextInput({
  name,
  error,
  ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { name: string; error?: string }) {
  return (
    <input
      id={name}
      name={name}
      {...props}
      className={cn('input', error && 'border-amber-deep/60', props.className)}
    />
  );
}

export function TextArea({
  name,
  error,
  ...props
}: React.TextareaHTMLAttributes<HTMLTextAreaElement> & { name: string; error?: string }) {
  return (
    <textarea
      id={name}
      name={name}
      {...props}
      className={cn('input min-h-[110px] resize-y', error && 'border-amber-deep/60', props.className)}
    />
  );
}

export function Select({
  name,
  error,
  children,
  ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { name: string; error?: string }) {
  return (
    <select
      id={name}
      name={name}
      {...props}
      className={cn('input appearance-none pr-9', error && 'border-amber-deep/60', props.className)}
    >
      {children}
    </select>
  );
}

export function Toggle({
  name,
  label,
  description,
  defaultChecked,
}: {
  name: string;
  label: string;
  description?: string;
  defaultChecked?: boolean;
}) {
  return (
    <label
      htmlFor={name}
      className="flex cursor-pointer items-start gap-3 rounded-[8px] border border-forest/10 px-4 py-3 transition-colors hover:border-forest/25"
    >
      <input
        id={name}
        name={name}
        type="checkbox"
        defaultChecked={defaultChecked}
        className="mt-[3px] h-4 w-4 shrink-0 rounded border-forest/30 text-forest accent-[#203B35]"
      />
      <span>
        <span className="block text-[14px] font-medium text-graphite">{label}</span>
        {description ? (
          <span className="mt-0.5 block text-[12.5px] text-graphite/55">{description}</span>
        ) : null}
      </span>
    </label>
  );
}

export function FormMessage({ message, ok = false }: { message?: string; ok?: boolean }) {
  if (!message) return null;
  return (
    <p
      role="alert"
      className={cn(
        'rounded-[8px] px-4 py-3 text-[13.5px]',
        ok ? 'bg-sage/70 text-forest-800' : 'bg-amber-soft/60 text-forest-800',
      )}
    >
      {message}
    </p>
  );
}
