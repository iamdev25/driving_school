import { Link, useRouterState } from "@tanstack/react-router";
import { Bell, ChevronDown, LogOut, Menu, Search } from "lucide-react";
import { learner } from "@/lib/learner-data";

const titles: Record<string, string> = {
  "/": "Dashboard / Overview",
  "/learning/traffic-signs": "Learning Center / Traffic Signs",
  "/learning/road-markings": "Learning Center / Road Markings",
  "/learning/theory": "Learning Center / Theory Lessons",
  "/practice/question-bank": "Practice Center / Question Bank",
  "/practice/self-assessment": "Practice Center / Self Assessment",
  "/mock-exam": "Mock Examination",
  "/mock-exam/session": "Mock Examination / In Progress",
  "/mock-exam/result": "Mock Examination / Result",
  "/mock-exam/history": "Mock Examination / Exam History",
  "/progress": "Progress / Learning Progress",
  "/profile": "Account / My Profile",
  "/help": "Account / Help & Support",
};

export function LearnerTopbar({ onMenu }: { onMenu?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const crumb = titles[pathname] ?? "Dashboard";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border bg-surface/90 px-4 backdrop-blur md:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          onClick={onMenu}
          className="grid size-9 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-surface-muted lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="size-4" />
        </button>
        <span className="truncate text-sm font-medium text-muted-foreground">{crumb}</span>
      </div>

      <div className="flex items-center gap-3 md:gap-5">
        <div className="hidden items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 py-2 text-xs text-muted-foreground md:flex">
          <Search className="size-3.5" />
          <span>Search lessons, signs, questions…</span>
        </div>
        <button
          className="relative grid size-9 place-items-center rounded-lg border border-border text-muted-foreground hover:bg-surface-muted"
          aria-label="Notifications"
        >
          <Bell className="size-4" />
          <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full border-2 border-surface bg-brta-red" />
        </button>
        <div className="flex items-center gap-3 border-l border-border pl-3 md:pl-5">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold leading-none">{learner.name}</p>
            <p className="mt-1 text-[11px] text-muted-foreground">Learner Applicant</p>
          </div>
          <div className="grid size-9 place-items-center rounded-full bg-brta-green-soft text-xs font-bold text-brta-green ring-2 ring-surface">
            {learner.initials}
          </div>
          <ChevronDown className="hidden size-3.5 text-muted-foreground md:block" />
          <Link
            to="/"
            className="ml-1 hidden items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-surface-muted md:inline-flex"
            title="Logout"
          >
            <LogOut className="size-3.5" />
            Logout
          </Link>
        </div>
      </div>
    </header>
  );
}
