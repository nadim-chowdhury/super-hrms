"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserMultipleIcon,
  UserAdd01Icon,
  Calendar01Icon,
  AirplaneTakeOff01Icon,
  ArrowUpRight01Icon,
  ArrowDownRight01Icon,
  ArrowRight01Icon,
  Clock01Icon,
  Tick01Icon,
  Cancel01Icon,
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
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";

const kpiCards = [
  {
    title: "Total Employees",
    value: demoData.employees.length,
    change: "+4",
    changeType: "positive" as const,
    icon: UserMultipleIcon,
    description: "Active workforce",
    href: "/hrm/employees",
  },
  {
    title: "New Hires",
    value: 7,
    change: "+3",
    changeType: "positive" as const,
    icon: UserAdd01Icon,
    description: "This month",
    href: "/hrm/recruitment",
  },
  {
    title: "Attendance Rate",
    value: "94.2%",
    change: "+1.5%",
    changeType: "positive" as const,
    icon: Calendar01Icon,
    description: "This week average",
    href: "/hrm/attendance",
  },
  {
    title: "Pending Leaves",
    value: demoData.leaveRequests.filter((l) => l.status === "pending").length,
    change: "-2",
    changeType: "negative" as const,
    icon: AirplaneTakeOff01Icon,
    description: "Awaiting approval",
    href: "/hrm/leaves",
  },
];

