// Simple blog data store. Add entries here to publish.
import readingTime from 'reading-time';

const posts = [
  {
    slug: 'gps-attendance-is-eating-the-timesheet',
    title: 'Why GPS Attendance Is Eating the Traditional Timesheet',
    description: 'Paper timesheets cost companies 7% of gross payroll. Here’s how GPS-based attendance is fixing it — without feeling like surveillance.',
    date: '2025-06-12',
    author: 'Arjun Mehta',
    tags: ['Attendance', 'Productivity', 'Field Ops'],
    cover: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952',
    content: `
## The hidden cost of the paper timesheet

Traditional timesheets leak money. Between buddy punching, rounding, and outright fraud, the APA estimates **7% of gross payroll is lost** to inaccurate time tracking.

## Enter GPS attendance

GPS-based check-ins pin a location and timestamp to every shift. No more “I was there at 9” when the data says 9:47.

### 3 things GPS attendance fixes overnight

1. **Buddy punching** — Impossible when geofencing is enforced.
2. **Route fraud** — Live tracks replace fake visit logs.
3. **Payroll disputes** — Every minute is auditable.

## But doesn’t it feel like surveillance?

Only if you make it feel that way. The best implementations:

- Track **only during shift hours**.
- Share data **back with reps** (they see their own productivity).
- Reward top performers publicly.

## The bottom line

Teams on PunchDesk report a **34% drop in payroll disputes** and a **22% lift in visits-per-rep** within 90 days.

If your team still runs on spreadsheets, you’re quietly bleeding margin. Time to stop.
`,
  },
  {
    slug: 'lead-capture-playbook-2025',
    title: 'The Field Sales Lead Capture Playbook for 2025',
    description: 'Business cards are dead, spreadsheets are dying, and your field reps are losing leads between visits. Here’s the modern playbook.',
    date: '2025-05-28',
    author: 'Priya Raghavan',
    tags: ['Lead Gen', 'Sales', 'Automation'],
    cover: 'https://images.unsplash.com/photo-1608222351212-18fe0ec7b13b',
    content: `
## The problem no one talks about

For every lead a field rep captures, **2.3 more fall through the cracks** between the visit and the CRM entry.

## The 2025 stack

1. **Capture at source** — Mobile-first forms, voice notes, business card scans.
2. **Enrich automatically** — Pull company data the moment a lead is logged.
3. **Route instantly** — AI assigns to the closest qualified rep.
4. **Follow up on autopilot** — Automated sequences trigger within 60 seconds.

## Real numbers from real teams

- **3.2x** faster lead response
- **47%** higher meeting-booked rate
- **₹18L** saved annually in lost pipeline (avg. 50-person team)

## Start small, scale smart

You don’t need an AI overhaul. Start with a single mobile lead-capture flow and measure the lift for 30 days. The compounding is insane.
`,
  },
  {
    slug: 'daily-reports-without-drama',
    title: 'Daily Reports Without the Drama: A Manager’s Guide',
    description: 'End-of-day reports don’t have to be a 2-hour ordeal. Here’s how to automate them while keeping the signal your team actually needs.',
    date: '2025-05-10',
    author: 'Karan Shah',
    tags: ['Reporting', 'Management', 'Culture'],
    cover: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c',
    content: `
## Why daily reports break

Most teams do one of two things:

1. **Over-report** — WhatsApp chaos at 9 PM.
2. **Under-report** — Radio silence until the monthly review.

Both are expensive.

## The Goldilocks zone

A good daily report answers **three questions** only:

1. What happened today?
2. What’s blocked?
3. What’s next?

That’s it. If your template has 12 fields, you’re reporting for compliance — not learning.

## Automate the boring parts

- Auto-fill visits and GPS data.
- Auto-pull revenue numbers from the CRM.
- Let reps fill **only** the qualitative “what happened” part.

## Build a ritual, not a punishment

Daily reports work when the team **sees the feedback loop**. Share wins, highlight top performers, and ship fixes when reps flag blockers within 24 hours.

Reports aren’t surveillance — they’re a conversation.
`,
  },
];

export function getAllPosts() {
  return posts
    .slice()
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map((p) => ({ ...p, readingTime: readingTime(p.content).text }));
}

export function getPostBySlug(slug) {
  const post = posts.find((p) => p.slug === slug);
  if (!post) return null;
  return { ...post, readingTime: readingTime(post.content).text };
}

export function getRelatedPosts(slug, limit = 2) {
  const current = posts.find((p) => p.slug === slug);
  if (!current) return [];
  return posts
    .filter((p) => p.slug !== slug)
    .slice(0, limit);
}

export function extractToc(content) {
  const lines = content.split('\n');
  const toc = [];
  for (const line of lines) {
    const m2 = line.match(/^##\s+(.+)/);
    const m3 = line.match(/^###\s+(.+)/);
    if (m2) {
      const text = m2[1].trim();
      toc.push({ level: 2, text, id: text.toLowerCase().replace(/[^\w]+/g, '-') });
    } else if (m3) {
      const text = m3[1].trim();
      toc.push({ level: 3, text, id: text.toLowerCase().replace(/[^\w]+/g, '-') });
    }
  }
  return toc;
}

export function renderMarkdownToHtml(md) {
  // Lightweight markdown-to-HTML (headings, bold, italic, lists, paragraphs)
  const lines = md.split('\n');
  let html = '';
  let inList = false;
  let inOl = false;

  const inline = (s) =>
    s
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded bg-white/10 text-primary text-sm">$1</code>');

  const closeLists = () => {
    if (inList) { html += '</ul>'; inList = false; }
    if (inOl) { html += '</ol>'; inOl = false; }
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    const h2 = line.match(/^##\s+(.+)/);
    const h3 = line.match(/^###\s+(.+)/);
    const ul = line.match(/^-\s+(.+)/);
    const ol = line.match(/^(\d+)\.\s+(.+)/);

    if (h2) {
      closeLists();
      const id = h2[1].toLowerCase().replace(/[^\w]+/g, '-');
      html += `<h2 id="${id}" class="text-3xl font-bold mt-12 mb-4 scroll-mt-24">${inline(h2[1])}</h2>`;
    } else if (h3) {
      closeLists();
      const id = h3[1].toLowerCase().replace(/[^\w]+/g, '-');
      html += `<h3 id="${id}" class="text-xl font-semibold mt-8 mb-3 scroll-mt-24">${inline(h3[1])}</h3>`;
    } else if (ul) {
      if (!inList) { closeLists(); html += '<ul class="list-disc pl-6 space-y-2 my-4 text-foreground/85">'; inList = true; }
      html += `<li>${inline(ul[1])}</li>`;
    } else if (ol) {
      if (!inOl) { closeLists(); html += '<ol class="list-decimal pl-6 space-y-2 my-4 text-foreground/85">'; inOl = true; }
      html += `<li>${inline(ol[2])}</li>`;
    } else if (line.trim() === '') {
      closeLists();
    } else {
      closeLists();
      html += `<p class="my-4 text-foreground/85 leading-relaxed">${inline(line)}</p>`;
    }
  }
  closeLists();
  return html;
}
