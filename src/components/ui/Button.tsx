import Link from "next/link";
import type { ReactNode } from "react";

type Variant = "solid" | "ink" | "outline" | "light";

const variants: Record<Variant, string> = {
  solid: "btn btn-solid",
  ink: "btn btn-ink",
  outline: "btn border-ink/25 text-ink hover:bg-ink hover:text-paper hover:border-ink",
  light: "btn btn-ghost-light",
};

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  external?: boolean;
  icon?: ReactNode;
};

export default function Button({
  href,
  children,
  variant = "solid",
  className = "",
  external = false,
  icon,
}: ButtonProps) {
  const cls = `${variants[variant]} ${className}`;

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        <span>{children}</span>
        {icon}
      </a>
    );
  }

  return (
    <Link href={href} className={cls}>
      <span>{children}</span>
      {icon}
    </Link>
  );
}
