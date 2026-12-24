export const assertToast = (message) => {
  cy.contains('.oxd-toast', message).should('be.visible');
};

export const assertSuccessToast = (message = 'Successfully') => {
  assertToast(message);
};
