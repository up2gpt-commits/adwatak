import { describe, expect, it } from "vitest";
import { decideLock } from "../src/lib/repository";

const now = new Date("2026-12-04T15:30:00Z");

describe("generation lock decisions", () => {
  it("acquires when there is no existing row", () => {
    expect(
      decideLock({ status: null, lockedUntil: null, force: false, now })
    ).toBe("acquire");
  });

  it("skips an already published report", () => {
    expect(
      decideLock({
        status: "published",
        lockedUntil: null,
        force: false,
        now,
      })
    ).toBe("skip-published");
  });

  it("skips a live generation lock", () => {
    expect(
      decideLock({
        status: "generating",
        lockedUntil: "2026-12-04T15:40:00Z",
        force: false,
        now,
      })
    ).toBe("skip-locked");
  });

  it("reclaims an expired generation lock", () => {
    expect(
      decideLock({
        status: "generating",
        lockedUntil: "2026-12-04T15:20:00Z",
        force: false,
        now,
      })
    ).toBe("acquire");
  });

  it("allows an admin force run over a published report", () => {
    expect(
      decideLock({
        status: "published",
        lockedUntil: null,
        force: true,
        now,
      })
    ).toBe("acquire");
  });

  it("does not let force break a live concurrent lock", () => {
    expect(
      decideLock({
        status: "generating",
        lockedUntil: "2026-12-04T15:40:00Z",
        force: true,
        now,
      })
    ).toBe("skip-locked");
  });
});
