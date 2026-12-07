"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import styles from "./menu-link.module.css";

export function MenuLink({ children, href }: { children: ReactNode; href: string }) {
  const pathname = usePathname();

  return (
    <li className={styles.MenuLink}>
      <Link href={href} data-active={pathname === href}>
        {children}
      </Link>
    </li>
  );
}