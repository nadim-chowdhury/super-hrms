"use client";

import { useMemo } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { HugeiconsIcon } from "@hugeicons/react";
import { Add01Icon, Agreement01Icon } from "@hugeicons/core-free-icons";
import { crmDemoData } from "@/lib/demo-data";
import { getInitials, getAvatarColor } from "@/lib/design-tokens";

const stageOrder = [
  "discovery",
  "proposal",
  "negotiation",
  "contract",
  "closed-won",
  "closed-lost",
] as const;
const stageLabels: Record<string, string> = {
  discovery: "Discovery",
  proposal: "Proposal",
  negotiation: "Negotiation",
  contract: "Contract",
  "closed-won": "Closed Won",
  "closed-lost": "Closed Lost",
};
const stageHeaderColors: Record<string, string> = {
  discovery: "border-t-info",
  proposal: "border-t-warning",
  negotiation: "border-t-primary",
  contract: "border-t-success",
  "closed-won": "border-t-success",
  "closed-lost": "border-t-destructive",
};

export default function DealsPage() {
  const kanbanData = useMemo(() => {
    return stageOrder.map((stage) => ({
      stage,
      label: stageLabels[stage],
      deals: crmDemoData.deals.filter((d) => d.stage === stage),
      totalValue: crmDemoData.deals
        .filter((d) => d.stage === stage)
        .reduce((sum, d) => sum + d.value, 0),
    }));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Deals Pipeline
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your deals through the sales pipeline
          </p>
        </div>
        <Button className="gap-2">
          <HugeiconsIcon icon={Add01Icon} size={16} />
          New Deal
        </Button>
      </div>

      {/* Kanban Board */}
      <div className="flex gap-4 overflow-x-auto pb-4">
        {kanbanData.map((col) => (
          <div
            key={col.stage}
            className="min-w-[280px] shrink-0 lg:shrink lg:min-w-0 lg:flex-1"
          >
            <Card
              className={`bg-muted/30 border-t-2 ${stageHeaderColors[col.stage]}`}
            >
              <CardHeader className="px-3 pt-3 pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium">
                    {col.label}
                  </CardTitle>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      {col.deals.length}
                    </Badge>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-medium">
                  ${(col.totalValue / 1000).toFixed(0)}K
                </p>
              </CardHeader>
              <CardContent className="px-3 pb-3 space-y-2">
                {col.deals.length > 0 ? (
                  col.deals.map((deal) => (
                    <Card
                      key={deal.id}
                      className="cursor-pointer hover:shadow-subtle transition-shadow duration-150"
                    >
                      <CardContent className="p-3">
                        <div className="flex items-start gap-2 mb-2">
                          <div className="size-7 rounded bg-primary/10 flex items-center justify-center text-primary shrink-0 mt-0.5">
                            <HugeiconsIcon icon={Agreement01Icon} size={14} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold truncate">
                              {deal.title}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate">
                              {deal.company}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold">
                            ${(deal.value / 1000).toFixed(0)}K
                          </span>
                          <div className="flex items-center gap-1.5">
                            <Avatar className="size-5">
                              <AvatarFallback
                                className="text-[7px] font-medium"
                                style={{
                                  background: getAvatarColor(deal.assignedTo),
                                  color: "white",
                                }}
                              >
                                {getInitials(deal.assignedTo)}
                              </AvatarFallback>
                            </Avatar>
                            <span className="text-[10px] text-muted-foreground">
                              {deal.probability}%
                            </span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                ) : (
                  <p className="text-[11px] text-muted-foreground text-center py-6">
                    No deals
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </div>
  );
}
