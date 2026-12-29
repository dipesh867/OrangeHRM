class PunchInOutPage {
  time = "//label[normalize-space()='Time']/following::input[1]";
  note = "//label[normalize-space()='Note']/following::textarea[1]";
  submitButton = "//button[@type='submit']";

  fillTime(time) {
    cy.xpath(this.time).should('be.visible').clear();
    cy.xpath(this.time).type(time).blur();
  }

  fillNote(note) {
    cy.xpath(this.note).should('be.visible').clear();
    if (note) cy.xpath(this.note).type(note);
  }

  submit() {
    cy.xpath(this.submitButton, { timeout: 20000 }).click();
  }

  assertButton(text) {
    cy.xpath(this.submitButton, { timeout: 20000 }).should('contain', text);
  }
}

export default PunchInOutPage;
