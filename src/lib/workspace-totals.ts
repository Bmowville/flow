import type { Task, FocusBlock, PipelineRole } from "@/lib/types";

export type WorkspaceData = {
  tasks: Pick<Task, "completed">[];
  focusBlocks: Pick<FocusBlock, "startAt" | "endAt">[];
  pipelineRoles: Pick<PipelineRole, "stage">[];
};

export function workspaceTotals({ tasks, focusBlocks, pipelineRoles }: WorkspaceData) {
  const completed = tasks.filter((task) => task.completed).length;
  let minutes = 0;
  let blocks = 0;
  for (const { startAt, endAt } of focusBlocks) {
    const duration = Date.parse(endAt) - Date.parse(startAt);
    if (duration > 0) {
      minutes += duration / 60000;
      blocks++;
    }
  }
  return {
    open: tasks.length - completed,
    completed,
    blocks,
    scheduledMinutes: Math.round(minutes),
    active: pipelineRoles.filter(({ stage }) => stage.trim().toLowerCase() === "active").length,
    roles: pipelineRoles.length,
  };
}
