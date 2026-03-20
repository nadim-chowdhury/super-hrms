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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  UserSearch01Icon,
  Building06Icon,
  UserMultipleIcon,
  Tick01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

const stageOrder = [
  "applied",
  "screening",
  "interview",
  "offer",
  "hired",
  "rejected",
] as const;
const stageColors: Record<string, string> = {
  applied: "bg-muted text-muted-foreground",
  screening: "bg-info/10 text-info",
  interview: "bg-warning/10 text-warning-foreground",
  offer: "bg-primary/10 text-primary",
  hired: "bg-success/10 text-success",
  rejected: "bg-destructive/10 text-destructive",
};

export default function RecruitmentPage() {
  const [activeTab, setActiveTab] = useState("jobs");

  const openJobs = demoData.jobPostings.filter(
    (j) => j.status === "open",
  ).length;
  const totalApplicants = demoData.applicants.length;

  const stats = [
    { label: "Open Positions", value: openJobs, icon: Building06Icon },
    {
      label: "Total Applicants",
      value: totalApplicants,
      icon: UserMultipleIcon,
    },
    {
      label: "In Interview",
      value: demoData.applicants.filter((a) => a.stage === "interview").length,
      icon: UserSearch01Icon,
    },
    {
      label: "Hired",
      value: demoData.applicants.filter((a) => a.stage === "hired").length,
      icon: Tick01Icon,
    },
  ];

  const kanbanData = useMemo(() => {
    const stages = stageOrder.filter((s) => s !== "rejected");
    return stages.map((stage) => ({
      stage,
      label: stage.charAt(0).toUpperCase() + stage.slice(1),
      applicants: demoData.applicants.filter((a) => a.stage === stage),
    }));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Recruitment</h1>
          <p className="text-sm text-muted-foreground">
            Manage job postings and applicant pipeline
          </p>
        </div>
        <Button className="gap-2">
          <HugeiconsIcon icon={Add01Icon} size={16} />
          Post New Job
        </Button>
      </div>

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
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="jobs">Job Postings</TabsTrigger>
          <TabsTrigger value="pipeline">Pipeline</TabsTrigger>
        </TabsList>

        <TabsContent value="jobs" className="mt-4">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Position</TableHead>
                  <TableHead className="hidden sm:table-cell">
                    Department
                  </TableHead>
                  <TableHead className="hidden md:table-cell">
                    Location
                  </TableHead>
                  <TableHead>Applicants</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {demoData.jobPostings.map((job) => (
                  <TableRow key={job.id}>
                    <TableCell>
                      <p className="font-medium text-sm">{job.title}</p>
                      <p className="text-xs text-muted-foreground capitalize">
                        {job.type}
                      </p>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm">
                      {job.department}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {job.location}
                    </TableCell>
                    <TableCell className="text-sm font-medium">
                      {job.applicants}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          job.status === "open" ? "default" : "secondary"
                        }
                        className="text-[11px] capitalize"
                      >
                        {job.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </TabsContent>

        <TabsContent value="pipeline" className="mt-4">
          <div className="grid gap-4 md:grid-cols-3 lg:grid-cols-5">
            {kanbanData.map((col) => (
              <Card key={col.stage} className="bg-muted/30">
                <CardHeader className="pb-2 px-3 pt-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-sm font-medium">
                      {col.label}
                    </CardTitle>
                    <Badge variant="outline" className="text-[10px]">
                      {col.applicants.length}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="px-3 pb-3 space-y-2">
                  {col.applicants.length > 0 ? (
                    col.applicants.map((app) => (
                      <Card
                        key={app.id}
                        className="cursor-pointer hover:shadow-subtle transition-shadow duration-150"
                      >
                        <CardContent className="p-3">
                          <div className="flex items-center gap-2 mb-2">
                            <Avatar className="size-7">
                              <AvatarFallback
                                className="text-[9px] font-medium"
                                style={{
                                  background: getAvatarColor(app.name),
                                  color: "white",
                                }}
                              >
                                {getInitials(app.name)}
                              </AvatarFallback>
                            </Avatar>
                            <div className="min-w-0">
                              <p className="text-xs font-medium truncate">
                                {app.name}
                              </p>
                              <p className="text-[10px] text-muted-foreground truncate">
                                {app.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            {Array.from({ length: 5 }).map((_, i) => (
                              <div
                                key={i}
                                className={`size-1.5 rounded-full ${i < app.rating ? "bg-primary" : "bg-muted"}`}
                              />
                            ))}
                            <span className="text-[10px] text-muted-foreground ml-1">
                              {app.rating}/5
                            </span>
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  ) : (
                    <p className="text-[11px] text-muted-foreground text-center py-4">
                      No applicants
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
