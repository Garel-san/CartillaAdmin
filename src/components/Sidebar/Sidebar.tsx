"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Sidebar.module.css";

const links = [
  { href: "/dashboard", label: "Órdenes", icon: "📋" },
  { href: "/menu", label: "Menú", icon: "🍽️" },
];

export default function Sidebar() {
  const path = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <span className={styles.brandIcon}>⚡</span>
        <span className={styles.brandName}>Admin</span>
      </div>

      <nav className={styles.nav}>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`${styles.link} ${path.startsWith(link.href) ? styles.active : ""}`}
          >
            <span className={styles.icon}>{link.icon}</span>
            <span>{link.label}</span>
          </Link>
        ))}
      </nav>

      <div className={styles.footer}>
        <div className={styles.tenantBadge}>
          <span className={styles.tenantDot} />
          <span className={styles.tenantName}>La Esquina Café</span>
        </div>
      </div>
    </aside>
  );
}
