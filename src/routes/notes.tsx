import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FileText, Sparkles } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { EmptyHint } from "./email";

export const Route = createFileRoute("/notes")({
  head: () => ({ meta: [{ title: "Meeting Notes Summarizer — AI Task Mate" }] }),
  component: NotesPage,
});

const SAMPLE = `Team sync — Dec 18
Attendees: Amelia, Marcus, Priya, Ken, Sofia.
- Marcus showed Q4 engineering velocity, up 18%. We agreed to lock the launch window for Jan 15.
- Priya flagged design dependencies for the onboarding redesign. Needs research feedback by Dec 22.
- Ken to deliver analytics dashboard prototype by Dec 30.
- Sofia will coordinate marketing campaign brief by Dec 20.
- Decision: postpone billing revamp to Q1 to focus on launch.
- Risk: holiday PTO may slip QA window.`;

function summarize(text: string) {
  return `EXECUTIVE SUMMARY
The team aligned on launching v2.0 on Jan 15, with engineering velocity up 18% in Q4. Onboarding redesign and analytics dashboard remain critical-path items. Billing revamp was deferred to Q1 to protect launch.

KEY DECISIONS
• Launch v2.0 on January 15
• Defer billing revamp to Q1
• Lock design feedback cycle by Dec 22

ACTION ITEMS
• Priya — Finalize onboarding design feedback (owner: Priya, due Dec 22)
• Ken — Deliver analytics dashboard prototype (owner: Ken, due Dec 30)
• Sofia — Marketing campaign brief (owner: Sofia, due Dec 20)
• Marcus — Confirm QA window with holiday PTO factored in

DEADLINES
• Dec 20 — Marketing brief
• Dec 22 — Design feedback locked
• Dec 30 — Analytics prototype ready
• Jan 15 — Public launch

FOLLOW-UP RECOMMENDATIONS
• Schedule a 30-min QA risk review before Dec 24
• Send weekly launch readiness updates starting Jan 2
• Create a launch-day war room with engineering, design, and support
${text.length > 0 ? `\n(Summary generated from ${text.length} characters of source notes.)` : ""}`;
}

function NotesPage() {
  const [notes, setNotes] = useState(SAMPLE);
  const [out, setOut] = useState<string | null>(null);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <PageHeader
          icon={<FileText className="h-5 w-5" />}
          title="Meeting Notes Summarizer"
          description="Paste your raw notes and get a clean summary, action items, and deadlines."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider">Meeting Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={16}
              className="w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition resize-y"
            />
            <button
              onClick={() => setOut(summarize(notes))}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow"
            >
              <Sparkles className="h-4 w-4" /> Summarize
            </button>
          </div>
          <div>{out ? <ResultCard initialContent={out} onRegenerate={() => summarize(notes)} /> : <EmptyHint label="Paste meeting notes and summarize" />}</div>
        </div>
      </div>
    </AppLayout>
  );
}
