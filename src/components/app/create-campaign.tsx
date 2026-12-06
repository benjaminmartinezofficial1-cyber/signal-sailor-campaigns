import { createContext, useContext, useState, type ReactNode } from "react";
import { Check, ChevronLeft, ChevronRight, Clock, Mail, Rocket, Users } from "lucide-react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { emailAccounts, leadLists } from "@/lib/demo-data";

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
export const useCreateCampaign = () => useContext(Ctx);

const steps = ["Basics", "Lead list", "Sequence", "Schedule", "Review"];
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CreateCampaignProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [name, setName] = useState("Q1 Platform Engineering Leaders");
  const [goal, setGoal] = useState("meetings");
  const [sender, setSender] = useState<string>(emailAccounts[0].email);
  const [list, setList] = useState(leadLists[0]?.name ?? "");
  const [seq, setSeq] = useState([
    { label: "Email 1", wait: 0, subject: "{{company}}'s forecast prep", body: "Hi {{first_name}}, teams at {{company}}'s stage usually lose 2–3 days a month to forecast prep. Worth a 20-minute look?" },
    { label: "Follow-up 1", wait: 3, subject: "Re: {{company}}'s forecast prep", body: "Quick nudge — happy to send a 2-minute walkthrough instead." },
    { label: "Follow-up 2", wait: 5, subject: "Closing the loop", body: "Should I close this out, or is there someone better to talk to about RevOps tooling?" },
  ]);
  const [activeDays, setActiveDays] = useState(["Mon", "Tue", "Wed", "Thu"]);
  const [tracking, setTracking] = useState(true);

  const open = () => { setStep(0); setOpen(true); };
  const audience = leadLists.find((l) => l.name === list)?.count ?? 0;

  const launch = () => {
    setOpen(false);
    toast.success(`"${name}" saved as a demo campaign`, { description: "Demo only — no emails are sent from this preview." });
  };

  return (
    <Ctx.Provider value={{ open }}>
      {children}
      <Dialog open={isOpen} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] max-w-2xl overflow-y-auto p-0">
          <div className="border-b px-6 pt-6 pb-4">
            <DialogHeader>
              <DialogTitle>Create campaign</DialogTitle>
              <DialogDescription>Step {step + 1} of {steps.length} · {steps[step]}</DialogDescription>
            </DialogHeader>
            <ol className="mt-4 grid grid-cols-5 gap-2">
              {steps.map((s, i) => (
                <li key={s}>
                  <button type="button" onClick={() => setStep(i)} className="group w-full text-left">
                    <span className={cn("block h-1 rounded-full transition-colors", i <= step ? "bg-primary" : "bg-muted")} />
                    <span className={cn("mt-1.5 hidden text-[11px] font-medium sm:block", i === step ? "text-foreground" : "text-muted-foreground group-hover:text-foreground")}>{s}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>

          <div className="min-h-[320px] px-6 py-5">
            {step === 0 && (
              <div className="grid gap-4">
                <div className="grid gap-1.5"><Label htmlFor="cname">Campaign name</Label><Input id="cname" value={name} onChange={(e) => setName(e.target.value)} /></div>
                <div className="grid gap-1.5">
                  <Label>Primary goal</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {[["meetings", "Book meetings"], ["replies", "Start conversations"], ["trials", "Drive trials"]].map(([v, l]) => (
                      <button key={v} type="button" onClick={() => setGoal(v!)} className={cn("rounded-lg border p-3 text-left text-sm transition-all", goal === v ? "border-primary bg-secondary ring-1 ring-primary" : "hover:border-foreground/30")}>{l}</button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-1.5">
                  <Label>Sending account</Label>
                  <Select value={sender} onValueChange={setSender}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>{emailAccounts.map((a) => <SelectItem key={a.id} value={a.email}>{a.email}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
              </div>
            )}
            {step === 1 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {leadLists.map((l) => (
                  <button key={l.name} type="button" onClick={() => setList(l.name)} className={cn("flex items-center justify-between rounded-lg border p-3 text-left transition-all", list === l.name ? "border-primary bg-secondary ring-1 ring-primary" : "hover:border-foreground/30")}>
                    <span className="flex min-w-0 items-center gap-2.5"><Users className="size-4 shrink-0 text-muted-foreground" /><span className="truncate text-sm font-medium">{l.name}</span></span>
                    <span className="text-xs text-muted-foreground tabular">{l.count.toLocaleString()}</span>
                  </button>
                ))}
              </div>
            )}
            {step === 2 && (
              <ol className="relative grid gap-4 border-l pl-5">
                {seq.map((s, i) => (
                  <li key={s.label} className="relative">
                    <span className="absolute -left-[27px] top-1 flex size-3.5 items-center justify-center rounded-full border-2 border-card bg-primary" />
                    <div className="mb-2 flex items-center justify-between"><p className="text-sm font-semibold">{s.label}</p><span className="text-xs text-muted-foreground">{i === 0 ? "Sends on launch" : `Wait ${s.wait} days`}</span></div>
                    <Input aria-label={`${s.label} subject`} value={s.subject} onChange={(e) => setSeq(seq.map((x, j) => j === i ? { ...x, subject: e.target.value } : x))} className="mb-2" />
                    <Textarea aria-label={`${s.label} body`} rows={2} value={s.body} onChange={(e) => setSeq(seq.map((x, j) => j === i ? { ...x, body: e.target.value } : x))} />
                  </li>
                ))}
              </ol>
            )}
            {step === 3 && (
              <div className="grid gap-5">
                <div><Label>Sending days</Label>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {days.map((d) => (
                      <button key={d} type="button" aria-pressed={activeDays.includes(d)} onClick={() => setActiveDays(activeDays.includes(d) ? activeDays.filter((x) => x !== d) : [...activeDays, d])} className={cn("h-9 w-12 rounded-md border text-sm font-medium transition-colors", activeDays.includes(d) ? "border-primary bg-primary text-primary-foreground" : "hover:bg-muted")}>{d}</button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="grid gap-1.5"><Label htmlFor="from">Window starts</Label><Input id="from" type="time" defaultValue="08:30" /></div>
                  <div className="grid gap-1.5"><Label htmlFor="to">Window ends</Label><Input id="to" type="time" defaultValue="16:30" /></div>
                </div>
                <div className="flex items-center justify-between rounded-lg border p-3"><div><p className="text-sm font-medium">Send in recipient's time zone</p><p className="text-xs text-muted-foreground">Adjusts each lead's window to their local time.</p></div><Switch defaultChecked aria-label="Recipient time zone" /></div>
                <div className="flex items-center justify-between rounded-lg border p-3"><div><p className="text-sm font-medium">Open tracking</p><p className="text-xs text-muted-foreground">Turn off for higher deliverability on cold domains.</p></div><Switch checked={tracking} onCheckedChange={setTracking} aria-label="Open tracking" /></div>
              </div>
            )}
            {step === 4 && (
              <div className="grid gap-3">
                {[
                  [Rocket, "Campaign", name],
                  [Users, "Audience", `${list} · ${audience.toLocaleString()} leads`],
                  [Mail, "Sequence", `${seq.length} steps over ${seq.reduce((a, s) => a + s.wait, 0)} days · from ${sender}`],
                  [Clock, "Schedule", `${activeDays.join(", ") || "No days selected"} · 08:30–16:30 recipient time`],
                ].map(([Icon, k, v]) => {
                  const I = Icon as typeof Rocket;
                  return (
                    <div key={k as string} className="flex items-start gap-3 rounded-lg border p-3">
                      <I className="mt-0.5 size-4 text-muted-foreground" />
                      <div className="min-w-0"><p className="text-xs text-muted-foreground">{k as string}</p><p className="text-sm font-medium">{v as string}</p></div>
                    </div>
                  );
                })}
                <p className="rounded-lg bg-cobalt-soft p-3 text-xs text-cobalt">Estimated ~{Math.round(audience * 0.087)} replies based on similar demo campaigns. This is a front-end demo — launching won't send real email.</p>
              </div>
            )}
          </div>

          <div className="flex items-center justify-between border-t bg-muted/40 px-6 py-4">
            <Button variant="ghost" onClick={() => (step === 0 ? setOpen(false) : setStep(step - 1))}>
              {step === 0 ? "Cancel" : <><ChevronLeft /> Back</>}
            </Button>
            {step < steps.length - 1 ? (
              <Button onClick={() => setStep(step + 1)}>Continue <ChevronRight /></Button>
            ) : (
              <Button variant="lime" onClick={launch}><Check /> Launch campaign</Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </Ctx.Provider>
  );
}
