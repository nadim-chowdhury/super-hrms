"use client";

import { useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Progress } from "@/components/ui/progress";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  Mail01Icon,
  SmartPhone01Icon,
  Location01Icon,
  Calendar01Icon,
  Building06Icon,
  Edit01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

export default function EmployeeDetailPage() {
  const params = useParams();
  const employeeId = params.id as string;

  const employee = useMemo(() => {
    return demoData.employees.find((e) => e.id === employeeId);
  }, [employeeId]);

  if (!employee) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-medium">Employee not found</p>
        <p className="text-sm text-muted-foreground mt-1">
          The requested employee record does not exist.
        </p>
        <Link href="/hrm/employees">
          <Button variant="outline" className="mt-4 gap-2">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
            Back to Employees
          </Button>
        </Link>
      </div>
    );
  }

  const fullName = `${employee.firstName} ${employee.lastName}`;

  const empLeaves = demoData.leaveRequests.filter(
    (l) => l.employeeId === employee.id,
  );
  const empPayroll = demoData.payrollRecords.filter(
    (p) => p.employeeId === employee.id,
  );
  const empReview = demoData.performanceReviews.find(
    (r) => r.employeeId === employee.id,
  );

  const infoItems = [
    { icon: Mail01Icon, label: "Email", value: employee.email },
    { icon: SmartPhone01Icon, label: "Phone", value: employee.phone },
    { icon: Location01Icon, label: "Location", value: employee.location },
    {
      icon: Calendar01Icon,
      label: "Join Date",
      value: new Date(employee.joinDate).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    },
    { icon: Building06Icon, label: "Department", value: employee.department },
  ];

  const statusConfig: Record<
    string,
    {
      label: string;
      variant: "default" | "secondary" | "destructive" | "outline";
    }
  > = {
    active: { label: "Active", variant: "default" },
    "on-leave": { label: "On Leave", variant: "secondary" },
    probation: { label: "Probation", variant: "outline" },
    terminated: { label: "Terminated", variant: "destructive" },
  };

  const config = statusConfig[employee.status];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link href="/hrm/employees">
          <Button variant="ghost" size="icon-sm">
            <HugeiconsIcon icon={ArrowLeft01Icon} size={18} />
          </Button>
        </Link>
        <div className="flex-1">
          <h1 className="text-2xl font-semibold tracking-tight">
            Employee Profile
          </h1>
        </div>
        <Button variant="outline" className="gap-2">
          <HugeiconsIcon icon={Edit01Icon} size={16} />
          Edit Profile
        </Button>
      </div>

      {/* Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            <Avatar className="size-20">
              <AvatarFallback
                className="text-2xl font-bold"
                style={{ background: getAvatarColor(fullName), color: "white" }}
              >
                {getInitials(fullName)}
              </AvatarFallback>
            </Avatar>
            <div className="text-center sm:text-left flex-1">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                <h2 className="text-xl font-semibold">{fullName}</h2>
                <Badge variant={config.variant}>{config.label}</Badge>
              </div>
              <p className="text-muted-foreground mt-1">
                {employee.designation}
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4">
                {infoItems.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center gap-2 text-sm"
                  >
                    <HugeiconsIcon
                      icon={item.icon}
                      size={15}
                      className="text-muted-foreground"
                    />
                    <span className="text-muted-foreground">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="text-center sm:text-right">
              <p className="text-xs text-muted-foreground uppercase tracking-wider">
                Annual Salary
              </p>
              <p className="text-xl font-bold mt-1">
                ${employee.salary.toLocaleString()}
              </p>
              <p className="text-xs text-muted-foreground capitalize">
                {employee.employmentType.replace("-", " ")}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="leaves">Leaves</TabsTrigger>
          <TabsTrigger value="payroll">Payroll</TabsTrigger>
          <TabsTrigger value="performance">Performance</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Employment Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  ["Employee ID", employee.id.toUpperCase()],
                  ["Department", employee.department],
                  ["Designation", employee.designation],
                  [
                    "Employment Type",
                    employee.employmentType
                      .replace("-", " ")
                      .replace(/\b\w/g, (c) => c.toUpperCase()),
                  ],
                  [
                    "Join Date",
                    new Date(employee.joinDate).toLocaleDateString(),
                  ],
                  ["Location", employee.location],
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">{label}</span>
                    <span className="font-medium">{value}</span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">Leave Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {[
                  ["Annual Leave", "18/21 days remaining"],
                  ["Sick Leave", "8/10 days remaining"],
                  ["Personal Leave", "3/5 days remaining"],
                ].map(([type, info]) => (
                  <div key={type}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-muted-foreground">{type}</span>
                      <span className="font-medium">{info}</span>
                    </div>
                    <Progress
                      value={
                        (parseInt(info) / parseInt(info.split("/")[1])) * 100
                      }
                      className="h-1.5"
                    />
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="leaves" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Leave History</CardTitle>
            </CardHeader>
            <CardContent>
              {empLeaves.length > 0 ? (
                <div className="space-y-3">
                  {empLeaves.map((leave) => (
                    <div
                      key={leave.id}
                      className="flex items-center justify-between rounded-lg border p-3"
                    >
                      <div>
                        <p className="text-sm font-medium capitalize">
                          {leave.type} Leave
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {leave.startDate} to {leave.endDate} · {leave.days}{" "}
                          day(s)
                        </p>
                      </div>
                      <Badge
                        variant={
                          leave.status === "approved"
                            ? "default"
                            : leave.status === "pending"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {leave.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No leave records found.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="payroll" className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Payroll History</CardTitle>
            </CardHeader>
            <CardContent>
              {empPayroll.length > 0 ? (
                <div className="space-y-3">
                  {empPayroll.map((pay) => (
                    <div key={pay.id} className="rounded-lg border p-4">
                      <div className="flex items-center justify-between mb-3">
                        <p className="text-sm font-medium">{pay.month}</p>
                        <Badge
                          variant={
                            pay.status === "processed" ? "default" : "secondary"
                          }
                        >
                          {pay.status}
                        </Badge>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                        <div>
                          <p className="text-muted-foreground text-xs">Basic</p>
                          <p className="font-medium">
                            ${pay.basicSalary.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Allowances
                          </p>
                          <p className="font-medium text-success">
                            ${pay.allowances.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Deductions
                          </p>
                          <p className="font-medium text-destructive">
                            ${pay.deductions.toLocaleString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-muted-foreground text-xs">
                            Net Pay
                          </p>
                          <p className="font-semibold">
                            ${pay.netPay.toLocaleString()}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">
                  No payroll records found.
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-4">
          {empReview ? (
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-base">
                  Performance Review — {empReview.period}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="text-center">
                    <p className="text-3xl font-bold">
                      {empReview.overallRating}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Overall Rating
                    </p>
                  </div>
                  <Separator orientation="vertical" className="h-12" />
                  <div>
                    <Badge
                      variant={
                        empReview.status === "completed"
                          ? "default"
                          : "secondary"
                      }
                    >
                      {empReview.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      Reviewed by {empReview.reviewerName}
                    </p>
                  </div>
                </div>
                <Separator />
                <div className="space-y-3">
                  <p className="text-sm font-medium">Goals</p>
                  {empReview.goals.map((goal, i) => (
                    <div key={i}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span>{goal.title}</span>
                        <Badge
                          variant={
                            goal.status === "completed"
                              ? "default"
                              : goal.status === "on-track"
                                ? "secondary"
                                : "destructive"
                          }
                          className="text-[10px]"
                        >
                          {goal.status}
                        </Badge>
                      </div>
                      <Progress value={goal.progress} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card>
              <CardContent className="py-12 text-center">
                <p className="text-sm text-muted-foreground">
                  No performance reviews available.
                </p>
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
