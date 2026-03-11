import {
  CalendarCheck,
  FolderKanban,
  LayoutDashboard,
  PieChart,
} from "lucide-react";

export const navItems = [
  { href: "/overview", label: "Overview", icon: LayoutDashboard },
  { href: "/timeline", label: "Initiative Timeline", icon: CalendarCheck },
  { href: "/projects", label: "Projects", icon: FolderKanban },
  { href: "/insights", label: "Insights", icon: PieChart },
] as const;

