import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "HR Dashboard",
  description:
    "Overview of your HR metrics — employees, attendance, leaves, and team performance.",
};

export default function HrmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
