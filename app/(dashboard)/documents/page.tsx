"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Add01Icon,
  Search01Icon,
  Download01Icon,
} from "@hugeicons/core-free-icons";
import { toast } from "sonner";

interface DocFile {
  id: string;
  name: string;
  type: "pdf" | "doc" | "xls" | "img" | "folder";
  size: string;
  modified: string;
  owner: string;
  category: string;
}

const typeEmoji: Record<string, string> = {
  pdf: "📄",
  doc: "📝",
  xls: "📊",
  img: "🖼️",
  folder: "📁",
};

const files: DocFile[] = [
  {
    id: "f1",
    name: "Employee Handbook 2026",
    type: "pdf",
    size: "2.4 MB",
    modified: "2026-03-15",
    owner: "HR Team",
    category: "HR Policies",
  },
  {
    id: "f2",
    name: "Q1 Performance Reports",
    type: "folder",
    size: "—",
    modified: "2026-03-18",
    owner: "Management",
    category: "Performance",
  },
  {
    id: "f3",
    name: "Salary Structure Template",
    type: "xls",
    size: "340 KB",
    modified: "2026-03-10",
    owner: "Finance",
    category: "Payroll",
  },
  {
    id: "f4",
    name: "Onboarding Checklist",
    type: "doc",
    size: "156 KB",
    modified: "2026-03-12",
    owner: "HR Team",
    category: "Onboarding",
  },
  {
    id: "f5",
    name: "Brand Guidelines",
    type: "pdf",
    size: "8.7 MB",
    modified: "2026-02-28",
    owner: "Design Team",
    category: "Marketing",
  },
  {
    id: "f6",
    name: "Sales Pitch Deck",
    type: "pdf",
    size: "4.2 MB",
    modified: "2026-03-14",
    owner: "Sales Team",
    category: "Sales",
  },
  {
    id: "f7",
    name: "Client Contracts",
    type: "folder",
    size: "—",
    modified: "2026-03-17",
    owner: "Legal",
    category: "Contracts",
  },
  {
    id: "f8",
    name: "Office Floor Plan",
    type: "img",
    size: "1.1 MB",
    modified: "2026-01-20",
    owner: "Admin",
    category: "Admin",
  },
  {
    id: "f9",
    name: "IT Security Policy",
    type: "pdf",
    size: "890 KB",
    modified: "2026-03-01",
    owner: "IT Team",
    category: "IT",
  },
  {
    id: "f10",
    name: "Benefits Summary",
    type: "doc",
    size: "210 KB",
    modified: "2026-03-08",
    owner: "HR Team",
    category: "HR Policies",
  },
  {
    id: "f11",
    name: "Q1 Revenue Report",
    type: "xls",
    size: "520 KB",
    modified: "2026-03-19",
    owner: "Finance",
    category: "Reports",
  },
  {
    id: "f12",
    name: "Interview Templates",
    type: "folder",
    size: "—",
    modified: "2026-03-05",
    owner: "HR Team",
    category: "Recruitment",
  },
];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");

  const filtered = files.filter((f) =>
    `${f.name} ${f.category} ${f.owner}`
      .toLowerCase()
      .includes(search.toLowerCase()),
  );

  const stats = [
    {
      label: "Total Files",
      value: files.filter((f) => f.type !== "folder").length,
    },
    {
      label: "Folders",
      value: files.filter((f) => f.type === "folder").length,
    },
    { label: "Categories", value: new Set(files.map((f) => f.category)).size },
    { label: "Storage Used", value: "18.5 MB" },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Documents</h1>
          <p className="text-sm text-muted-foreground">
            Manage company files and documents
          </p>
        </div>
        <Button
          className="gap-2"
          onClick={() => toast.info("Upload dialog coming soon")}
        >
          <HugeiconsIcon icon={Add01Icon} size={16} />
          Upload File
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-4">
        {stats.map((stat, i) => (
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

      <Card>
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <HugeiconsIcon
              icon={Search01Icon}
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search files..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((file) => (
          <Card
            key={file.id}
            className="hover:shadow-elevated transition-all duration-200 cursor-pointer group hover:-translate-y-0.5"
          >
            <CardContent className="p-4">
              <div className="flex items-start gap-3 mb-3">
                <span className="text-2xl">{typeEmoji[file.type]}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">
                    {file.name}
                  </p>
                  <p className="text-xs text-muted-foreground">{file.owner}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <Badge variant="outline" className="text-[10px]">
                  {file.category}
                </Badge>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-muted-foreground">
                    {file.size}
                  </span>
                  {file.type !== "folder" && (
                    <Button
                      variant="ghost"
                      size="icon-sm"
                      className="size-6 opacity-0 group-hover:opacity-100 transition-opacity"
                      onClick={(e) => {
                        e.stopPropagation();
                        toast.info("Downloading...");
                      }}
                    >
                      <HugeiconsIcon icon={Download01Icon} size={12} />
                    </Button>
                  )}
                </div>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2">
                Modified {file.modified}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
