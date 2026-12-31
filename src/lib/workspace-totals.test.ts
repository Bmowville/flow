import { describe, expect, it } from "vitest";
import { workspaceTotals } from "@/lib/workspace-totals";

describe("workspace totals", () => {
  it("leaves an empty workspace at zero", () => {
    expect(workspaceTotals({ tasks: [], focusBlocks: [], pipelineRoles: [] })).toEqual({
      open: 0, completed: 0, blocks: 0, scheduledMinutes: 0, active: 0, roles: 0,
    });
  });

  it("counts tasks, roles and valid block lengths across time zones", () => {
    expect(workspaceTotals({
      tasks: [{ completed: true }, { completed: false }, { completed: false }],
      pipelineRoles: [{ stage: "Active" }, { stage: "Review" }],
      focusBlocks: [
        { startAt: "2026-10-01T23:30:00-04:00", endAt: "2026-10-02T04:45:00Z" },
        { startAt: "invalid", endAt: "2026-10-01T12:00:00Z" },
        { startAt: "2026-10-01T14:00:00Z", endAt: "2026-10-01T13:00:00Z" },
      ],
    })).toEqual({ open: 2, completed: 1, blocks: 1, scheduledMinutes: 75, active: 1, roles: 2 });
  });
});
