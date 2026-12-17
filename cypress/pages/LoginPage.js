class LoginPage {

    usernameInput = 'input[name="username"]';
    passwordInput = 'input[name="password"]';
    loginButton = 'button[type="submit"]';
    alertErrorMessage = '.oxd-alert-content-text';

    visit() {
        cy.visit('/web/index.php/auth/login');
    }

    enterUsername(username) {
        cy.get(this.usernameInput).type(username);
    }

    enterPassword(password) {
        cy.get(this.passwordInput).type(password);
    }

    clickLogin() {
        cy.get(this.loginButton).click();
    }

    alertError() {
        return cy.get(this.alertErrorMessage);
    }

    fieldError(label) {
        return cy.contains('.oxd-input-group', label).find('.oxd-input-field-error-message');
    }

    login(username, password) {
        if (username) {
            this.enterUsername(username);
        }
        if (password) {
            this.enterPassword(password);
        }
        this.clickLogin();
    }
}

export default LoginPage;