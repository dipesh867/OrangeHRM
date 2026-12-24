import ProfilePage from '../pages/ProfilePage';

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
    profilePage.updatePassword('admin123', 'Admin@123', 'Admin@123');
    cy.url().should('include', '/index');

    profilePage.updatePassword('Admin@123', 'admin123', 'admin123');
    cy.url().should('include', '/index');
  });
});
