import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, IdCard, Mail, MapPin, Phone } from "lucide-react";
import { LearnerLayout, PageHeader } from "@/components/learner/layout";
import { learner } from "@/lib/learner-data";

export const Route = createFileRoute("/profile")({
  head: () => ({
    meta: [
      { title: "My Profile — BRTA Learning Portal" },
      { name: "description", content: "Manage your personal information and BRTA learner license application details." },
    ],
  }),
  component: Profile,
});

function Profile() {
  return (
    <LearnerLayout>
      <PageHeader title="My Profile" description="Personal and learner license application details on file with BRTA." />
      <div className="mx-auto max-w-4xl space-y-6 p-4 md:p-8">
        <div className="flex flex-col items-start gap-6 rounded-2xl border border-border bg-surface p-6 md:flex-row md:items-center">
          <div className="grid size-20 place-items-center rounded-2xl bg-brta-green-soft text-2xl font-bold text-brta-green">
            {learner.initials}
          </div>
          <div className="flex-1">
            <h2 className="text-xl font-bold">{learner.name}</h2>
            <p className="text-sm text-muted-foreground">Learner ID: {learner.learnerId} · {learner.applicationStage}</p>
            <div className="mt-3 h-1.5 w-full max-w-xs overflow-hidden rounded-full bg-surface-muted">
              <div className="h-full bg-brta-green" style={{ width: `${learner.applicationProgress}%` }} />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{learner.applicationProgress}% of application complete</p>
          </div>
          <button className="rounded-lg border border-border bg-surface px-4 py-2 text-xs font-bold uppercase tracking-wider">Edit Profile</button>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <Section title="Personal Information">
            <Field icon={Mail} label="Email" value="tariqul.islam@example.com" />
            <Field icon={Phone} label="Mobile" value="+880 1712 345 678" />
            <Field icon={CalendarDays} label="Date of Birth" value="14 March 1999" />
            <Field icon={MapPin} label="Address" value="House 24, Road 7, Dhanmondi, Dhaka" />
          </Section>
          <Section title="License Application">
            <Field icon={IdCard} label="Application Type" value="Non-Professional Learner (Private Car)" />
            <Field icon={IdCard} label="NID Number" value="1992 *** *** 0421" />
            <Field icon={CalendarDays} label="Applied On" value="20 September 2025" />
            <Field icon={MapPin} label="BRTA Office" value="BRTA Mirpur Circle, Dhaka" />
          </Section>
        </div>
      </div>
    </LearnerLayout>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-6">
      <h3 className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">{title}</h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="grid size-9 shrink-0 place-items-center rounded-lg bg-surface-muted text-muted-foreground">
        <Icon className="size-4" />
      </div>
      <div className="min-w-0">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">{label}</p>
        <p className="text-sm font-medium">{value}</p>
      </div>
    </div>
  );
}
