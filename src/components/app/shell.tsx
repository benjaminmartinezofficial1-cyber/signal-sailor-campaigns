import { useState, type ReactNode } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  BarChart3, Bell, ChevronsUpDown, HelpCircle, Inbox, LayoutGrid, Mail, Menu, PanelLeftClose, PanelLeftOpen,
  Plug, Plus, Search, Send, Settings, Sparkles, Users, CalendarDays, Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { useNavigate } from "@tanstack/react-router";
import { cn } from "@/lib/utils";
import { CreateCampaignProvider, useCreateCampaign } from "./create-campaign";
import { Avatar } from "./primitives";
import { campaigns, leads } from "@/lib/demo-data";
import { useEffect } from "react";

const main = [
  { to: "/", label: "Overview", icon: LayoutGrid },
  { to: "/campaigns", label: "Campaigns", icon: Send },
  { to: "/leads", label: "Leads", icon: Users },
  { to: "/inbox", label: "Inbox", icon: Inbox, badge: "3" },
  { to: "/ai-studio", label: "AI Studio", icon: Sparkles, ai: true },
  { to: "/analytics", label: "Analytics", icon: BarChart3 },
  { to: "/email-accounts", label: "Email Accounts", icon: Mail },
  { to: "/integrations", label: "Integrations", icon: Plug },
] as const;
const lower = [
  { to: "/settings", label: "Settings", icon: Settings },
  { to: "/help", label: "Help", icon: HelpCircle },
] as const;
const all = [...main, ...lower];

function Wordmark({ collapsed }: { collapsed?: boolean | undefined }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden><circle cx="12" cy="12" r="7" fill="none" stroke="currentColor" strokeWidth="2.5" /><path d="M12 5 L19 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" /></svg>
      </span>
      {!collapsed && <span className="text-[15px] font-semibold tracking-tight text-sidebar-accent-foreground">Outbound<span className="text-sidebar-primary">OS</span></span>}
    </div>
  );
}

function NavList({ collapsed, onNavigate }: { collapsed?: boolean | undefined; onNavigate?: (() => void) | undefined }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const isActive = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));
  const item = (n: (typeof all)[number]) => (
    <Link
      key={n.to}
      to={n.to}
      onClick={onNavigate}
      title={collapsed ? n.label : undefined}
      className={cn(
        "group relative flex h-9 items-center gap-3 rounded-lg px-2.5 text-[13px] font-medium transition-colors outline-hidden focus-visible:ring-2 focus-visible:ring-sidebar-ring",
        isActive(n.to) ? "bg-sidebar-accent text-sidebar-accent-foreground" : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground",
        collapsed && "justify-center px-0",
      )}
    >
      {isActive(n.to) && <span className="absolute left-0 top-2 bottom-2 w-0.5 rounded-full bg-sidebar-primary" />}
      <n.icon className={cn("size-4 shrink-0", "ai" in n && "text-cobalt-soft")} />
      {!collapsed && <span className="flex-1 truncate">{n.label}</span>}
      {!collapsed && "badge" in n && <span className="rounded-full bg-sidebar-primary px-1.5 text-[10px] font-semibold text-sidebar-primary-foreground">{n.badge}</span>}
      {!collapsed && "ai" in n && <span className="rounded bg-cobalt px-1 text-[9px] font-semibold uppercase tracking-wide text-cobalt-foreground">AI</span>}
    </Link>
  );
  return (
    <nav className="flex flex-1 flex-col" aria-label="Main">
      <div className="grid gap-0.5">{main.map(item)}</div>
      <div className="mt-auto grid gap-0.5 border-t border-sidebar-border pt-3">{lower.map(item)}</div>
    </nav>
  );
}

