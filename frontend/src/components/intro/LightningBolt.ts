export interface Point {
  x: number;
  y: number;
}

export interface LightningSegment {
  start: Point;
  end: Point;
  width: number;
  opacity: number;
}

export interface LightningTree {
  mainSegments: LightningSegment[];
  branches: LightningSegment[];
}

/**
 * Procedural branching lightning generator using recursive midpoint displacement.
 */
export function generateLightningTree(
  start: Point,
  end: Point,
  options?: {
    maxDisplacement?: number;
    branchProbability?: number;
    depth?: number;
    baseWidth?: number;
    roughness?: number;
  }
): LightningTree {
  const maxDisplacement = options?.maxDisplacement ?? 60;
  const branchProbability = options?.branchProbability ?? 0.35;
  const maxDepth = options?.depth ?? 5;
  const baseWidth = options?.baseWidth ?? 3.5;
  const roughness = options?.roughness ?? 0.55;

  const mainSegments: LightningSegment[] = [];
  const branches: LightningSegment[] = [];

  function buildBranch(
    p1: Point,
    p2: Point,
    disp: number,
    depth: number,
    width: number,
    isBranch = false
  ) {
    if (depth <= 0) {
      const seg: LightningSegment = {
        start: p1,
        end: p2,
        width: Math.max(0.5, width),
        opacity: isBranch ? 0.75 : 1.0,
      };
      if (isBranch) {
        branches.push(seg);
      } else {
        mainSegments.push(seg);
      }
      return;
    }

    // Midpoint with perpendicular displacement
    const midX = (p1.x + p2.x) / 2;
    const midY = (p1.y + p2.y) / 2;

    const dx = p2.x - p1.x;
    const dy = p2.y - p1.y;
    const len = Math.sqrt(dx * dx + dy * dy);

    // Normal vector
    const nx = len === 0 ? 0 : -dy / len;
    const ny = len === 0 ? 0 : dx / len;

    const offset = (Math.random() - 0.5) * 2 * disp;
    const midPoint: Point = {
      x: midX + nx * offset,
      y: midY + ny * offset,
    };

    // Subdivide
    buildBranch(p1, midPoint, disp * roughness, depth - 1, width * 0.92, isBranch);
    buildBranch(midPoint, p2, disp * roughness, depth - 1, width * 0.92, isBranch);

    // Fork branches
    if (!isBranch && Math.random() < branchProbability && depth >= 2) {
      const branchAngle = (Math.random() - 0.5) * 0.85 + 0.35;
      const branchLen = len * (0.35 + Math.random() * 0.3);

      const cos = Math.cos(branchAngle);
      const sin = Math.sin(branchAngle);
      const bx = dx * cos - dy * sin;
      const by = dx * sin + dy * cos;
      const bScale = branchLen / (len || 1);

      const branchEnd: Point = {
        x: midPoint.x + bx * bScale,
        y: midPoint.y + by * bScale,
      };

      buildBranch(midPoint, branchEnd, disp * 0.6, depth - 2, width * 0.6, true);
    }
  }

  buildBranch(start, end, maxDisplacement, maxDepth, baseWidth, false);

  return { mainSegments, branches };
}

/**
 * Render generated lightning tree onto a 2D canvas context.
 */
export function renderLightningOnCanvas(
  ctx: CanvasRenderingContext2D,
  tree: LightningTree,
  options?: {
    glowColor?: string;
    coreColor?: string;
    reducedFlash?: boolean;
  }
): void {
  const glow = options?.glowColor ?? "rgba(229, 56, 59, 0.85)";
  const core = options?.coreColor ?? "#ffffff";

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Pass 1: Glow layer
  ctx.shadowColor = glow;
  ctx.shadowBlur = options?.reducedFlash ? 8 : 22;
  ctx.strokeStyle = glow;

  const allSegments = [...tree.mainSegments, ...tree.branches];

  allSegments.forEach((seg) => {
    ctx.lineWidth = seg.width * (options?.reducedFlash ? 1.5 : 2.5);
    ctx.globalAlpha = seg.opacity * 0.65;
    ctx.beginPath();
    ctx.moveTo(seg.start.x, seg.start.y);
    ctx.lineTo(seg.end.x, seg.end.y);
    ctx.stroke();
  });

  // Pass 2: White Core layer
  ctx.shadowBlur = 4;
  ctx.shadowColor = "#ffffff";
  ctx.strokeStyle = core;

  tree.mainSegments.forEach((seg) => {
    ctx.lineWidth = Math.max(1, seg.width * 0.7);
    ctx.globalAlpha = seg.opacity;
    ctx.beginPath();
    ctx.moveTo(seg.start.x, seg.start.y);
    ctx.lineTo(seg.end.x, seg.end.y);
    ctx.stroke();
  });

  ctx.restore();
}
