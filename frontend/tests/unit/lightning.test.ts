import { describe, it, expect } from "vitest";
import { generateLightningTree } from "@/components/intro/LightningBolt";

describe("LightningBolt generator", () => {
  it("should generate a valid branching lightning tree with segments", () => {
    const tree = generateLightningTree({ x: 100, y: 0 }, { x: 150, y: 500 }, {
      maxDisplacement: 40,
      branchProbability: 0.5,
      depth: 3,
    });

    expect(tree).toBeDefined();
    expect(tree.mainSegments.length).toBeGreaterThan(0);
    expect(Array.isArray(tree.branches)).toBe(true);

    // Verify coordinates of the first segment start and last segment end
    const first = tree.mainSegments[0];
    const last = tree.mainSegments[tree.mainSegments.length - 1];

    expect(first.start.x).toBe(100);
    expect(first.start.y).toBe(0);
    expect(last.end.x).toBeCloseTo(150, 0);
    expect(last.end.y).toBeCloseTo(500, 0);
  });

  it("should have positive widths and valid opacities", () => {
    const tree = generateLightningTree({ x: 0, y: 0 }, { x: 100, y: 100 }, { depth: 2 });
    tree.mainSegments.forEach((seg) => {
      expect(seg.width).toBeGreaterThan(0);
      expect(seg.opacity).toBeGreaterThan(0);
      expect(seg.opacity).toBeLessThanOrEqual(1);
    });
  });
});
