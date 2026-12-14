
import type { ReactNode, AnchorHTMLAttributes, ButtonHTMLAttributes } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "default" | "outline";
  className?: string;
  asChild?: boolean;
} & ButtonHTMLAttributes<HTMLButtonElement> &
  AnchorHTMLAttributes<HTMLAnchorElement>;

export function Button({
  children,
  variant = "default",
  className = "",
  asChild = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-colors";

  const variants = {
    default:
      "bg-black text-white hover:bg-neutral-800 dark:bg-white dark:text-black dark:hover:bg-neutral-200",
    outline:
      "border border-neutral-300 text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-200 dark:hover:bg-neutral-800",
  };

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (asChild) {
    return (
      <span className={styles}>
        {children}
      </span>
    );
  }

  return (
    <button className={styles} {...props}>
      {children}
    </button>
  );
}
