import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { BookOpen, Search, Sparkles, Users, Heart, GraduationCap, Settings as Cog, Building2, ShieldCheck } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { knowledgeCategories, popularQuestions } from "@/lib/mock-data";

export const Route = createFileRoute("/knowledge")({
  head: () => ({ meta: [{ title: "AI Knowledge Hub — AI Task Mate" }] }),
  component: Page,
});

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users, Heart, GraduationCap, Settings: Cog, Building2, ShieldCheck,
};

function answer(q: string) {
  return `Based on the company knowledge base:

${q}

Employees receive 25 days of paid annual leave per calendar year, plus public holidays. Leave can be carried over up to 5 days into the next year (must be used by March 31). To request leave, submit a request through the Team Calendar at least 14 days in advance for periods longer than 3 consecutive days. Your manager will review and approve, reject, or request changes. Approved leave appears on the team calendar automatically.

Related policies: Sick Leave, Maternity/Paternity Leave, Work From Home Policy.

Sources: Employee Handbook 2025 (p.14), Annual Leave Policy (rev. Oct 2025).`;
}

function Page() {
  const [q, setQ] = useState("");
  const [submitted, setSubmitted] = useState<string | null>(null);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <PageHeader icon={<BookOpen className="h-5 w-5" />} title="AI Knowledge Hub" description="Ask anything about company policies, benefits, and processes." />

        <form onSubmit={(e) => { e.preventDefault(); setSubmitted(q || popularQuestions[0]); }} className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="e.g. How many annual leave days do I get?"
            className="w-full pl-12 pr-32 py-4 rounded-2xl border border-border bg-card text-base shadow-card outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold shadow-glow inline-flex items-center gap-1">
            <Sparkles className="h-4 w-4" /> Ask AI
          </button>
        </form>

        {submitted && (
          <div className="rounded-xl border border-border bg-card shadow-card p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <div className="h-8 w-8 rounded-lg gradient-primary text-primary-foreground grid place-items-center"><Sparkles className="h-4 w-4" /></div>
              <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">AI Answer</span>
            </div>
            <p className="text-sm whitespace-pre-wrap leading-relaxed">{answer(submitted)}</p>
          </div>
        )}

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              {knowledgeCategories.map((c) => {
                const Icon = iconMap[c.icon] || BookOpen;
                return (
                  <button key={c.name} className="text-left rounded-xl border border-border bg-card p-4 shadow-soft hover:border-primary/40 hover:-translate-y-0.5 transition-all">
                    <div className="h-10 w-10 rounded-lg bg-accent text-accent-foreground grid place-items-center mb-3"><Icon className="h-5 w-5" /></div>
                    <div className="font-semibold text-sm">{c.name}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{c.count} documents</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Popular Questions</h3>
            <div className="space-y-2">
              {popularQuestions.map((p) => (
                <button key={p} onClick={() => { setQ(p); setSubmitted(p); }} className="w-full text-left p-3 rounded-lg border border-border bg-card text-sm hover:border-primary hover:text-primary transition">
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
