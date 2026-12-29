class AttendanceConfigPage {
  timeChangeSwitch = "//div[contains(@class,'orangehrm-attendance-field-row')][.//p[normalize-space()='Employee can change current time when punching in/out']]//input[@type='checkbox']";
  saveButton = "//button[@type='submit']";

  allowTimeChange() {
    cy.xpath(this.timeChangeSwitch).then(($switch) => {
      if (!$switch.is(':checked')) {
        cy.wrap($switch).check({ force: true });
        cy.xpath(this.saveButton).click();
        cy.contains('.oxd-toast', 'Successfully').should('be.visible');
      }
    });
    cy.xpath(this.timeChangeSwitch).should('be.checked');
  }
}

export default AttendanceConfigPage;
