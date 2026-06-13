import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, Clock, XCircle } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { examHistory, examStats, PASS_MARK } from "@/lib/learner-data";

export const Route = createFileRoute("/mock-exam/history")({
  head: () => ({
    meta: [
      { title: "Exam History — BRTA Learning Portal" },
      { name: "description", content: "Your past BRTA mock examination attempts, scores and pass/fail status." },
    ],
  }),
  component: History,
});

function History() {
  return (
    <LearnerLayout>
      <PageHeader
        title="Exam History"
        description="Every mock exam you have taken, with score and pass/fail status."
        action={
          <Link
            to="/mock-exam"
            className="inline-flex items-center justify-center rounded-lg bg-brta-green px-5 py-2.5 text-sm font-bold text-primary-foreground"
          >
            Start New Mock Exam
          </Link>
        }
      />
      <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <Stat label="Total Attempts" value={String(examStats.total).padStart(2, "0")} />
          <Stat label="Best Score" value={`${examStats.best}/20`} tone="ok" />
          <Stat label="Last Score" value={`${examStats.last}/20`} tone={examStats.lastPassed ? "ok" : "bad"} />
          <Stat label="Average" value={`${examStats.avg}/20`} />
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <table className="w-full text-sm">
            <thead className="bg-surface-muted text-left text-[11px] uppercase tracking-wider text-muted-foreground">
              <tr>
                <th className="px-5 py-3">Date</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Duration</th>
                <th className="px-5 py-3">Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {examHistory.map((e) => (
                <tr key={e.id}>
                  <td className="px-5 py-4 font-medium">{e.date}</td>
                  <td className="px-5 py-4 font-mono font-bold">
                    {e.score}/{e.total}
                    <span className="ml-2 text-xs font-normal text-muted-foreground">
                      (pass {PASS_MARK})
                    </span>
                  </td>
                  <td className="px-5 py-4 text-muted-foreground">
                    <span className="inline-flex items-center gap-1.5"><Clock className="size-3.5" />{e.durationMin} min</span>
                  </td>
                  <td className="px-5 py-4">
                    {e.passed ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brta-green-soft px-2.5 py-1 text-[11px] font-bold uppercase text-brta-green">
                        <CheckCircle2 className="size-3" /> Pass
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-brta-red-soft px-2.5 py-1 text-[11px] font-bold uppercase text-brta-red">
                        <XCircle className="size-3" /> Fail
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </LearnerLayout>
  );
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: "ok" | "bad" }) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className={[
        "mt-1 font-mono text-2xl font-bold",
        tone === "ok" && "text-brta-green",
        tone === "bad" && "text-brta-red",
      ].filter(Boolean).join(" ")}>
        {value}
      </p>
    </div>
  );
}
