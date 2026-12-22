import type { ComponentProps } from "react";

export function ArrowUp() {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path
        d="M4 12h15M12 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: "primary" | "outline" | "light";
  arrow?: boolean;
};

export function ButtonLink({
  variant = "primary",
  arrow = true,
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={`button-link button-link--${variant} ${className}`} {...props}>
      {children}
      {arrow && <ArrowUp />}
    </a>
  );
}
