import { ListChecks, Target, Timer } from "lucide-react";
import { workspaceTotals, type WorkspaceData } from "@/lib/workspace-totals";

export function InsightStrip({ workspace }: { workspace: WorkspaceData }) {
  const totals = workspaceTotals(workspace);
  const insights = [
    {
      title: "Open tasks",
      value: totals.open,
      detail: totals.completed + " completed in this workspace",
      icon: ListChecks,
    },
    {
      title: "Scheduled focus time",
      value: totals.scheduledMinutes + " min",
      detail: totals.blocks + (totals.blocks === 1 ? " saved block" : " saved blocks"),
      icon: Timer,
    },
    {
      title: "Pipeline roles",
      value: totals.roles,
      detail: totals.active + " in the active stage",
      icon: Target,
    },
  ];

  return (
    <section aria-label="Workspace totals" className="grid gap-4 md:grid-cols-3">
      {insights.map((insight) => {
        const Icon = insight.icon;
        return (
          <article aria-label={insight.title}
            key={insight.title}
            className="rounded-2xl border border-white/10 bg-white/80 p-4 shadow-sm dark:bg-slate-950/60"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                  {insight.title}
                </p>
                <p className="mt-2 text-2xl font-semibold text-slate-900 dark:text-white">
                  {insight.value}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/10 text-indigo-500">
                <Icon size={18} />
              </div>
            </div>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-300">
              {insight.detail}
            </p>
          </article>
        );
      })}
    </section>
  );
}
