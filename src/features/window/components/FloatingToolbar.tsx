import type { ReactNode } from "react";
import styles from "@/features/window/components/FloatingToolbar.module.scss";

type FloatingToolbarProps = {
  children: ReactNode;
};

export const FloatingToolbar = ({ children }: FloatingToolbarProps) => {
  return <div className={styles.toolbar}>{children}</div>;
};
