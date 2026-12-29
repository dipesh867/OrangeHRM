Cypress.Commands.add('login', (username = 'Admin', password = 'admin123') => {
  cy.visit('/web/index.php/auth/login');
  cy.get('input[name="username"]', { timeout: 15000 }).type(username);
  cy.get('input[name="password"]').type(password);
  cy.get('button[type="submit"]').click();
  cy.url().should('include', '/dashboard/index');
  cy.get('.oxd-sidepanel').should('be.visible');
});

Cypress.Commands.add('sideBar', (menuName) => {
  cy.login();
  cy.contains('.oxd-main-menu-item--name', menuName).click();
});