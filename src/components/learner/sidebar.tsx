import { Link, useRouterState } from "@tanstack/react-router";
import {
  LayoutDashboard,
  Signpost,
  Milestone,
  BookOpen,
  ListChecks,
  ClipboardCheck,
  Timer,
  History,
  TrendingUp,
  User,
  LifeBuoy,
  GraduationCap,
} from "lucide-react";
import { learner } from "@/lib/learner-data";

type Item = { to: string; label: string; icon: React.ComponentType<{ className?: string }> };
type Group = { label?: string; items: Item[] };

const groups: Group[] = [
  { items: [{ to: "/", label: "Dashboard", icon: LayoutDashboard }] },
  {
    label: "Learning Center",
    items: [
      { to: "/learning/traffic-signs", label: "Traffic Signs", icon: Signpost },
      { to: "/learning/road-markings", label: "Road Markings", icon: Milestone },
      { to: "/learning/theory", label: "Theory Lessons", icon: BookOpen },
    ],
  },
  {
    label: "Practice Center",
    items: [
      { to: "/practice/question-bank", label: "Question Bank", icon: ListChecks },
      { to: "/practice/self-assessment", label: "Self Assessment", icon: ClipboardCheck },
    ],
  },
  {
    label: "Mock Examination",
    items: [
      { to: "/mock-exam", label: "Start Mock Exam", icon: Timer },
      { to: "/mock-exam/history", label: "Exam History", icon: History },
    ],
  },
  {
    label: "Progress",
    items: [{ to: "/progress", label: "Learning Progress", icon: TrendingUp }],
  },
  {
    label: "Account",
    items: [
      { to: "/profile", label: "My Profile", icon: User },
      { to: "/help", label: "Help & Support", icon: LifeBuoy },
    ],
  },
];

export function LearnerSidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <aside className="flex h-full w-72 flex-col border-r border-border bg-surface">
      <div className="flex items-center gap-3 px-6 py-5">
        <div className="grid size-10 place-items-center rounded-lg bg-primary text-primary-foreground shadow-sm">
          <GraduationCap className="size-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold tracking-tight">BRTA Learning</p>
          <p className="text-[11px] text-muted-foreground">Driver Training Portal</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 pb-4">
        {groups.map((group, gi) => (
          <div key={gi} className="mt-4 first:mt-0">
            {group.label && (
              <div className="px-3 pb-2 pt-3 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const active =
                  item.to === "/"
                    ? pathname === "/"
                    : pathname === item.to || pathname.startsWith(item.to + "/");
                const Icon = item.icon;
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      onClick={onNavigate}
                      className={[
                        "group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                        active
                          ? "bg-brta-green-soft text-brta-green"
                          : "text-foreground/70 hover:bg-surface-muted hover:text-foreground",
                      ].join(" ")}
                    >
                      <Icon className={["size-4 shrink-0", active ? "text-brta-green" : "text-muted-foreground"].join(" ")} />
                      <span className="truncate">{item.label}</span>
                      {active && <span className="ml-auto size-1.5 rounded-full bg-brta-green" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="p-4">
        <div className="rounded-xl bg-foreground p-4 text-background">
          <p className="text-[11px] uppercase tracking-wider text-background/60">Current Application</p>
          <p className="mt-1 text-sm font-semibold">Learner ID: {learner.learnerId}</p>
          <p className="text-[11px] text-background/60">{learner.applicationStage}</p>
          <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-background/15">
            <div
              className="h-full bg-brta-red"
              style={{ width: `${learner.applicationProgress}%` }}
            />
          </div>
          <p className="mt-2 text-[11px] text-background/60">{learner.applicationProgress}% complete</p>
        </div>
      </div>
    </aside>
  );
}
