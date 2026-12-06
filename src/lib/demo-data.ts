// All data here is fictional demo content for the OutboundOS UI.
export type CampaignStatus = "active" | "paused" | "draft" | "completed" | "scheduled";

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  audience: number;
  sent: number;
  openRate: number;
  replyRate: number;
  meetings: number;
  progress: number;
  lastActivity: string;
  owner: string;
  list: string;
  sender: string;
}

export const campaigns: Campaign[] = [
  { id: "c1", name: "Q4 RevOps Leaders — Series B", status: "active", audience: 1840, sent: 5210, openRate: 68.2, replyRate: 11.4, meetings: 38, progress: 72, lastActivity: "4 min ago", owner: "Maya Chen", list: "RevOps · Series B", sender: "maya@northwind.io" },
  { id: "c2", name: "Fintech CFO Outreach", status: "active", audience: 1260, sent: 3480, openRate: 61.7, replyRate: 9.2, meetings: 27, progress: 58, lastActivity: "18 min ago", owner: "Jonah Reyes", list: "Fintech Finance Leaders", sender: "jonah@northwind.io" },
  { id: "c3", name: "Agency Partnerships EU", status: "paused", audience: 920, sent: 2140, openRate: 54.3, replyRate: 6.1, meetings: 9, progress: 44, lastActivity: "2 h ago", owner: "Maya Chen", list: "EU Agencies 50-200", sender: "partners@northwind.io" },
  { id: "c4", name: "Product-led Growth Heads", status: "active", audience: 2310, sent: 6820, openRate: 64.9, replyRate: 8.8, meetings: 41, progress: 81, lastActivity: "32 min ago", owner: "Priya Natarajan", list: "PLG Growth Leaders", sender: "priya@northwind.io" },
  { id: "c5", name: "Healthcare IT Security Directors", status: "scheduled", audience: 740, sent: 0, openRate: 0, replyRate: 0, meetings: 0, progress: 0, lastActivity: "Starts Mon 9:00", owner: "Jonah Reyes", list: "HealthTech Security", sender: "jonah@northwind.io" },
  { id: "c6", name: "Re-engage Closed-Lost 2025", status: "completed", audience: 1480, sent: 4410, openRate: 59.1, replyRate: 7.4, meetings: 22, progress: 100, lastActivity: "3 days ago", owner: "Priya Natarajan", list: "Closed-Lost FY25", sender: "priya@northwind.io" },
  { id: "c7", name: "Founder-to-Founder Seed Stage", status: "draft", audience: 410, sent: 0, openRate: 0, replyRate: 0, meetings: 0, progress: 0, lastActivity: "Edited yesterday", owner: "Maya Chen", list: "Seed Founders NA", sender: "maya@northwind.io" },
  { id: "c8", name: "Logistics Ops VP Sequence", status: "active", audience: 1120, sent: 2800, openRate: 57.8, replyRate: 7.9, meetings: 9, progress: 39, lastActivity: "1 h ago", owner: "Dev Okafor", list: "Logistics Operators", sender: "dev@northwind.io" },
];

export type Verification = "verified" | "risky" | "invalid" | "pending";
export interface Lead {
  id: string;
  name: string;
  role: string;
  company: string;
  email: string;
  source: "Apollo" | "HubSpot" | "CSV" | "LinkedIn" | "Manual";
  verification: Verification;
  owner: string;
  engagement: number;
  list: string;
  location: string;
  industry: string;
  employees: string;
  lastTouch: string;
}

