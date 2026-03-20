"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Progress } from "@/components/ui/progress";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserMultipleIcon,
  MoneyBag02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

export default function DepartmentsPage() {
  const departments = demoData.departments;
  const totalEmployees = departments.reduce((sum, d) => sum + d.headCount, 0);
  const totalBudget = departments.reduce((sum, d) => sum + d.budget, 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Departments</h1>
        <p className="text-sm text-muted-foreground">
          {departments.length} departments · {totalEmployees} total employees
        </p>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card className="animate-slide-up">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <HugeiconsIcon icon={UserMultipleIcon} size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold">{departments.length}</p>
              <p className="text-xs text-muted-foreground">Departments</p>
            </div>
          </CardContent>
        </Card>
        <Card className="animate-slide-up stagger-1">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <HugeiconsIcon icon={UserIcon} size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalEmployees}</p>
              <p className="text-xs text-muted-foreground">Total Employees</p>
            </div>
          </CardContent>
        </Card>
        <Card className="animate-slide-up stagger-2">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="size-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              <HugeiconsIcon icon={MoneyBag02Icon} size={20} />
            </div>
            <div>
              <p className="text-2xl font-bold">
                ${(totalBudget / 1000000).toFixed(1)}M
              </p>
              <p className="text-xs text-muted-foreground">Total Budget</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Department Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {departments.map((dept, i) => {
          const manager = demoData.employees.find(
            (e) => e.id === dept.managerId,
          );
          const managerName = manager
            ? `${manager.firstName} ${manager.lastName}`
            : "Not assigned";
          const budgetUsed = Math.round(Math.random() * 30 + 50);

          return (
            <Card
              key={dept.id}
              className="hover:shadow-elevated transition-all duration-200 hover:-translate-y-0.5 animate-slide-up"
              style={{ animationDelay: `${(i + 3) * 60}ms` }}
            >
              <CardContent className="p-5">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-sm">{dept.name}</h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {dept.description}
                    </p>
                  </div>
                  <Badge variant="outline" className="text-[10px] shrink-0">
                    {dept.headCount} people
                  </Badge>
                </div>

                <div className="flex items-center gap-2 mb-4">
                  <Avatar className="size-7">
                    <AvatarFallback
                      className="text-[9px] font-medium"
                      style={{
                        background: getAvatarColor(managerName),
                        color: "white",
                      }}
                    >
                      {getInitials(managerName)}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-medium">{managerName}</p>
                    <p className="text-[10px] text-muted-foreground">
                      Department Head
                    </p>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-muted-foreground">
                      Budget Utilization
                    </span>
                    <span className="font-medium">{budgetUsed}%</span>
                  </div>
                  <Progress value={budgetUsed} className="h-1.5" />
                  <p className="text-[10px] text-muted-foreground mt-1">
                    ${dept.budget.toLocaleString()} annual budget
                  </p>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
