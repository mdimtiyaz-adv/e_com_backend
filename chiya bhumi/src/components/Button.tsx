import Link from "next/link";
import type { ReactNode, ButtonHTMLAttributes } from "react";
import styles from "./Button.module.css";

type Variant =
  | "primary"
  | "dark"
  | "outlineLight"
  | "outlineDark"
  | "ghostLight"
  | "ghostDark";

interface BaseProps {
  children: ReactNode;
  variant?: Variant;
  size?: "md" | "sm";
  fullWidth?: boolean;
  icon?: ReactNode;
  className?: string;
}

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: () => void;
};

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export default function Button({
  children,
  variant = "primary",
  size = "md",
  fullWidth = false,
  icon,
  className = "",
  ...rest
}: ButtonAsLink | ButtonAsButton) {
  const classes = [
    styles.button,
    styles[variant],
    size === "sm" ? styles.sm : "",
    fullWidth ? styles.full : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if ("href" in rest && rest.href) {
    return (
      <Link href={rest.href} className={classes} onClick={rest.onClick}>
        <span>{children}</span>
        {icon && <span className={styles.icon}>{icon}</span>}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as ButtonHTMLAttributes<HTMLButtonElement>)}>
      <span>{children}</span>
      {icon && <span className={styles.icon}>{icon}</span>}
    </button>
  );
}
