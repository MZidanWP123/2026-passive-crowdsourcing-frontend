import type { ReactNode } from "react";
import { AppSidebar } from "./app-sidebar";
import "./app-shell.css";

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="app-shell"><AppSidebar /><div className="app-content">{children}</div></div>;
}
