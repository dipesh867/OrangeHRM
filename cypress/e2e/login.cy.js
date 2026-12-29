import LoginPage from '../support/pages/LoginPage';

const loginData = Cypress.expose('loginData');

describe('OrangeHRM Login Tests', () => {
    const loginPage = new LoginPage();

    beforeEach(() => {
        loginPage.visit();
    });

    loginData.forEach((user) => {
        it(user.title, () => {
            loginPage.login(user.username, user.password);

            if (user.scenario === 'missing') {
                if (user.usernameError) {
                    loginPage.fieldError('username').should('have.text', user.usernameError);
                } else {
                    loginPage.fieldError('username').should('not.exist');
                }

                if (user.passwordError) {
                    loginPage.fieldError('password').should('have.text', user.passwordError);
                } else {
                    loginPage.fieldError('password').should('not.exist');
                }
            }

            if (user.scenario === 'invalid') {
                loginPage.alertError().should('be.visible').and('have.text', user.alertError);
            }
            if (user.scenario === 'valid') {
                cy.get('.oxd-topbar-header-breadcrumb').should('contain', 'Dashboard');
            }
            cy.url().should('include', user.expectedUrl);
        });
    });
});
