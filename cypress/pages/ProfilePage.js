class ProfilePage {

    userDropdown = "//p[@class='oxd-userdropdown-name']";
    logoutOption = "//a[text()='Logout']";
    changePassword = "//a[text()='Change Password']";
    currentPassword = "//label[text()='Current Password']/following::input[1]";
    password = "//label[text()='Password']/following::input[1]";
    newPassword = "//label[text()='Confirm Password']/following::input[1]";
    saveButton = "//button[@type='submit']";

    openUserMenu() {
        cy.xpath(this.userDropdown).click();
    }

    clickLogout() {
        cy.xpath(this.logoutOption).click();
    }

    logout() {
        this.openUserMenu();
        this.clickLogout();
    }

    clickChangePassword() {
        this.openUserMenu();
        cy.xpath(this.changePassword).click();
    }

    enterCurrentPassword(currentPassword) {
        cy.xpath(this.currentPassword).type(currentPassword);
    }

    enterPassword(password) {
        cy.xpath(this.password).type(password);
    }

    enterNewPassword(newPassword) {
        cy.xpath(this.newPassword).type(newPassword);
    }

    clickSave() {
        cy.xpath(this.saveButton).click();
    }

    updatePassword(currentPassword, password, newPassword) {
        this.clickChangePassword();
        this.enterCurrentPassword(currentPassword);
        this.enterPassword(password);
        this.enterNewPassword(newPassword);
        this.clickSave();
    }
}

export default ProfilePage;
