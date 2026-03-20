"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Home01Icon,
  UserMultipleIcon,
  Calendar01Icon,
  AirplaneTakeOff01Icon,
  MoneyBag02Icon,
  UserSearch01Icon,
  ChartLineData01Icon,
  Building06Icon,
  DashboardSquare01Icon,
  Contact01Icon,
  Target01Icon,
  Agreement01Icon,
  Building01Icon,
  Task01Icon,
  Invoice01Icon,
  Settings01Icon,
  HelpCircleIcon,
  Logout01Icon,
  UserIcon,
  MoreVerticalIcon,
  Download01Icon,
} from "@hugeicons/core-free-icons";
import { getInitials } from "@/lib/design-tokens";

const hrmNavItems = [
  {
    title: "Dashboard",
    href: "/hrm",
    icon: Home01Icon,
  },
  {
    title: "Employees",
    href: "/hrm/employees",
    icon: UserMultipleIcon,
  },
  {
    title: "Attendance",
    href: "/hrm/attendance",
    icon: Calendar01Icon,
  },
  {
    title: "Leaves",
    href: "/hrm/leaves",
    icon: AirplaneTakeOff01Icon,
  },
  {
    title: "Payroll",
    href: "/hrm/payroll",
    icon: MoneyBag02Icon,
  },
  {
    title: "Recruitment",
    href: "/hrm/recruitment",
    icon: UserSearch01Icon,
  },
  {
    title: "Performance",
    href: "/hrm/performance",
    icon: ChartLineData01Icon,
  },
  {
    title: "Departments",
    href: "/hrm/departments",
    icon: Building06Icon,
  },
];

const crmNavItems = [
  {
    title: "Dashboard",
    href: "/crm",
    icon: DashboardSquare01Icon,
  },
  {
    title: "Contacts",
    href: "/crm/contacts",
    icon: Contact01Icon,
  },
  {
    title: "Leads",
    href: "/crm/leads",
    icon: Target01Icon,
  },
  {
    title: "Deals",
    href: "/crm/deals",
    icon: Agreement01Icon,
  },
  {
    title: "Accounts",
    href: "/crm/accounts",
    icon: Building01Icon,
  },
  {
    title: "Tasks",
    href: "/crm/tasks",
    icon: Task01Icon,
  },
  {
    title: "Quotations",
    href: "/crm/quotations",
    icon: Invoice01Icon,
  },
];

const workspaceNavItems = [
  {
    title: "Reports",
    href: "/reports",
    icon: ChartLineData01Icon,
  },
  {
    title: "Calendar",
    href: "/calendar",
    icon: Calendar01Icon,
  },
  {
    title: "Documents",
    href: "/documents",
    icon: Download01Icon,
  },
];

const currentUser = {
  name: "Alex Morgan",
  email: "alex.morgan@superhrms.com",
  role: "Admin",
};

export function AppSidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    if (href === "/hrm" || href === "/crm") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  }

  return (
    <Sidebar collapsible="icon" variant="sidebar">
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton size="lg" render={<Link href="/hrm" />}>
              <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <span className="text-sm font-bold tracking-tight">S</span>
              </div>
              <div className="grid flex-1 text-left leading-tight">
                <span className="truncate font-semibold text-sm">SuperHRMS</span>
                <span className="truncate text-xs text-muted-foreground">
                  HR & CRM Platform
                </span>
              </div>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Human Resources</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {hrmNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                    render={<Link href={item.href} />}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={18}
                      strokeWidth={isActive(item.href) ? 2.5 : 1.8}
                    />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>CRM</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {crmNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                    render={<Link href={item.href} />}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={18}
                      strokeWidth={isActive(item.href) ? 2.5 : 1.8}
                    />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarSeparator />

        <SidebarGroup>
          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {workspaceNavItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    isActive={isActive(item.href)}
                    tooltip={item.title}
                    render={<Link href={item.href} />}
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={18}
                      strokeWidth={isActive(item.href) ? 2.5 : 1.8}
                    />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <SidebarSeparator />
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              tooltip="Settings"
              render={<Link href="/settings" />}
              isActive={pathname.startsWith("/settings")}
            >
              <HugeiconsIcon icon={Settings01Icon} size={18} strokeWidth={1.8} />
              <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<SidebarMenuButton size="lg" tooltip={currentUser.name} />}
              >
                  <Avatar className="size-8">
                    <AvatarFallback className="bg-primary/10 text-primary text-xs font-medium">
                      {getInitials(currentUser.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left leading-tight">
                    <span className="truncate text-sm font-medium">
                      {currentUser.name}
                    </span>
                    <span className="truncate text-xs text-muted-foreground">
                      {currentUser.email}
                    </span>
                  </div>
                  <HugeiconsIcon
                    icon={MoreVerticalIcon}
                    size={16}
                    className="ml-auto text-muted-foreground"
                  />
                </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                align="start"
                className="w-56"
              >
                <DropdownMenuItem>
                  <HugeiconsIcon icon={UserIcon} size={16} />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <HugeiconsIcon icon={Settings01Icon} size={16} />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <HugeiconsIcon icon={HelpCircleIcon} size={16} />
                  <span>Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="text-destructive focus:text-destructive">
                  <HugeiconsIcon icon={Logout01Icon} size={16} />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  );
}
