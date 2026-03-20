"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { demoData, crmDemoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

interface CalendarEvent {
  id: string;
  title: string;
  date: string;
  type: "leave" | "meeting" | "task" | "birthday";
  person?: string;
}

const typeStyles: Record<string, string> = {
  leave: "bg-warning/15 text-warning-foreground border-warning/30",
  meeting: "bg-info/15 text-info border-info/30",
  task: "bg-primary/10 text-primary border-primary/30",
  birthday: "bg-success/15 text-success border-success/30",
};

export default function CalendarPage() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [viewFilter, setViewFilter] = useState("all");

  const events = useMemo<CalendarEvent[]>(() => {
    const items: CalendarEvent[] = [];

    demoData.leaveRequests
      .filter((l) => l.status === "approved")
      .forEach((leave) => {
        items.push({
          id: `leave-${leave.id}`,
          title: `${leave.employeeName} — ${leave.type} leave`,
          date: leave.startDate,
          type: "leave",
          person: leave.employeeName,
        });
      });

    crmDemoData.crmTasks
      .filter((t) => t.type === "meeting" || t.type === "demo")
      .forEach((task) => {
        items.push({
          id: `meeting-${task.id}`,
          title: task.title,
          date: task.dueDate,
          type: "meeting",
          person: task.assignedTo,
        });
      });

    crmDemoData.crmTasks
      .filter((t) => t.type === "call" || t.type === "follow-up")
      .forEach((task) => {
        items.push({
          id: `task-${task.id}`,
          title: task.title,
          date: task.dueDate,
          type: "task",
          person: task.assignedTo,
        });
      });

    demoData.employees.forEach((emp) => {
      const joinDate = new Date(emp.joinDate);
      const bd = `${currentYear}-${String(joinDate.getMonth() + 1).padStart(2, "0")}-${String(joinDate.getDate()).padStart(2, "0")}`;
      items.push({
        id: `bday-${emp.id}`,
        title: `${emp.firstName}'s work anniversary`,
        date: bd,
        type: "birthday",
        person: `${emp.firstName} ${emp.lastName}`,
      });
    });

    return items;
  }, [currentYear]);

  const filteredEvents = useMemo(() => {
    if (viewFilter === "all") return events;
    return events.filter((e) => e.type === viewFilter);
  }, [events, viewFilter]);

  const calendarDays = useMemo(() => {
    const firstDay = new Date(currentYear, currentMonth, 1).getDay();
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const days: (number | null)[] = [];
    for (let i = 0; i < firstDay; i++) days.push(null);
    for (let d = 1; d <= daysInMonth; d++) days.push(d);
    return days;
  }, [currentMonth, currentYear]);

  function getEventsForDay(day: number) {
    const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    return filteredEvents.filter((e) => e.date === dateStr);
  }

  function prevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else setCurrentMonth((m) => m - 1);
  }

  function nextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else setCurrentMonth((m) => m + 1);
  }

  const isToday = (day: number) =>
    day === today.getDate() &&
    currentMonth === today.getMonth() &&
    currentYear === today.getFullYear();

  const upcomingEvents = filteredEvents
    .filter((e) => {
      const d = new Date(e.date);
      return (
        d.getMonth() === currentMonth &&
        d.getFullYear() === currentYear &&
        d.getDate() >= today.getDate()
      );
    })
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 8);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Calendar</h1>
          <p className="text-sm text-muted-foreground">
            HR leaves, CRM meetings, and important dates
          </p>
        </div>
        <Select value={viewFilter} onValueChange={(v) => v && setViewFilter(v)}>
          <SelectTrigger className="w-[150px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Events</SelectItem>
            <SelectItem value="leave">Leaves</SelectItem>
            <SelectItem value="meeting">Meetings</SelectItem>
            <SelectItem value="task">Tasks</SelectItem>
            <SelectItem value="birthday">Anniversaries</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Calendar Grid */}
        <Card className="lg:col-span-8">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">
                {MONTHS[currentMonth]} {currentYear}
              </CardTitle>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon-sm" onClick={prevMonth}>
                  <HugeiconsIcon icon={ArrowLeft01Icon} size={16} />
                </Button>
                <Button variant="ghost" size="icon-sm" onClick={nextMonth}>
                  <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-7 gap-px">
              {DAYS.map((day) => (
                <div
                  key={day}
                  className="text-center text-xs font-medium text-muted-foreground py-2"
                >
                  {day}
                </div>
              ))}
              {calendarDays.map((day, i) => {
                const dayEvents = day ? getEventsForDay(day) : [];
                return (
                  <div
                    key={i}
                    className={`min-h-[80px] p-1 border border-border/40 rounded ${day ? "bg-background" : "bg-muted/20"} ${isToday(day!) ? "ring-2 ring-primary/40" : ""}`}
                  >
                    {day && (
                      <>
                        <span
                          className={`text-xs font-medium ${isToday(day) ? "text-primary font-bold" : "text-muted-foreground"}`}
                        >
                          {day}
                        </span>
                        <div className="space-y-0.5 mt-0.5">
                          {dayEvents.slice(0, 2).map((event) => (
                            <div
                              key={event.id}
                              className={`text-[9px] px-1 py-0.5 rounded border truncate ${typeStyles[event.type]}`}
                            >
                              {event.title}
                            </div>
                          ))}
                          {dayEvents.length > 2 && (
                            <p className="text-[9px] text-muted-foreground px-1">
                              +{dayEvents.length - 2} more
                            </p>
                          )}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="lg:col-span-4">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Upcoming</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {upcomingEvents.length > 0 ? (
              upcomingEvents.map((event) => (
                <div
                  key={event.id}
                  className="flex items-start gap-3 py-2 border-b last:border-0"
                >
                  {event.person && (
                    <Avatar className="size-7 mt-0.5">
                      <AvatarFallback
                        className="text-[9px] font-medium"
                        style={{
                          background: getAvatarColor(event.person),
                          color: "white",
                        }}
                      >
                        {getInitials(event.person)}
                      </AvatarFallback>
                    </Avatar>
                  )}
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">
                      {event.title}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {event.date}
                    </p>
                  </div>
                  <Badge
                    variant="outline"
                    className={`text-[9px] capitalize shrink-0 ${typeStyles[event.type]}`}
                  >
                    {event.type}
                  </Badge>
                </div>
              ))
            ) : (
              <p className="text-xs text-muted-foreground text-center py-4">
                No upcoming events
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4">
        {[
          { type: "leave", label: "Leaves" },
          { type: "meeting", label: "Meetings" },
          { type: "task", label: "Tasks" },
          { type: "birthday", label: "Anniversaries" },
        ].map((item) => (
          <div key={item.type} className="flex items-center gap-2 text-xs">
            <div className={`size-3 rounded border ${typeStyles[item.type]}`} />
            <span className="text-muted-foreground">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
