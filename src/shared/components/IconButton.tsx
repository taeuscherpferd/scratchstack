import type { ButtonHTMLAttributes, ReactNode } from "react";
import styles from "@/shared/components/IconButton.module.scss";

type IconButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  label: string;
  isActive?: boolean;
  children: ReactNode;
};

export const IconButton = ({ label, isActive = false, children, ...buttonProps }: IconButtonProps) => {
  return (
    <button
      {...buttonProps}
      aria-label={label}
      className={`${styles.button} ${isActive ? styles.active : ""}`}
      title={label}
      type={buttonProps.type ?? "button"}
    >
      {children}
    </button>
  );
};
