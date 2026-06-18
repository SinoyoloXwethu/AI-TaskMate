import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FolderSearch, Search, FileText, Star, Upload } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { documents } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/documents")({
  head: () => ({ meta: [{ title: "Intelligent Document Search — AI Task Mate" }] }),
  component: Page,
});

function Page() {
  const [q, setQ] = useState("");
  const [selected, setSelected] = useState<(typeof documents)[number] | null>(null);

  const filtered = documents.filter((d) => d.name.toLowerCase().includes(q.toLowerCase()) || d.dept.toLowerCase().includes(q.toLowerCase()));

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        <PageHeader
          icon={<FolderSearch className="h-5 w-5" />}
          title="Intelligent Document Search"
          description="Search every document with natural language — and get AI summaries instantly."
          actions={<button className="inline-flex items-center gap-1 px-3 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-semibold shadow-glow"><Upload className="h-4 w-4" /> Upload</button>}
        />

        <div className="relative mb-6">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Find the annual leave policy, supplier contracts, onboarding…"
            className="w-full pl-12 pr-4 py-4 rounded-2xl border border-border bg-card text-base shadow-card outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-2">
            {filtered.map((d) => (
              <button key={d.name} onClick={() => setSelected(d)} className={cn("w-full text-left grid grid-cols-[auto_minmax(0,1fr)_auto] gap-3 items-center p-4 rounded-xl border bg-card shadow-soft transition", selected?.name === d.name ? "border-primary shadow-glow" : "border-border hover:border-primary/40")}>
                <div className="h-11 w-11 rounded-lg bg-accent text-accent-foreground grid place-items-center shrink-0"><FileText className="h-5 w-5" /></div>
                <div className="min-w-0">
                  <div className="font-semibold truncate">{d.name}</div>
                  <div className="text-xs text-muted-foreground truncate">{d.dept} · Updated {d.updated} · {d.size}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-muted text-muted-foreground">{d.type}</span>
                  <Star className="h-4 w-4 text-muted-foreground hover:text-warning cursor-pointer" />
                </div>
              </button>
            ))}
            {filtered.length === 0 && <div className="text-center text-sm text-muted-foreground py-12">No documents found.</div>}
          </div>

          <div>
            {selected ? (
              <div className="rounded-xl border border-border bg-card p-5 shadow-card sticky top-20">
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">AI Summary</div>
                <h3 className="font-bold mb-3">{selected.name}</h3>
                <div className="text-sm space-y-3">
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">EXECUTIVE SUMMARY</div>
                    <p className="text-sm leading-relaxed">Outlines policies, procedures, and entitlements relevant to {selected.dept.toLowerCase()}. Last reviewed {selected.updated}.</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">KEY POINTS</div>
                    <ul className="list-disc pl-5 space-y-1">
                      <li>Eligibility, scope, and authorization details</li>
                      <li>Step-by-step submission process</li>
                      <li>Manager approval workflow and SLAs</li>
                    </ul>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">IMPORTANT DEADLINES</div>
                    <p>Annual review required by March 31, 2026.</p>
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-muted-foreground">RECOMMENDED ACTIONS</div>
                    <p>Share with all new hires during onboarding. Acknowledge receipt via HR portal.</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-border bg-muted/20 p-10 text-center">
                <FileText className="h-8 w-8 mx-auto text-muted-foreground mb-3" />
                <p className="text-sm text-muted-foreground">Select a document to see its AI summary</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
