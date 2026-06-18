import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ListChecks, Sparkles, Plus, X } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { EmptyHint } from "./email";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/planner")({
  head: () => ({ meta: [{ title: "AI Task Planner — AI Task Mate" }] }),
  component: PlannerPage,
});

type Task = { id: number; name: string; due: string; priority: "High" | "Medium" | "Low" };

const initial: Task[] = [
  { id: 1, name: "Q4 roadmap draft", due: "2025-12-20", priority: "High" },
  { id: 2, name: "Review design feedback", due: "2025-12-22", priority: "Medium" },
  { id: 3, name: "Customer interview prep", due: "2025-12-19", priority: "High" },
  { id: 4, name: "Update OKRs doc", due: "2025-12-30", priority: "Low" },
];

function buildSchedule(tasks: Task[], hours: number) {
  const sorted = [...tasks].sort((a, b) => {
    const p = { High: 0, Medium: 1, Low: 2 };
    return p[a.priority] - p[b.priority] || a.due.localeCompare(b.due);
  });
  let cursor = 9;
  const daily = sorted.map((t) => {
    const est = t.priority === "High" ? 2 : t.priority === "Medium" ? 1.5 : 1;
    const start = `${String(Math.floor(cursor)).padStart(2, "0")}:${cursor % 1 ? "30" : "00"}`;
    cursor += est;
    return `${start} — ${t.name} (~${est}h, ${t.priority})`;
  }).join("\n");
  return `DAILY SCHEDULE (${hours}h work day)
${daily}

WEEKLY SCHEDULE
Mon — Deep work blocks on highest-priority items
Tue — Cross-functional reviews & stakeholder syncs
Wed — Mid-week catch-up + writing-heavy tasks
Thu — Customer / research-facing work
Fri — Wrap-up, retros, planning for next week

PRIORITY MATRIX
URGENT + IMPORTANT (Do now):
${sorted.filter((t) => t.priority === "High").map((t) => "• " + t.name).join("\n") || "• —"}

IMPORTANT, NOT URGENT (Schedule):
${sorted.filter((t) => t.priority === "Medium").map((t) => "• " + t.name).join("\n") || "• —"}

NOT URGENT (Defer / batch):
${sorted.filter((t) => t.priority === "Low").map((t) => "• " + t.name).join("\n") || "• —"}

TIME ESTIMATES
Total focused work scheduled: ~${sorted.reduce((s, t) => s + (t.priority === "High" ? 2 : t.priority === "Medium" ? 1.5 : 1), 0)}h
Recommended buffer: 1.5h (meetings, context-switching)

SUGGESTED TASK ORDER
${sorted.map((t, i) => `${i + 1}. ${t.name} — due ${t.due}`).join("\n")}`;
}

function PlannerPage() {
  const [tasks, setTasks] = useState<Task[]>(initial);
  const [hours, setHours] = useState(8);
  const [out, setOut] = useState<string | null>(null);

  const add = () => setTasks([...tasks, { id: Date.now(), name: "New task", due: "2025-12-31", priority: "Medium" }]);
  const update = (id: number, patch: Partial<Task>) => setTasks(tasks.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  const remove = (id: number) => setTasks(tasks.filter((t) => t.id !== id));

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PageHeader
          icon={<ListChecks className="h-5 w-5" />}
          title="AI Task Planner"
          description="Turn your task list into a smart, prioritized schedule."
        />
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <div>
              <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">Work Hours / day</label>
              <input type="number" min={4} max={12} value={hours} onChange={(e) => setHours(+e.target.value)} className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary" />
            </div>
            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Tasks</label>
                <button onClick={add} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                  <Plus className="h-3 w-3" /> Add
                </button>
              </div>
              <div className="space-y-2">
                {tasks.map((t) => (
                  <div key={t.id} className="rounded-lg border border-border p-3 space-y-2 bg-background">
                    <div className="flex items-center gap-2">
                      <input value={t.name} onChange={(e) => update(t.id, { name: e.target.value })} className="flex-1 px-2 py-1 rounded border border-input bg-background text-sm outline-none focus:border-primary" />
                      <button onClick={() => remove(t.id)} className="p-1 text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <input type="date" value={t.due} onChange={(e) => update(t.id, { due: e.target.value })} className="px-2 py-1 rounded border border-input bg-background text-xs outline-none focus:border-primary" />
                      <select value={t.priority} onChange={(e) => update(t.id, { priority: e.target.value as Task["priority"] })} className="px-2 py-1 rounded border border-input bg-background text-xs outline-none focus:border-primary">
                        <option>High</option><option>Medium</option><option>Low</option>
                      </select>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className={cn(
                        "text-[10px] font-semibold px-1.5 py-0.5 rounded uppercase",
                        t.priority === "High" && "bg-destructive/15 text-destructive",
                        t.priority === "Medium" && "bg-warning/15 text-warning",
                        t.priority === "Low" && "bg-success/15 text-success",
                      )}>{t.priority}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={() => setOut(buildSchedule(tasks, hours))} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow">
              <Sparkles className="h-4 w-4" /> Generate Schedule
            </button>
          </div>
          <div className="lg:col-span-3">
            {out ? <ResultCard initialContent={out} onRegenerate={() => buildSchedule(tasks, hours)} /> : <EmptyHint label="Add tasks and generate your AI-optimized schedule" />}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
