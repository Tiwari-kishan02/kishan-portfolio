import { describe, it, expect, vi, afterEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useIntroTimeline } from "@/hooks/useIntroTimeline";

describe("useIntroTimeline state machine", () => {
  afterEach(() => {
    vi.useRealTimers();
    sessionStorage.clear();
    document.documentElement.classList.remove("intro-skipped");
  });

  it("initializes in idle state by default when not previously seen", () => {
    const { result } = renderHook(() => useIntroTimeline());
    expect(result.current.phase).toBe("idle");
    expect(result.current.reduceFlashing).toBe(false);
  });

  it("toggles reduceFlashing flag", () => {
    const { result } = renderHook(() => useIntroTimeline());

    act(() => {
      result.current.toggleReduceFlashing();
    });
    expect(result.current.reduceFlashing).toBe(true);
  });

  it("advances through all intro phases on schedule without audio", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useIntroTimeline());

    act(() => {
      result.current.start();
    });
    expect(result.current.phase).toBe("thunder");

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(result.current.phase).toBe("blackout");

    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(result.current.phase).toBe("tattoo");

    act(() => {
      vi.advanceTimersByTime(4500);
    });
    expect(result.current.phase).toBe("stats");

    act(() => {
      vi.advanceTimersByTime(3500);
    });
    expect(result.current.phase).toBe("gate");

    act(() => {
      vi.advanceTimersByTime(4000);
    });
    expect(result.current.phase).toBe("done");
    expect(sessionStorage.getItem("kt_intro_seen_v2")).toBe("true");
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
