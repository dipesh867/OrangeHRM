class PersonalDetailsPage {
  title = '.orangehrm-main-title';
  firstName = 'input.orangehrm-firstname';
  middleName = 'input.orangehrm-middlename';
  lastName = 'input.orangehrm-lastname';
  otherId = "//label[normalize-space()='Other Id']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  drivingLicenseNo = "//label[contains(normalize-space(),'Driver') and contains(normalize-space(),'License Number')]/ancestor::div[contains(@class,'oxd-input-group')]//input";
  drivingLicenseExpiredDate = "//label[normalize-space()='License Expiry Date']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  birthday = "//label[normalize-space()='Date of Birth']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  maritalStatus = "//label[normalize-space()='Marital Status']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  genderMale = "//input[@type='radio' and @value='1']";
  submitButton = "//button[@type='submit']";

  assertTitle(text) {
    cy.contains(this.title, text).should('be.visible');
  }

  waitForDetails() {
    cy.get(this.firstName, { timeout: 30000 }).should('not.have.value', '');
  }

  clearName() {
    this.waitForDetails();
    cy.get(this.firstName).clear();
    cy.get(this.lastName).clear();
  }

  fill({ middleName, otherId, drivingLicenseNo, drivingLicenseExpiredDate, birthday, maritalStatus, gender } = {}) {
    this.waitForDetails();
    if (middleName) cy.get(this.middleName).clear().type(middleName);
    if (otherId) cy.xpath(this.otherId).clear().type(otherId);
    if (drivingLicenseNo) cy.xpath(this.drivingLicenseNo).clear().type(drivingLicenseNo);
    if (drivingLicenseExpiredDate) cy.xpath(this.drivingLicenseExpiredDate).clear().type(drivingLicenseExpiredDate);
    if (birthday) cy.xpath(this.birthday).clear().type(birthday);
    if (maritalStatus) {
      // Marital Status is a dropdown, not a text box, so click it open
      cy.contains('.oxd-input-group', 'Marital Status').find('.oxd-select-text').click();
      cy.contains('.oxd-select-option', maritalStatus).click();
    }
    if (gender === 'Male') cy.xpath(this.genderMale).check({ force: true });
  }

  submit() {
    // The page has more than one Save button; the first belongs to Personal Details
    cy.xpath(this.submitButton).first().click();
  }

  assertSaved({ middleName, otherId, drivingLicenseNo, drivingLicenseExpiredDate, birthday, maritalStatus, gender } = {}) {
    if (middleName !== undefined) cy.get(this.middleName).should('have.value', middleName);
    if (otherId !== undefined) cy.xpath(this.otherId).should('have.value', otherId);
    if (drivingLicenseNo !== undefined) cy.xpath(this.drivingLicenseNo).should('have.value', drivingLicenseNo);
    if (drivingLicenseExpiredDate !== undefined) cy.xpath(this.drivingLicenseExpiredDate).should('have.value', drivingLicenseExpiredDate);
    if (birthday !== undefined) cy.xpath(this.birthday).should('have.value', birthday);
    if (maritalStatus !== undefined) {
      cy.contains('.oxd-input-group', 'Marital Status').find('.oxd-select-text').should('contain', maritalStatus);
    }
    if (gender === 'Male') cy.xpath(this.genderMale).should('be.checked');
  }

  assertSuccess() {
    cy.contains('.oxd-toast', 'Successfully Updated').should('be.visible');
  }

  assertRequired() {
    cy.get('.oxd-input-field-error-message').should('contain', 'Required');
  }

  assertNotSubmitted() {
    cy.get('@updatePersonal.all').should('have.length', 0);
    cy.get('.oxd-toast--success').should('not.exist');
  }
}

export default PersonalDetailsPage;