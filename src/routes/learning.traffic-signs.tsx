import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CheckCircle2, Filter } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { trafficSigns, type Category } from "@/lib/learner-data";

export const Route = createFileRoute("/learning/traffic-signs")({
  head: () => ({
    meta: [
      { title: "Traffic Signs — BRTA Learning Portal" },
      { name: "description", content: "Learn every BRTA traffic sign with meaning, description and progress tracking." },
    ],
  }),
  component: TrafficSignsPage,
});

const categories: ("All" | Category)[] = ["All", "Mandatory", "Cautionary", "Informatory", "Road Marking"];

function TrafficSignsPage() {
  const [cat, setCat] = useState<"All" | Category>("All");
  const [learnedMap, setLearnedMap] = useState<Record<string, boolean>>(
    Object.fromEntries(trafficSigns.map((s) => [s.id, s.learned])),
  );

  const filtered = useMemo(
    () => (cat === "All" ? trafficSigns : trafficSigns.filter((s) => s.category === cat)),
    [cat],
  );
  const learnedCount = Object.values(learnedMap).filter(Boolean).length;
  const pct = Math.round((learnedCount / trafficSigns.length) * 100);

  return (
    <LearnerLayout>
      <PageHeader
        title="Traffic Signs"
        description="Tap a sign to study its meaning and mark it as learned. Progress is saved to your profile."
        action={
          <div className="flex items-center gap-3 rounded-xl border border-border bg-surface p-3">
            <div className="text-right">
              <p className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Progress</p>
              <p className="font-mono text-sm font-bold">{learnedCount} / {trafficSigns.length}</p>
            </div>
            <div className="h-10 w-32 overflow-hidden rounded-full bg-surface-muted">
              <div className="h-full rounded-full bg-brta-green transition-all" style={{ width: `${pct}%` }} />
            </div>
          </div>
        }
      />

      <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
        {/* Category filter */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-2 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Filter className="size-3.5" /> Filter
          </div>
          {categories.map((c) => {
            const active = cat === c;
            return (
              <button
                key={c}
                onClick={() => setCat(c)}
                className={[
                  "rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                  active
                    ? "border-brta-green bg-brta-green text-primary-foreground"
                    : "border-border bg-surface text-foreground/70 hover:border-brta-green/30",
                ].join(" ")}
              >
                {c}
              </button>
            );
          })}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((sign) => {
            const learned = learnedMap[sign.id];
            return (
              <article
                key={sign.id}
                className="overflow-hidden rounded-2xl border border-border bg-surface transition-shadow hover:shadow-sm"
              >
                <div className="relative grid h-48 place-items-center bg-surface-muted">
                  <div
                    className="grid size-28 place-items-center rounded-full bg-surface text-5xl shadow-sm ring-4"
                    style={{ ["--tw-ring-color" as string]: sign.color }}
                  >
                    <span aria-hidden>{sign.emoji}</span>
                  </div>
                  <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-foreground/70">
                    {sign.category}
                  </span>
                  {learned && (
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1 rounded-full bg-brta-green px-2 py-1 text-[10px] font-bold uppercase text-primary-foreground">
                      <CheckCircle2 className="size-3" /> Learned
                    </span>
                  )}
                </div>
                <div className="space-y-2 p-5">
                  <h3 className="text-base font-bold">{sign.name}</h3>
                  <p className="text-sm font-medium text-brta-green">{sign.meaning}</p>
                  <p className="text-xs leading-relaxed text-muted-foreground">{sign.description}</p>
                  <button
                    onClick={() => setLearnedMap((m) => ({ ...m, [sign.id]: !m[sign.id] }))}
                    className={[
                      "mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors",
                      learned
                        ? "border border-border bg-surface-muted text-foreground/70 hover:bg-surface"
                        : "bg-brta-green text-primary-foreground hover:opacity-95",
                    ].join(" ")}
                  >
                    <CheckCircle2 className="size-3.5" />
                    {learned ? "Mark Unlearned" : "Mark as Learned"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </LearnerLayout>
  );
}
