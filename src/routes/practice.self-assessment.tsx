import { createFileRoute, Link } from "@tanstack/react-router";
import { ClipboardCheck, ListChecks, Timer } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";

export const Route = createFileRoute("/practice/self-assessment")({
  head: () => ({
    meta: [
      { title: "Self Assessment — BRTA Learning Portal" },
      { name: "description", content: "Quick self assessments to measure your readiness before the BRTA learner license exam." },
    ],
  }),
  component: SelfAssessment,
});

const assessments = [
  { title: "Traffic Signs Mastery", desc: "20 questions covering mandatory, cautionary and informatory signs.", time: "10 min", count: 20 },
  { title: "Road Markings Check", desc: "10 questions on lane discipline, lines and pavement markings.", time: "6 min", count: 10 },
  { title: "Theory Snapshot", desc: "15 questions covering right of way, speed limits and signals.", time: "8 min", count: 15 },
];

function SelfAssessment() {
  return (
    <LearnerLayout>
      <PageHeader title="Self Assessment" description="Short, focused checks to identify weak areas before mock exams." />
      <div className="mx-auto max-w-5xl space-y-6 p-4 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {assessments.map((a) => (
            <div key={a.title} className="flex flex-col rounded-2xl border border-border bg-surface p-6">
              <div className="grid size-11 place-items-center rounded-lg bg-brta-green-soft text-brta-green">
                <ClipboardCheck className="size-5" />
              </div>
              <h3 className="mt-4 font-bold">{a.title}</h3>
              <p className="mt-1 flex-1 text-sm text-muted-foreground">{a.desc}</p>
              <div className="mt-4 flex items-center justify-between text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1"><ListChecks className="size-3.5" /> {a.count} Qs</span>
                <span className="inline-flex items-center gap-1"><Timer className="size-3.5" /> {a.time}</span>
              </div>
              <Link
                to="/practice/question-bank"
                className="mt-5 inline-flex items-center justify-center rounded-lg bg-brta-green px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-primary-foreground"
              >
                Start Assessment
              </Link>
            </div>
          ))}
        </div>
      </div>
    </LearnerLayout>
  );
}
