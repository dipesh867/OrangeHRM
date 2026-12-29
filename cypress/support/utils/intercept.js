export const INTERCEPT_TIMEOUT = 6000;

export function waitFor(alias) {
  cy.wait(alias, { timeout: INTERCEPT_TIMEOUT });
}
