import { UserMenu } from "@/components/layout/user-menu";

export function Topbar({
  title,
  subtitle,
  email,
  actions,
}: {
  title: string;
  subtitle?: string;
  email: string;
  actions?: React.ReactNode;
}) {
  return (
    <header className="glass-panel sticky top-0 z-10 flex h-16 items-center justify-between gap-4 border-b px-4 sm:px-6 lg:px-8">
      <div className="min-w-0">
        <h1 className="truncate font-display text-xl text-text-primary">{title}</h1>
        {subtitle && <p className="truncate text-xs text-text-muted">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        {actions}
        <div className="hidden sm:block">
          <UserMenu email={email} />
        </div>
      </div>
    </header>
  );
}
