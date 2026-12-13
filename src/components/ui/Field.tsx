import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

export type FieldProps = {
  label: ReactNode;
  htmlFor?: string;
  hint?: ReactNode;
  error?: string | string[];
  className?: string;
  children: ReactNode;
};

export function Field({
  label,
  htmlFor,
  hint,
  error,
  className,
  children,
}: FieldProps) {
  const errors = error ? (Array.isArray(error) ? error : [error]) : [];

  return (
    <div className={cn("u-field", className)}>
      <label htmlFor={htmlFor} className="u-label">
        {label}
        {hint ? <span className="u-label__hint">{hint}</span> : null}
      </label>

      {children}

      {errors.length > 0 ? (
        <div className="u-error">
          {errors.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
