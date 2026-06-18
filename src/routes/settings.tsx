import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Settings as SetIcon } from "lucide-react";
import { AppLayout } from "@/components/AppLayout";
import { PageHeader } from "@/components/PageHeader";
import { currentUser } from "@/lib/mock-data";
import { toast } from "sonner";

export const Route = createFileRoute("/settings")({
  head: () => ({ meta: [{ title: "Settings — AI Task Mate" }] }),
  component: SettingsPage,
});

function SettingsPage() {
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [role] = useState("Manager");

  return (
    <AppLayout>
      <div className="p-4 sm:p-6 lg:p-8 max-w-3xl mx-auto">
        <PageHeader icon={<SetIcon className="h-5 w-5" />} title="Settings" description="Manage your profile, notifications, and preferences." />

        <Section title="Profile">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-16 w-16 rounded-full gradient-primary text-primary-foreground grid place-items-center text-xl font-bold">{currentUser.initials}</div>
            <button className="text-sm font-medium text-primary hover:underline">Change photo</button>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            <Field label="Full name"><input value={name} onChange={(e) => setName(e.target.value)} className={inp} /></Field>
            <Field label="Email"><input value={email} onChange={(e) => setEmail(e.target.value)} className={inp} /></Field>
            <Field label="Role"><input value={role} disabled className={inp + " opacity-60"} /></Field>
            <Field label="Department"><input defaultValue={currentUser.department} className={inp} /></Field>
          </div>
        </Section>

        <Section title="Notifications">
          <Toggle label="Email notifications" checked={emailNotif} onChange={setEmailNotif} />
          <Toggle label="Push notifications" checked={pushNotif} onChange={setPushNotif} />
          <Toggle label="Weekly productivity digest" checked onChange={() => {}} />
        </Section>

        <Section title="Security">
          <button className="text-sm font-semibold text-primary hover:underline">Change password</button>
          <p className="text-xs text-muted-foreground mt-1">Last changed 23 days ago</p>
        </Section>

        <div className="mt-6">
          <button onClick={() => toast.success("Settings saved")} className="px-5 py-2.5 rounded-lg gradient-primary text-primary-foreground font-semibold shadow-glow">Save Changes</button>
        </div>
      </div>
    </AppLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-5 shadow-card mb-4">
      <h3 className="font-semibold mb-4">{title}</h3>
      {children}
    </div>
  );
}
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">{label}</label>{children}</div>;
}
function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (b: boolean) => void }) {
  return (
    <label className="flex items-center justify-between py-2.5 cursor-pointer">
      <span className="text-sm">{label}</span>
      <button type="button" onClick={() => onChange(!checked)} className={"relative h-6 w-11 rounded-full transition " + (checked ? "bg-primary" : "bg-muted")}>
        <span className={"absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform " + (checked ? "translate-x-5" : "translate-x-0.5")} />
      </button>
    </label>
  );
}
const inp = "w-full px-3 py-2 rounded-lg border border-input bg-background text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition";
