class AttachmentsPage {
  title = '.orangehrm-main-title';
  addButton = "//div[contains(@class,'orangehrm-action-header')]//button[normalize-space()='Add']";

  assertTitle(text) {
    cy.contains(this.title, text).should('be.visible');
  }

  modal(title) {
    return cy.contains(this.title, title).closest('.orangehrm-card-container');
  }

  row(description) {
    return cy.contains('.oxd-table-card', description);
  }

  openAdd() {
    cy.xpath(this.addButton).click();
    this.modal('Add Attachment').should('be.visible');
  }

  fillModal(title, { filePath, description } = {}) {
    if (filePath) {
      this.modal(title)
        .find('input[type="file"]')
        .selectFile(filePath, { force: true });
    }
    if (description !== undefined) {
      this.modal(title).find('textarea').clear().type(description);
    }
  }

  submitModal(title) {
    this.modal(title).find('button[type="submit"]').click();
  }

  upload({ filePath, description }) {
    this.openAdd();
    this.fillModal('Add Attachment', { filePath, description });
    this.submitModal('Add Attachment');
  }

  assertRow(fileName, description) {
    this.row(description).should('contain', fileName);
  }

  openEdit(description) {
    this.row(description).find('button.oxd-icon-button').eq(0).click();
    this.modal('Edit Attachment').should('be.visible');
  }

  update(description, { filePath, description: newDescription }) {
    this.openEdit(description);
    this.fillModal('Edit Attachment', {
      filePath,
      description: newDescription,
    });
    this.submitModal('Edit Attachment');
  }

  delete(description) {
    this.row(description).find('button.oxd-icon-button').eq(1).click();
    cy.contains('button', 'Yes, Delete').click();
  }

  assertDeleted(description) {
    cy.contains('.oxd-table-card', description).should('not.exist');
  }

  assertRequired() {
    cy.get('.oxd-input-field-error-message').should('contain', 'Required');
  }

  assertSuccess() {
    cy.contains('.oxd-toast', 'Successfully').should('be.visible');
  }
}

export default AttachmentsPage;
