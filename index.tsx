import { createFileRoute } from "@tanstack/react-router";
import { BuyButton } from "@/components/BuyButton";
import { CountdownTimer } from "@/components/CountdownTimer";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  Rocket,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  Trophy,
  Briefcase,
  Clock,
  Download,
  ShieldCheck,
  Zap,
  Users,
  Star,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Python + SQL Mastery — Crack a Job in 4 Weeks · ₹599 (was ₹1999)" },
      {
        name: "description",
        content:
          "Premium 4-week Python & SQL guide. Every concept explained, project-ready. Limited 70% OFF — only ₹599. Instant PDF download.",
      },
      { property: "og:title", content: "Python + SQL Mastery — 4 Week Job-Ready Guide" },
      {
        property: "og:description",
        content: "Learn Python + SQL in 4 weeks and land a job. 70% OFF today — ₹599 only.",
      },
    ],
  }),
  component: Landing,
});


const weekPlan = [
  {
    week: "Week 1",
    title: "Python Foundations",
    points: ["Syntax + variables", "Loops & functions", "Mini calculator project"],
  },
  {
    week: "Week 2",
    title: "Real Python",
    points: ["Lists & dictionaries", "Files & error handling", "Student manager project"],
  },
  {
    week: "Week 3",
    title: "SQL End-to-End",
    points: ["CRUD queries", "JOINs & GROUP BY", "Sales analytics project"],
  },
  {
    week: "Week 4",
    title: "Job-Ready Projects",
    points: ["Python ↔ SQL apps", "Streamlit dashboard", "GitHub portfolio polish"],
  },
];

const tipTeasers = [
  "The daily habit that beats motivation every single time.",
  "The GitHub move recruiters secretly check before your resume.",
  "The 2 SQL skills that instantly unlock analyst interviews.",
  "The #1 SQL disaster — and the one-word fix that saves you.",
  "The password trick that makes you look senior on day one.",
  "The portfolio placement that triples your callback rate.",
];

const testimonials = [
  {
    name: "Aarav S.",
    role: "Data Analyst @ Startup",
    text: "Followed the 4-week plan and built every project. Got 3 interview calls in week 5.",
  },
  {
    name: "Priya M.",
    role: "Junior Backend Dev",
    text: "Best ₹599 I've spent. The Python + SQL integration chapter alone is worth 10x.",
  },
  {
    name: "Rahul K.",
    role: "BI Engineer",
    text: "Crystal-clear explanations. Cracked my first job with the dashboard project.",
  },
];

