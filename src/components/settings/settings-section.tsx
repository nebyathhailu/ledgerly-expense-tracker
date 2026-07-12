import { Card, CardHeader, CardTitle } from "@/components/ui/card";

export function SettingsSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <Card>
      <CardHeader className="flex-col items-start gap-1">
        <CardTitle className="text-base text-text-primary">{title}</CardTitle>
        {description && <p className="text-sm text-text-secondary">{description}</p>}
      </CardHeader>
      {children}
    </Card>
  );
}
