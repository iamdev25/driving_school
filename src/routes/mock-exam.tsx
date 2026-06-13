import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Flag,
  RotateCcw,
  Timer as TimerIcon,
  Trophy,
  XCircle,
} from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import {
  EXAM_MINUTES,
  EXAM_QUESTIONS,
  PASS_MARK,
  questionBank,
  type Question,
} from "@/lib/learner-data";

export const Route = createFileRoute("/mock-exam")({
  head: () => ({
    meta: [
      { title: "Mock Examination — BRTA Learning Portal" },
      { name: "description", content: "Simulate the BRTA learner license examination: 20 questions, 20 minutes, pass mark 15." },
    ],
  }),
  component: MockExamPage,
});

type Phase = "start" | "exam" | "review" | "result";

function MockExamPage() {
  const [phase, setPhase] = useState<Phase>("start");
  const questions = useMemo<Question[]>(
    () => [...questionBank].sort(() => Math.random() - 0.5).slice(0, EXAM_QUESTIONS),
    [phase === "exam" ? "active" : "idle"],
  );
  const [answers, setAnswers] = useState<(number | null)[]>(Array(EXAM_QUESTIONS).fill(null));
  const [cur, setCur] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(EXAM_MINUTES * 60);

  useEffect(() => {
    if (phase !== "exam") return;
    if (secondsLeft <= 0) {
      setPhase("result");
      return;
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [phase, secondsLeft]);

  function start() {
    setAnswers(Array(EXAM_QUESTIONS).fill(null));
    setCur(0);
    setSecondsLeft(EXAM_MINUTES * 60);
    setPhase("exam");
  }

  function pick(i: number) {
    setAnswers((arr) => {
      const next = [...arr];
      next[cur] = i;
      return next;
    });
  }

  const correctCount = answers.reduce<number>(
    (n, a, i) => (a !== null && a === questions[i].correctIndex ? n + 1 : n),
    0,
  );
  const wrongCount = answers.reduce<number>(
    (n, a, i) => (a !== null && a !== questions[i].correctIndex ? n + 1 : n),
    0,
  );
  const passed = correctCount >= PASS_MARK;

  if (phase === "start") return <StartScreen onStart={start} />;
  if (phase === "result")
    return (
      <ResultScreen
        questions={questions}
        answers={answers}
        correct={correctCount}
        wrong={wrongCount}
        passed={passed}
        onRetake={start}
      />
    );

  // exam / review share the same UI
  return (
    <ExamScreen
      questions={questions}
      answers={answers}
      cur={cur}
      setCur={setCur}
      pick={pick}
      secondsLeft={secondsLeft}
      review={phase === "review"}
      onReview={() => setPhase("review")}
      onResume={() => setPhase("exam")}
      onSubmit={() => setPhase("result")}
    />
  );
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <LearnerLayout>
      <PageHeader title="Mock Examination" description="A full simulation of the BRTA computer-based learner license exam." />
      <div className="mx-auto max-w-3xl space-y-6 p-4 md:p-8">
        <div className="overflow-hidden rounded-2xl border border-border bg-surface">
          <div className="border-b border-border bg-brta-green p-6 text-primary-foreground md:p-8">
            <div className="flex items-start gap-4">
              <div className="grid size-12 place-items-center rounded-xl bg-white/15">
                <TimerIcon className="size-6" />
              </div>
              <div>
                <h2 className="text-xl font-bold">BRTA Learner License Mock Exam</h2>
                <p className="mt-1 text-sm text-primary-foreground/80">
                  Real exam conditions. Once started, the timer cannot be paused.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-3 divide-x divide-border border-b border-border text-center">
            <RuleStat label="Questions" value={String(EXAM_QUESTIONS)} />
            <RuleStat label="Minutes" value={String(EXAM_MINUTES)} />
            <RuleStat label="Pass Mark" value={`${PASS_MARK}/20`} />
          </div>
          <div className="space-y-3 p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Exam Rules</p>
            <ul className="space-y-2 text-sm text-foreground/80">
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brta-green" /> One correct answer per question, no negative marking.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brta-green" /> Navigate freely between questions before submitting.</li>
              <li className="flex gap-2"><CheckCircle2 className="mt-0.5 size-4 shrink-0 text-brta-green" /> Review all answers in the question grid before final submit.</li>
              <li className="flex gap-2"><AlertTriangle className="mt-0.5 size-4 shrink-0 text-brta-red" /> The exam auto-submits when the timer reaches zero.</li>
            </ul>
            <button
              onClick={onStart}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brta-green px-6 py-3 text-sm font-bold text-primary-foreground shadow-sm hover:opacity-95"
            >
              Start Mock Exam <ArrowRight className="size-4" />
            </button>
          </div>
        </div>
        <Link to="/mock-exam/history" className="inline-flex items-center gap-2 text-sm font-semibold text-brta-green hover:underline">
          <ClipboardList className="size-4" /> View previous exam history
        </Link>
      </div>
    </LearnerLayout>
  );
}

function RuleStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="p-5">
      <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-1 font-mono text-2xl font-bold">{value}</p>
    </div>
  );
}