export default function HrmDashboardPage() {
  const departmentData = useMemo(() => {
    return demoData.departments.map((dept) => ({
      name:
        dept.name.length > 10 ? dept.name.substring(0, 10) + "…" : dept.name,
      fullName: dept.name,
      headCount: dept.headCount,
    }));
  }, []);

  const attendanceTrend = useMemo(() => {
    const weeks = ["Week 1", "Week 2", "Week 3", "Week 4"];
    return weeks.map((week, i) => ({
      week,
      present: 85 + Math.floor(Math.random() * 10),
      late: 3 + Math.floor(Math.random() * 5),
      absent: 2 + Math.floor(Math.random() * 4),
    }));
  }, []);

  const leaveTypeData = useMemo(() => {
    const counts: Record<string, number> = {};
    demoData.leaveRequests.forEach((l) => {
      counts[l.type] = (counts[l.type] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1),
      value,
    }));
  }, []);

  const pieColors = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
  ];

  const recentActivities = [
    {
      id: 1,
      user: "Jordan Patel",
      action: "clocked in",
      time: "2 min ago",
      type: "attendance",
    },
    {
      id: 2,
      user: "Morgan Nakamura",
      action: "submitted leave request",
      time: "15 min ago",
      type: "leave",
    },
    {
      id: 3,
      user: "Casey Santos",
      action: "completed performance review",
      time: "1 hour ago",
      type: "performance",
    },
    {
      id: 4,
      user: "Cameron Kim",
      action: "was promoted to Senior Engineer",
      time: "2 hours ago",
      type: "promotion",
    },
    {
      id: 5,
      user: "Riley Okonkwo",
      action: "joined Engineering team",
      time: "3 hours ago",
      type: "onboarding",
    },
    {
      id: 6,
      user: "Taylor Mueller",
      action: "requested overtime approval",
      time: "4 hours ago",
      type: "attendance",
    },
  ];

  const upcomingBirthdays = [
    { name: "Avery Larsson", date: "Mar 22", department: "Engineering" },
    { name: "Blake Dubois", date: "Mar 25", department: "Design" },
    { name: "Drew Rossi", date: "Mar 28", department: "Marketing" },
  ];

  const pendingLeaves = demoData.leaveRequests
    .filter((l) => l.status === "pending")
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">HR Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Welcome back, Alex. Here&apos;s what&apos;s happening today.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card, index) => (
          <Link key={card.title} href={card.href}>
            <Card
              className="transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5 group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">
                      {card.title}
                    </p>
                    <p className="text-2xl font-bold tracking-tight">
                      {card.value}
                    </p>
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`flex items-center gap-0.5 text-xs font-medium ${
                          card.changeType === "positive"
                            ? "text-success"
                            : "text-destructive"
                        }`}
                      >
                        <HugeiconsIcon
                          icon={
                            card.changeType === "positive"
                              ? ArrowUpRight01Icon
                              : ArrowDownRight01Icon
                          }
                          size={14}
                        />
                        {card.change}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {card.description}
                      </span>
                    </div>
                  </div>
                  <div className="flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
                    <HugeiconsIcon
                      icon={card.icon}
                      size={20}
                      strokeWidth={1.8}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-7">
        {/* Department Distribution */}
        <Card className="lg:col-span-4 animate-slide-up stagger-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Department Distribution</CardTitle>
            <CardDescription>Employee headcount by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={departmentData}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="name"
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
                      boxShadow: "var(--shadow-elevated)",
                    }}
                    labelFormatter={(_, payload) =>
                      payload?.[0]?.payload?.fullName || ""
                    }
                  />
                  <Bar
                    dataKey="headCount"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={40}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Leave Types Pie */}
        <Card className="lg:col-span-3 animate-slide-up stagger-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Leave Overview</CardTitle>
            <CardDescription>Distribution by leave type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leaveTypeData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {leaveTypeData.map((_, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={pieColors[index % pieColors.length]}
                      />
                    ))}
                  </Pie>
                  <RechartsTooltip
                    contentStyle={{
                      background: "var(--popover)",
                      border: "1px solid var(--border)",
                      borderRadius: "8px",
                      fontSize: "12px",
                      boxShadow: "var(--shadow-elevated)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {leaveTypeData.map((entry, index) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-1.5 text-xs"
                >
                  <div
                    className="size-2.5 rounded-full"
                    style={{ background: pieColors[index % pieColors.length] }}
                  />
                  <span className="text-muted-foreground">{entry.name}</span>
                  <span className="font-medium">{entry.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Row */}
      <div className="grid gap-6 lg:grid-cols-12">
        {/* Recent Activity */}
        <Card className="lg:col-span-5 animate-slide-up stagger-5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Recent Activity</CardTitle>
                <CardDescription>Latest updates across the org</CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-0">
            {recentActivities.map((activity, i) => (
              <div key={activity.id}>
                <div className="flex items-start gap-3 py-3">
                  <Avatar className="size-8 mt-0.5">
                    <AvatarFallback
                      className="text-[10px] font-medium"
                      style={{
                        background: getAvatarColor(activity.user),
                        color: "white",
                      }}
                    >
                      {getInitials(activity.user)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">
                      <span className="font-medium">{activity.user}</span>{" "}
                      <span className="text-muted-foreground">
                        {activity.action}
                      </span>
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5 flex items-center gap-1">
                      <HugeiconsIcon icon={Clock01Icon} size={12} />
                      {activity.time}
                    </p>
                  </div>
                </div>
                {i < recentActivities.length - 1 && <Separator />}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Pending Leaves */}
        <Card className="lg:col-span-4 animate-slide-up stagger-5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-base">Pending Leaves</CardTitle>
                <CardDescription>Awaiting your approval</CardDescription>
              </div>
              <Link href="/hrm/leaves">
                <Button variant="ghost" size="sm" className="text-xs gap-1">
                  View all
                  <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {pendingLeaves.map((leave) => (
              <div
                key={leave.id}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <Avatar className="size-8">
                  <AvatarFallback
                    className="text-[10px] font-medium"
                    style={{
                      background: getAvatarColor(leave.employeeName),
                      color: "white",
                    }}
                  >
                    {getInitials(leave.employeeName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {leave.employeeName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {leave.type.charAt(0).toUpperCase() + leave.type.slice(1)} ·{" "}
                    {leave.days} day{leave.days > 1 ? "s" : ""}
                  </p>
                </div>
                <div className="flex gap-1">
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    className="size-7 text-success hover:text-success hover:bg-success/10"
                  >
                    <HugeiconsIcon icon={Tick01Icon} size={16} />
                  </Button>
                  <Button
                    size="icon-sm"
                    variant="ghost"
                    className="size-7 text-destructive hover:text-destructive hover:bg-destructive/10"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={16} />
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Upcoming Birthdays + Quick Stats */}
        <div className="lg:col-span-3 space-y-6">
          <Card className="animate-slide-up stagger-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">🎂 Upcoming Birthdays</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {upcomingBirthdays.map((person) => (
                <div key={person.name} className="flex items-center gap-3">
                  <Avatar className="size-8">
                    <AvatarFallback
                      className="text-[10px] font-medium"
                      style={{
                        background: getAvatarColor(person.name),
                        color: "white",
                      }}
                    >
                      {getInitials(person.name)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">
                      {person.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {person.date}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px] shrink-0">
                    {person.department}
                  </Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="animate-slide-up stagger-6">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Quick Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-muted-foreground">Open Positions</span>
                  <span className="font-medium">
                    {
                      demoData.jobPostings.filter((j) => j.status === "open")
                        .length
                    }
                  </span>
                </div>
                <Progress value={70} className="h-1.5" />
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-muted-foreground">
                    Reviews Complete
                  </span>
                  <span className="font-medium">
                    {
                      demoData.performanceReviews.filter(
                        (r) => r.status === "completed",
                      ).length
                    }
                    /{demoData.performanceReviews.length}
                  </span>
                </div>
                <Progress
                  value={Math.round(
                    (demoData.performanceReviews.filter(
                      (r) => r.status === "completed",
                    ).length /
                      demoData.performanceReviews.length) *
                      100,
                  )}
                  className="h-1.5"
                />
              </div>
              <div>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="text-muted-foreground">
                    Payroll Processed
                  </span>
                  <span className="font-medium">
                    {
                      demoData.payrollRecords.filter(
                        (p) => p.status === "processed",
                      ).length
                    }
                    /{demoData.payrollRecords.length}
                  </span>
                </div>
                <Progress
                  value={Math.round(
                    (demoData.payrollRecords.filter(
                      (p) => p.status === "processed",
                    ).length /
                      demoData.payrollRecords.length) *
                      100,
                  )}
                  className="h-1.5"
                />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
