// What counts as a price for the members-only rule (src/components/members/MembersOnly.tsx, 9 Dec 2026).
import { describe, expect, it } from "vitest";
import { quotesPrice, withoutPrices } from "@/components/members/MembersOnly";

describe("members-only price detection", () => {
  it("spots prices in every format the site uses, in any language", () => {
    for (const text of ["Single session Php 450", "₱800 for non-members", "1,900 Php", "about US$13–33 a night", "Php 2 000", "単発セッションはPhp 450", "PHP 3,500"]) {
      expect(quotesPrice(text)).toBe(true);
    }
  });

  it("leaves copy without a price alone", () => {
    for (const text of ["30% off for your first six months", "Heats of 20 athletes", "Opens Saturday 6 March 2027", "Founding members: the first 100"]) {
      expect(quotesPrice(text)).toBe(false);
    }
  });

  it("drops only the sentences that quote a price from public copy", () => {
    expect(withoutPrices("8 × 1 km runs and 8 stations. Members free; non-members ₱800, the weekend day pass.")).toBe("8 × 1 km runs and 8 stations.");
    expect(withoutPrices("No price here. None here either.")).toBe("No price here. None here either.");
  });
});
