import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Package, Grid3X3, AlertTriangle, Settings } from "lucide-react";

const links = [
  { to: "/", icon: LayoutDashboard, label: "Home" },
  { to: "/products", icon: Package, label: "Products" },
  { to: "/categories", icon: Grid3X3, label: "Categories" },
  { to: "/alerts", icon: AlertTriangle, label: "Alerts" },
  { to: "/settings", icon: Settings, label: "Settings" },
];

const MobileNav = () => {
  const location = useLocation();
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 flex border-t border-border bg-card lg:hidden">
      {links.map(({ to, icon: Icon, label }) => {
        const active = location.pathname === to;
        return (
          <NavLink key={to} to={to} className="flex flex-1 flex-col items-center gap-0.5 py-2">
            <Icon className={`h-5 w-5 ${active ? "text-primary" : "text-muted-foreground"}`} strokeWidth={2} />
            <span className={`text-[10px] font-medium ${active ? "text-primary" : "text-muted-foreground"}`}>{label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
};

export default MobileNav;
