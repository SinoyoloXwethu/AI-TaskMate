import { createFileRoute } from "@tanstack/react-router";
import { Bell } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { notifications } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/notifications")({
  head: () => ({ meta: [{ title: "Notifications — AI Task Mate" }] }),
  component: NotifPage,
});

function NotifPage() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        <PageHeader icon={<Bell className="h-5 w-5" />} title="Notifications" description="Stay on top of approvals, reminders, and AI updates." />
        <div className="rounded-xl border border-border bg-card shadow-card divide-y divide-border">
          {notifications.map((n) => (
            <div key={n.id} className={cn("p-4 hover:bg-muted/40 transition", n.unread && "bg-accent/30")}>
              <div className="flex items-start gap-3">
                <span className={cn("mt-1.5 h-2.5 w-2.5 rounded-full shrink-0", n.unread ? "bg-pink" : "bg-muted-foreground/40")} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold truncate">{n.title}</p>
                    <span className="text-xs text-muted-foreground shrink-0">{n.time}</span>
                  </div>
                  <p className="text-sm text-muted-foreground mt-0.5">{n.body}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
