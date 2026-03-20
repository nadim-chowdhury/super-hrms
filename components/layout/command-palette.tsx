"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  DashboardSquare01Icon,
  UserMultipleIcon,
  Calendar01Icon,
  AirplaneTakeOff01Icon,
  MoneyBag02Icon,
  UserSearch01Icon,
  ChartLineData01Icon,
  Building06Icon,
  Contact01Icon,
  Target01Icon,
  Agreement01Icon,
  Building01Icon,
  Tick01Icon,
  Invoice01Icon,
  Settings01Icon,
  Download01Icon,
} from "@hugeicons/core-free-icons";

const hrmNavItems = [
  { name: "HR Dashboard", icon: DashboardSquare01Icon, href: "/hrm" },
  { name: "Employees", icon: UserMultipleIcon, href: "/hrm/employees" },
  { name: "Attendance", icon: Calendar01Icon, href: "/hrm/attendance" },
  { name: "Leave Management", icon: AirplaneTakeOff01Icon, href: "/hrm/leaves" },
  { name: "Payroll", icon: MoneyBag02Icon, href: "/hrm/payroll" },
  { name: "Recruitment", icon: UserSearch01Icon, href: "/hrm/recruitment" },
  { name: "Performance", icon: ChartLineData01Icon, href: "/hrm/performance" },
  { name: "Departments", icon: Building06Icon, href: "/hrm/departments" },
];

const crmNavItems = [
  { name: "CRM Dashboard", icon: DashboardSquare01Icon, href: "/crm" },
  { name: "Contacts", icon: Contact01Icon, href: "/crm/contacts" },
  { name: "Leads", icon: Target01Icon, href: "/crm/leads" },
  { name: "Deals Pipeline", icon: Agreement01Icon, href: "/crm/deals" },
  { name: "Accounts", icon: Building01Icon, href: "/crm/accounts" },
  { name: "Tasks & Activities", icon: Tick01Icon, href: "/crm/tasks" },
  { name: "Quotations", icon: Invoice01Icon, href: "/crm/quotations" },
];

const quickActions = [
  { name: "Reports & Analytics", icon: ChartLineData01Icon, href: "/reports" },
  { name: "Calendar", icon: Calendar01Icon, href: "/calendar" },
  { name: "Documents", icon: Download01Icon, href: "/documents" },
  { name: "Settings", icon: Settings01Icon, href: "/settings" },
];

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSelect = useCallback(
    (href: string) => {
      setOpen(false);
      router.push(href);
    },
    [router]
  );

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Search pages, actions..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        <CommandGroup heading="HRM">
          {hrmNavItems.map((item) => (
            <CommandItem key={item.href} onSelect={() => handleSelect(item.href)}>
              <HugeiconsIcon icon={item.icon} size={16} className="mr-2" />
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="CRM">
          {crmNavItems.map((item) => (
            <CommandItem key={item.href} onSelect={() => handleSelect(item.href)}>
              <HugeiconsIcon icon={item.icon} size={16} className="mr-2" />
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandSeparator />
        <CommandGroup heading="Quick Actions">
          {quickActions.map((item) => (
            <CommandItem key={item.href} onSelect={() => handleSelect(item.href)}>
              <HugeiconsIcon icon={item.icon} size={16} className="mr-2" />
              <span>{item.name}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}
