import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, Sparkles } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { ResultCard } from "@/components/ResultCard";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/email")({
  head: () => ({ meta: [{ title: "Smart Email Generator — AI Task Mate" }] }),
  component: EmailPage,
});

const tones = ["Formal", "Friendly", "Professional", "Persuasive"] as const;

function generateEmail(recipient: string, purpose: string, points: string, tone: string) {
  const greetings: Record<string, string> = {
    Formal: `Dear ${recipient || "Team"},`,
    Friendly: `Hi ${recipient || "there"}!`,
    Professional: `Hello ${recipient || "Team"},`,
    Persuasive: `Dear ${recipient || "Team"},`,
  };
  const closings: Record<string, string> = {
    Formal: "Kind regards,\nAmelia Chen",
    Friendly: "Cheers,\nAmelia",
    Professional: "Best regards,\nAmelia Chen\nProduct Manager",
    Persuasive: "Looking forward to your response,\nAmelia Chen",
  };
  const body = points
    .split("\n").filter(Boolean)
    .map((p) => `• ${p.trim()}`).join("\n") || "• [Add your key points here]";
  return `Subject: ${purpose || "Update"}

${greetings[tone]}

I hope this message finds you well. I'm writing to discuss ${purpose.toLowerCase() || "an important matter"}.

${body}

Please let me know if you have any questions or would like to discuss this further. I appreciate your time and look forward to your response.

${closings[tone]}`;
}

function EmailPage() {
  const [recipient, setRecipient] = useState("Marcus Lee");
  const [purpose, setPurpose] = useState("Q4 roadmap review");
  const [points, setPoints] = useState("Share updated milestones\nRequest engineering capacity confirmation\nAgree on next sync date");
  const [tone, setTone] = useState<string>("Professional");
  const [output, setOutput] = useState<string | null>(null);

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
        <PageHeader
          icon={<Mail className="h-5 w-5" />}
          title="Smart Email Generator"
          description="Craft polished emails in seconds with AI-powered tone control."
        />
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-xl border border-border bg-card p-5 shadow-card space-y-4">
            <Field label="Recipient">
              <input value={recipient} onChange={(e) => setRecipient(e.target.value)} className={inputCls} placeholder="e.g. Marcus Lee" />
            </Field>
            <Field label="Email Purpose">
              <input value={purpose} onChange={(e) => setPurpose(e.target.value)} className={inputCls} placeholder="e.g. Q4 roadmap review" />
            </Field>
            <Field label="Key Points (one per line)">
              <textarea value={points} onChange={(e) => setPoints(e.target.value)} rows={6} className={cn(inputCls, "resize-y")} />
            </Field>
            <Field label="Tone">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTone(t)}
                    className={cn(
                      "px-3 py-2 rounded-lg text-sm font-medium border transition",
                      tone === t
                        ? "bg-primary text-primary-foreground border-primary shadow-glow"
                        : "border-border hover:border-primary/40"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </Field>
            <button
              onClick={() => setOutput(generateEmail(recipient, purpose, points, tone))}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold hover:opacity-95 transition shadow-glow"
            >
              <Sparkles className="h-4 w-4" /> Generate Email
            </button>
          </div>

          <div>
            {output ? (
              <ResultCard initialContent={output} onRegenerate={() => generateEmail(recipient, purpose, points, tone)} />
            ) : (
              <EmptyHint label="Fill out the form and generate your email" />
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

const inputCls = "w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition";

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{label}</label>
      {children}
    </div>
  );
}

export function EmptyHint({ label }: { label: string }) {
  return (
    <div className="rounded-xl border-2 border-dashed border-border bg-muted/20 p-10 text-center">
      <Sparkles className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}
