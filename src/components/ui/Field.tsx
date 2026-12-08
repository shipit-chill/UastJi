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
    <div className={cn("space-y-1.5", className)}>
      <label
        htmlFor={htmlFor}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
        {hint ? (
          <span className="ml-1 font-normal text-slate-400">{hint}</span>
        ) : null}
      </label>

      {children}

      {errors.length > 0 ? (
        <div className="space-y-0.5 text-sm text-red-600">
          {errors.map((message) => (
            <p key={message}>{message}</p>
          ))}
        </div>
      ) : null}
    </div>
  );
}
