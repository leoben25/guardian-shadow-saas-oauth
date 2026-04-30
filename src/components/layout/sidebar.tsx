import Link from "next/link";
import { Shield, LayoutDashboard, AppWindow, AlertTriangle, Activity } from "lucide-react";

export default function Sidebar() {
  return (
    <aside className="w-64 border-r bg-background p-4 hidden md:flex flex-col">
      
      <div className="flex items-center gap-2 mb-6">
        <Shield className="w-5 h-5" />
        <span className="font-semibold text-sm">
          Guardian SaaS
        </span>
      </div>

      <nav className="space-y-2 text-sm">

        <Link href="/dashboard" className="flex items-center gap-2 p-2 rounded hover:bg-muted">
          <LayoutDashboard className="w-4 h-4" />
          Dashboard
        </Link>

        <Link href="/apps" className="flex items-center gap-2 p-2 rounded hover:bg-muted">
          <AppWindow className="w-4 h-4" />
          OAuth Apps
        </Link>

        <Link href="/findings" className="flex items-center gap-2 p-2 rounded hover:bg-muted">
          <AlertTriangle className="w-4 h-4" />
          Findings
        </Link>

        <Link href="/actions" className="flex items-center gap-2 p-2 rounded hover:bg-muted">
          <Activity className="w-4 h-4" />
          Actions
        </Link>

      </nav>
    </aside>
  );
}