import { createFileRoute } from "@tanstack/react-router";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";

export const Route = createFileRoute("/help")({
  head: () => ({
    meta: [
      { title: "Help & Support — BRTA Learning Portal" },
      { name: "description", content: "Get help with your BRTA learner license preparation, technical issues and exam queries." },
    ],
  }),
  component: Help,
});

const faqs = [
  { q: "What is the BRTA learner license pass mark?", a: "You must answer at least 15 out of 20 questions correctly within 20 minutes to pass the BRTA learner license examination." },
  { q: "How many mock exams should I take before the real exam?", a: "We recommend at least 5 mock exams with consistent scores above 17/20 before attempting the real BRTA exam." },
  { q: "Can I retake a failed mock exam?", a: "Yes. All mock exams can be retaken unlimited times. Each attempt draws a fresh set of randomised questions." },
  { q: "Will my learning progress be saved?", a: "Yes — your lesson completions, learned signs and exam history are saved to your profile automatically." },
];

function Help() {
  return (
    <LearnerLayout>
      <PageHeader title="Help & Support" description="We are here to help you prepare for your BRTA learner license exam." />
      <div className="mx-auto max-w-4xl space-y-8 p-4 md:p-8">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Contact icon={Phone} label="Call Helpline" value="+880 9678 555 222" />
          <Contact icon={Mail} label="Email Support" value="help@brta-learning.gov.bd" />
          <Contact icon={MessageCircle} label="Live Chat" value="9 AM – 6 PM, Sun–Thu" />
        </div>

        <section className="rounded-2xl border border-border bg-surface">
          <div className="border-b border-border px-6 py-4">
            <h2 className="text-base font-bold">Frequently Asked Questions</h2>
          </div>
          <div className="divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-sm font-semibold">
                  {f.q}
                  <span className="grid size-6 place-items-center rounded-full bg-surface-muted text-muted-foreground group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="mt-2 text-sm text-muted-foreground">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </LearnerLayout>
  );
}

function Contact({
  icon: Icon, label, value,
}: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <div className="grid size-10 place-items-center rounded-lg bg-brta-green-soft text-brta-green">
        <Icon className="size-5" />
      </div>
      <p className="mt-3 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="text-sm font-semibold">{value}</p>
    </div>
  );
}
