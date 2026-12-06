# Signal Sailor Campaigns

Build a premium, highly polished AI-powered Cold Email Marketing Platform UI/UX called "OutboundOS". This request is primarily for a complete front-end product experience and visual layout, not a production email-sending backend. Create a responsive SaaS application with realistic seeded demo data and working front-end interactions.

DESIGN DIRECTION
Create a distinctive, award-quality B2B SaaS interface: editorial clarity meets futuristic sales intelligence. Avoid generic admin-dashboard templates, excessive gradients, giant empty cards, and clutter. Use a deep midnight/ink sidebar (#101522), warm off-white/light canvas (#F7F8FA), crisp white surfaces, restrained electric-lime accent (#C7F36B) for primary actions and positive signals, and vivid cobalt/indigo for AI features. Use refined typography (Inter or Geist), excellent spacing, subtle borders, nuanced shadows, small status pills, clean data visualization, thoughtful micro-interactions, and consistent iconography. The visual should feel expensive, modern, confident, and eye-catching without sacrificing readability. Include a polished dark sidebar and a light workspace. Make charts, tables, buttons, hover states, tabs, filters, and dialogs feel production-ready. Desktop-first but fully responsive.

APP SHELL
- Fixed/collapsible left sidebar with OutboundOS wordmark and nav: Overview, Campaigns, Leads, Inbox, AI Studio, Analytics, Email Accounts, Integrations. Add a lower section for Settings and Help.
- Sidebar includes a compact workspace switcher and a user profile at bottom.
- Top header with breadcrumb/page title, global search (keyboard shortcut hint), date range selector, notifications, and a prominent "Create campaign" CTA.
- Main content uses a clear grid, sensible max widths, and consistent 8px spacing rhythm.

OVERVIEW DASHBOARD
- Greeting and concise performance summary.
- Four KPI cards: Emails sent (24,860), Open rate (62.4%), Reply rate (8.7%), Meetings booked (146), with comparison vs previous period and tiny sparklines.
- A large "Campaign performance" chart with sent/opened/replied series and 7D/30D/90D controls.
- A "Pipeline activity" / funnel visualization showing Leads contacted → Opened → Replied → Interested → Meetings.
- "Campaigns in motion" table/list with campaign name, status, contacts, open rate, reply rate, progress, and quick actions.
- "Recent activity" feed and "AI recommendations" panel with useful, believable recommendations.
- Make the dashboard visually balanced and not overcrowded.

CAMPAIGNS
- Campaign list with search, status filters, sort, table/list toggle, campaign status, audience size, sent, open/reply rates, last activity.
- Campaign cards/rows should have clear visual hierarchy and contextual actions.
- "Create campaign" launches a multi-step modal/wizard: campaign basics, choose lead list, sequence setup, sending schedule, review. Use realistic sample values and allow navigation between steps.
- Campaign detail view or expandable detail with sequence timeline (Email 1, Follow-up 1, Follow-up 2), metrics, and recent activity.
- Provide empty states and clear status labels.

LEADS
- A polished lead management table with selectable rows, bulk actions, search, filters, source tags, company, role, email, verification status, owner, and engagement.
- Include sample leads with realistic fictional names and companies.
- Add lead detail side panel with profile, company, activity timeline, notes, and AI personalization insight.
- Include an "Import leads" dialog supporting CSV dropzone UI (front-end only), and an "Add lead" dialog.
- Include list/folder management and saved segments.

INBOX
- Three-column inbox experience: conversation list, message thread, contact/context panel.
- Filters for All, Interested, Follow-up, Not interested.
- Thread view with clean email bubbles, timestamps, reply composer, snippets, and contact/campaign context.
- AI actions: "Draft reply", "Summarize thread", "Detect intent" as interactive demo actions with realistic sample output.
- Clear unread and sentiment/intent indicators.

AI STUDIO
- Visually compelling AI workspace with a focused compose area.
- Tabs or tools for Email sequence writer, Personalization, Subject line lab, Reply assistant.
- User can enter product/service description, target persona, value proposition, tone, and CTA.
- Generate button should produce a realistic sample 3-step cold email sequence using deterministic local demo behavior (no real API required).
- Include tone presets (Professional, Friendly, Direct, Consultative), output preview, editable text areas, regenerate/copy controls, and AI quality/personalization score indicators.
- Add a "Why this works" insight panel.

ANALYTICS
- Performance overview with KPI cards, time-series chart, campaign comparison, deliverability breakdown, reply sentiment, and best-performing subject lines.
- Use clear labels and realistic demo metrics; ensure charts are legible and responsive.

EMAIL ACCOUNTS
- Email account management cards/table showing sender identity, provider, warmup status, daily limit, sent today, health score, and connection status.
- Add a connect-account modal with provider choices (Google Workspace, Microsoft 365, SMTP) and a setup progress/demo state. Do not request or store actual credentials.

INTEGRATIONS
- Grid of integration cards for Apollo, HubSpot, Salesforce, Google Sheets, Slack, Zapier, and CSV import, with connected/not-connected states and connect buttons that demonstrate a front-end state change.

SETTINGS
- Profile, workspace, team, sending preferences, unsubscribe/compliance, notification preferences, and security sections with realistic controls.

INTERACTION & QUALITY
- Every major navigation item must navigate to a real page/view; primary buttons, tabs, filters, search, dropdowns, modals, table selection, chart ranges, and wizard controls must work in the front-end.
- Use reusable components and coherent design tokens. Add subtle transitions and responsive mobile navigation.
- Use lucide icons. Use accessible contrast, keyboard focus states, labels, and semantic controls.
- Seed realistic demo content throughout so no screen feels empty. Do not use lorem ipsum.
- Keep the experience cohesive across all pages and make the Overview dashboard the initial route.
- No fake claims of actual email sending, live integrations, or real AI/API calls. Clearly treat all interactions as demo UI behavior.
- Ensure there are no broken routes, overflow issues, or console errors. Prioritize exceptional visual polish and practical usability.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/a86f481a-1132-4121-9bc6-2bf8f8948d6d).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
