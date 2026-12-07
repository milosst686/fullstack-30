import type { ReactNode } from "react";
import styles from "./menu.module.css";

export function Menu({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <nav className={`${styles.Menu} ${className}`}>
      <ul>{children}</ul>
    </nav>
  );
}