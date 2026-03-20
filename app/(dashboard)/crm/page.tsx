"use client";

import { useMemo } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MoneyBag02Icon,
  Target01Icon,
  UserMultipleIcon,
  ArrowUpRight01Icon,
  ArrowRight01Icon,
  Clock01Icon,
  Agreement01Icon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import { crmDemoData } from "@/lib/demo-data";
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
} from "recharts";

export default function CrmDashboardPage() {
  const { deals, leads, contacts, crmTasks } = crmDemoData;

  const pipelineValue = useMemo(
    () =>
      deals
        .filter((d) => !["closed-won", "closed-lost"].includes(d.stage))
        .reduce((sum, d) => sum + d.value, 0),
    [deals],
  );

  const wonValue = useMemo(
    () =>
      deals
        .filter((d) => d.stage === "closed-won")
        .reduce((sum, d) => sum + d.value, 0),
    [deals],
  );

  const conversionRate = useMemo(() => {
    const won = leads.filter((l) => l.status === "won").length;
    return leads.length > 0 ? Math.round((won / leads.length) * 100) : 0;
  }, [leads]);

  const kpiCards = [
    {
      title: "Pipeline Value",
      value: `$${(pipelineValue / 1000).toFixed(0)}K`,
      change: "+12%",
      icon: MoneyBag02Icon,
      href: "/crm/deals",
    },
    {
      title: "Revenue Won",
      value: `$${(wonValue / 1000).toFixed(0)}K`,
      change: "+8%",
      icon: Tick01Icon,
      href: "/crm/deals",
    },
    {
      title: "Active Leads",
      value: leads.filter((l) => !["won", "lost"].includes(l.status)).length,
      change: "+5",
      icon: Target01Icon,
      href: "/crm/leads",
    },
    {
      title: "Conversion Rate",
      value: `${conversionRate}%`,
      change: "+3%",
      icon: ArrowUpRight01Icon,
      href: "/crm/leads",
    },
  ];

  const dealsByStage = useMemo(() => {
    const stages = ["discovery", "proposal", "negotiation", "contract"];
    return stages.map((stage) => ({
      stage: stage.charAt(0).toUpperCase() + stage.slice(1),
      value: deals
        .filter((d) => d.stage === stage)
        .reduce((sum, d) => sum + d.value, 0),
      count: deals.filter((d) => d.stage === stage).length,
    }));
  }, [deals]);

  const leadSources = useMemo(() => {
    const counts: Record<string, number> = {};
    leads.forEach((l) => {
      counts[l.source] = (counts[l.source] || 0) + 1;
    });
    return Object.entries(counts).map(([name, value]) => ({
      name: name.charAt(0).toUpperCase() + name.slice(1).replace("-", " "),
      value,
    }));
  }, [leads]);

  const pieColors = [
    "var(--chart-1)",
    "var(--chart-2)",
    "var(--chart-3)",
    "var(--chart-4)",
    "var(--chart-5)",
    "var(--primary)",
  ];

  const recentActivity = [
    {
      user: "Alex Morgan",
      action: "closed deal with TechNova Solutions",
      time: "30 min ago",
    },
    {
      user: "Jordan Chen",
      action: "sent proposal to Meridian Dynamics",
      time: "1 hour ago",
    },
    {
      user: "Casey Patel",
      action: "scheduled demo with BlueShift Analytics",
      time: "2 hours ago",
    },
    {
      user: "Morgan Santos",
      action: "qualified a new lead from Ironclad Security",
      time: "3 hours ago",
    },
    {
      user: "Taylor Kim",
      action: "added 3 new contacts from event",
      time: "4 hours ago",
    },
  ];

  const topDeals = deals
    .filter((d) => !["closed-won", "closed-lost"].includes(d.stage))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-semibold tracking-tight">CRM Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Sales pipeline overview and activity insights
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiCards.map((card, i) => (
          <Link key={card.title} href={card.href}>
            <Card
              className="transition-all duration-200 hover:shadow-elevated hover:-translate-y-0.5 group cursor-pointer animate-slide-up"
              style={{ animationDelay: `${i * 60}ms` }}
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
                    <span className="flex items-center gap-0.5 text-xs font-medium text-success">
                      <HugeiconsIcon icon={ArrowUpRight01Icon} size={14} />
                      {card.change}
                    </span>
                  </div>
                  <div className="size-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-200">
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

      {/* Charts */}
      <div className="grid gap-6 lg:grid-cols-7">
        <Card className="lg:col-span-4 animate-slide-up stagger-4">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Pipeline by Stage</CardTitle>
            <CardDescription>Deal value across pipeline stages</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[280px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={dealsByStage}
                  margin={{ top: 8, right: 8, left: -20, bottom: 0 }}
                >
                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="var(--border)"
                    vertical={false}
                  />
                  <XAxis
                    dataKey="stage"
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
                      "Value",
                    ]}
                  />
                  <Bar
                    dataKey="value"
                    fill="var(--primary)"
                    radius={[4, 4, 0, 0]}
                    maxBarSize={50}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3 animate-slide-up stagger-5">
          <CardHeader className="pb-2">
            <CardTitle className="text-base">Lead Sources</CardTitle>
            <CardDescription>Where your leads come from</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[200px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={leadSources}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={80}
                    paddingAngle={3}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {leadSources.map((_, i) => (
                      <Cell key={i} fill={pieColors[i % pieColors.length]} />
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
            <div className="flex flex-wrap gap-3 justify-center mt-2">
              {leadSources.map((entry, i) => (
                <div
                  key={entry.name}
                  className="flex items-center gap-1.5 text-xs"
                >
                  <div
                    className="size-2.5 rounded-full"
                    style={{ background: pieColors[i % pieColors.length] }}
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
        {/* Top Deals */}
        <Card className="lg:col-span-5 animate-slide-up stagger-5">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Top Deals</CardTitle>
              <Link href="/crm/deals">
                <Button variant="ghost" size="sm" className="text-xs gap-1">
                  View all <HugeiconsIcon icon={ArrowRight01Icon} size={14} />
                </Button>
              </Link>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            {topDeals.map((deal) => (
              <div
                key={deal.id}
                className="flex items-center gap-3 rounded-lg border p-3"
              >
                <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                  <HugeiconsIcon icon={Agreement01Icon} size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{deal.title}</p>
                  <p className="text-xs text-muted-foreground">
                    {deal.company}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">
                    ${(deal.value / 1000).toFixed(0)}K
                  </p>
                  <Badge variant="outline" className="text-[10px] capitalize">
                    {deal.stage.replace("-", " ")}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Activity */}
        <Card className="lg:col-span-4 animate-slide-up stagger-5">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-0">
            {recentActivity.map((activity, i) => (
              <div
                key={i}
                className={`flex items-start gap-3 py-3 ${i < recentActivity.length - 1 ? "border-b" : ""}`}
              >
                <Avatar className="size-7 mt-0.5">
                  <AvatarFallback
                    className="text-[9px] font-medium"
                    style={{
                      background: getAvatarColor(activity.user),
                      color: "white",
                    }}
                  >
                    {getInitials(activity.user)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm">
                    <span className="font-medium">{activity.user}</span>{" "}
                    <span className="text-muted-foreground">
                      {activity.action}
                    </span>
                  </p>
                  <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                    <HugeiconsIcon icon={Clock01Icon} size={12} />
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Sales Rep Leaderboard */}
        <Card className="lg:col-span-3 animate-slide-up stagger-6">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">🏆 Leaderboard</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {[
              { name: "Alex Morgan", deals: 4, value: "$275K" },
              { name: "Jordan Chen", deals: 3, value: "$153K" },
              { name: "Casey Patel", deals: 3, value: "$200K" },
              { name: "Blake Mueller", deals: 2, value: "$95K" },
            ].map((rep, i) => (
              <div key={rep.name} className="flex items-center gap-3">
                <span className="text-lg font-bold text-muted-foreground w-5">
                  {i + 1}
                </span>
                <Avatar className="size-7">
                  <AvatarFallback
                    className="text-[9px] font-medium"
                    style={{
                      background: getAvatarColor(rep.name),
                      color: "white",
                    }}
                  >
                    {getInitials(rep.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm font-medium">{rep.name}</p>
                  <p className="text-[10px] text-muted-foreground">
                    {rep.deals} deals
                  </p>
                </div>
                <span className="text-sm font-semibold">{rep.value}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
