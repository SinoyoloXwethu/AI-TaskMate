import { createFileRoute } from "@tanstack/react-router";
import { Fragment } from "react";
import { Clock, TrendingUp, AlertTriangle, Target, Zap, Calendar } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/coach")({
  head: () => ({ meta: [{ title: "Time Management Coach — AI Task Mate" }] }),
  component: Page,
});

const metrics = [
  { label: "Focus Time", value: "14.5h", change: "+2.3h", color: "var(--success)" },
  { label: "Meeting Time", value: "12.0h", change: "-1.5h", color: "var(--info)" },
  { label: "Deep Work", value: "8.2h", change: "+0.8h", color: "var(--purple)" },
  { label: "Task Completion", value: "87%", change: "+4%", color: "var(--success)" },
];

const insights = [
  { icon: AlertTriangle, color: "var(--warning)", title: "35% of your week is in meetings", body: "Consider declining recurring meetings without clear agendas." },
  { icon: Zap, color: "var(--info)", title: "14 fragmented work sessions this week", body: "Context switching reduces output. Try 2-hour blocks." },
  { icon: TrendingUp, color: "var(--success)", title: "No focus blocks on Thursdays", body: "Thursdays are 100% meetings. Protect a morning block." },
];

const recommendations = [
  "Schedule analytical work between 9–11 AM (your peak hours)",
  "Move Marcus 1:1 to Tuesday afternoon to consolidate meetings",
  "Reserve Friday afternoons for project work, no meetings",
  "Combine standup + design sync into one Wednesday slot",
];

function Page() {
  const heatmap = Array.from({ length: 5 * 10 }, () => Math.floor(Math.random() * 4));
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PageHeader icon={<Clock className="h-5 w-5" />} title="AI Time Management Coach" description="Personal productivity insights to help you reclaim focus time." />

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
          {metrics.map((m) => (
            <div key={m.label} className="rounded-xl border border-border bg-card p-4 shadow-card">
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{m.label}</div>
              <div className="mt-2 flex items-end justify-between">
                <div className="text-2xl sm:text-3xl font-bold" style={{ color: m.color }}>{m.value}</div>
                <div className="text-xs font-semibold text-muted-foreground">{m.change}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold mb-1">Meeting density heatmap</h3>
            <p className="text-xs text-muted-foreground mb-4">Darker = more meetings. Lighter = focus time.</p>
            <div className="grid grid-cols-[60px_repeat(10,1fr)] gap-1 text-xs">
              <div />
              {Array.from({ length: 10 }, (_, i) => <div key={i} className="text-center text-muted-foreground">{9 + i}</div>)}
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((day, r) => (
                <Fragment key={day}>
                  <div className="text-muted-foreground py-1">{day}</div>
                  {Array.from({ length: 10 }, (_, c) => {
                    const v = heatmap[r * 10 + c];
                    return (
                      <div key={`${day}-${c}`} className="aspect-square rounded" style={{
                        backgroundColor: `color-mix(in oklab, var(--primary) ${v * 25}%, var(--muted))`,
                      }} />
                    );
                  })}
                </Fragment>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Target className="h-4 w-4 text-primary" /> Focus Blocks</h3>
            <div className="space-y-3">
              {[
                { day: "Mon", time: "9:00 – 11:00 AM", label: "Deep Work" },
                { day: "Tue", time: "2:00 – 4:00 PM", label: "Strategic Planning" },
                { day: "Wed", time: "10:00 – 12:00 PM", label: "Creative Work" },
                { day: "Fri", time: "9:00 – 11:30 AM", label: "Learning Time" },
              ].map((b) => (
                <div key={b.day} className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-3 items-center">
                  <div className="h-9 w-9 rounded-lg bg-primary/15 text-primary grid place-items-center text-xs font-bold">{b.day}</div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{b.label}</div>
                    <div className="text-xs text-muted-foreground">{b.time}</div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-success/15 text-success">Protected</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold mb-4">Time Sink Detection</h3>
            <div className="space-y-3">
              {insights.map((i) => (
                <div key={i.title} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 items-start p-3 rounded-lg bg-muted/30">
                  <div className="h-9 w-9 rounded-lg grid place-items-center shrink-0" style={{ backgroundColor: `color-mix(in oklab, ${i.color} 15%, transparent)`, color: i.color }}>
                    <i.icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-sm">{i.title}</div>
                    <div className="text-xs text-muted-foreground">{i.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-5 shadow-card">
            <h3 className="font-semibold mb-4 flex items-center gap-2"><Calendar className="h-4 w-4 text-primary" /> AI Recommendations</h3>
            <div className="space-y-2">
              {recommendations.map((r, i) => (
                <div key={i} className="flex items-start gap-2 p-3 rounded-lg border border-border hover:bg-muted/30 transition">
                  <span className="text-xs font-bold text-primary mt-0.5">{i + 1}.</span>
                  <p className="text-sm">{r}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