function WorkspaceSwitcher({ collapsed }: { collapsed?: boolean | undefined }) {
  const [ws, setWs] = useState("Northwind Revenue");
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className={cn("flex w-full items-center gap-2.5 rounded-lg border border-sidebar-border bg-sidebar-accent/40 p-2 text-left outline-hidden transition-colors hover:bg-sidebar-accent focus-visible:ring-2 focus-visible:ring-sidebar-ring", collapsed && "justify-center border-0 bg-transparent p-1")}>
        <span className="flex size-6 shrink-0 items-center justify-center rounded-md bg-cobalt text-[11px] font-bold text-cobalt-foreground">{ws[0]}</span>
        {!collapsed && <><span className="min-w-0 flex-1"><span className="block truncate text-xs font-semibold text-sidebar-accent-foreground">{ws}</span><span className="block text-[10px] text-sidebar-foreground">Growth plan · 4 seats</span></span><ChevronsUpDown className="size-3.5 text-sidebar-foreground" /></>}
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-56">
        <DropdownMenuLabel>Workspaces</DropdownMenuLabel>
        {["Northwind Revenue", "Northwind EMEA", "Personal sandbox"].map((w) => (
          <DropdownMenuItem key={w} onSelect={() => setWs(w)}>{w}{w === ws && <Check className="ml-auto size-4" />}</DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

function UserCard({ collapsed }: { collapsed?: boolean | undefined }) {
  return (
    <div className={cn("flex items-center gap-2.5 rounded-lg p-1.5", collapsed && "justify-center")}>
      <Avatar name="Maya Chen" className="bg-sidebar-primary text-sidebar-primary-foreground" />
      {!collapsed && <div className="min-w-0"><p className="truncate text-xs font-semibold text-sidebar-accent-foreground">Maya Chen</p><p className="truncate text-[11px] text-sidebar-foreground">maya@northwind.io</p></div>}
    </div>
  );
}

function SidebarBody({ collapsed, onNavigate }: { collapsed?: boolean | undefined; onNavigate?: (() => void) | undefined }) {
  return (
    <div className="flex h-full flex-col gap-4 bg-sidebar p-3">
      <div className={cn("flex h-10 items-center px-1", collapsed && "justify-center")}><Wordmark collapsed={collapsed} /></div>
      <WorkspaceSwitcher collapsed={collapsed} />
      <NavList collapsed={collapsed} onNavigate={onNavigate} />
      <div className="border-t border-sidebar-border pt-3"><UserCard collapsed={collapsed} /></div>
    </div>
  );
}

function GlobalSearch() {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    const h = (e: KeyboardEvent) => { if (e.key === "k" && (e.metaKey || e.ctrlKey)) { e.preventDefault(); setOpen((o) => !o); } };
    window.addEventListener("keydown", h);
    return () => window.removeEventListener("keydown", h);
  }, []);
  const go = (to: string) => { setOpen(false); void navigate({ to }); };
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="hidden h-9 w-64 items-center gap-2 rounded-lg border bg-card px-3 text-sm text-muted-foreground shadow-xs transition-colors hover:border-foreground/20 md:flex lg:w-72">
        <Search className="size-4" /><span className="flex-1 text-left">Search campaigns, leads…</span>
        <kbd className="rounded border bg-muted px-1.5 font-mono text-[10px]">⌘K</kbd>
      </button>
      <Button variant="ghost" size="icon" className="md:hidden" aria-label="Search" onClick={() => setOpen(true)}><Search /></Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="Search campaigns, leads, pages…" />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Pages">{all.map((p) => <CommandItem key={p.to} onSelect={() => go(p.to)}><p.icon />{p.label}</CommandItem>)}</CommandGroup>
          <CommandGroup heading="Campaigns">{campaigns.map((c) => <CommandItem key={c.id} onSelect={() => go("/campaigns")}><Send />{c.name}</CommandItem>)}</CommandGroup>
          <CommandGroup heading="Leads">{leads.map((l) => <CommandItem key={l.id} onSelect={() => go("/leads")}><Users />{l.name} · {l.company}</CommandItem>)}</CommandGroup>
        </CommandList>
      </CommandDialog>
    </>
  );
}

const ranges = ["Last 7 days", "Last 30 days", "Last 90 days", "Quarter to date"];
function Header({ onMenu }: { onMenu: () => void }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current = all.find((n) => (n.to === "/" ? path === "/" : path.startsWith(n.to)));
  const [range, setRange] = useState("Last 30 days");
  const { open } = useCreateCampaign();
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/85 px-4 backdrop-blur-md sm:px-6">
      <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation" onClick={onMenu}><Menu /></Button>
      <div className="min-w-0 flex-1">
        <p className="hidden text-[11px] text-muted-foreground sm:block">Northwind Revenue <span className="mx-1">/</span></p>
        <p className="truncate text-sm font-semibold">{current?.label ?? "OutboundOS"}</p>
      </div>
      <GlobalSearch />
      <DropdownMenu>
        <DropdownMenuTrigger asChild><Button variant="outline" size="sm" className="hidden h-9 xl:inline-flex"><CalendarDays />{range}</Button></DropdownMenuTrigger>
        <DropdownMenuContent align="end">{ranges.map((r) => <DropdownMenuItem key={r} onSelect={() => setRange(r)}>{r}{r === range && <Check className="ml-auto size-4" />}</DropdownMenuItem>)}</DropdownMenuContent>
      </DropdownMenu>
      <Popover>
        <PopoverTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Notifications" className="relative"><Bell /><span className="absolute right-2 top-2 size-2 rounded-full bg-lime ring-2 ring-background" /></Button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-80 p-0">
          <p className="border-b px-4 py-3 text-sm font-semibold">Notifications</p>
          {[["Elena Vasquez replied", "Interested — wants a Thursday demo", "12m"], ["Warmup paused", "partners@northwind.io needs attention", "2h"], ["Campaign milestone", "PLG Growth Heads passed 40 meetings", "5h"]].map(([t, d, time]) => (
            <div key={t} className="flex gap-3 border-b px-4 py-3 last:border-0"><span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-cobalt" /><div className="min-w-0 flex-1"><p className="text-sm font-medium">{t}</p><p className="text-xs text-muted-foreground">{d}</p></div><span className="text-[11px] text-muted-foreground">{time}</span></div>
          ))}
        </PopoverContent>
      </Popover>
      <Button variant="lime" onClick={open} className="h-9"><Plus /><span className="hidden sm:inline">Create campaign</span></Button>
    </header>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  return (
    <CreateCampaignProvider>
      <div className="flex min-h-screen w-full">
        <aside className={cn("sticky top-0 hidden h-screen shrink-0 transition-[width] duration-200 lg:block", collapsed ? "w-[68px]" : "w-60")}>
          <SidebarBody collapsed={collapsed} />
          <button type="button" onClick={() => setCollapsed(!collapsed)} aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"} className="absolute -right-3 top-5 z-40 flex size-6 items-center justify-center rounded-full border bg-card text-muted-foreground shadow-soft transition-colors hover:text-foreground">
            {collapsed ? <PanelLeftOpen className="size-3.5" /> : <PanelLeftClose className="size-3.5" />}
          </button>
        </aside>
        <Sheet open={mobile} onOpenChange={setMobile}>
          <SheetContent side="left" className="w-64 border-0 p-0">
            <SheetTitle className="sr-only">Navigation</SheetTitle>
            <SidebarBody onNavigate={() => setMobile(false)} />
          </SheetContent>
        </Sheet>
        <div className="flex min-w-0 flex-1 flex-col">
          <Header onMenu={() => setMobile(true)} />
          <main className="mx-auto w-full max-w-[1440px] flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </CreateCampaignProvider>
  );
}
