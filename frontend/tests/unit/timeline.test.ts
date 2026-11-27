import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useIntroTimeline } from "@/hooks/useIntroTimeline";

describe("useIntroTimeline state machine", () => {
  it("initializes in idle state by default when not previously seen", () => {
    sessionStorage.clear();
    const { result } = renderHook(() => useIntroTimeline());
    expect(result.current.phase).toBe("idle");
    expect(result.current.muted).toBe(false);
    expect(result.current.reduceFlashing).toBe(false);
  });

  it("toggles audio mute and reduceFlashing flags", () => {
    const { result } = renderHook(() => useIntroTimeline());

    act(() => {
      result.current.toggleMute();
    });
    expect(result.current.muted).toBe(true);

    act(() => {
      result.current.toggleReduceFlashing();
    });
    expect(result.current.reduceFlashing).toBe(true);
  });

  it("skips directly to done state upon skip() invocation", () => {
    const { result } = renderHook(() => useIntroTimeline());

    act(() => {
      result.current.skip();
    });

    expect(result.current.phase).toBe("done");
    expect(sessionStorage.getItem("kt_intro_seen_v2")).toBe("true");
  });
});
