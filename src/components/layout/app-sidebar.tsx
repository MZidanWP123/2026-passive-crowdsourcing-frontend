"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const navigation = [
  { href: "/", label: "Overview" },
  { href: "/posts", label: "Posts" },
];

export function AppSidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <aside className={`app-sidebar ${isCollapsed ? "is-collapsed" : ""}`}>
      <div className="sidebar-brand">
        <span className="brand-mark">DLH</span>
        {!isCollapsed && <div><strong>DLH Monitor</strong><small>Passive crowdsourcing</small></div>}
      </div>
      <nav aria-label="Navigasi utama" className="sidebar-nav">
        {navigation.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
          return <Link className={isActive ? "active" : ""} href={item.href} key={item.href}><span aria-hidden>{item.label.charAt(0)}</span>{!isCollapsed && item.label}</Link>;
        })}
      </nav>
      <button className="sidebar-toggle" onClick={() => setIsCollapsed((value) => !value)} aria-label="Ubah ukuran sidebar">
        {isCollapsed ? ">" : "<"}
      </button>
    </aside>
  );
}
