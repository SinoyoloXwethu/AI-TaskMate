import type { ReactNode } from "react";

export function PageHeader({
  title, description, icon, actions,
}: { title: string; description?: string; icon?: ReactNode; actions?: ReactNode }) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4 mb-6">
      <div className="flex items-start gap-3 min-w-0">
        {icon && <div className="h-11 w-11 shrink-0 rounded-xl gradient-primary text-primary-foreground grid place-items-center shadow-glow">{icon}</div>}
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold truncate">{title}</h1>
          {description && <p className="text-sm text-muted-foreground mt-1">{description}</p>}
        </div>
      </div>
      {actions && <div className="flex items-center gap-2 shrink-0">{actions}</div>}
    </div>
  );
}

export function AINotice() {
  return (
    <div className="mt-4 rounded-lg border border-border bg-muted/40 px-3 py-2 text-xs text-muted-foreground">
      AI-generated content may contain inaccuracies. Please review all content before sharing, sending, or making business decisions.
    </div>
  );
}
