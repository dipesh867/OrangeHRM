import LoginPage from '../pages/LoginPage';
import { validLogin, invalidLogin, missingLogin } from '../fixtures/loginData';

describe('OrangeHRM Login Tests', () => {
    const loginPage = new LoginPage();

    beforeEach(() => {
        loginPage.visit();
    });

    missingLogin.forEach((user, index) => {
        it(`Missing field validation ${index + 1}`, () => {
            loginPage.login(user.username, user.password);

            if (user.usernameError) {
                loginPage.fieldError('Username').should('have.text', user.usernameError);
            } else {
                loginPage.fieldError('Username').should('not.exist');
            }

            if (user.passwordError) {
                loginPage.fieldError('Password').should('have.text', user.passwordError);
            } else {
                loginPage.fieldError('Password').should('not.exist');
            }

            cy.url().should('include', '/auth/login');
        });
    });

    invalidLogin.forEach((user, index) => {
        it(`Invalid Login Scenario ${index + 1}`, () => {
            loginPage.login(user.username, user.password);

            loginPage.alertError().should('be.visible').and('have.text', user.error);
            cy.url().should('include', '/auth/login');
        });
    });

    validLogin.forEach((user) => {
        it(`Valid Login - ${user.username}`, () => {
            loginPage.login(user.username, user.password);

            cy.url().should('include', user.expectedUrl);
            cy.get('.oxd-topbar-header-breadcrumb').should('contain', 'Dashboard');
        });
    });
});