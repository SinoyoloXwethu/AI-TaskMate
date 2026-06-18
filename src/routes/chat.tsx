import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, MessageCircle } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { suggestedPrompts } from "@/lib/mock-data";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/chat")({
  head: () => ({ meta: [{ title: "AI Chatbot — AI Task Mate" }] }),
  component: ChatPage,
});

type Msg = { id: number; role: "user" | "ai"; text: string; time: string };

const initial: Msg[] = [
  { id: 1, role: "ai", text: "Hi Amelia! I'm your AI workplace assistant. I can draft emails, summarize notes, plan your day, research topics, or just chat. What's on your mind?", time: now() },
];

function now() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function fakeReply(input: string): string {
  const t = input.toLowerCase();
  if (t.includes("email")) return "I'd be happy to draft that email. Tell me who it's for, the purpose, and the tone you want — formal, friendly, professional, or persuasive.";
  if (t.includes("summar")) return "Paste your notes and I'll pull out an executive summary, key decisions, action items, and deadlines.";
  if (t.includes("schedule") || t.includes("plan")) return "Share your tasks with due dates and priority levels and I'll build a prioritized daily and weekly schedule for you.";
  if (t.includes("research")) return "Give me a topic and your objectives, and I'll deliver an executive brief covering insights, trends, risks, and opportunities.";
  if (t.includes("prioritize")) return "List the tasks on your plate today and I'll rank them using urgency × importance and suggest the best order.";
  return "Got it. I can help you turn that into a clear plan, draft, or summary. Want me to start a structured workflow for it?";
}

function ChatPage() {
  const [messages, setMessages] = useState<Msg[]>(initial);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typing]);

  const send = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Msg = { id: Date.now(), role: "user", text, time: now() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setMessages((m) => [...m, { id: Date.now() + 1, role: "ai", text: fakeReply(text), time: now() }]);
      setTyping(false);
    }, 900);
  };

  return (
    <AppLayout>
      <div className="h-[calc(100vh-4rem)] flex flex-col" style={{ backgroundColor: "var(--pink-bg)" }}>
        <div className="px-4 sm:px-6 py-4 border-b border-border bg-card/60 backdrop-blur">
          <div className="max-w-3xl mx-auto flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl gradient-pink grid place-items-center text-white shrink-0">
              <MessageCircle className="h-5 w-5" />
            </div>
            <div className="min-w-0">
              <h1 className="font-bold truncate">AI Workplace Assistant</h1>
              <p className="text-xs text-muted-foreground">Online · Pink mode</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6">
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((m) => (
              <div key={m.id} className={cn("flex gap-3", m.role === "user" ? "justify-end" : "justify-start")}>
                {m.role === "ai" && (
                  <div className="h-8 w-8 rounded-full gradient-pink grid place-items-center text-white shrink-0">
                    <Sparkles className="h-4 w-4" />
                  </div>
                )}
                <div className={cn("max-w-[75%] rounded-2xl px-4 py-2.5 shadow-soft", m.role === "user"
                  ? "text-white rounded-br-sm" : "bg-card border border-border rounded-bl-sm")}
                  style={m.role === "user" ? { backgroundColor: "var(--pink)" } : undefined}>
                  <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</div>
                  <div className={cn("text-[10px] mt-1", m.role === "user" ? "text-white/75" : "text-muted-foreground")}>{m.time}</div>
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full gradient-pink grid place-items-center text-white">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3 shadow-soft">
                  <div className="flex gap-1">
                    {[0, 1, 2].map((i) => (
                      <span key={i} className="h-1.5 w-1.5 rounded-full animate-bounce" style={{ backgroundColor: "var(--pink)", animationDelay: `${i * 0.15}s` }} />
                    ))}
                  </div>
                </div>
              </div>
            )}
            <div ref={endRef} />
          </div>
        </div>

        <div className="px-4 sm:px-6 py-4 border-t border-border bg-card/60 backdrop-blur">
          <div className="max-w-3xl mx-auto">
            {messages.length <= 1 && (
              <div className="flex flex-wrap gap-2 mb-3">
                {suggestedPrompts.map((p) => (
                  <button key={p} onClick={() => send(p)} className="px-3 py-1.5 rounded-full text-xs font-medium border border-border bg-card hover:border-pink hover:text-pink transition"
                    style={{ ['--pink' as any]: "var(--pink)" }}>
                    {p}
                  </button>
                ))}
              </div>
            )}
            <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="grid grid-cols-[minmax(0,1fr)_auto] gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask anything…"
                className="w-full px-4 py-3 rounded-full border border-border bg-card text-sm outline-none focus:ring-2 transition"
                style={{ ['--tw-ring-color' as any]: "var(--pink-soft)" }}
              />
              <button type="submit" className="h-11 w-11 rounded-full grid place-items-center text-white shrink-0 hover:opacity-90 transition shadow-glow" style={{ backgroundColor: "var(--pink)" }}>
                <Send className="h-4 w-4" />
              </button>
            </form>
            <p className="mt-2 text-[11px] text-muted-foreground text-center">AI-generated content may contain inaccuracies. Review before sharing or making business decisions.</p>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
