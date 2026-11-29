import { describe, it, expect } from "vitest";
import { getDsaTopicStatus } from "@/lib/dsa";

describe("DSA Status Logic", () => {
  it("returns 'Upcoming' when percentage is 0 (solved = 0)", () => {
    expect(getDsaTopicStatus(0, 10)).toBe("Upcoming");
    expect(getDsaTopicStatus(0, 50)).toBe("Upcoming");
  });

  it("returns 'In Progress' when percentage is between 1 and 99", () => {
    expect(getDsaTopicStatus(1, 100)).toBe("In Progress");
    expect(getDsaTopicStatus(25, 50)).toBe("In Progress");
    expect(getDsaTopicStatus(99, 100)).toBe("In Progress");
  });

  it("returns 'Completed' when percentage is 100 or greater", () => {
    expect(getDsaTopicStatus(50, 50)).toBe("Completed");
    expect(getDsaTopicStatus(100, 100)).toBe("Completed");
  });

  it("handles edge cases with total <= 0", () => {
    expect(getDsaTopicStatus(0, 0)).toBe("Upcoming");
  });
});
