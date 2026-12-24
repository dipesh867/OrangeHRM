export const assertToast = (message) => {
  cy.contains('.oxd-toast', message, { timeout: 10000 }).should('be.visible');
};

export const assertSuccessToast = (message = 'Successfully') => {
  assertToast(message);
};
