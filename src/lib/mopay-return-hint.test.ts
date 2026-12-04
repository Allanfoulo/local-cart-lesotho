import { describe, expect, it } from "vitest";
import { parseMoPayReturnHint, shouldShowMoPayReturnHint } from "./mopay-return-hint";

describe("MoPay return hints", () => {
  it("accepts failed and cancelled statuses only from a MoPay return", () => {
    expect(parseMoPayReturnHint("?mopayReturn=1&status=failed")).toBe("failed");
    expect(parseMoPayReturnHint("?mopayReturn=1&status=cancelled")).toBe("cancelled");
    expect(parseMoPayReturnHint("?status=failed")).toBeNull();
    expect(parseMoPayReturnHint("?mopayReturn=1&status=success")).toBeNull();
    expect(parseMoPayReturnHint("?mopayReturn=1&status=unknown")).toBeNull();
  });

  it("shows the hint only when the verified session is still ready to pay", () => {
    expect(shouldShowMoPayReturnHint("failed", "ready", true)).toBe(true);
    expect(shouldShowMoPayReturnHint("cancelled", "unknown", true)).toBe(false);
    expect(shouldShowMoPayReturnHint("failed", "pending", true)).toBe(false);
    expect(shouldShowMoPayReturnHint("failed", "ready", false)).toBe(false);
    expect(shouldShowMoPayReturnHint("failed", "paid", true)).toBe(false);
    expect(shouldShowMoPayReturnHint("failed", "failed", true)).toBe(false);
    expect(shouldShowMoPayReturnHint("cancelled", "cancelled", true)).toBe(false);
    expect(shouldShowMoPayReturnHint("cancelled", "expired", true)).toBe(false);
    expect(shouldShowMoPayReturnHint(null, "ready", true)).toBe(false);
  });
});
