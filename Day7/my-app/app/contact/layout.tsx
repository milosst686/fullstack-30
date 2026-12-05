import { MenuLink } from "@/components/menu-link";
import styles from "./layout.module.css";
import type { ReactNode } from "react";

export default function ContcatsLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.Layout}>
      <aside className={styles.Sidebar}>
        <h4 className={styles.Subtitle}>Links</h4>
        <nav className={styles.Menu}>
          <ul>
            <li>
              <MenuLink href="/contact/birthdays">🎂 Birthdays</MenuLink>
            </li>
          </ul>
        </nav>
      </aside>

      {children}
    </div>
  );
}