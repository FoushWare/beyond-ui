import type { ReactNode } from "react";

interface AmbiguousButtonProps {
  primary?: boolean;
  secondary?: boolean;
  children: ReactNode;
}

// Deliberately flawed teaching fixture. Both flags can be true, and branch order decides the result.
export function AmbiguousButton({
  primary,
  secondary,
  children,
}: AmbiguousButtonProps) {
  const variant = primary ? "primary" : secondary ? "secondary" : "default";

  return (
    <>
      <button type="button" data-variant={variant}>
        {children}
      </button>
      <p>
        primary={String(primary)}, secondary={String(secondary)}. Selected
        variant: {variant}.
      </p>
    </>
  );
}
