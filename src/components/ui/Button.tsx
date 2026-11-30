import type { ReactNode } from "react";
import Link from "next/link";

type ButtonVariant =
  | "primary-dark"
  | "primary-light"
  | "bronze"
  | "glass-dark"
  | "glass-light";

type ButtonSize = "sm" | "md" | "lg";

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

type LinkButtonProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: () => void;
};

type NativeButtonProps = BaseProps & {
  href?: undefined;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  ariaLabel?: string;
};

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  "primary-dark":
    "bg-soft-white text-navy border border-white/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.95),0_12px_28px_rgba(4,8,12,0.3)] hover:bg-bronze hover:border-bronze hover:text-navy",
  "primary-light":
    "bg-navy text-soft-white border border-white/14 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),0_12px_28px_rgba(6,10,16,0.28)] hover:bg-blueprint hover:border-white/24",
  bronze:
    "bg-bronze text-navy border border-white/25 shadow-[inset_0_1px_0_rgba(255,255,255,0.42),0_10px_26px_rgba(4,8,12,0.28)] hover:bg-soft-white hover:text-navy",
  "glass-dark":
    "glass-dark text-soft-white hover:bg-white/14 hover:border-white/28",
  "glass-light":
    "glass-light text-navy hover:bg-white/75 hover:border-navy/20",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs gap-2 rounded-lg",
  md: "h-11 px-6 text-[13px] gap-2.5 rounded-xl",
  lg: "h-12 px-7 text-sm gap-3 rounded-xl",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center font-sans font-medium tracking-[0.02em] transition-all duration-200 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 whitespace-nowrap";

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "primary-dark",
    size = "md",
    className = "",
  } = props;

  const classes = `${BASE_CLASSES} ${VARIANT_CLASSES[variant]} ${SIZE_CLASSES[size]} ${className}`;

  if (typeof props.href === "string") {
    if (props.external) {
      return (
        <a
          href={props.href}
          target="_blank"
          rel="noopener noreferrer"
          onClick={props.onClick}
          className={classes}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={props.href} onClick={props.onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type ?? "button"}
      disabled={props.disabled}
      onClick={props.onClick}
      aria-label={props.ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