export const leads: Lead[] = [
  { id: "l1", name: "Elena Vasquez", role: "VP Revenue Operations", company: "Lumen Analytics", email: "elena.v@lumenanalytics.com", source: "Apollo", verification: "verified", owner: "Maya Chen", engagement: 92, list: "RevOps · Series B", location: "Austin, TX", industry: "B2B SaaS", employees: "180", lastTouch: "Replied 12m ago" },
  { id: "l2", name: "Marcus Lindqvist", role: "CFO", company: "Brightledger", email: "marcus@brightledger.co", source: "HubSpot", verification: "verified", owner: "Jonah Reyes", engagement: 78, list: "Fintech Finance Leaders", location: "Stockholm, SE", industry: "Fintech", employees: "240", lastTouch: "Opened 3x today" },
  { id: "l3", name: "Aisha Rahman", role: "Head of Growth", company: "Tidepool", email: "aisha@tidepool.app", source: "LinkedIn", verification: "verified", owner: "Priya Natarajan", engagement: 85, list: "PLG Growth Leaders", location: "London, UK", industry: "Productivity", employees: "95", lastTouch: "Clicked link 1h ago" },
  { id: "l4", name: "Daniel Okoye", role: "Director of Sales Ops", company: "Fernway Logistics", email: "d.okoye@fernway.com", source: "CSV", verification: "risky", owner: "Dev Okafor", engagement: 41, list: "Logistics Operators", location: "Chicago, IL", industry: "Logistics", employees: "1,200", lastTouch: "Sent follow-up 1" },
  { id: "l5", name: "Sofia Moretti", role: "Partnerships Lead", company: "Studio Arco", email: "sofia@studioarco.it", source: "Apollo", verification: "verified", owner: "Maya Chen", engagement: 63, list: "EU Agencies 50-200", location: "Milan, IT", industry: "Agency", employees: "70", lastTouch: "Opened yesterday" },
  { id: "l6", name: "Kenji Watanabe", role: "CISO", company: "Meridian Health", email: "kwatanabe@meridianhealth.org", source: "HubSpot", verification: "pending", owner: "Jonah Reyes", engagement: 12, list: "HealthTech Security", location: "Seattle, WA", industry: "Healthcare", employees: "3,400", lastTouch: "Queued" },
  { id: "l7", name: "Grace Whitfield", role: "COO", company: "Parcelly", email: "grace@parcelly.io", source: "Manual", verification: "verified", owner: "Dev Okafor", engagement: 71, list: "Logistics Operators", location: "Denver, CO", industry: "Logistics", employees: "310", lastTouch: "Meeting booked" },
  { id: "l8", name: "Tomás Herrera", role: "VP Finance", company: "Quantra Pay", email: "tomas.h@quantrapay.com", source: "Apollo", verification: "invalid", owner: "Jonah Reyes", engagement: 0, list: "Fintech Finance Leaders", location: "Madrid, ES", industry: "Fintech", employees: "150", lastTouch: "Bounced" },
  { id: "l9", name: "Hannah Brooks", role: "RevOps Manager", company: "Cobalt Cloud", email: "hannah@cobaltcloud.dev", source: "LinkedIn", verification: "verified", owner: "Maya Chen", engagement: 88, list: "RevOps · Series B", location: "Toronto, CA", industry: "DevTools", employees: "220", lastTouch: "Interested" },
  { id: "l10", name: "Rajiv Mehta", role: "Founder & CEO", company: "Kitebase", email: "rajiv@kitebase.ai", source: "CSV", verification: "verified", owner: "Priya Natarajan", engagement: 55, list: "Seed Founders NA", location: "San Francisco, CA", industry: "AI Infra", employees: "18", lastTouch: "Opened 2d ago" },
  { id: "l11", name: "Claire Dubois", role: "Head of Demand Gen", company: "Orbitly", email: "claire@orbitly.fr", source: "Apollo", verification: "risky", owner: "Priya Natarajan", engagement: 34, list: "PLG Growth Leaders", location: "Paris, FR", industry: "Martech", employees: "130", lastTouch: "Sent email 1" },
  { id: "l12", name: "Samuel Adeyemi", role: "VP Sales", company: "Harbor & Pine", email: "sam@harborpine.com", source: "HubSpot", verification: "verified", owner: "Dev Okafor", engagement: 67, list: "Closed-Lost FY25", location: "Atlanta, GA", industry: "Proptech", employees: "260", lastTouch: "Follow-up due" },
];

export const leadLists = [
  { name: "RevOps · Series B", count: 1840 },
  { name: "Fintech Finance Leaders", count: 1260 },
  { name: "PLG Growth Leaders", count: 2310 },
  { name: "EU Agencies 50-200", count: 920 },
  { name: "Logistics Operators", count: 1120 },
  { name: "HealthTech Security", count: 740 },
  { name: "Closed-Lost FY25", count: 1480 },
  { name: "Seed Founders NA", count: 410 },
];

export const savedSegments = [
  { name: "Hot — opened 3+ times", count: 214 },
  { name: "Verified · No reply yet", count: 1388 },
  { name: "Champions changed jobs", count: 57 },
];

export type Intent = "interested" | "follow-up" | "not-interested";
export interface Message { from: "them" | "us"; author: string; time: string; body: string }
export interface Conversation {
  id: string;
  leadId: string;
  name: string;
  company: string;
  role: string;
  subject: string;
  snippet: string;
  time: string;
  unread: boolean;
  intent: Intent;
  campaign: string;
  messages: Message[];
}