function Landing() {
  return (
    <main className="min-h-screen text-foreground">
      {/* Sale strip */}
      <div className="strip-animated text-primary-foreground py-2 text-center text-sm font-semibold tracking-wide overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex shrink-0 gap-10 px-5">
            {Array.from({ length: 2 }).map((_, k) => (
              <span key={k} className="flex items-center gap-10">
                <span><Sparkles className="inline h-4 w-4 mr-2 -mt-1" />FLASH SALE — 70% OFF</span>
                <span>⚡ ₹1999 → ₹599 today only</span>
                <span>📥 Instant PDF download</span>
                <span>🎯 Crack a job in 4 weeks</span>
                <span>🛡 7-day refund</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Nav */}
      <header className="container mx-auto flex items-center justify-between px-4 py-5 animate-hero-rise">
        <div className="flex items-center gap-2 font-mono font-bold text-lg">
          <span className="rounded-md bg-primary/20 border border-primary/40 px-2 py-1 text-primary pulse-glow">
            {"</>"}
          </span>
          <span>py_sql.mastery</span>
        </div>
        <BuyButton size="default" label="Buy ₹599" className="hidden sm:inline-flex" />
      </header>

      {/* HERO */}
      <section className="container mx-auto px-4 pt-10 pb-20 relative">
        {/* Floating blobs */}
        <div className="pointer-events-none absolute -top-10 -left-10 h-72 w-72 rounded-full bg-primary/20 blur-3xl blob" aria-hidden />
        <div
          className="pointer-events-none absolute top-40 right-0 h-80 w-80 rounded-full bg-accent/20 blur-3xl blob"
          style={{ animationDelay: "-4s" }}
          aria-hidden
        />

        <div className="grid lg:grid-cols-2 gap-12 items-center relative">
          <div className="animate-hero-rise" style={{ animationDelay: "0.05s" }}>
            <Badge className="bg-primary/15 text-primary border border-primary/30 hover:bg-primary/20 mb-5">
              <Trophy className="h-3.5 w-3.5 mr-1.5" /> Premium Edition · 2026
            </Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.05]">
              Crack a tech job in <span className="gradient-text-animated">4 weeks</span>
              <br />
              with Python + SQL.
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl">
              The only guide you need. Every concept explained in plain English with code-first
              examples. Built to make you{" "}
              <span className="text-primary font-semibold">job-ready</span>.
            </p>

            {/* Price block */}
            <div className="mt-8 inline-flex flex-col sm:flex-row sm:items-end gap-4 card-gradient border border-border rounded-2xl p-5 shadow-[var(--shadow-card)]">
              <div>
                <div className="flex items-baseline gap-3">
                  <span className="text-muted-foreground line-through text-xl font-mono">
                    ₹1999
                  </span>
                  <span className="text-5xl font-extrabold gradient-text font-mono">₹599</span>
                  <Badge className="bg-destructive/20 text-destructive border border-destructive/40">
                    -70%
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  One-time payment · Instant PDF download · Lifetime access
                </p>
              </div>
              <CountdownTimer />
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <BuyButton />
              <a
                href="#curriculum"
                className="inline-flex items-center justify-center rounded-md border border-border bg-card px-5 py-3 text-sm font-semibold hover:bg-secondary transition-colors"
              >
                See what's inside
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-success" /> Secure checkout
              </span>
              <span className="flex items-center gap-1.5">
                <Download className="h-4 w-4 text-success" /> Instant PDF delivery
              </span>
              <span className="flex items-center gap-1.5">
                <Users className="h-4 w-4 text-success" /> 1,200+ learners
              </span>
            </div>
          </div>

          {/* Code window */}
          <div className="relative float animate-hero-rise" style={{ animationDelay: "0.2s" }}>
            <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
            <div className="relative card-gradient border border-border rounded-2xl shadow-[var(--shadow-elegant)] overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-border bg-card/60">
                <span className="h-3 w-3 rounded-full bg-destructive/70" />
                <span className="h-3 w-3 rounded-full bg-warning/80" />
                <span className="h-3 w-3 rounded-full bg-success/80" />
                <span className="ml-3 font-mono text-xs text-muted-foreground">
                  your_journey.py
                </span>
              </div>
              <pre className="p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-muted-foreground"># 4 weeks. zero gaps.</span>
                  {"\n"}
                  <span className="text-accent">def</span>{" "}
                  <span className="text-primary">your_journey</span>():
                  {"\n"}
                  {"    "}learn(<span className="text-success">"python"</span>){"  "}
                  <span className="text-muted-foreground"># week 1 + 2</span>
                  {"\n"}
                  {"    "}learn(<span className="text-success">"sql"</span>){"     "}
                  <span className="text-muted-foreground"># week 3</span>
                  {"\n"}
                  {"    "}integrate(){"           "}
                  <span className="text-muted-foreground"># week 4</span>
                  {"\n"}
                  {"    "}ship_projects(){"       "}
                  <span className="text-muted-foreground"># real apps</span>
                  {"\n"}
                  {"    "}<span className="text-accent">return</span>{" "}
                  <span className="text-success">"job_offer"</span>
                  {"\n\n"}
                  <span className="text-primary">your_journey</span>(){"  "}
                  <span className="text-muted-foreground"># ✓ shipped</span>
                </code>
              </pre>
              <div className="grid grid-cols-3 border-t border-border">
                {[
                  ["60+", "Concepts"],
                  ["4 wks", "Roadmap"],
                  ["100%", "Detailed"],
                ].map(([n, l]) => (
                  <div
                    key={l}
                    className="text-center py-4 border-r border-border last:border-r-0"
                  >
                    <div className="text-xl font-bold text-primary font-mono">{n}</div>
                    <div className="text-[10px] uppercase tracking-wider text-muted-foreground">
                      {l}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY THIS BOOK */}
      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-accent/15 text-accent border border-accent/30">
              Why this guide
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Built to get you <span className="gradient-text-animated">hired</span> — not just informed.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {[
            {
              icon: GraduationCap,
              title: "Zero gaps",
              desc: "Every concept defined. Every line of code explained. No 'figure it out yourself'.",
            },
            {
              icon: Briefcase,
              title: "Job-aligned",
              desc: "The exact SQL queries data analysts write daily. Instantly interview-ready.",
            },
            {
              icon: Rocket,
              title: "Project-first",
              desc: "Portfolio projects you can push to GitHub the same week you finish reading.",
            },
          ].map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 120} variant="fade-up">
              <Card className="card-gradient border-border p-6 hover:border-primary/40 hover-lift h-full">
                <div className="h-11 w-11 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center mb-4 transition-transform duration-300 hover:rotate-6 hover:scale-110">
                  <Icon className="h-5 w-5 text-primary" />
                </div>
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-sm text-muted-foreground mt-2">{desc}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>


      {/* 4 WEEK PLAN */}
      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-accent/15 text-accent border border-accent/30">
              <Clock className="h-3.5 w-3.5 mr-1.5" /> Your 4-week roadmap
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              From day one to <span className="gradient-text-animated">job-ready</span> in 28 days.
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {weekPlan.map((w, i) => (
            <Reveal key={w.week} delay={i * 100} variant="fade-up">
              <Card className="card-gradient border-border p-6 relative overflow-hidden hover-lift h-full">
                <div className="absolute -top-6 -right-6 text-7xl font-extrabold text-primary/5 font-mono transition-all duration-500 hover:text-primary/15 hover:scale-110">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <div className="text-xs uppercase tracking-wider text-primary font-mono font-bold">
                  {w.week}
                </div>
                <h3 className="font-bold text-lg mt-1">{w.title}</h3>
                <ul className="mt-4 space-y-2">
                  {w.points.map((p) => (
                    <li key={p} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-success mt-0.5 shrink-0" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* TIPS — locked teasers */}
      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge className="bg-primary/15 text-primary border border-primary/30">
              Inside the book
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              6 important tips to <span className="gradient-text-animated">confirm your job</span>
            </h2>
            <p className="text-muted-foreground mt-3">
              These 6 career-defining tips are revealed{" "}
              <span className="text-primary font-semibold">only inside the PDF</span>. Each one is
              battle-tested to take you from learner to hired.
            </p>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {tipTeasers.map((t, i) => (
            <Reveal key={i} delay={i * 80} variant={i % 2 === 0 ? "slide-left" : "slide-right"}>
              <div className="relative flex items-start gap-3 card-gradient border border-border rounded-xl p-4 overflow-hidden hover:border-primary/40 hover-lift h-full">
                <div className="h-7 w-7 rounded-md bg-primary/15 border border-primary/30 flex items-center justify-center font-mono text-xs font-bold text-primary shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <p className="text-sm text-foreground/90 flex-1">{t}</p>
                <div className="flex items-center gap-1 text-[10px] uppercase tracking-wider text-accent font-bold font-mono shrink-0">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  In PDF
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="text-center mt-8">
            <p className="text-sm text-muted-foreground mb-4">
              Unlock all the tips, projects, and the full 4-week roadmap.
            </p>
            <BuyButton label="Unlock all tips @ ₹599" />
          </div>
        </Reveal>
      </section>

      {/* TESTIMONIALS */}
      <section className="container mx-auto px-4 py-16">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge className="bg-accent/15 text-accent border border-accent/30">
              <Star className="h-3.5 w-3.5 mr-1.5 fill-accent" /> Loved by learners
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4">
              Real results. <span className="gradient-text-animated">Real jobs.</span>
            </h2>
          </div>
        </Reveal>
        <div className="grid md:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 120} variant="scale">
              <Card className="card-gradient border-border p-6 hover-lift h-full">
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: 5 }).map((_, j) => (
                    <Star key={j} className="h-4 w-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-sm text-foreground/90">"{t.text}"</p>
                <div className="mt-4 pt-4 border-t border-border">
                  <div className="font-semibold text-sm">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.role}</div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section id="checkout" className="container mx-auto px-4 py-20">
        <Reveal variant="scale">
          <div className="relative card-gradient border border-primary/30 rounded-3xl p-10 sm:p-14 text-center overflow-hidden glow-border">
            <div className="absolute inset-0 shimmer opacity-30 pointer-events-none" />
            <Badge className="bg-destructive/20 text-destructive border border-destructive/40 mb-5 pulse-glow">
              ⏳ Limited Time — 70% OFF
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
              Your <span className="gradient-text-animated">job-ready</span> kit. Today only ₹599.
            </h2>
          <p className="text-muted-foreground mt-4 max-w-xl mx-auto">
            One complete PDF. Everything you need to learn Python + SQL and crack a job in 4
            weeks.
          </p>

          <div className="mt-8 flex flex-col items-center gap-5">
            <div className="flex items-baseline gap-3 font-mono">
              <span className="text-muted-foreground line-through text-2xl">₹1999</span>
              <span className="text-6xl font-extrabold gradient-text">₹599</span>
            </div>
            <CountdownTimer />
            <BuyButton label="Buy Now @ ₹599 — Instant Download" />
            <div className="flex flex-wrap justify-center items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-success" /> 7-day refund
              </span>
              <span className="flex items-center gap-1.5">
                <Download className="h-4 w-4 text-success" /> Instant PDF delivery
              </span>
              <span className="flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-success" /> Lifetime updates
              </span>
            </div>
          </div>
          </div>
        </Reveal>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border mt-10">
        <div className="container mx-auto px-4 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-mono">
            <span className="rounded-md bg-primary/20 border border-primary/40 px-2 py-0.5 text-primary">
              {"</>"}
            </span>
            <span>py_sql.mastery © 2026</span>
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-primary transition-colors">
              Refund Policy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
