"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "next-themes";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  Notification01Icon,
  Sun01Icon,
  Moon01Icon,
  Settings01Icon,
  Logout01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import { useAppDispatch } from "@/lib/store/hooks";
import { setCommandPaletteOpen } from "@/lib/store/slices/ui-slice";
import React from "react";

const routeLabels: Record<string, string> = {
  hrm: "Human Resources",
  crm: "CRM",
  employees: "Employees",
  attendance: "Attendance",
  leaves: "Leaves",
  payroll: "Payroll",
  recruitment: "Recruitment",
  performance: "Performance",
  departments: "Departments",
  contacts: "Contacts",
  leads: "Leads",
  deals: "Deals",
  accounts: "Accounts",
  tasks: "Tasks",
  quotations: "Quotations",
  settings: "Settings",
  reports: "Reports",
  calendar: "Calendar",
  documents: "Documents",
};

function generateBreadcrumbs(pathname: string) {
  const segments = pathname.split("/").filter(Boolean);
  const crumbs: { label: string; href: string }[] = [];

  segments.forEach((segment, index) => {
    const href = "/" + segments.slice(0, index + 1).join("/");
    const label =
      routeLabels[segment] ||
      segment.charAt(0).toUpperCase() + segment.slice(1);
    crumbs.push({ label, href });
  });

  return crumbs;
}

export function TopBar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const dispatch = useAppDispatch();
  const breadcrumbs = generateBreadcrumbs(pathname);

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border/60 px-4">
      <SidebarTrigger className="-ml-1" />

      <Breadcrumb className="hidden sm:flex">
        <BreadcrumbList>
          {breadcrumbs.map((crumb, index) => (
            <React.Fragment key={crumb.href}>
              {index > 0 && <BreadcrumbSeparator />}
              <BreadcrumbItem>
                {index === breadcrumbs.length - 1 ? (
                  <BreadcrumbPage>{crumb.label}</BreadcrumbPage>
                ) : (
                  <BreadcrumbLink render={<Link href={crumb.href} />}>
                    {crumb.label}
                  </BreadcrumbLink>
                )}
              </BreadcrumbItem>
            </React.Fragment>
          ))}
        </BreadcrumbList>
      </Breadcrumb>

      <div className="ml-auto flex items-center gap-1">
        <Button
          variant="ghost"
          size="icon-sm"
          className="text-muted-foreground hover:text-foreground"
          onClick={() => dispatch(setCommandPaletteOpen(true))}
        >
          <HugeiconsIcon icon={Search01Icon} size={18} strokeWidth={1.8} />
          <span className="sr-only">Search</span>
        </Button>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="relative text-muted-foreground hover:text-foreground"
              />
            }
          >
            <HugeiconsIcon
              icon={Notification01Icon}
              size={18}
              strokeWidth={1.8}
            />
            <Badge
              variant="destructive"
              className="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 text-[10px] font-semibold"
            >
              5
            </Badge>
            <span className="sr-only">Notifications</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="px-3 py-2 border-b">
              <p className="text-sm font-semibold">Notifications</p>
              <p className="text-xs text-muted-foreground">
                You have 5 unread notifications
              </p>
            </div>
            <DropdownMenuItem className="flex-col items-start gap-1 py-3">
              <span className="text-sm font-medium">
                Leave Request Approved
              </span>
              <span className="text-xs text-muted-foreground">
                Your leave request for Mar 25-27 has been approved.
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex-col items-start gap-1 py-3">
              <span className="text-sm font-medium">New Deal Created</span>
              <span className="text-xs text-muted-foreground">
                Sarah created a new deal &quot;Enterprise Plan&quot; worth
                $45,000.
              </span>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex-col items-start gap-1 py-3">
              <span className="text-sm font-medium">
                Performance Review Due
              </span>
              <span className="text-xs text-muted-foreground">
                Q1 performance reviews are due by March 31st.
              </span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger
            render={
              <Button
                variant="ghost"
                size="icon-sm"
                className="text-muted-foreground hover:text-foreground"
              />
            }
          >
            {theme === "dark" ? (
              <HugeiconsIcon icon={Moon01Icon} size={18} strokeWidth={1.8} />
            ) : (
              <HugeiconsIcon icon={Sun01Icon} size={18} strokeWidth={1.8} />
            )}
            <span className="sr-only">Toggle theme</span>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={() => setTheme("light")}>
              <HugeiconsIcon icon={Sun01Icon} size={16} />
              <span>Light</span>
              {theme === "light" && (
                <HugeiconsIcon
                  icon={Tick01Icon}
                  size={14}
                  className="ml-auto"
                />
              )}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("dark")}>
              <HugeiconsIcon icon={Moon01Icon} size={16} />
              <span>Dark</span>
              {theme === "dark" && (
                <HugeiconsIcon
                  icon={Tick01Icon}
                  size={14}
                  className="ml-auto"
                />
              )}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setTheme("system")}>
              <HugeiconsIcon icon={Settings01Icon} size={16} />
              <span>System</span>
              {theme === "system" && (
                <HugeiconsIcon
                  icon={Tick01Icon}
                  size={14}
                  className="ml-auto"
                />
              )}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}
