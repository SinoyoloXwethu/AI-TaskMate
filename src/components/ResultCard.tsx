import { useState } from "react";
import { Copy, Download, RefreshCw, Edit3, Check } from "lucide-react";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { AINotice } from "./PageHeader";

export function ResultCard({ initialContent, onRegenerate }: { initialContent: string; onRegenerate?: () => string }) {
  const [content, setContent] = useState(initialContent);
  const [editing, setEditing] = useState(false);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    toast.success("Copied to clipboard");
    setTimeout(() => setCopied(false), 1500);
  };
  const download = () => {
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "ai-output.txt";
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Downloaded");
  };
  const regen = () => {
    if (onRegenerate) {
      setContent(onRegenerate());
      toast.success("Regenerated");
    }
  };

  return (
    <div className="rounded-xl border border-border bg-card shadow-card overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-4 py-2.5 bg-muted/40">
        <div className="flex items-center gap-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          <span className="h-2 w-2 rounded-full bg-success" /> AI Generated Output
        </div>
        <div className="flex items-center gap-1">
          <IconBtn onClick={() => setEditing((e) => !e)} active={editing}><Edit3 className="h-4 w-4" /></IconBtn>
          <IconBtn onClick={copy}>{copied ? <Check className="h-4 w-4 text-success" /> : <Copy className="h-4 w-4" />}</IconBtn>
          <IconBtn onClick={download}><Download className="h-4 w-4" /></IconBtn>
          {onRegenerate && <IconBtn onClick={regen}><RefreshCw className="h-4 w-4" /></IconBtn>}
        </div>
      </div>
      {editing ? (
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          className="w-full min-h-[300px] p-4 bg-transparent outline-none text-sm font-mono resize-y"
        />
      ) : (
        <pre className="p-4 text-sm whitespace-pre-wrap break-words font-sans leading-relaxed">{content}</pre>
      )}
      <div className="px-4 pb-4"><AINotice /></div>
    </div>
  );
}

function IconBtn({ children, onClick, active }: { children: React.ReactNode; onClick: () => void; active?: boolean }) {
  return (
    <button
      onClick={onClick}
      className={cn("p-1.5 rounded-md hover:bg-background transition", active && "bg-background text-primary")}
    >
      {children}
    </button>
  );
}