export const conversations: Conversation[] = [
  {
    id: "t1", leadId: "l1", name: "Elena Vasquez", company: "Lumen Analytics", role: "VP Revenue Operations",
    subject: "Re: Cutting forecast prep from days to hours", snippet: "This is timely — we're rebuilding our forecast process for Q1. Could you do Thursday?", time: "12m", unread: true, intent: "interested", campaign: "Q4 RevOps Leaders — Series B",
    messages: [
      { from: "us", author: "Maya Chen", time: "Tue 9:04 AM", body: "Hi Elena,\n\nSaw Lumen just closed its Series B — congrats. Teams at that stage usually find forecast prep eats 2–3 days of RevOps time every month.\n\nNorthwind connects your CRM and billing data so the forecast builds itself. Cobalt Cloud cut their prep time by 80%.\n\nWorth a 20-minute look next week?\n\nMaya" },
      { from: "us", author: "Maya Chen", time: "Fri 10:12 AM", body: "Hi Elena — quick nudge on this. Happy to send a 2-minute walkthrough video instead if that's easier.\n\nMaya" },
      { from: "them", author: "Elena Vasquez", time: "Today 10:23 AM", body: "Hi Maya,\n\nThis is timely — we're rebuilding our forecast process for Q1 and the spreadsheet approach is breaking. Could you do Thursday afternoon? I'd like to bring our Salesforce admin.\n\nElena" },
    ],
  },
  {
    id: "t2", leadId: "l2", name: "Marcus Lindqvist", company: "Brightledger", role: "CFO",
    subject: "Re: Month-end close at Brightledger", snippet: "Interesting, but we're mid-audit. Can you circle back in January?", time: "1h", unread: true, intent: "follow-up", campaign: "Fintech CFO Outreach",
    messages: [
      { from: "us", author: "Jonah Reyes", time: "Mon 8:40 AM", body: "Hi Marcus,\n\nFinance teams at Brightledger's size often spend the first week of every month reconciling revenue by hand. We help CFOs close in 3 days instead of 8.\n\nOpen to comparing notes?\n\nJonah" },
      { from: "them", author: "Marcus Lindqvist", time: "Today 9:35 AM", body: "Jonah — interesting, but we're mid-audit right now. Can you circle back in January?\n\nMarcus" },
    ],
  },
  {
    id: "t3", leadId: "l9", name: "Hannah Brooks", company: "Cobalt Cloud", role: "RevOps Manager",
    subject: "Re: Pipeline hygiene without the nagging", snippet: "Yes please send pricing for 25 seats, and does it work with HubSpot?", time: "3h", unread: false, intent: "interested", campaign: "Q4 RevOps Leaders — Series B",
    messages: [
      { from: "us", author: "Maya Chen", time: "Wed 11:02 AM", body: "Hi Hannah,\n\nMost RevOps managers I talk to spend Fridays chasing reps to update stages. Northwind flags stale deals automatically and nudges owners in Slack.\n\nWant me to send a quick overview?\n\nMaya" },
      { from: "them", author: "Hannah Brooks", time: "Today 7:48 AM", body: "Yes please — send pricing for 25 seats. Also, does it work with HubSpot or only Salesforce?\n\nHannah" },
    ],
  },
  {
    id: "t4", leadId: "l8", name: "Tomás Herrera", company: "Quantra Pay", role: "VP Finance",
    subject: "Re: Revenue recognition automation", snippet: "Not a priority for us this year, please remove me from the list.", time: "5h", unread: false, intent: "not-interested", campaign: "Fintech CFO Outreach",
    messages: [
      { from: "us", author: "Jonah Reyes", time: "Mon 8:41 AM", body: "Hi Tomás,\n\nNoticed Quantra is expanding into Portugal — multi-entity rev rec usually gets painful right around then. Worth a chat?\n\nJonah" },
      { from: "them", author: "Tomás Herrera", time: "Today 5:10 AM", body: "Not a priority for us this year, please remove me from the list.\n\nT." },
    ],
  },
  {
    id: "t5", leadId: "l3", name: "Aisha Rahman", company: "Tidepool", role: "Head of Growth",
    subject: "Re: Activation benchmarks for PLG teams", snippet: "Would love the benchmark report. Who else in productivity is using you?", time: "Yesterday", unread: true, intent: "interested", campaign: "Product-led Growth Heads",
    messages: [
      { from: "us", author: "Priya Natarajan", time: "Mon 2:15 PM", body: "Hi Aisha,\n\nWe just published activation benchmarks across 140 PLG companies — Tidepool's category had the widest spread between top and median.\n\nWant a copy?\n\nPriya" },
      { from: "them", author: "Aisha Rahman", time: "Yesterday 4:02 PM", body: "Would love the benchmark report. Who else in productivity is using you?\n\nAisha" },
    ],
  },
  {
    id: "t6", leadId: "l12", name: "Samuel Adeyemi", company: "Harbor & Pine", role: "VP Sales",
    subject: "Re: Picking things back up", snippet: "We went with another vendor but contract's up in March. Ping me in Feb.", time: "2d", unread: false, intent: "follow-up", campaign: "Re-engage Closed-Lost 2025",
    messages: [
      { from: "us", author: "Priya Natarajan", time: "Thu 10:00 AM", body: "Hi Samuel,\n\nWe spoke last spring about pipeline visibility. A lot has shipped since — including the HubSpot sync you asked about. Worth reconnecting?\n\nPriya" },
      { from: "them", author: "Samuel Adeyemi", time: "Fri 3:30 PM", body: "We went with another vendor but our contract's up in March. Ping me in February.\n\nSam" },
    ],
  },
];

