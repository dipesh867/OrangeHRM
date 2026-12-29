import { waitFor } from '../../utils/intercept';

class JobTitlesPage {
  addButton = "//button[normalize-space()='Add']";
  jobTitleInput = "//label[text()='Job Title']/../following-sibling::div//input";
  jobDescriptionInput = "//label[text()='Job Description']/../following-sibling::div//textarea";
  noteInput = "//label[text()='Note']/../following-sibling::div//textarea";
  saveButton = "//button[@type='submit']";
  cancelButton = "//button[normalize-space()='Cancel']";
  confirmDeleteButton = "//button[normalize-space()='Yes, Delete']";
  cancelDeleteButton = "//button[normalize-space()='No, Cancel']";
  tableBody = '.oxd-table-body';
  tableCard = '.oxd-table-card';
  titleCell = '.oxd-table-cell:nth-child(2)';
  listUrl = '/admin/viewJobTitleList';

  clickAdd() {
    cy.xpath(this.addButton).click();
  }

  enterJobTitle(title) {
    cy.xpath(this.jobTitleInput).clear().type(title);
  }

  clearJobTitle() {
    cy.xpath(this.jobTitleInput).clear();
  }

  enterJobDescription(description) {
    cy.xpath(this.jobDescriptionInput).clear().type(description);
  }

  enterNote(note) {
    cy.xpath(this.noteInput).clear().type(note);
  }

  clickSave() {
    cy.xpath(this.saveButton).click();
  }

  clickCancel() {
    cy.xpath(this.cancelButton).click();
  }

  fillJobTitleForm({ title, description, note }) {
    if (title) {
      this.enterJobTitle(title);
    }
    if (description) {
      this.enterJobDescription(description);
    }
    if (note) {
      this.enterNote(note);
    }
  }

  interceptList() {
    cy.intercept('GET', '**/api/v2/admin/job-titles*').as('loadJobTitles');
  }

  waitForListPage() {
    cy.url().should('include', this.listUrl);
    cy.get(this.tableBody).should('be.visible');
  }

  createJobTitle({ title, description, note }) {
    this.clickAdd();
    this.fillJobTitleForm({ title, description, note });
    this.clickSave();
    waitFor('@loadJobTitles');
    this.waitForListPage();
  }

  editJobTitle(title, { newTitle, description, note }) {
    this.clickEdit(title);
    this.fillJobTitleForm({ title: newTitle, description, note });
    this.clickSave();
    waitFor('@loadJobTitles');
    this.waitForListPage();
  }

  deleteJobTitle(title) {
    this.clickDelete(title);
    this.confirmDelete();
    waitFor('@loadJobTitles');
  }

  assertJobTitleVisible(title) {
    this.searchInPages(title, true);
  }

  assertJobTitleNotVisible(title) {
    this.searchInPages(title, false);
  }

  goToFirstPage() {
    cy.get('body').then(($body) => {
      const selected = $body.find('.oxd-pagination-page-item--page-selected').text().trim();
      if (selected && selected !== '1') {
        cy.get('.oxd-pagination-page-item--page')
          .filter((_, el) => el.innerText.trim() === '1')
          .click();
        waitFor('@loadJobTitles');
      }
    });
  }

  searchInPages(title, shouldExist) {
    this.waitForListPage();
    this.goToFirstPage();

    const checkPage = () => {
      cy.get(this.tableBody).should('be.visible');
      cy.get('body').then(($body) => {
        const found = [...$body.find(`${this.tableCard} ${this.titleCell}`)]
          .some((el) => el.innerText.trim() === title);

        if (found) {
          if (!shouldExist) {
            throw new Error(`"${title}" should not be present, but was found`);
          }
          return;
        }

        const next = $body
          .find('button.oxd-pagination-page-item--previous-next')
          .filter((_, btn) => !!btn.querySelector('.bi-chevron-right'));

        if (next.length) {
          cy.wrap(next).click();
          waitFor('@loadJobTitles');
          checkPage();
          return;
        }

        if (shouldExist) {
          throw new Error(`"${title}" was not found in the list`);
        }
      });
    };

    checkPage();
  }

  clickEdit(title) {
    this.assertJobTitleVisible(title);
    cy.contains(`${this.tableCard} ${this.titleCell}`, title)
      .parents(this.tableCard)
      .find('.bi-pencil-fill')
      .click();
  }

  clickDelete(title) {
    this.assertJobTitleVisible(title);
    cy.contains(`${this.tableCard} ${this.titleCell}`, title)
      .parents(this.tableCard)
      .find('.bi-trash')
      .click();
  }

  confirmDelete() {
    cy.xpath(this.confirmDeleteButton).click();
  }

  cancelDelete() {
    cy.xpath(this.cancelDeleteButton).click();
  }

  fieldError(label) {
    return cy.xpath(`//label[normalize-space()='${label}']/ancestor::div[contains(@class,'oxd-input-group')]//span[contains(@class,'oxd-input-field-error-message')]`);
  }

  assertFieldError(label, message) {
    this.fieldError(label).should('have.text', message);
  }
}

export default JobTitlesPage;
