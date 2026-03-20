"use client";

import { useState, useMemo } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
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
  Search01Icon,
  Add01Icon,
  Building01Icon,
} from "@hugeicons/core-free-icons";
import { crmDemoData } from "@/lib/demo-data";

const healthColors: Record<string, string> = {
  good: "text-success",
  warning: "text-warning-foreground",
  critical: "text-destructive",
};

function getHealthLabel(score: number): string {
  if (score >= 70) return "good";
  if (score >= 40) return "warning";
  return "critical";
}

export default function AccountsPage() {
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return crmDemoData.accounts.filter((a) =>
      `${a.name} ${a.industry} ${a.location}`
        .toLowerCase()
        .includes(search.toLowerCase()),
    );
  }, [search]);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Accounts</h1>
          <p className="text-sm text-muted-foreground">
            Manage company accounts and relationships
          </p>
        </div>
        <Button className="gap-2">
          <HugeiconsIcon icon={Add01Icon} size={16} />
          Add Account
        </Button>
      </div>

      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <HugeiconsIcon
              icon={Search01Icon}
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search accounts..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company</TableHead>
              <TableHead className="hidden sm:table-cell">Industry</TableHead>
              <TableHead className="hidden md:table-cell">Revenue</TableHead>
              <TableHead className="hidden lg:table-cell">Employees</TableHead>
              <TableHead>Health Score</TableHead>
              <TableHead className="hidden lg:table-cell">Owner</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.slice(0, 15).map((account) => {
              const healthLabel = getHealthLabel(account.healthScore);
              return (
                <TableRow
                  key={account.id}
                  className="cursor-pointer hover:bg-muted/30"
                >
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                        <HugeiconsIcon icon={Building01Icon} size={16} />
                      </div>
                      <div>
                        <p className="font-medium text-sm">{account.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {account.location}
                        </p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden sm:table-cell text-sm">
                    {account.industry}
                  </TableCell>
                  <TableCell className="hidden md:table-cell text-sm font-medium">
                    ${(account.revenue / 1000000).toFixed(1)}M
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {account.employees.toLocaleString()}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <Progress
                        value={account.healthScore}
                        className="h-1.5 w-12"
                      />
                      <span
                        className={`text-xs font-medium ${healthColors[healthLabel]}`}
                      >
                        {account.healthScore}%
                      </span>
                    </div>
                  </TableCell>
                  <TableCell className="hidden lg:table-cell text-sm text-muted-foreground">
                    {account.ownerName}
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        account.status === "active"
                          ? "default"
                          : account.status === "prospect"
                            ? "outline"
                            : "secondary"
                      }
                      className="text-[11px] capitalize"
                    >
                      {account.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}
