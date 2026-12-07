import type { ComponentPropsWithoutRef } from "react";

type NativeButtonProps = ComponentPropsWithoutRef<"button">;

export function ThinButton(props: NativeButtonProps) {
  return <button {...props} />;
}

type VariantButtonProps = NativeButtonProps & {
  variant: "primary" | "secondary";
};

export function VariantButton({
  variant,
  type = "button",
  ...props
}: VariantButtonProps) {
  return <button {...props} type={type} data-variant={variant} />;
}
