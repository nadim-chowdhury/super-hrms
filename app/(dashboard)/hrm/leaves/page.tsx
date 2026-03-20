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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  AirplaneTakeOff01Icon,
  Calendar01Icon,
  Tick01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";
import { toast } from "sonner";

const leaveStatusConfig: Record<
  string,
  { variant: "default" | "secondary" | "destructive" | "outline" }
> = {
  approved: { variant: "default" },
  pending: { variant: "secondary" },
  rejected: { variant: "destructive" },
};

export default function LeavesPage() {
  const [applyOpen, setApplyOpen] = useState(false);
  const [filter, setFilter] = useState("all");

  const filtered = useMemo(() => {
    if (filter === "all") return demoData.leaveRequests;
    return demoData.leaveRequests.filter((l) => l.status === filter);
  }, [filter]);

  const balances = [
    { type: "Annual", used: 3, total: 21, color: "var(--chart-1)" },
    { type: "Sick", used: 2, total: 10, color: "var(--chart-2)" },
    { type: "Personal", used: 2, total: 5, color: "var(--chart-3)" },
    { type: "Maternity", used: 0, total: 90, color: "var(--chart-4)" },
  ];

  function handleApplyLeave(e: React.FormEvent) {
    e.preventDefault();
    setApplyOpen(false);
    toast.success("Leave request submitted", {
      description: "Your leave request is awaiting approval.",
    });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Leave Management
          </h1>
          <p className="text-sm text-muted-foreground">
            Apply, track, and manage leave requests
          </p>
        </div>
        <Dialog open={applyOpen} onOpenChange={setApplyOpen}>
          <DialogTrigger render={<Button className="gap-2" />}>
            <HugeiconsIcon icon={Add01Icon} size={16} />
            Apply Leave
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Apply for Leave</DialogTitle>
              <DialogDescription>
                Fill in the details for your leave request.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleApplyLeave} className="space-y-4">
              <div className="space-y-1.5">
                <Label>Leave Type</Label>
                <Select defaultValue="annual">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="annual">Annual Leave</SelectItem>
                    <SelectItem value="sick">Sick Leave</SelectItem>
                    <SelectItem value="personal">Personal Leave</SelectItem>
                    <SelectItem value="unpaid">Unpaid Leave</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label>Start Date</Label>
                  <Input type="date" required />
                </div>
                <div className="space-y-1.5">
                  <Label>End Date</Label>
                  <Input type="date" required />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label>Reason</Label>
                <Textarea placeholder="Brief reason for leave..." required />
              </div>
              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setApplyOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit">Submit Request</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Leave Balances */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {balances.map((bal, i) => (
          <Card
            key={bal.type}
            className="animate-slide-up"
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <CardContent className="p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium">{bal.type} Leave</p>
                <Badge variant="outline" className="text-[10px]">
                  {bal.total - bal.used} left
                </Badge>
              </div>
              <Progress
                value={(bal.used / bal.total) * 100}
                className="h-2 mb-2"
              />
              <p className="text-xs text-muted-foreground">
                {bal.used} used of {bal.total} days
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Requests Table */}
      <Card>
        <CardHeader className="pb-3">
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="text-base">Leave Requests</CardTitle>
              <CardDescription>{filtered.length} requests</CardDescription>
            </div>
            <Select value={filter} onValueChange={(v) => v && setFilter(v)}>
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Employee</TableHead>
                <TableHead className="hidden sm:table-cell">Type</TableHead>
                <TableHead className="hidden md:table-cell">Duration</TableHead>
                <TableHead>Days</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((leave) => {
                const conf = leaveStatusConfig[leave.status];
                return (
                  <TableRow key={leave.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Avatar className="size-7">
                          <AvatarFallback
                            className="text-[9px] font-medium"
                            style={{
                              background: getAvatarColor(leave.employeeName),
                              color: "white",
                            }}
                          >
                            {getInitials(leave.employeeName)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="text-sm font-medium">
                          {leave.employeeName}
                        </span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell text-sm capitalize">
                      {leave.type}
                    </TableCell>
                    <TableCell className="hidden md:table-cell text-sm text-muted-foreground">
                      {leave.startDate} → {leave.endDate}
                    </TableCell>
                    <TableCell className="text-sm">{leave.days}d</TableCell>
                    <TableCell>
                      <Badge
                        variant={conf.variant}
                        className="text-[11px] capitalize"
                      >
                        {leave.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {leave.status === "pending" && (
                        <div className="flex gap-1 justify-end">
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="size-7 text-success hover:bg-success/10"
                            onClick={() => toast.success("Leave approved")}
                          >
                            <HugeiconsIcon icon={Tick01Icon} size={14} />
                          </Button>
                          <Button
                            size="icon-sm"
                            variant="ghost"
                            className="size-7 text-destructive hover:bg-destructive/10"
                            onClick={() => toast.info("Leave rejected")}
                          >
                            <HugeiconsIcon icon={Cancel01Icon} size={14} />
                          </Button>
                        </div>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
