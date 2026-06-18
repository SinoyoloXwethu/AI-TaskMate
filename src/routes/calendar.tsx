import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Calendar as CalIcon, ChevronLeft, ChevronRight, Plus, X } from "lucide-react";
import { motion } from "framer-motion";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { calendarEvents, leaveRequests } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export const Route = createFileRoute("/calendar")({
  head: () => ({ meta: [{ title: "Team Calendar — AI Task Mate" }] }),
  component: CalPage,
});

type View = "Month" | "Week" | "Day";

const typeColors: Record<string, { bg: string; dot: string; label: string }> = {
  meeting: { bg: "bg-info/15 text-info", dot: "#3B82F6", label: "Meeting" },
  event: { bg: "bg-purple/15 text-purple", dot: "#8B5CF6", label: "Event" },
  "leave-approved": { bg: "bg-success/15 text-success", dot: "#10B981", label: "Approved Leave" },
  "leave-pending": { bg: "bg-warning/15 text-warning", dot: "#F59E0B", label: "Pending Leave" },
  "half-day": { bg: "bg-pink/15 text-pink", dot: "#EC4899", label: "Half Day" },
  holiday: { bg: "bg-destructive/15 text-destructive", dot: "#EF4444", label: "Holiday" },
};

function CalPage() {
  const [view, setView] = useState<View>("Month");
  const [modalOpen, setModalOpen] = useState(false);
  const [leaveOpen, setLeaveOpen] = useState(false);

  const today = new Date(2025, 11, 18); // December 2025
  const month = today.toLocaleString("default", { month: "long", year: "numeric" });

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PageHeader
          icon={<CalIcon className="h-5 w-5" />}
          title="Team Calendar"
          description="Coordinate meetings, leave, events, and team availability in one view."
          actions={
            <div className="flex flex-wrap gap-2">
              <button onClick={() => setLeaveOpen(true)} className="px-3 py-2 rounded-lg border border-border bg-card text-sm font-medium hover:border-primary transition">Request Leave</button>
              <button onClick={() => setModalOpen(true)} className="inline-flex items-center gap-1 px-3 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-semibold shadow-glow"><Plus className="h-4 w-4" /> Add Event</button>
            </div>
          }
        />

        {/* Controls */}
        <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] gap-3 items-center mb-4">
          <div className="flex items-center gap-1">
            <button className="p-2 rounded-md hover:bg-muted"><ChevronLeft className="h-4 w-4" /></button>
            <button className="p-2 rounded-md hover:bg-muted"><ChevronRight className="h-4 w-4" /></button>
          </div>
          <h2 className="font-bold text-lg sm:text-xl truncate">{month}</h2>
          <div className="flex items-center gap-1 rounded-lg border border-border p-0.5 bg-card">
            {(["Day", "Week", "Month"] as View[]).map((v) => (
              <button key={v} onClick={() => setView(v)} className={cn("px-3 py-1.5 text-xs font-semibold rounded-md transition", view === v ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}>{v}</button>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mb-4">
          {Object.values(typeColors).map((c) => (
            <div key={c.label} className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <span className="h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: c.dot }} />
              {c.label}
            </div>
          ))}
        </div>

        {view === "Month" && <MonthGrid />}
        {view === "Week" && <WeekView />}
        {view === "Day" && <DayView />}

        {/* Leave Requests panel */}
        <div className="mt-6 rounded-xl border border-border bg-card p-5 shadow-card">
          <h3 className="font-semibold mb-4">Recent Leave Requests</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-wider text-muted-foreground border-b border-border">
                  <th className="py-2 pr-4">Employee</th>
                  <th className="py-2 pr-4">Type</th>
                  <th className="py-2 pr-4">Dates</th>
                  <th className="py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {leaveRequests.map((l) => (
                  <tr key={l.id} className="border-b border-border last:border-0">
                    <td className="py-3 pr-4 font-medium">{l.name}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{l.type}</td>
                    <td className="py-3 pr-4 text-muted-foreground">{l.dates}</td>
                    <td className="py-3">
                      <span className={cn("text-xs font-semibold px-2 py-0.5 rounded-full",
                        l.status === "Approved" && "bg-success/15 text-success",
                        l.status === "Pending" && "bg-warning/15 text-warning",
                        l.status === "Rejected" && "bg-destructive/15 text-destructive")}>{l.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {modalOpen && <EventModal onClose={() => setModalOpen(false)} />}
      {leaveOpen && <LeaveModal onClose={() => setLeaveOpen(false)} />}
    </AppLayout>
  );
}

function MonthGrid() {
  // December 2025 — starts on Monday
  const daysInMonth = 31;
  const startWeekday = 1; // Mon = 0 here (custom: Sun-first), Dec 1 2025 is Monday => index 1
  const cells: (number | null)[] = [];
  for (let i = 0; i < startWeekday; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="grid grid-cols-7 border-b border-border bg-muted/30">
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
          <div key={d} className="px-2 py-2 text-xs font-semibold text-muted-foreground text-center uppercase">{d}</div>
        ))}
      </div>
      <div className="grid grid-cols-7">
        {cells.map((d, i) => {
          const dayEvents = d ? calendarEvents.filter((e) => e.date === d) : [];
          const isToday = d === 18;
          return (
            <div key={i} className={cn("min-h-[100px] sm:min-h-[120px] p-1.5 border-r border-b border-border last:border-r-0", isToday && "bg-primary/5")}>
              {d && (
                <>
                  <div className={cn("text-xs font-semibold mb-1 inline-flex items-center justify-center", isToday ? "h-6 w-6 rounded-full bg-primary text-primary-foreground" : "text-foreground")}>{d}</div>
                  <div className="space-y-0.5">
                    {dayEvents.slice(0, 3).map((e) => (
                      <motion.div
                        key={e.id}
                        whileHover={{ scale: 1.02 }}
                        className={cn("text-[10px] sm:text-xs px-1.5 py-0.5 rounded truncate font-medium cursor-pointer", typeColors[e.type].bg)}
                      >
                        {e.title}
                      </motion.div>
                    ))}
                    {dayEvents.length > 3 && <div className="text-[10px] text-muted-foreground px-1.5">+{dayEvents.length - 3} more</div>}
                  </div>
                </>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function WeekView() {
  const days = ["Mon 15", "Tue 16", "Wed 17", "Thu 18", "Fri 19", "Sat 20", "Sun 21"];
  const hours = Array.from({ length: 10 }, (_, i) => 8 + i);
  return (
    <div className="rounded-xl border border-border bg-card shadow-card overflow-x-auto">
      <div className="min-w-[800px]">
        <div className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border bg-muted/30">
          <div />
          {days.map((d) => <div key={d} className="px-2 py-2 text-xs font-semibold text-center">{d}</div>)}
        </div>
        {hours.map((h) => (
          <div key={h} className="grid grid-cols-[60px_repeat(7,1fr)] border-b border-border last:border-0 min-h-[56px]">
            <div className="px-2 py-1 text-xs text-muted-foreground border-r border-border">{h}:00</div>
            {days.map((_, i) => (
              <div key={i} className="border-r border-border last:border-0 p-1">
                {h === 10 && i === 3 && <div className="text-xs px-2 py-1 rounded bg-info/15 text-info font-medium">Sprint Planning</div>}
                {h === 13 && i === 3 && <div className="text-xs px-2 py-1 rounded bg-info/15 text-info font-medium">Design Review</div>}
                {h === 15 && i === 4 && <div className="text-xs px-2 py-1 rounded bg-purple/15 text-purple font-medium">All-Hands</div>}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function DayView() {
  const hours = Array.from({ length: 11 }, (_, i) => 8 + i);
  const slots: Record<number, { title: string; type: string }> = {
    10: { title: "Sprint Planning (Zoom)", type: "meeting" },
    13: { title: "Design Review (Conf A)", type: "meeting" },
    15: { title: "1:1 with Marcus", type: "meeting" },
    16: { title: "Q4 Retro (Zoom)", type: "meeting" },
  };
  return (
    <div className="rounded-xl border border-border bg-card shadow-card">
      {hours.map((h) => (
        <div key={h} className="grid grid-cols-[80px_minmax(0,1fr)] border-b border-border last:border-0 min-h-[72px]">
          <div className="p-3 text-xs text-muted-foreground border-r border-border">{h}:00</div>
          <div className="p-2">
            {slots[h] && (
              <div className={cn("rounded-lg px-3 py-2 text-sm font-medium", typeColors[slots[h].type].bg)}>
                {slots[h].title}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function Modal({ children, onClose, title }: { children: React.ReactNode; onClose: () => void; title: string }) {
  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" onClick={onClose}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-2xl bg-card border border-border shadow-glow p-6"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-bold text-lg">{title}</h3>
          <button onClick={onClose} className="p-1 rounded hover:bg-muted"><X className="h-4 w-4" /></button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

function EventModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Add Event" onClose={onClose}>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); toast.success("Event created"); onClose(); }}>
        <input placeholder="Event title" className={inp} required />
        <div className="grid grid-cols-2 gap-2">
          <input type="date" className={inp} required />
          <input type="time" className={inp} required />
        </div>
        <input placeholder="Location or link" className={inp} />
        <textarea placeholder="Description" rows={3} className={inp + " resize-y"} />
        <button className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow">Create Event</button>
      </form>
    </Modal>
  );
}

function LeaveModal({ onClose }: { onClose: () => void }) {
  return (
    <Modal title="Request Leave" onClose={onClose}>
      <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); toast.success("Leave request submitted"); onClose(); }}>
        <select className={inp}>
          <option>Annual Leave</option><option>Sick Leave</option><option>Half-Day (AM)</option><option>Half-Day (PM)</option><option>Work From Home</option><option>Unpaid Leave</option>
        </select>
        <div className="grid grid-cols-2 gap-2">
          <input type="date" className={inp} required />
          <input type="date" className={inp} required />
        </div>
        <textarea placeholder="Reason (optional)" rows={3} className={inp + " resize-y"} />
        <button className="w-full py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow">Submit Request</button>
      </form>
    </Modal>
  );
}

const inp = "w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition";
