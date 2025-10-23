import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  FileText, 
  Calendar, 
  Settings, 
  HelpCircle, 
  LogOut,
  Bot,
  CreditCard,
  Handshake,
  Rocket,
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigationItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Projects",
    href: "/dashboard/projects",
    icon: FileText,
  },
  {
    name: "Intake",
    href: "/dashboard/intake",
    icon: Calendar,
  },
  {
    name: "Proposals",
    href: "/dashboard/proposals",
    icon: Handshake,
  },
  {
    name: "AI Copilot",
    href: "/dashboard/copilot",
    icon: Bot,
  },
  {
    name: "Billing",
    href: "/dashboard/billing",
    icon: CreditCard,
  },
  {
    name: "Analytics",
    href: "/dashboard/analytics",
    icon: BarChart3,
  },
  {
    name: "Launch",
    href: "/dashboard/launch",
    icon: Rocket,
  },
];

const secondaryItems = [
  {
    name: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
  {
    name: "Help",
    href: "/dashboard/help",
    icon: HelpCircle,
  },
];

export function Sidebar() {
  return (
    <div className="w-70 bg-sidebar-bg border-r border-divider flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-divider">
        <h1 className="text-2xl font-bold text-text-primary">
          Autopilot Studio
        </h1>
      </div>
      
      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "nav-item",
                isActive && "active"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>
      
      {/* Secondary navigation */}
      <div className="p-4 border-t border-divider space-y-2">
        {secondaryItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            className={({ isActive }) =>
              cn(
                "nav-item",
                isActive && "active"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            <span>{item.name}</span>
          </NavLink>
        ))}
        
        {/* Logout */}
        <button className="nav-item w-full text-left">
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
}