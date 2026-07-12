import { BarChart3, type LucideIcon } from "lucide-react";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";

export function ChartCard({
  title,
  subtitle,
  isEmpty,
  emptyIcon = BarChart3,
  emptyMessage = "No data for this period yet",
  className,
  children,
}: {
  title: string;
  subtitle?: string;
  isEmpty?: boolean;
  emptyIcon?: LucideIcon;
  emptyMessage?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Card className={className}>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {subtitle && <span className="text-xs font-medium text-text-muted">{subtitle}</span>}
      </CardHeader>
      {isEmpty ? (
        <EmptyState icon={emptyIcon} title="Not enough data yet" description={emptyMessage} className="py-8" />
      ) : (
        children
      )}
    </Card>
  );
}
