import { createFileRoute } from "@tanstack/react-router";
import { BookOpen, CheckCircle2, Clock, Play } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { theoryLessons } from "@/lib/learner-data";

export const Route = createFileRoute("/learning/theory")({
  head: () => ({
    meta: [
      { title: "Theory Lessons — BRTA Learning Portal" },
      { name: "description", content: "Structured driving theory lessons covering Bangladesh traffic law and safe driving." },
    ],
  }),
  component: Theory,
});

function Theory() {
  const grouped = theoryLessons.reduce<Record<string, typeof theoryLessons>>((acc, l) => {
    (acc[l.module] ??= []).push(l);
    return acc;
  }, {});
  const done = theoryLessons.filter((l) => l.completed).length;

  return (
    <LearnerLayout>
      <PageHeader
        title="Theory Lessons"
        description="Bite-sized lessons that align with the BRTA learner license syllabus."
        action={
          <div className="rounded-xl border border-border bg-surface px-4 py-3 text-right">
            <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Completed</p>
            <p className="font-mono text-lg font-bold">{done} / {theoryLessons.length}</p>
          </div>
        }
      />
      <div className="mx-auto max-w-5xl space-y-8 p-4 md:p-8">
        {Object.entries(grouped).map(([module, lessons]) => (
          <section key={module}>
            <h2 className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">{module}</h2>
            <div className="overflow-hidden rounded-xl border border-border bg-surface">
              <ul className="divide-y divide-border">
                {lessons.map((l) => (
                  <li key={l.id} className="flex items-center gap-4 p-4">
                    <div
                      className={[
                        "grid size-11 shrink-0 place-items-center rounded-lg",
                        l.completed ? "bg-brta-green-soft text-brta-green" : "bg-surface-muted text-muted-foreground",
                      ].join(" ")}
                    >
                      {l.completed ? <CheckCircle2 className="size-5" /> : <BookOpen className="size-5" />}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold">{l.title}</p>
                      <p className="truncate text-xs text-muted-foreground">{l.description}</p>
                    </div>
                    <div className="hidden items-center gap-1 text-xs text-muted-foreground md:flex">
                      <Clock className="size-3.5" />
                      {l.duration}
                    </div>
                    <button
                      className={[
                        "inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors",
                        l.completed
                          ? "border border-border bg-surface text-foreground/70 hover:bg-surface-muted"
                          : "bg-brta-green text-primary-foreground hover:opacity-95",
                      ].join(" ")}
                    >
                      <Play className="size-3" />
                      {l.completed ? "Review" : "Start"}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </LearnerLayout>
  );
}
