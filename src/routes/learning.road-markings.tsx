import { createFileRoute } from "@tanstack/react-router";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { trafficSigns } from "@/lib/learner-data";

export const Route = createFileRoute("/learning/road-markings")({
  head: () => ({
    meta: [
      { title: "Road Markings — BRTA Learning Portal" },
      { name: "description", content: "Understand every road marking — solid lines, broken lines, yellow lanes and zebra crossings." },
    ],
  }),
  component: RoadMarkings,
});

function RoadMarkings() {
  const markings = trafficSigns.filter((s) => s.category === "Road Marking");
  return (
    <LearnerLayout>
      <PageHeader title="Road Markings" description="Painted patterns on the road communicate vital information. Master them before your exam." />
      <div className="mx-auto max-w-6xl space-y-6 p-4 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {markings.map((m) => (
            <div key={m.id} className="flex items-start gap-4 rounded-2xl border border-border bg-surface p-5">
              <div className="grid size-16 shrink-0 place-items-center rounded-xl bg-surface-muted text-3xl">{m.emoji}</div>
              <div>
                <h3 className="font-bold">{m.name}</h3>
                <p className="text-sm font-medium text-brta-green">{m.meaning}</p>
                <p className="mt-1 text-xs text-muted-foreground">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </LearnerLayout>
  );
}
