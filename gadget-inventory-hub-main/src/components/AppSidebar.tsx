import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, Grid3X3, AlertTriangle, Settings, Zap } from "lucide-react";

const links = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard },
  { to: "/products", label: "Products", icon: Package },
  { to: "/categories", label: "Categories", icon: Grid3X3 },
  { to: "/alerts", label: "Low Stock", icon: AlertTriangle },
  { to: "/settings", label: "Settings", icon: Settings },
];

const AppSidebar = () => {
  const location = useLocation();

  return (
    <aside className="fixed left-0 top-0 z-40 hidden h-screen w-60 flex-col bg-sidebar text-sidebar-foreground lg:flex">
      <div className="flex items-center gap-2.5 px-6 py-6">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-secondary">
          <Zap className="h-5 w-5 text-secondary-foreground" />
        </div>
        <span className="text-xl font-bold tracking-tight">Volt</span>
      </div>

      <nav className="mt-4 flex flex-1 flex-col gap-1 px-3">
        {links.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <NavLink
              key={to}
              to={to}
              className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium volt-transition ${
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              }`}
            >
              <Icon className="h-[18px] w-[18px]" strokeWidth={2} />
              {label}
            </NavLink>
          );
        })}
      </nav>

      <div className="px-4 py-5">
        <div className="rounded-xl bg-sidebar-accent p-4">
          <p className="text-xs font-medium text-sidebar-foreground/60">Volt Inventory v1.0</p>
          <p className="mt-1 text-xs text-sidebar-foreground/40">Your shelves, digitized.</p>
        </div>
      </div>
    </aside>
  );
};

export default AppSidebar;
