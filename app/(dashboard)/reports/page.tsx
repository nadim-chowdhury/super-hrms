"use client";

import { useState, useMemo } from "react";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { HugeiconsIcon } from "@hugeicons/react";
import { Download01Icon } from "@hugeicons/core-free-icons";
import { demoData, crmDemoData } from "@/lib/demo-data";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip as RechartsTooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import { toast } from "sonner";

const monthlyHiring = [
  { month: "Oct", hires: 3, exits: 1 },
  { month: "Nov", hires: 5, exits: 2 },
  { month: "Dec", hires: 2, exits: 1 },
  { month: "Jan", hires: 6, exits: 0 },
  { month: "Feb", hires: 4, exits: 3 },
  { month: "Mar", hires: 7, exits: 1 },
];

const revenueTrend = [
  { month: "Oct", revenue: 85000, deals: 4 },
  { month: "Nov", revenue: 120000, deals: 6 },
  { month: "Dec", revenue: 95000, deals: 5 },
  { month: "Jan", revenue: 145000, deals: 8 },
  { month: "Feb", revenue: 110000, deals: 6 },
  { month: "Mar", revenue: 175000, deals: 9 },
];

const pieColors = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];

export default function ReportsPage() {
  const [reportType, setReportType] = useState("hr");

  const deptData = useMemo(() => {
    const counts: Record<string, number> = {};
    demoData.employees.forEach((e) => {
      counts[e.department] = (counts[e.department] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({ name, value }));
  }, []);

  const leadSourceData = useMemo(() => {
    const counts: Record<string, number> = {};
    crmDemoData.leads.forEach((l) => {
      counts[l.source] = (counts[l.source] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace("-", " "),
      value,
    }));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Reports & Analytics
          </h1>
          <p className="text-sm text-muted-foreground">
            Insights across HR and CRM operations
          </p>
        </div>
        <Button
          variant="outline"
          className="gap-2"
          onClick={() => toast.success("Report exported as CSV")}
        >
          <HugeiconsIcon icon={Download01Icon} size={16} />
          Export Report
        </Button>
      </div>

      <Tabs value={reportType} onValueChange={setReportType}>
        <TabsList>
          <TabsTrigger value="hr">HR Reports</TabsTrigger>
          <TabsTrigger value="crm">CRM Reports</TabsTrigger>
        </TabsList>

        {/* HR Reports */}
        <TabsContent value="hr" className="space-y-6 mt-4">
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              { label: "Total Employees", value: demoData.employees.length },
              {
                label: "Active",
                value: demoData.employees.filter((e) => e.status === "active")
                  .length,
              },
              {
                label: "Avg Salary",
                value: `$${Math.round(demoData.employees.reduce((s, e) => s + e.salary, 0) / demoData.employees.length / 1000)}K`,
              },
              { label: "Departments", value: demoData.departments.length },
            ].map((stat, i) => (
              <Card
                key={stat.label}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Hiring vs Exits</CardTitle>
                <CardDescription>Monthly headcount movement</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={monthlyHiring}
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
                      />
                      <RechartsTooltip
                        contentStyle={{
                          background: "var(--popover)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                      <Bar
                        dataKey="hires"
                        fill="var(--chart-1)"
                        radius={[4, 4, 0, 0]}
                        name="Hires"
                      />
                      <Bar
                        dataKey="exits"
                        fill="var(--chart-3)"
                        radius={[4, 4, 0, 0]}
                        name="Exits"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">
                  Department Distribution
                </CardTitle>
                <CardDescription>Employee count per department</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={deptData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                        strokeWidth={0}
                      >
                        {deptData.map((_, i) => (
                          <Cell
                            key={i}
                            fill={pieColors[i % pieColors.length]}
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          background: "var(--popover)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  {deptData.map((entry, i) => (
                    <div
                      key={entry.name}
                      className="flex items-center gap-1.5 text-xs"
                    >
                      <div
                        className="size-2.5 rounded-full"
                        style={{ background: pieColors[i % pieColors.length] }}
                      />
                      <span className="text-muted-foreground">
                        {entry.name}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Salary Table */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Salary Distribution by Department
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Department</TableHead>
                    <TableHead className="text-right">Employees</TableHead>
                    <TableHead className="text-right">Avg Salary</TableHead>
                    <TableHead className="text-right">Total Budget</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {demoData.departments.map((dept) => {
                    const deptEmps = demoData.employees.filter(
                      (e) => e.department === dept.name,
                    );
                    const avgSalary =
                      deptEmps.length > 0
                        ? deptEmps.reduce((s, e) => s + e.salary, 0) /
                          deptEmps.length
                        : 0;
                    return (
                      <TableRow key={dept.id}>
                        <TableCell className="font-medium text-sm">
                          {dept.name}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {deptEmps.length}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          ${Math.round(avgSalary).toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right text-sm font-medium">
                          ${dept.budget.toLocaleString()}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* CRM Reports */}
        <TabsContent value="crm" className="space-y-6 mt-4">
          <div className="grid gap-4 sm:grid-cols-4">
            {[
              {
                label: "Total Revenue",
                value: `$${(crmDemoData.deals.filter((d) => d.stage === "closed-won").reduce((s, d) => s + d.value, 0) / 1000).toFixed(0)}K`,
              },
              {
                label: "Pipeline Value",
                value: `$${(crmDemoData.deals.filter((d) => !["closed-won", "closed-lost"].includes(d.stage)).reduce((s, d) => s + d.value, 0) / 1000).toFixed(0)}K`,
              },
              {
                label: "Avg Deal Size",
                value: `$${(crmDemoData.deals.reduce((s, d) => s + d.value, 0) / crmDemoData.deals.length / 1000).toFixed(0)}K`,
              },
              {
                label: "Win Rate",
                value: `${Math.round((crmDemoData.deals.filter((d) => d.stage === "closed-won").length / crmDemoData.deals.length) * 100)}%`,
              },
            ].map((stat, i) => (
              <Card
                key={stat.label}
                className="animate-slide-up"
                style={{ animationDelay: `${i * 60}ms` }}
              >
                <CardContent className="p-4 text-center">
                  <p className="text-2xl font-bold">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Revenue Trend</CardTitle>
                <CardDescription>Monthly closed revenue</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={revenueTrend}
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
                        tickFormatter={(v) => `$${(v / 1000).toFixed(0)}K`}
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
                          "Revenue",
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        stroke="var(--primary)"
                        strokeWidth={2}
                        dot={{ fill: "var(--primary)", r: 4 }}
                        activeDot={{ r: 6 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Lead Sources</CardTitle>
                <CardDescription>Where your leads originate</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[260px]">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={leadSourceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={85}
                        paddingAngle={3}
                        dataKey="value"
                        strokeWidth={0}
                      >
                        {leadSourceData.map((_, i) => (
                          <Cell
                            key={i}
                            fill={pieColors[i % pieColors.length]}
                          />
                        ))}
                      </Pie>
                      <RechartsTooltip
                        contentStyle={{
                          background: "var(--popover)",
                          border: "1px solid var(--border)",
                          borderRadius: "8px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap gap-3 justify-center">
                  {leadSourceData.map((entry, i) => (
                    <div
                      key={entry.name}
                      className="flex items-center gap-1.5 text-xs"
                    >
                      <div
                        className="size-2.5 rounded-full"
                        style={{ background: pieColors[i % pieColors.length] }}
                      />
                      <span className="text-muted-foreground">
                        {entry.name}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Deal Breakdown Table */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">
                Deal Breakdown by Stage
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Stage</TableHead>
                    <TableHead className="text-right">Deals</TableHead>
                    <TableHead className="text-right">Value</TableHead>
                    <TableHead className="text-right">
                      Avg Probability
                    </TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {[
                    "discovery",
                    "proposal",
                    "negotiation",
                    "contract",
                    "closed-won",
                    "closed-lost",
                  ].map((stage) => {
                    const stageDeals = crmDemoData.deals.filter(
                      (d) => d.stage === stage,
                    );
                    const total = stageDeals.reduce((s, d) => s + d.value, 0);
                    const avgProb =
                      stageDeals.length > 0
                        ? Math.round(
                            stageDeals.reduce((s, d) => s + d.probability, 0) /
                              stageDeals.length,
                          )
                        : 0;
                    return (
                      <TableRow key={stage}>
                        <TableCell className="font-medium text-sm capitalize">
                          {stage.replace("-", " ")}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          {stageDeals.length}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          ${total.toLocaleString()}
                        </TableCell>
                        <TableCell className="text-right text-sm">
                          <Badge
                            variant={
                              avgProb >= 70
                                ? "default"
                                : avgProb >= 40
                                  ? "secondary"
                                  : "outline"
                            }
                            className="text-[10px]"
                          >
                            {avgProb}%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
