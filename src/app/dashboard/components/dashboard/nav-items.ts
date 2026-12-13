import { IconName } from "@/app/components/ui/Icon";
import { dashboard as dashboardContent } from "@/content/dashboard";

export type TNavItem = {
  href: string;
  label: string;
  icon: IconName;
  exact?: boolean;
};

export const navItems: TNavItem[] = [
  {
    href: "/dashboard",
    label: dashboardContent.sidebar.dashboard,
    icon: "home",
    exact: true,
  },
  {
    href: "/dashboard/clients",
    label: dashboardContent.sidebar.clients,
    icon: "users",
  },
  {
    href: "/dashboard/notifications",
    label: dashboardContent.sidebar.notifications,
    icon: "bell",
  },
];
