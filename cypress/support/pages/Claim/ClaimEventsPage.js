import { waitFor } from '../../utils/intercept';

class ClaimEventsPage {
  addButton = "//button[normalize-space()='Add']";
  saveButton = "//button[@type='submit']";
  cancelButton = "//button[normalize-space()='Cancel']";
  confirmDeleteButton = "//button[normalize-space()='Yes, Delete']";
  eventNameInput = "//label[normalize-space()='Event Name']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  descriptionInput = "//label[normalize-space()='Description']/ancestor::div[contains(@class,'oxd-input-group')]//textarea";
  searchNameInput = "//div[contains(@class,'oxd-table-filter')]//label[normalize-space()='Event Name']/ancestor::div[contains(@class,'oxd-input-group')]//input";
  searchButton = "//div[contains(@class,'oxd-table-filter')]//button[@type='submit']";
  resetButton = "//div[contains(@class,'oxd-table-filter')]//button[normalize-space()='Reset']";
  tableBody = '.oxd-table-body';
  tableCard = '.oxd-table-card';
  nameCell = '.oxd-table-cell:nth-child(2)';

  interceptList() {
    cy.intercept('GET', '**/api/v2/claim/events*').as('loadClaimEvents');
  }

  waitForList() {
    waitFor('@loadClaimEvents');
  }

  clickAdd() {
    cy.xpath(this.addButton).click();
  }

  enterEventName(name) {
    cy.xpath(this.eventNameInput).clear().type(name);
  }

  clearEventName() {
    cy.xpath(this.eventNameInput).clear();
  }

  enterDescription(description) {
    cy.xpath(this.descriptionInput).clear().type(description);
  }

  clickSave() {
    cy.xpath(this.saveButton).click();
  }

  clickCancel() {
    cy.xpath(this.cancelButton).click();
  }

  fillEventForm({ name, description }) {
    if (name !== undefined) {
      this.enterEventName(name);
    }
    if (description !== undefined) {
      this.enterDescription(description);
    }
  }

  createEvent({ name, description }) {
    this.clickAdd();
    this.fillEventForm({ name, description });
    this.clickSave();
    this.waitForList();
  }

  searchEvent(name) {
    cy.xpath(this.searchNameInput).clear().type(name);
    cy.xpath(this.searchButton).click();
    this.waitForList();
  }

  clickEdit(name) {
    cy.contains(`${this.tableCard} ${this.nameCell}`, name)
      .parents(this.tableCard)
      .find('.bi-pencil-fill')
      .click();
  }

  clickDelete(name) {
    cy.contains(`${this.tableCard} ${this.nameCell}`, name)
      .parents(this.tableCard)
      .find('.bi-trash')
      .click();
  }

  confirmDelete() {
    cy.xpath(this.confirmDeleteButton).click();
  }

  deleteEvent(name) {
    this.clickDelete(name);
    this.confirmDelete();
    this.waitForList();
  }

  assertEventVisible(name) {
    cy.contains(`${this.tableCard} ${this.nameCell}`, name).should('be.visible');
  }

  assertEventNotVisible(name) {
    cy.contains(`${this.tableCard} ${this.nameCell}`, name).should('not.exist');
  }

  fieldError(label) {
    return cy.xpath(`//label[normalize-space()='${label}']/ancestor::div[contains(@class,'oxd-input-group')]//span[contains(@class,'oxd-input-field-error-message')]`);
  }

  assertFieldError(label, message) {
    this.fieldError(label).should('have.text', message);
  }
}

export default ClaimEventsPage;
