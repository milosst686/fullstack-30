"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function MenuLink({ children, href }: { children: ReactNode; href: string }) {
  const pathname = usePathname();

  return (
    <Link href={href} data-active={pathname === href}>
      {children}
    </Link>
  );
}