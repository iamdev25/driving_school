import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Clock,
  Flag,
  ListChecks,
  Play,
  Signpost,
  Sparkles,
  Timer,
  TrendingUp,
  Trophy,
  XCircle,
} from "lucide-react";
import { LearnerLayout } from "@/components/learner/layout";
import {
  examStats,
  examHistory,
  learner,
  PASS_MARK,
  recentActivity,
  theoryLessons,
  trafficSigns,
} from "@/lib/learner-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Dashboard — BRTA Learning Portal" },
      { name: "description", content: "Your BRTA learner license preparation dashboard." },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const signsLearned = trafficSigns.filter((s) => s.learned).length;
  const signsTotal = trafficSigns.length;
  const signsPct = Math.round((signsLearned / signsTotal) * 100);
  const lessonsDone = theoryLessons.filter((l) => l.completed).length;
  const lessonsTotal = theoryLessons.length;
  const lessonsPct = Math.round((lessonsDone / lessonsTotal) * 100);
  const overall = Math.round((signsPct + lessonsPct + (examStats.best / 20) * 100) / 3);

  return (
    <LearnerLayout>
      <div className="mx-auto max-w-6xl space-y-8 p-4 md:p-8">
        {/* Welcome */}
        <section className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="flex flex-col items-start gap-6 p-6 md:flex-row md:items-center md:justify-between md:p-8">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-muted px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                <Sparkles className="size-3 text-brta-green" /> Learner License Track
              </div>
              <h1 className="text-2xl font-bold tracking-tight md:text-3xl">
                Welcome back, {learner.name.split(" ")[0]}.
              </h1>
              <p className="max-w-xl text-sm text-muted-foreground">
                You are {overall}% ready for your BRTA Learner License Exam. Stay consistent — complete one
                lesson and one mock exam per day to stay on track.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/learning/theory"
                  className="inline-flex items-center gap-2 rounded-lg bg-brta-green px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:shadow-md active:scale-[0.98]"
                >
                  <Play className="size-4" /> Continue Learning
                </Link>
                <Link
                  to="/mock-exam"
                  className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-5 py-2.5 text-sm font-semibold hover:bg-surface-muted"
                >
                  <Timer className="size-4" /> Take Mock Exam
                </Link>
              </div>
            </div>
            <div className="relative grid size-32 shrink-0 place-items-center rounded-full border-[10px] border-surface-muted">
              <div
                className="absolute inset-[-10px] rounded-full"
                style={{
                  background: `conic-gradient(var(--brta-green) ${overall}%, transparent 0)`,
                  mask: "radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 10px))",
                  WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 10px))",
                }}
              />
              <div className="text-center">
                <p className="font-mono text-2xl font-bold">{overall}%</p>
                <p className="text-[10px] uppercase tracking-wider text-muted-foreground">Ready</p>
              </div>
            </div>
          </div>
        </section>

        {/* Stat grid */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          <StatCard label="Traffic Signs" value={`${signsLearned} / ${signsTotal}`} hint={`${signsPct}% learned`} icon={Signpost} />
          <StatCard label="Theory Lessons" value={`${lessonsDone} / ${lessonsTotal}`} hint={`${lessonsPct}% completed`} icon={BookOpen} />
          <StatCard
            label="Best Mock Score"
            value={`${examStats.best} / 20`}
            hint={examStats.best >= PASS_MARK ? "Passing" : "Below pass mark"}
            icon={Trophy}
            tone={examStats.best >= PASS_MARK ? "ok" : "warn"}
          />
          <StatCard label="Exams Taken" value={String(examStats.total).padStart(2, "0")} hint={`Avg ${examStats.avg} / 20`} icon={Flag} />
        </div>

        {/* Quick actions */}
        <section>
          <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Quick Actions</h2>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <QuickAction to="/learning/theory" title="Continue Learning" desc="Resume your last theory lesson." icon={Play} />
            <QuickAction to="/practice/question-bank" title="Practice Questions" desc="Drill by category and difficulty." icon={ListChecks} />
            <QuickAction to="/mock-exam" title="Start Mock Exam" desc="20 questions • 20 minutes • Pass 15." icon={Timer} accent />
          </div>
        </section>

        {/* Two column: lessons + side widgets */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-8">
          <div className="space-y-4 lg:col-span-2">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold">Recommended Next Lessons</h2>
              <Link to="/learning/theory" className="inline-flex items-center gap-1 text-xs font-semibold text-brta-green hover:underline">
                View all <ChevronRight className="size-3" />
              </Link>
            </div>
            <div className="space-y-3">
              {theoryLessons.filter((l) => !l.completed).slice(0, 3).map((l) => (
                <Link
                  key={l.id}
                  to="/learning/theory"
                  className="group flex items-center gap-4 rounded-xl border border-border bg-surface p-4 transition-colors hover:border-brta-green/40"
                >
                  <div className="grid size-14 shrink-0 place-items-center rounded-lg bg-brta-green-soft text-brta-green">
                    <BookOpen className="size-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-brta-green">{l.module}</p>
                    <h3 className="truncate text-sm font-semibold">{l.title}</h3>
                    <p className="truncate text-xs text-muted-foreground">{l.description}</p>
                  </div>
                  <div className="hidden text-right md:block">
                    <p className="text-xs text-muted-foreground">{l.duration}</p>
                  </div>
                  <ArrowRight className="size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-brta-green" />
                </Link>
              ))}
            </div>

            <h2 className="mt-8 text-base font-bold">Mock Exam Statistics</h2>
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <div className="grid grid-cols-2 divide-x divide-y divide-border md:grid-cols-4 md:divide-y-0">
                <Mini label="Best" value={`${examStats.best}/20`} />
                <Mini label="Last" value={`${examStats.last}/20`} tone={examStats.lastPassed ? "ok" : "bad"} />
                <Mini label="Attempts" value={String(examStats.total).padStart(2, "0")} />
                <Mini label="Average" value={`${examStats.avg}/20`} />
              </div>
              <div className="divide-y divide-border border-t border-border">
                {examHistory.slice(0, 3).map((e) => (
                  <div key={e.id} className="flex items-center justify-between px-5 py-3 text-sm">
                    <div className="flex items-center gap-3">
                      {e.passed ? (
                        <CheckCircle2 className="size-4 text-brta-green" />
                      ) : (
                        <XCircle className="size-4 text-brta-red" />
                      )}
                      <div>
                        <p className="font-medium">Mock Exam — {e.date}</p>
                        <p className="text-xs text-muted-foreground">{e.durationMin} min • {e.score}/{e.total}</p>
                      </div>
                    </div>
                    <span
                      className={[
                        "rounded px-2 py-0.5 text-[10px] font-bold uppercase",
                        e.passed ? "bg-brta-green-soft text-brta-green" : "bg-brta-red-soft text-brta-red",
                      ].join(" ")}
                    >
                      {e.passed ? "Pass" : "Fail"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <h2 className="mb-3 text-base font-bold">Recent Activity</h2>
              <div className="rounded-xl border border-border bg-surface">
                <ul className="divide-y divide-border">
                  {recentActivity.map((a, i) => (
                    <li key={a.id} className="flex gap-3 p-4">
                      <div className={["mt-1.5 size-2 shrink-0 rounded-full", i === 0 ? "bg-brta-green" : "bg-border"].join(" ")} />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium">{a.title}</p>
                        <p className="text-xs text-muted-foreground">{a.meta}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-xl border border-brta-red/15 bg-brta-red-soft p-5">
              <div className="flex items-center gap-2 text-brta-red">
                <Clock className="size-4" />
                <p className="text-xs font-bold uppercase tracking-wider">Upcoming Reminder</p>
              </div>
              <p className="mt-2 text-sm font-semibold">Field training session</p>
              <p className="mt-1 text-xs text-foreground/70">
                Scheduled for <strong>Monday, Oct 27</strong> at <strong>BRTA Mirpur</strong>, 10:30 AM. Bring your learner card and a valid photo ID.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-surface p-5">
              <div className="flex items-center gap-2">
                <TrendingUp className="size-4 text-brta-green" />
                <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">This Week</p>
              </div>
              <p className="mt-2 text-2xl font-bold">+12% progress</p>
              <p className="text-xs text-muted-foreground">vs. last week. Keep your streak — you're doing great.</p>
            </div>
          </div>
        </div>
      </div>
    </LearnerLayout>
  );
}

function StatCard({
  label,
  value,
  hint,
  icon: Icon,
  tone = "ok",
}: {
  label: string;
  value: string;
  hint: string;
  icon: React.ComponentType<{ className?: string }>;
  tone?: "ok" | "warn";
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
        <Icon className="size-4 text-muted-foreground" />
      </div>
      <p className="mt-2 font-mono text-2xl font-bold tracking-tight">{value}</p>
      <p className={["mt-1 text-xs font-medium", tone === "ok" ? "text-brta-green" : "text-brta-red"].join(" ")}>{hint}</p>
    </div>
  );
}

function QuickAction({
  to,
  title,
  desc,
  icon: Icon,
  accent,
}: {
  to: string;
  title: string;
  desc: string;
  icon: React.ComponentType<{ className?: string }>;
  accent?: boolean;
}) {
  return (
    <Link
      to={to}
      className={[
        "group flex items-center gap-4 rounded-xl border p-5 transition-all",
        accent
          ? "border-brta-green bg-brta-green text-primary-foreground hover:shadow-md"
          : "border-border bg-surface hover:border-brta-green/40",
      ].join(" ")}
    >
      <div
        className={[
          "grid size-11 shrink-0 place-items-center rounded-lg",
          accent ? "bg-white/15 text-primary-foreground" : "bg-brta-green-soft text-brta-green",
        ].join(" ")}
      >
        <Icon className="size-5" />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold">{title}</p>
        <p className={["text-xs", accent ? "text-primary-foreground/80" : "text-muted-foreground"].join(" ")}>{desc}</p>
      </div>
      <ArrowRight className="size-4 shrink-0 opacity-60 transition-transform group-hover:translate-x-1" />
    </Link>
  );
}

function Mini({ label, value, tone }: { label: string; value: string; tone?: "ok" | "bad" }) {
  return (
    <div className="p-5">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p
        className={[
          "mt-1 font-mono text-xl font-bold",
          tone === "ok" ? "text-brta-green" : tone === "bad" ? "text-brta-red" : "",
        ].join(" ")}
      >
        {value}
      </p>
    </div>
  );
}