function formatTime(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, "0");
  const r = (s % 60).toString().padStart(2, "0");
  return `${m}:${r}`;
}

function ExamScreen({
  questions, answers, cur, setCur, pick, secondsLeft, review, onReview, onResume, onSubmit,
}: {
  questions: Question[];
  answers: (number | null)[];
  cur: number;
  setCur: (i: number) => void;
  pick: (i: number) => void;
  secondsLeft: number;
  review: boolean;
  onReview: () => void;
  onResume: () => void;
  onSubmit: () => void;
}) {
  const q = questions[cur];
  const answered = answers.filter((a) => a !== null).length;
  const lowTime = secondsLeft < 60;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      {/* Exam-specific header */}
      <header className="sticky top-0 z-30 border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <div className="flex items-center gap-3">
            <div className="grid size-9 place-items-center rounded-lg bg-brta-green text-primary-foreground">
              <Flag className="size-4" />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight">BRTA Mock Exam</p>
              <p className="text-[11px] text-muted-foreground">{answered}/{EXAM_QUESTIONS} answered</p>
            </div>
          </div>
          <div className={[
            "flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-lg font-bold tracking-wider",
            lowTime ? "border-brta-red bg-brta-red-soft text-brta-red animate-pulse" : "border-border bg-surface-muted text-foreground",
          ].join(" ")}>
            <TimerIcon className="size-4" />
            {formatTime(secondsLeft)}
          </div>
          <button
            onClick={onSubmit}
            className="rounded-lg bg-brta-red px-4 py-2 text-xs font-bold uppercase tracking-wider text-destructive-foreground hover:opacity-95"
          >
            Submit Exam
          </button>
        </div>
        <div className="h-1 w-full bg-surface-muted">
          <div className="h-full bg-brta-green transition-all" style={{ width: `${((cur + 1) / EXAM_QUESTIONS) * 100}%` }} />
        </div>
      </header>

      <div className="mx-auto grid w-full max-w-6xl flex-1 grid-cols-1 gap-6 p-4 md:p-8 lg:grid-cols-[1fr_280px]">
        {/* Question */}
        <main className="space-y-5">
          <div className="rounded-2xl border border-border bg-surface">
            <div className="flex items-center justify-between border-b border-border bg-surface-muted px-6 py-3">
              <span className="text-sm font-bold">Question {String(cur + 1).padStart(2, "0")} of {EXAM_QUESTIONS}</span>
              <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{q.category} · {q.difficulty}</span>
            </div>
            <div className="space-y-5 p-6 md:p-8">
              <h2 className="text-xl font-bold leading-snug">{q.prompt}</h2>
              <div className="space-y-3">
                {q.options.map((opt, i) => {
                  const chosen = answers[cur] === i;
                  return (
                    <button
                      key={i}
                      onClick={() => pick(i)}
                      className={[
                        "flex w-full items-center gap-4 rounded-xl border-2 p-4 text-left text-sm font-medium transition-all",
                        chosen
                          ? "border-brta-green bg-brta-green-soft"
                          : "border-border bg-surface hover:border-brta-green/40 hover:bg-brta-green-soft/40",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "grid size-7 place-items-center rounded-full text-xs font-bold",
                          chosen ? "bg-brta-green text-primary-foreground" : "border border-border text-muted-foreground",
                        ].join(" ")}
                      >
                        {String.fromCharCode(65 + i)}
                      </span>
                      <span className="flex-1">{opt}</span>
                      {chosen && <CheckCircle2 className="size-4 text-brta-green" />}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-border bg-surface-muted px-6 py-4">
              <button
                onClick={() => setCur(Math.max(0, cur - 1))}
                disabled={cur === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2 text-sm font-semibold disabled:opacity-40"
              >
                <ArrowLeft className="size-4" /> Previous
              </button>
              {cur === EXAM_QUESTIONS - 1 ? (
                <button
                  onClick={onReview}
                  className="inline-flex items-center gap-2 rounded-lg bg-brta-green px-5 py-2 text-sm font-bold text-primary-foreground"
                >
                  Review Answers <ArrowRight className="size-4" />
                </button>
              ) : (
                <button
                  onClick={() => setCur(Math.min(EXAM_QUESTIONS - 1, cur + 1))}
                  className="inline-flex items-center gap-2 rounded-lg bg-brta-green px-5 py-2 text-sm font-bold text-primary-foreground"
                >
                  Next Question <ArrowRight className="size-4" />
                </button>
              )}
            </div>
          </div>

          {review && (
            <div className="rounded-2xl border border-brta-green/30 bg-brta-green-soft p-5">
              <p className="text-sm font-bold text-brta-green">Ready to submit?</p>
              <p className="mt-1 text-xs text-foreground/70">
                You have answered {answered} of {EXAM_QUESTIONS} questions. You can still revisit any question from the grid on the right.
              </p>
              <div className="mt-3 flex gap-2">
                <button onClick={onResume} className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-bold">Continue Reviewing</button>
                <button onClick={onSubmit} className="rounded-lg bg-brta-red px-4 py-2 text-xs font-bold text-destructive-foreground">Submit Final Answers</button>
              </div>
            </div>
          )}
        </main>

        {/* Navigator */}
        <aside className="rounded-2xl border border-border bg-surface p-5">
          <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">Question Navigator</p>
          <div className="grid grid-cols-5 gap-2">
            {answers.map((a, i) => {
              const isCur = i === cur;
              const isAnswered = a !== null;
              return (
                <button
                  key={i}
                  onClick={() => setCur(i)}
                  className={[
                    "grid aspect-square place-items-center rounded-lg border text-xs font-bold transition-colors",
                    isCur
                      ? "border-brta-green bg-brta-green text-primary-foreground"
                      : isAnswered
                        ? "border-brta-green/30 bg-brta-green-soft text-brta-green"
                        : "border-border bg-surface text-muted-foreground hover:border-brta-green/30",
                  ].join(" ")}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>
          <div className="mt-4 space-y-2 border-t border-border pt-4 text-[11px]">
            <Legend swatch="bg-brta-green" label="Current" />
            <Legend swatch="bg-brta-green-soft border border-brta-green/30" label="Answered" />
            <Legend swatch="bg-surface border border-border" label="Unanswered" />
          </div>
        </aside>
      </div>
    </div>
  );
}

function Legend({ swatch, label }: { swatch: string; label: string }) {
  return (
    <div className="flex items-center gap-2 text-muted-foreground">
      <span className={["size-3 rounded", swatch].join(" ")} />
      {label}
    </div>
  );
}

function ResultScreen({
  questions, answers, correct, wrong, passed, onRetake,
}: {
  questions: Question[];
  answers: (number | null)[];
  correct: number;
  wrong: number;
  passed: boolean;
  onRetake: () => void;
}) {
  const pct = Math.round((correct / EXAM_QUESTIONS) * 100);
  const wrongList = questions
    .map((q, i) => ({ q, i, a: answers[i] }))
    .filter((x) => x.a !== x.q.correctIndex);

  return (
    <LearnerLayout>
      <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
        {/* Banner */}
        <div
          className={[
            "overflow-hidden rounded-2xl text-primary-foreground",
            passed ? "bg-brta-green" : "bg-brta-red",
          ].join(" ")}
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] md:items-center md:gap-8 p-6 md:p-10">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
                {passed ? <Trophy className="size-3.5" /> : <AlertTriangle className="size-3.5" />}
                {passed ? "Congratulations" : "Keep Practicing"}
              </div>
              <h1 className="mt-3 text-3xl font-bold md:text-4xl">{passed ? "You Passed!" : "Not Passed"}</h1>
              <p className="mt-2 max-w-md text-sm text-primary-foreground/85">
                {passed
                  ? `You scored ${correct} out of ${EXAM_QUESTIONS} — above the BRTA pass mark of ${PASS_MARK}. You're ready for the real exam.`
                  : `You scored ${correct} out of ${EXAM_QUESTIONS}. The BRTA pass mark is ${PASS_MARK}. Review your wrong answers and try again.`}
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={onRetake} className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-bold text-foreground hover:bg-white/95">
                  <RotateCcw className="size-4" /> Retake Exam
                </button>
                <Link to="/learning/theory" className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-5 py-2.5 text-sm font-bold text-primary-foreground hover:bg-white/10">
                  Review Lessons
                </Link>
              </div>
            </div>
            <div className="mt-6 grid place-items-center md:mt-0">
              <div className="relative grid size-36 place-items-center rounded-full border-[10px] border-white/20">
                <div
                  className="absolute inset-[-10px] rounded-full"
                  style={{
                    background: `conic-gradient(white ${pct}%, transparent 0)`,
                    WebkitMask: "radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 10px))",
                    mask: "radial-gradient(farthest-side, transparent calc(100% - 10px), #000 calc(100% - 10px))",
                  }}
                />
                <div className="text-center">
                  <p className="font-mono text-3xl font-bold">{correct}<span className="text-base">/{EXAM_QUESTIONS}</span></p>
                  <p className="text-[10px] uppercase tracking-wider opacity-80">{pct}% Score</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Score breakdown */}
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ScoreCell label="Correct" value={correct} tone="ok" icon={CheckCircle2} />
          <ScoreCell label="Wrong" value={wrong} tone="bad" icon={XCircle} />
          <ScoreCell label="Skipped" value={answers.filter((a) => a === null).length} icon={Flag} />
          <ScoreCell label="Pass Mark" value={PASS_MARK} icon={Trophy} />
        </div>

        {/* Wrong answer explanations */}
        {wrongList.length > 0 && (
          <section className="space-y-3">
            <h2 className="text-base font-bold">Review — Wrong Answers</h2>
            <div className="space-y-3">
              {wrongList.map(({ q, i, a }) => (
                <div key={q.id} className="overflow-hidden rounded-xl border border-border bg-surface">
                  <div className="flex items-center justify-between border-b border-border bg-brta-red-soft px-5 py-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-brta-red">Question {i + 1}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">{q.category}</span>
                  </div>
                  <div className="space-y-3 p-5">
                    <p className="text-sm font-semibold">{q.prompt}</p>
                    <div className="grid gap-2 text-xs">
                      <p className="flex items-start gap-2 rounded-lg bg-brta-red-soft p-2 text-brta-red">
                        <XCircle className="mt-0.5 size-3.5 shrink-0" />
                        <span>Your answer: <strong>{a !== null ? q.options[a] : "Not answered"}</strong></span>
                      </p>
                      <p className="flex items-start gap-2 rounded-lg bg-brta-green-soft p-2 text-brta-green">
                        <CheckCircle2 className="mt-0.5 size-3.5 shrink-0" />
                        <span>Correct answer: <strong>{q.options[q.correctIndex]}</strong></span>
                      </p>
                    </div>
                    <p className="rounded-lg border border-border bg-surface-muted p-3 text-xs text-foreground/80">
                      <strong className="mr-1 text-foreground">Explanation:</strong>{q.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </LearnerLayout>
  );
}

function ScoreCell({
  label,
  value,
  tone,
  icon: Icon,
}: {
  label: string;
  value: number;
  tone?: "ok" | "bad";
  icon: React.ComponentType<{ className?: string }>;
}) {
  return (
    <div className="rounded-xl border border-border bg-surface p-5">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
        <Icon className={[
          "size-4",
          tone === "ok" ? "text-brta-green" : tone === "bad" ? "text-brta-red" : "text-muted-foreground",
        ].join(" ")} />
      </div>
      <p className="mt-2 font-mono text-2xl font-bold">{value}</p>
    </div>
  );
}