export const emailAccounts = [
  { id: "a1", email: "maya@northwind.io", name: "Maya Chen", provider: "Google Workspace", warmup: "active", dailyLimit: 60, sentToday: 42, health: 98, status: "connected" },
  { id: "a2", email: "jonah@northwind.io", name: "Jonah Reyes", provider: "Google Workspace", warmup: "active", dailyLimit: 50, sentToday: 47, health: 94, status: "connected" },
  { id: "a3", email: "priya@northwind.io", name: "Priya Natarajan", provider: "Microsoft 365", warmup: "active", dailyLimit: 60, sentToday: 31, health: 96, status: "connected" },
  { id: "a4", email: "partners@northwind.io", name: "Northwind Partners", provider: "SMTP", warmup: "paused", dailyLimit: 40, sentToday: 0, health: 81, status: "attention" },
  { id: "a5", email: "dev@northwind.io", name: "Dev Okafor", provider: "Microsoft 365", warmup: "ramping", dailyLimit: 25, sentToday: 18, health: 89, status: "connected" },
] as const;

function seeded(n: number) {
  const x = Math.sin(n * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

export function performanceSeries(days: number) {
  const out: { date: string; sent: number; opened: number; replied: number }[] = [];
  const end = new Date(2026, 11, 6);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    const base = 620 + Math.sin(i / 4) * 140 + seeded(i) * 160 + (days - i) * 2;
    const sent = Math.round(base);
    const opened = Math.round(sent * (0.58 + seeded(i + 3) * 0.08));
    const replied = Math.round(sent * (0.07 + seeded(i + 7) * 0.03));
    out.push({ date: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }), sent, opened, replied });
  }
  return out;
}

export const activityFeed = [
  { who: "Elena Vasquez", what: "replied — interested in a Thursday demo", where: "Q4 RevOps Leaders", time: "12m", kind: "reply" },
  { who: "Grace Whitfield", what: "booked a meeting for Dec 9, 2:00 PM", where: "Logistics Ops VP", time: "41m", kind: "meeting" },
  { who: "Aisha Rahman", what: "opened Email 2 three times", where: "Product-led Growth Heads", time: "1h", kind: "open" },
  { who: "Tomás Herrera", what: "unsubscribed", where: "Fintech CFO Outreach", time: "5h", kind: "unsub" },
  { who: "Maya Chen", what: "launched follow-up step 2 to 412 leads", where: "Q4 RevOps Leaders", time: "6h", kind: "launch" },
] as const;

export const team = [
  { name: "Maya Chen", email: "maya@northwind.io", role: "Admin" },
  { name: "Jonah Reyes", email: "jonah@northwind.io", role: "Member" },
  { name: "Priya Natarajan", email: "priya@northwind.io", role: "Member" },
  { name: "Dev Okafor", email: "dev@northwind.io", role: "Viewer" },
];

export function initials(name: string) {
  return name.split(" ").map((p) => p[0] ?? "").slice(0, 2).join("");
}
