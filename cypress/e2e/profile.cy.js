import ProfilePage from '../support/pages/ProfilePage';

describe('OrangeHRM Profile Tests', () => {
  const profilePage = new ProfilePage();

  beforeEach(() => {
    cy.login();
  });

  it('log out functionality', () => {
    profilePage.logout();
    cy.url().should('include', '/auth/login');
  });

  it('change password functionality', () => {
    profilePage.updatePassword('admin123', 'Qwerty@123', 'Qwerty@123');
    cy.url().should('include', '/index');

    profilePage.logout();
    cy.url().should('include', '/auth/login');

    cy.login('Admin', 'Qwerty@123');
  });
});
