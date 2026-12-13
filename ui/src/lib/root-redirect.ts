type RootRedirectCompany = { id: string; issuePrefix: string };

export type RootRedirectDecision<T extends RootRedirectCompany> =
  | { kind: "pending" }
  | { kind: "none" }
  | { kind: "company"; company: T };

/**
 * Where the bare root (and other unprefixed redirects) should send the user.
 *
 * The company list and the selection arrive in two steps: the list query
 * settles, then a bootstrap effect applies the stored selection on the next
 * render. Falling back to `companies[0]` in between redirected to whichever
 * company the API happened to list first, and the route sync then stored that
 * company over the user's own choice, so the choice never survived a reload.
 * While companies exist and none is selected yet, wait.
 */
export function rootRedirectCompany<T extends RootRedirectCompany>(input: {
  companies: T[];
  selectedCompany: T | null | undefined;
}): RootRedirectDecision<T> {
  if (input.selectedCompany) return { kind: "company", company: input.selectedCompany };
  if (input.companies.length > 0) return { kind: "pending" };
  return { kind: "none" };
}
