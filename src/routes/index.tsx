import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Mail, FileText, ListChecks, Search, MessageCircle, Calendar as CalIcon,
  Plus, TrendingUp, TrendingDown, Users, Megaphone, Sparkles, ArrowRight,
  Clock as ClockIcon,
} from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import {
  stats, upcomingMeetings, leaveRequests, announcements,
  recentActivity, team,
} from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — AI Task Mate" },
      { name: "description", content: "Your AI-powered workplace dashboard: tasks, meetings, team availability, and quick actions." },
    ],
  }),
  component: Dashboard,
});

const quickActions = [
  { label: "Generate Email", to: "/email", icon: Mail, color: "from-blue-500 to-blue-600" },
  { label: "Summarize Notes", to: "/notes", icon: FileText, color: "from-violet-500 to-purple-600" },
  { label: "Create Schedule", to: "/planner", icon: ListChecks, color: "from-emerald-500 to-teal-600" },
  { label: "Research Topic", to: "/research", icon: Search, color: "from-amber-500 to-orange-600" },
  { label: "Open AI Chat", to: "/chat", icon: MessageCircle, color: "from-pink-500 to-rose-600" },
  { label: "Request Leave", to: "/calendar", icon: CalIcon, color: "from-cyan-500 to-blue-600" },
  { label: "Add Event", to: "/calendar", icon: Plus, color: "from-indigo-500 to-violet-600" },
];

function Dashboard() {
  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Welcome banner */}
        <motion.div
          initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="relative overflow-hidden rounded-2xl gradient-hero p-6 sm:p-8 text-primary-foreground shadow-glow"
        >
          <div className="relative z-10 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur text-xs font-medium mb-3">
              <Sparkles className="h-3 w-3" /> Your AI workplace assistant
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold leading-tight">Good morning, Amelia</h2>
            <p className="mt-2 text-sm sm:text-base text-white/85">
              You have 4 meetings, 3 deadlines, and 2 pending leave approvals today. Let AI help you stay ahead.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Link to="/chat" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white text-foreground text-sm font-semibold hover:bg-white/90 transition">
                <MessageCircle className="h-4 w-4" /> Ask AI anything
              </Link>
              <Link to="/planner" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white/15 backdrop-blur text-white text-sm font-semibold hover:bg-white/25 transition">
                Plan my day <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -right-10 -bottom-32 h-72 w-72 rounded-full bg-pink/30 blur-3xl" />
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="rounded-xl border border-border bg-card p-4 shadow-card hover:shadow-glow transition-shadow"
            >
              <div className="text-xs font-medium text-muted-foreground uppercase tracking-wide">{s.label}</div>
              <div className="mt-2 flex items-end justify-between gap-2">
                <div className="text-2xl sm:text-3xl font-bold">{s.value}</div>
                <div className={cn("flex items-center gap-1 text-xs font-semibold", s.trend === "up" ? "text-success" : "text-destructive")}>
                  {s.trend === "up" ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  {s.change}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Quick actions */}
        <Card title="Quick Actions" subtitle="Jump straight into your most-used AI tools">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {quickActions.map((a) => (
              <Link
                key={a.label}
                to={a.to}
                className="group rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:-translate-y-0.5 transition-all shadow-soft"
              >
                <div className={cn("h-10 w-10 rounded-lg bg-gradient-to-br grid place-items-center text-white mb-3 group-hover:scale-110 transition-transform", a.color)}>
                  <a.icon className="h-5 w-5" />
                </div>
                <div className="text-sm font-semibold leading-tight">{a.label}</div>
              </Link>
            ))}
          </div>
        </Card>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          <Card title="Upcoming Meetings" subtitle="Today's schedule" className="lg:col-span-2">
            <div className="space-y-2">
              {upcomingMeetings.map((m) => (
                <div key={m.id} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-3 rounded-lg hover:bg-muted/50 border border-transparent hover:border-border transition">
                  <div className="h-10 w-10 rounded-lg bg-info/15 text-info grid place-items-center shrink-0">
                    <ClockIcon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold truncate">{m.title}</div>
                    <div className="text-xs text-muted-foreground truncate">{m.time} · {m.location} · {m.attendees} people</div>
                  </div>
                  <button className="text-xs font-medium text-primary hover:underline shrink-0">Join</button>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Team Availability" subtitle="Right now">
            <div className="space-y-2">
              {team.map((p) => (
                <div key={p.name} className="flex items-center gap-3">
                  <div className="h-9 w-9 rounded-full gradient-primary text-primary-foreground grid place-items-center text-xs font-semibold shrink-0">
                    {p.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium truncate">{p.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{p.role}</div>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full" style={{ color: p.color, backgroundColor: `color-mix(in oklab, ${p.color} 15%, transparent)` }}>
                    {p.status}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Upcoming Leave" subtitle="Team requests" icon={<Users className="h-4 w-4" />}>
            <div className="space-y-2">
              {leaveRequests.map((l) => (
                <div key={l.id} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 p-2 rounded-lg hover:bg-muted/50">
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{l.name}</div>
                    <div className="text-xs text-muted-foreground truncate">{l.type} · {l.dates}</div>
                  </div>
                  <StatusBadge status={l.status} />
                </div>
              ))}
            </div>
          </Card>

          <Card title="Workplace Announcements" subtitle="From your team" icon={<Megaphone className="h-4 w-4" />}>
            <div className="space-y-3">
              {announcements.map((a) => (
                <div key={a.id} className="border-l-2 border-primary/50 pl-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-accent text-accent-foreground">{a.tag}</span>
                  </div>
                  <div className="text-sm font-semibold mt-1">{a.title}</div>
                  <div className="text-xs text-muted-foreground">{a.body}</div>
                </div>
              ))}
            </div>
          </Card>

          <Card title="Recent AI Activity" subtitle="Your last actions">
            <div className="space-y-2">
              {recentActivity.map((r) => (
                <div key={r.id} className="grid grid-cols-[auto_minmax(0,1fr)] gap-3 items-start py-2 border-b border-border last:border-0">
                  <div className="h-8 w-8 rounded-lg bg-accent text-accent-foreground grid place-items-center shrink-0">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-medium truncate">{r.action}</div>
                    <div className="text-xs text-muted-foreground">{r.tool} · {r.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

function Card({ title, subtitle, children, icon, className }: { title: string; subtitle?: string; children: React.ReactNode; icon?: React.ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-xl border border-border bg-card p-5 shadow-card", className)}>
      <div className="flex items-start justify-between mb-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-sm sm:text-base truncate">{title}</h3>
          {subtitle && <p className="text-xs text-muted-foreground mt-0.5">{subtitle}</p>}
        </div>
        {icon && <div className="text-muted-foreground shrink-0">{icon}</div>}
      </div>
      {children}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const colors: Record<string, string> = {
    Approved: "bg-success/15 text-success",
    Pending: "bg-warning/15 text-warning",
    Rejected: "bg-destructive/15 text-destructive",
  };
  return <span className={cn("text-xs font-medium px-2 py-0.5 rounded-full self-center", colors[status] || "bg-muted text-muted-foreground")}>{status}</span>;
}
