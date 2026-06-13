import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, XCircle } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { questionBank, type Category } from "@/lib/learner-data";

export const Route = createFileRoute("/practice/question-bank")({
  head: () => ({
    meta: [
      { title: "Question Bank — BRTA Learning Portal" },
      { name: "description", content: "Drill through hundreds of BRTA-style questions by category and difficulty with instant feedback." },
    ],
  }),
  component: QuestionBankPage,
});

const cats: ("All" | Category)[] = ["All", "Mandatory", "Cautionary", "Informatory", "Road Marking"];
const diffs = ["All", "Easy", "Medium", "Hard"] as const;

function QuestionBankPage() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [diff, setDiff] = useState<(typeof diffs)[number]>("All");
  const [started, setStarted] = useState(false);

  const pool = useMemo(
    () =>
      questionBank.filter(
        (q) => (cat === "All" || q.category === cat) && (diff === "All" || q.difficulty === diff),
      ),
    [cat, diff],
  );

  return (
    <LearnerLayout>
      <PageHeader
        title="Question Bank"
        description="Practice freely with instant explanations. No pressure, no timer — learn at your pace."
      />
      <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
        {!started ? (
          <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 md:p-8">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Category</p>
              <div className="flex flex-wrap gap-2">
                {cats.map((c) => (
                  <Chip key={c} active={cat === c} onClick={() => setCat(c)}>{c}</Chip>
                ))}
              </div>
            </div>
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-widest text-muted-foreground">Difficulty</p>
              <div className="flex flex-wrap gap-2">
                {diffs.map((d) => (
                  <Chip key={d} active={diff === d} onClick={() => setDiff(d)}>{d}</Chip>
                ))}
              </div>
            </div>
            <div className="flex flex-col items-start justify-between gap-4 border-t border-border pt-6 md:flex-row md:items-center">
              <div className="flex items-center gap-3">
                <div className="grid size-10 place-items-center rounded-lg bg-brta-green-soft text-brta-green">
                  <Sparkles className="size-5" />
                </div>
                <div>
                  <p className="font-bold">{pool.length} questions ready</p>
                  <p className="text-xs text-muted-foreground">
                    {cat === "All" ? "All categories" : cat} · {diff === "All" ? "All difficulties" : diff}
                  </p>
                </div>
              </div>
              <button
                disabled={!pool.length}
                onClick={() => setStarted(true)}
                className="inline-flex items-center gap-2 rounded-lg bg-brta-green px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm transition-opacity disabled:opacity-40"
              >
                Start Practice <ArrowRight className="size-4" />
              </button>
            </div>
          </div>
        ) : (
          <PracticeRunner questions={pool} onReset={() => setStarted(false)} />
        )}
      </div>
    </LearnerLayout>
  );
}

function Chip({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={[
        "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
        active
          ? "border-brta-green bg-brta-green text-primary-foreground"
          : "border-border bg-surface text-foreground/70 hover:border-brta-green/30",
      ].join(" ")}
    >
      {children}
    </button>
  );
}

function PracticeRunner({ questions, onReset }: { questions: typeof questionBank; onReset: () => void }) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const q = questions[idx];
  const isLast = idx === questions.length - 1;

  function choose(i: number) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.correctIndex) setScore((s) => s + 1);
  }

  function next() {
    setPicked(null);
    if (!isLast) setIdx((i) => i + 1);
  }

  return (
    <div className="space-y-5 rounded-2xl border border-border bg-surface p-6 md:p-8">
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Question {idx + 1} of {questions.length}
        </div>
        <div className="text-xs font-semibold text-brta-green">
          Score: {score} / {questions.length}
        </div>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-surface-muted">
        <div className="h-full bg-brta-green transition-all" style={{ width: `${((idx + 1) / questions.length) * 100}%` }} />
      </div>
      <h3 className="text-lg font-bold">{q.prompt}</h3>
      <div className="space-y-3">
        {q.options.map((opt, i) => {
          const correct = i === q.correctIndex;
          const chosen = picked === i;
          const state =
            picked === null
              ? "idle"
              : correct
                ? "correct"
                : chosen
                  ? "wrong"
                  : "muted";
          return (
            <button
              key={i}
              onClick={() => choose(i)}
              className={[
                "flex w-full items-center gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors",
                state === "idle" && "border-border bg-surface hover:border-brta-green/40 hover:bg-brta-green-soft/40",
                state === "correct" && "border-brta-green bg-brta-green-soft text-brta-green",
                state === "wrong" && "border-brta-red bg-brta-red-soft text-brta-red",
                state === "muted" && "border-border bg-surface text-muted-foreground",
              ].filter(Boolean).join(" ")}
            >
              <span className="grid size-7 place-items-center rounded-full border border-current text-xs font-bold">
                {String.fromCharCode(65 + i)}
              </span>
              <span className="flex-1">{opt}</span>
              {state === "correct" && <CheckCircle2 className="size-4" />}
              {state === "wrong" && <XCircle className="size-4" />}
            </button>
          );
        })}
      </div>

      {picked !== null && (
        <div className="rounded-xl border border-border bg-surface-muted p-4">
          <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Explanation</p>
          <p className="mt-1 text-sm">{q.explanation}</p>
        </div>
      )}

      <div className="flex justify-between border-t border-border pt-4">
        <button onClick={onReset} className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted-foreground hover:text-foreground">
          <RotateCcw className="size-3.5" /> New Session
        </button>
        <button
          onClick={next}
          disabled={picked === null || isLast}
          className="inline-flex items-center gap-2 rounded-lg bg-brta-green px-5 py-2 text-sm font-bold text-primary-foreground disabled:opacity-40"
        >
          {isLast ? "Finished" : "Next Question"} <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
