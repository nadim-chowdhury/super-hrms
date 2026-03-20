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
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  Tick01Icon,
  Cancel01Icon,
  Calendar01Icon,
  Timer01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

const statusColors: Record<string, string> = {
  present: "bg-success/10 text-success",
  absent: "bg-destructive/10 text-destructive",
  late: "bg-warning/10 text-warning-foreground",
  "half-day": "bg-info/10 text-info",
  remote: "bg-primary/10 text-primary",
};

export default function AttendancePage() {
  const [clockedIn, setClockedIn] = useState(false);
  const [timer, setTimer] = useState("00:00:00");
  const [selectedMonth, setSelectedMonth] = useState("3");

  const attendance = useMemo(() => {
    return demoData.generateMonthAttendance(
      "emp-1",
      2026,
      parseInt(selectedMonth),
    );
  }, [selectedMonth]);

  const stats = useMemo(() => {
    const total = attendance.length;
    const present = attendance.filter((a) => a.status === "present").length;
    const late = attendance.filter((a) => a.status === "late").length;
    const absent = attendance.filter((a) => a.status === "absent").length;
    const remote = attendance.filter((a) => a.status === "remote").length;
    return [
      { label: "Working Days", value: total, icon: Calendar01Icon },
      { label: "Present", value: present, icon: Tick01Icon },
      { label: "Late", value: late, icon: Clock01Icon },
      { label: "Absent", value: absent, icon: Cancel01Icon },
    ];
  }, [attendance]);

  function handleClockAction() {
    setClockedIn(!clockedIn);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Attendance</h1>
          <p className="text-sm text-muted-foreground">
            Track and manage employee attendance
          </p>
        </div>
        <Button
          onClick={handleClockAction}
          className="gap-2"
          variant={clockedIn ? "destructive" : "default"}
        >
          <HugeiconsIcon icon={Timer01Icon} size={16} />
          {clockedIn ? "Clock Out" : "Clock In"}
        </Button>
      </div>

      {/* Clock-in Banner */}
      {clockedIn && (
        <Card className="border-primary/20 bg-primary/5 animate-scale-in">
          <CardContent className="p-4 flex items-center gap-4">
            <div className="size-10 rounded-full bg-primary/10 flex items-center justify-center">
              <HugeiconsIcon
                icon={Timer01Icon}
                size={20}
                className="text-primary"
              />
            </div>
            <div>
              <p className="text-sm font-medium">You&apos;re clocked in</p>
              <p className="text-2xl font-bold tracking-tight font-mono text-primary">
                08:32:15
              </p>
            </div>
            <Badge className="ml-auto" variant="outline">
              Today: 09:00 AM
            </Badge>
          </CardContent>
        </Card>
      )}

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
                <p className="text-2xl font-bold">{stat.value}</p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Attendance Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Attendance Log</CardTitle>
              <CardDescription>Your attendance records</CardDescription>
            </div>
            <Select
              value={selectedMonth}
              onValueChange={(v) => v && setSelectedMonth(v)}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="1">January</SelectItem>
                <SelectItem value="2">February</SelectItem>
                <SelectItem value="3">March</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Clock In</TableHead>
                <TableHead>Clock Out</TableHead>
                <TableHead>Hours</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {attendance.slice(0, 15).map((record) => (
                <TableRow key={record.id}>
                  <TableCell className="text-sm font-medium">
                    {new Date(record.date).toLocaleDateString("en-US", {
                      weekday: "short",
                      month: "short",
                      day: "numeric",
                    })}
                  </TableCell>
                  <TableCell className="text-sm">
                    {record.clockIn || "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {record.clockOut || "—"}
                  </TableCell>
                  <TableCell className="text-sm">
                    {record.hours > 0 ? `${record.hours}h` : "—"}
                  </TableCell>
                  <TableCell>
                    <span
                      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium capitalize ${statusColors[record.status] || ""}`}
                    >
                      {record.status}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
