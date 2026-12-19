import type { ComponentProps } from "react";

const base =
  "t-label inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2 font-semibold border";
const variants = {
  primary: "bg-volt text-on-volt border-volt",
  ghost: "bg-transparent text-text border-control",
} as const;

type Variant = keyof typeof variants;

export function Button({
  variant = "primary",
  className = "",
  ...props
}: { variant?: Variant } & ComponentProps<"button">) {
  return (
    <button
      type="button"
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: { variant?: Variant } & ComponentProps<"a">) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props} />
  );
}
