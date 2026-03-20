import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "CRM Dashboard",
  description:
    "Sales pipeline overview, lead sources, deal tracking, and CRM activity insights.",
};

export default function CrmLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
