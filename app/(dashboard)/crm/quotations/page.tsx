"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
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
  Invoice01Icon,
  Download01Icon,
} from "@hugeicons/core-free-icons";
import { crmDemoData } from "@/lib/demo-data";
import { toast } from "sonner";

const statusVariant: Record<
  string,
  "default" | "secondary" | "outline" | "destructive"
> = {
  draft: "outline",
  sent: "secondary",
  accepted: "default",
  rejected: "destructive",
  expired: "secondary",
};

export default function QuotationsPage() {
  const quotations = crmDemoData.quotations;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Quotations</h1>
          <p className="text-sm text-muted-foreground">
            Create and manage sales quotes for clients
          </p>
        </div>
        <Button className="gap-2">
          <HugeiconsIcon icon={Add01Icon} size={16} />
          New Quotation
        </Button>
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Total", value: quotations.length },
          {
            label: "Sent",
            value: quotations.filter((q) => q.status === "sent").length,
          },
          {
            label: "Accepted",
            value: quotations.filter((q) => q.status === "accepted").length,
          },
          {
            label: "Total Value",
            value: `$${(quotations.reduce((s, q) => s + q.total, 0) / 1000).toFixed(0)}K`,
          },
        ].map((stat, i) => (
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

      {/* Quotations Grid */}
      <div className="grid gap-4 md:grid-cols-2">
        {quotations.map((quote) => (
          <Card
            key={quote.id}
            className="hover:shadow-elevated transition-shadow duration-200"
          >
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="size-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                    <HugeiconsIcon icon={Invoice01Icon} size={18} />
                  </div>
                  <div>
                    <CardTitle className="text-sm">{quote.number}</CardTitle>
                    <CardDescription>{quote.clientName}</CardDescription>
                  </div>
                </div>
                <Badge
                  variant={statusVariant[quote.status]}
                  className="text-[11px] capitalize"
                >
                  {quote.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="pt-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="text-xs">Item</TableHead>
                    <TableHead className="text-xs text-right">Qty</TableHead>
                    <TableHead className="text-xs text-right">Price</TableHead>
                    <TableHead className="text-xs text-right">Total</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {quote.items.slice(0, 3).map((item, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-xs">
                        {item.description}
                      </TableCell>
                      <TableCell className="text-xs text-right">
                        {item.quantity}
                      </TableCell>
                      <TableCell className="text-xs text-right">
                        ${item.unitPrice.toLocaleString()}
                      </TableCell>
                      <TableCell className="text-xs text-right font-medium">
                        ${item.total.toLocaleString()}
                      </TableCell>
                    </TableRow>
                  ))}
                  {quote.items.length > 3 && (
                    <TableRow>
                      <TableCell
                        colSpan={4}
                        className="text-xs text-center text-muted-foreground"
                      >
                        + {quote.items.length - 3} more items
                      </TableCell>
                    </TableRow>
                  )}
                </TableBody>
              </Table>

              <Separator className="my-3" />

              <div className="space-y-1 text-xs">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${quote.subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span>${quote.tax.toLocaleString()}</span>
                </div>
                {quote.discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Discount</span>
                    <span className="text-success">
                      -${quote.discount.toLocaleString()}
                    </span>
                  </div>
                )}
                <Separator className="my-1" />
                <div className="flex justify-between font-semibold text-sm">
                  <span>Total</span>
                  <span>${quote.total.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex gap-2 mt-4">
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 gap-1 text-xs"
                  onClick={() => toast.info("PDF downloading...")}
                >
                  <HugeiconsIcon icon={Download01Icon} size={14} />
                  Download
                </Button>
                <Button
                  size="sm"
                  className="flex-1 text-xs"
                  onClick={() => toast.success("Quotation sent to client")}
                >
                  Send
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
