"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ChartLineData01Icon,
  Target01Icon,
  UserMultipleIcon,
  Tick01Icon,
} from "@hugeicons/core-free-icons";
import { demoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

const ratingLabels: Record<number, string> = {
  5: "Exceptional",
  4: "Exceeds Expectations",
  3: "Meets Expectations",
  2: "Needs Improvement",
  1: "Unsatisfactory",
};

const goalStatusConfig: Record<
  string,
  { variant: "default" | "secondary" | "destructive" }
> = {
  completed: { variant: "default" },
  "on-track": { variant: "secondary" },
  "at-risk": { variant: "destructive" },
};

export default function PerformancePage() {
  const reviews = demoData.performanceReviews;
  const completed = reviews.filter((r) => r.status === "completed").length;
  const avgRating =
    reviews.length > 0
      ? (
          reviews.reduce((sum, r) => sum + r.overallRating, 0) / reviews.length
        ).toFixed(1)
      : "0.0";

  const stats = [
    {
      label: "Total Reviews",
      value: reviews.length,
      icon: ChartLineData01Icon,
    },
    { label: "Completed", value: completed, icon: Tick01Icon },
    { label: "Average Rating", value: avgRating, icon: UserMultipleIcon },
    {
      label: "Active Goals",
      value: reviews.reduce((sum, r) => sum + r.goals.length, 0),
      icon: Target01Icon,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Performance</h1>
        <p className="text-sm text-muted-foreground">
          Track review cycles, goals, and employee performance
        </p>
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

      {/* Review Cards */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {reviews.map((review) => (
          <Card
            key={review.id}
            className="hover:shadow-elevated transition-shadow duration-200"
          >
            <CardContent className="p-5">
              <div className="flex items-center gap-3 mb-4">
                <Avatar className="size-10">
                  <AvatarFallback
                    className="text-sm font-semibold"
                    style={{
                      background: getAvatarColor(review.employeeName),
                      color: "white",
                    }}
                  >
                    {getInitials(review.employeeName)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">
                    {review.employeeName}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {review.period}
                  </p>
                </div>
                <Badge
                  variant={
                    review.status === "completed"
                      ? "default"
                      : review.status === "in-progress"
                        ? "secondary"
                        : "outline"
                  }
                  className="text-[10px] capitalize shrink-0"
                >
                  {review.status}
                </Badge>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <div className="text-center">
                  <p className="text-2xl font-bold">{review.overallRating}</p>
                  <p className="text-[10px] text-muted-foreground">/5</p>
                </div>
                <Separator orientation="vertical" className="h-8" />
                <div>
                  <p className="text-xs font-medium">
                    {ratingLabels[review.overallRating]}
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    Reviewed by {review.reviewerName}
                  </p>
                </div>
              </div>

              <Separator className="mb-3" />

              <div className="space-y-2.5">
                {review.goals.map((goal, i) => {
                  const conf = goalStatusConfig[goal.status];
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="truncate mr-2">{goal.title}</span>
                        <Badge
                          variant={conf.variant}
                          className="text-[9px] shrink-0 capitalize"
                        >
                          {goal.status}
                        </Badge>
                      </div>
                      <Progress value={goal.progress} className="h-1" />
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
