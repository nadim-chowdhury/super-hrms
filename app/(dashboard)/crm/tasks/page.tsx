"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Search01Icon,
  Clock01Icon,
  Tick01Icon,
  SmartPhone01Icon,
  Mail01Icon,
  Calendar01Icon,
  Target01Icon,
} from "@hugeicons/core-free-icons";
import { crmDemoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";
import { toast } from "sonner";

const typeIcons: Record<string, typeof SmartPhone01Icon> = {
  call: SmartPhone01Icon,
  email: Mail01Icon,
  meeting: Calendar01Icon,
  "follow-up": Target01Icon,
  demo: Calendar01Icon,
};

const priorityColors: Record<string, string> = {
  low: "bg-muted text-muted-foreground",
  medium: "bg-info/10 text-info",
  high: "bg-warning/10 text-warning-foreground",
  urgent: "bg-destructive/10 text-destructive",
};

const statusVariant: Record<
  string,
  "default" | "secondary" | "outline" | "destructive"
> = {
  pending: "outline",
  "in-progress": "secondary",
  completed: "default",
  cancelled: "destructive",
};

export default function TasksPage() {
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return crmDemoData.crmTasks.filter((t) => {
      const matchFilter = filter === "all" || t.status === filter;
      const matchSearch = `${t.title} ${t.relatedTo} ${t.assignedTo}`
        .toLowerCase()
        .includes(search.toLowerCase());
      return matchFilter && matchSearch;
    });
  }, [filter, search]);

  const stats = [
    { label: "Total Tasks", value: crmDemoData.crmTasks.length },
    {
      label: "Pending",
      value: crmDemoData.crmTasks.filter((t) => t.status === "pending").length,
    },
    {
      label: "In Progress",
      value: crmDemoData.crmTasks.filter((t) => t.status === "in-progress")
        .length,
    },
    {
      label: "Completed",
      value: crmDemoData.crmTasks.filter((t) => t.status === "completed")
        .length,
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Tasks & Activities
          </h1>
          <p className="text-sm text-muted-foreground">
            Track calls, emails, meetings, and follow-ups
          </p>
        </div>
        <Button className="gap-2">
          <HugeiconsIcon icon={Add01Icon} size={16} />
          Add Task
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {stats.map((stat, i) => (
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

      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 max-w-sm">
              <HugeiconsIcon
                icon={Search01Icon}
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={filter} onValueChange={(v) => v && setFilter(v)}>
              <SelectTrigger className="w-[150px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-2">
        {filtered.map((task) => {
          const Icon = typeIcons[task.type] || Target01Icon;
          return (
            <Card
              key={task.id}
              className="hover:shadow-subtle transition-shadow duration-150"
            >
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <Checkbox
                    checked={task.status === "completed"}
                    className="mt-1"
                    onCheckedChange={() => toast.success("Task updated")}
                  />
                  <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <HugeiconsIcon icon={Icon} size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start gap-2 flex-wrap">
                      <p
                        className={`text-sm font-medium ${task.status === "completed" ? "line-through text-muted-foreground" : ""}`}
                      >
                        {task.title}
                      </p>
                      <Badge
                        variant={statusVariant[task.status]}
                        className="text-[10px] capitalize"
                      >
                        {task.status}
                      </Badge>
                      <span
                        className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium capitalize ${priorityColors[task.priority]}`}
                      >
                        {task.priority}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                      <span>{task.relatedTo}</span>
                      <span>·</span>
                      <span className="capitalize">{task.type}</span>
                      <span>·</span>
                      <span className="flex items-center gap-1">
                        <HugeiconsIcon icon={Clock01Icon} size={12} />
                        {task.dueDate}
                      </span>
                    </div>
                  </div>
                  <Avatar className="size-7 shrink-0">
                    <AvatarFallback
                      className="text-[9px] font-medium"
                      style={{
                        background: getAvatarColor(task.assignedTo),
                        color: "white",
                      }}
                    >
                      {getInitials(task.assignedTo)}
                    </AvatarFallback>
                  </Avatar>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
