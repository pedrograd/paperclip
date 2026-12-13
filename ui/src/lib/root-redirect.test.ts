import { describe, expect, it } from "vitest";
import { rootRedirectCompany } from "./root-redirect";

const PED = { id: "ped", issuePrefix: "PED" };
const HEALTH = { id: "health", issuePrefix: "PEDAA" };

describe("rootRedirectCompany", () => {
  it("waits while companies exist but the stored selection has not been applied yet", () => {
    // The bootstrap effect applies the stored company one render after the
    // list arrives. Redirecting on that first render sent the owner to
    // whichever company the API listed first and overwrote the stored choice.
    expect(rootRedirectCompany({ companies: [HEALTH, PED], selectedCompany: null })).toEqual({ kind: "pending" });
  });

  it("uses the selected company once it is known", () => {
    expect(rootRedirectCompany({ companies: [HEALTH, PED], selectedCompany: PED })).toEqual({ kind: "company", company: PED });
  });

  it("reports no company when the account has none", () => {
    expect(rootRedirectCompany({ companies: [], selectedCompany: null })).toEqual({ kind: "none" });
  });
});
