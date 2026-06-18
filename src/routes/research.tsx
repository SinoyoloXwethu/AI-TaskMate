import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Search, Sparkles } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { EmptyHint } from "./email";

export const Route = createFileRoute("/research")({
  head: () => ({ meta: [{ title: "AI Research Assistant — AI Task Mate" }] }),
  component: Page,
});

function research(topic: string, objectives: string, context: string) {
  return `RESEARCH BRIEF — ${topic || "Untitled topic"}

EXECUTIVE SUMMARY
${topic || "The topic"} is experiencing rapid growth driven by AI adoption, workforce shifts, and rising demand for productivity tools. Early movers are capturing outsized market share while regulatory complexity is intensifying.

KEY INSIGHTS
• Market size is projected to grow at ~22% CAGR through 2028.
• Buyer behavior is shifting from point tools to integrated platforms.
• AI-first workflows reduce manual task time by an average of 35%.
• Mid-market companies are the fastest-growing buyer segment.

INDUSTRY TRENDS
• Convergence of productivity, HR, and knowledge tools into one platform
• Embedded AI assistants replacing standalone chat interfaces
• Stronger emphasis on data governance and audit logs
• Shift toward outcome-based pricing models

RECOMMENDATIONS
1. Prioritize an integrated experience over isolated features.
2. Invest in trust signals: SSO, audit logs, regional data residency.
3. Build for the mid-market: simple setup, strong defaults, fast time-to-value.
4. Use AI to remove friction, not just to generate content.

RISKS
• Regulatory headwinds around AI data usage in enterprise contexts
• Pricing pressure as new entrants offer aggressive bundling
• Quality / hallucination risk if outputs are not reviewable
• Customer fatigue with "AI feature" overload

OPPORTUNITIES
• Sector-specific verticals (finance, healthcare, legal)
• Manager-facing analytics and team productivity insights
• Knowledge management as a wedge into broader workflows
• Workflow automation across HR, leave, and scheduling

OBJECTIVES ADDRESSED
${objectives || "(none provided)"}

ADDITIONAL CONTEXT
${context || "(none)"}`;
}

function Page() {
  const [topic, setTopic] = useState("AI productivity platforms for the modern workplace");
  const [obj, setObj] = useState("Understand market opportunity\nIdentify key buyer segments\nMap competitive landscape");
  const [ctx, setCtx] = useState("Mid-market SaaS, EMEA + North America focus");
  const [out, setOut] = useState<string | null>(null);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <PageHeader icon={<Search className="h-5 w-5" />} title="AI Research Assistant" description="Deep market & topic research, distilled into an executive brief." />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <Field label="Research Topic"><input value={topic} onChange={(e) => setTopic(e.target.value)} className={inp} /></Field>
            <Field label="Objectives"><textarea value={obj} onChange={(e) => setObj(e.target.value)} rows={4} className={inp + " resize-y"} /></Field>
            <Field label="Additional Context"><textarea value={ctx} onChange={(e) => setCtx(e.target.value)} rows={3} className={inp + " resize-y"} /></Field>
            <button onClick={() => setOut(research(topic, obj, ctx))} className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow">
              <Sparkles className="h-4 w-4" /> Run Research
            </button>
          </div>
          <div>{out ? <ResultCard initialContent={out} onRegenerate={() => research(topic, obj, ctx)} /> : <EmptyHint label="Define your topic and run the research" />}</div>
        </div>
      </div>
    </AppLayout>
  );
}

const inp = "w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition";
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{label}</label>{children}</div>;
}
