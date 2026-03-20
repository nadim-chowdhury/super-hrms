"use client";

import { useMemo } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MoneyBag02Icon,
  ArrowUpRight01Icon,
  Download01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";

export default function PayrollPage() {
  const records = demoData.payrollRecords;

  const totalPayroll = useMemo(
    () => records.reduce((sum, r) => sum + r.netPay, 0),
    [records],
  );
  const processed = records.filter((r) => r.status === "processed").length;
  const pending = records.filter((r) => r.status === "pending").length;

  const chartData = useMemo(() => {
    return ["Oct", "Nov", "Dec", "Jan", "Feb", "Mar"].map((month) => ({
      month,
      total: Math.round(totalPayroll * (0.85 + Math.random() * 0.3)),
    }));
  }, [totalPayroll]);

  const stats = [
    {
      label: "Total Payroll",
      value: `$${totalPayroll.toLocaleString()}`,
      sub: "March 2026",
      icon: MoneyBag02Icon,
    },
    {
      label: "Processed",
      value: processed,
      sub: `of ${records.length} employees`,
      icon: Tick01Icon,
    },
    {
      label: "Pending",
      value: pending,
      sub: "Awaiting processing",
      icon: MoneyBag02Icon,
    },
    {
      label: "Avg. Net Pay",
      value: `$${Math.round(totalPayroll / records.length).toLocaleString()}`,
      sub: "Per employee",
      icon: ArrowUpRight01Icon,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Payroll</h1>
          <p className="text-sm text-muted-foreground">
            Process salaries and manage payslips
          </p>
        </div>
        <div className="flex gap-2">
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => toast.info("Export started...")}
          >
            <HugeiconsIcon icon={Download01Icon} size={16} />
            Export
          </Button>
          <Button
            className="gap-2"
            onClick={() => toast.success("Payroll run initiated")}
          >
            Run Payroll
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <Card
            key={stat.label}
            className="animate-slide-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <CardContent className="p-5 flex items-center gap-4">
              <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                <HugeiconsIcon icon={stat.icon} size={20} strokeWidth={1.8} />
              </div>
              <div>
                <p className="text-xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.sub}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Chart + Table */}
      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-2">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Payroll Trend</CardTitle>
            <CardDescription>Last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[240px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={chartData}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
                    axisLine={false}
                    tickLine={false}
                    tickFormatter={(v) => `$${(v / 1000).toFixed(0)}k`}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                    }}
                    formatter={(value: number) => [
                      `$${value.toLocaleString()}`,
                      "Total",
                    ]}
                  />
                  <Bar
                    dataKey="total"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">
              Payroll Records — March 2026
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Employee</TableHead>
                  <TableHead className="hidden sm:table-cell">Basic</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Deductions
                  </TableHead>
                  <TableHead>Net Pay</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {records.slice(0, 12).map((pay) => (
                  <TableRow key={pay.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="size-7">
                          <AvatarFallback
                            className="text-[9px] font-medium"
                            style={{
                              background: getAvatarColor(pay.employeeName),
                              color: "white",
                            }}
                          >
                            {getInitials(pay.employeeName)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium truncate max-w-[120px]">
                          {pay.employeeName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">
                      ${pay.basicSalary.toLocaleString()}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-destructive">
                      ${(pay.deductions + pay.tax).toLocaleString()}
                    </TableCell>
                    <TableCell className="text-sm font-semibold">
                      ${pay.netPay.toLocaleString()}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          pay.status === "processed" ? "default" : "secondary"
                        }
                        className="text-[11px] capitalize"
                      >
                        {pay.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
