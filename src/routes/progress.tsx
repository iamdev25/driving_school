import { createFileRoute } from "@tanstack/react-router";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { examHistory, examStats, theoryLessons, trafficSigns } from "@/lib/learner-data";

export const Route = createFileRoute("/progress")({
  head: () => ({
    meta: [
      { title: "Learning Progress — BRTA Learning Portal" },
      { name: "description", content: "Track your completion across traffic signs, road markings, theory lessons and mock examinations." },
    ],
  }),
  component: ProgressPage,
});

function ProgressPage() {
  const signs = trafficSigns;
  const signsLearned = signs.filter((s) => s.learned).length;
  const lessonsDone = theoryLessons.filter((l) => l.completed).length;

  const groups: { label: string; current: number; total: number }[] = [
    { label: "Mandatory Signs", current: signs.filter((s) => s.category === "Mandatory" && s.learned).length, total: signs.filter((s) => s.category === "Mandatory").length },
    { label: "Cautionary Signs", current: signs.filter((s) => s.category === "Cautionary" && s.learned).length, total: signs.filter((s) => s.category === "Cautionary").length },
    { label: "Informatory Signs", current: signs.filter((s) => s.category === "Informatory" && s.learned).length, total: signs.filter((s) => s.category === "Informatory").length },
    { label: "Road Markings", current: signs.filter((s) => s.category === "Road Marking" && s.learned).length, total: signs.filter((s) => s.category === "Road Marking").length },
    { label: "Theory Lessons", current: lessonsDone, total: theoryLessons.length },
    { label: "Mock Exams", current: examStats.total, total: 10 },
  ];

  return (
    <LearnerLayout>
      <PageHeader title="Learning Progress" description="A detailed view of your progress toward exam readiness." />
      <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {groups.map((g) => {
            const pct = g.total ? Math.round((g.current / g.total) * 100) : 0;
            return (
              <div key={g.label} className="rounded-2xl border border-border bg-surface p-6">
                <div className="flex items-baseline justify-between">
                  <p className="text-sm font-semibold">{g.label}</p>
                  <p className="font-mono text-sm text-muted-foreground">{g.current} / {g.total}</p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-muted">
                  <div className="h-full bg-brta-green" style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-2 text-xs text-brta-green">{pct}% complete</p>
              </div>
            );
          })}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-4 text-sm font-bold">Recent Exam Trend</h2>
          <div className="flex h-40 items-end gap-2">
            {[...examHistory].reverse().map((e) => {
              const h = (e.score / 20) * 100;
              return (
                <div key={e.id} className="flex flex-1 flex-col items-center gap-2">
                  <div className="flex h-full w-full items-end">
                    <div
                      className={["w-full rounded-t-md transition-all", e.passed ? "bg-brta-green" : "bg-brta-red"].join(" ")}
                      style={{ height: `${h}%` }}
                      title={`${e.score}/20`}
                    />
                  </div>
                  <p className="text-[10px] text-muted-foreground">{e.date.split(",")[0]}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            {signsLearned} signs learned across {signs.length} total · {lessonsDone}/{theoryLessons.length} lessons done.
          </p>
        </div>
      </div>
    </LearnerLayout>
  );
}
