import { waitFor } from '../../utils/intercept';

class CustomFieldsPage {
  addButton = "//button[normalize-space()='Add']";
  fieldNameInput = "//label[text()='Field Name']/../following-sibling::div//input";
  screenSelect = "//label[text()='Screen']/../following-sibling::div//div[contains(concat(' ', normalize-space(@class), ' '), ' oxd-select-text ')]";
  typeSelect = "//label[text()='Type']/../following-sibling::div//div[contains(concat(' ', normalize-space(@class), ' '), ' oxd-select-text ')]";
  selectOptionsInput = "//label[text()='Select Options']/../following-sibling::div//input";
  selectOption = "//div[contains(concat(' ', normalize-space(@class), ' '), ' oxd-select-dropdown ')]//div[contains(concat(' ', normalize-space(@class), ' '), ' oxd-select-option ')]";
  saveButton = "//button[@type='submit']";
  cancelButton = "//button[normalize-space()='Cancel']";
  confirmDeleteButton = "//button[normalize-space()='Yes, Delete']";
  cancelDeleteButton = "//button[normalize-space()='No, Cancel']";
  tableBody = '.oxd-table-body';
  tableCard = '.oxd-table-card';
  nameCell = '.oxd-table-cell:nth-child(2)';
  listUrl = '/pim/listCustomFields';

  clickAdd() {
    cy.xpath(this.addButton).click();
  }

  enterFieldName(fieldName) {
    cy.xpath(this.fieldNameInput).clear().type(fieldName);
  }

  clearFieldName() {
    cy.xpath(this.fieldNameInput).clear();
  }

  selectDropdown(selectXpath, option) {
    cy.xpath(selectXpath).click();
    cy.xpath(this.selectOption)
      .filter((_, el) => el.innerText.trim() === option)
      .click();
  }

  selectScreen(screen) {
    this.selectDropdown(this.screenSelect, screen);
  }

  selectType(type) {
    this.selectDropdown(this.typeSelect, type);
  }

  enterSelectOptions(options) {
    cy.xpath(this.selectOptionsInput).clear().type(options);
  }

  clickSave() {
    cy.xpath(this.saveButton).click();
  }

  clickCancel() {
    cy.xpath(this.cancelButton).click();
    waitFor('@loadCustomFields');
  }

  fillCustomFieldForm({ fieldName, screen, type, selectOptions }) {
    if (fieldName !== undefined) {
      this.enterFieldName(fieldName);
    }
    if (screen) {
      this.selectScreen(screen);
    }
    if (type) {
      this.selectType(type);
    }
    if (selectOptions) {
      this.enterSelectOptions(selectOptions);
    }
  }

  interceptList() {
    cy.intercept('GET', '**/api/v2/pim/custom-fields?*').as('loadCustomFields');
  }

  waitForListPage() {
    cy.url().should('include', this.listUrl);
    cy.get(this.tableBody).should('be.visible');
  }

  createCustomField(field) {
    this.clickAdd();
    this.fillCustomFieldForm(field);
    this.clickSave();
    this.waitForListPage();
  }

  editCustomField(fieldName, field) {
    this.clickEdit(fieldName);
    this.fillCustomFieldForm(field);
    this.clickSave();
    waitFor('@loadCustomFields');
    this.waitForListPage();
  }

  deleteCustomField(fieldName) {
    this.clickDelete(fieldName);
    this.confirmDelete();
    waitFor('@loadCustomFields');
  }

  assertFieldVisible(fieldName) {
    this.searchInPages(fieldName, true);
  }

  assertFieldNotVisible(fieldName) {
    this.searchInPages(fieldName, false);
  }

  goToFirstPage() {
    cy.get('body').then(($body) => {
      const selected = $body.find('.oxd-pagination-page-item--page-selected').text().trim();
      if (selected && selected !== '1') {
        cy.get('.oxd-pagination-page-item--page')
          .filter((_, el) => el.innerText.trim() === '1')
          .click();
        waitFor('@loadCustomFields');
      }
    });
  }

  searchInPages(fieldName, shouldExist) {
    this.waitForListPage();
    this.goToFirstPage();

    const checkPage = () => {
      cy.get(this.tableBody).should('be.visible');
      cy.get('body').then(($body) => {
        const found = [...$body.find(`${this.tableCard} ${this.nameCell}`)]
          .some((el) => el.innerText.trim() === fieldName);

        if (found) {
          if (!shouldExist) {
            throw new Error(`"${fieldName}" should not be present, but was found`);
          }
          return;
        }

        const next = $body
          .find('button.oxd-pagination-page-item--previous-next')
          .filter((_, btn) => !!btn.querySelector('.bi-chevron-right'));

        if (next.length) {
          cy.wrap(next).click();
          waitFor('@loadCustomFields');
          checkPage();
          return;
        }

        if (shouldExist) {
          throw new Error(`"${fieldName}" was not found in the list`);
        }
      });
    };

    checkPage();
  }

  clickEdit(fieldName) {
    this.assertFieldVisible(fieldName);
    cy.contains(`${this.tableCard} ${this.nameCell}`, fieldName)
      .parents(this.tableCard)
      .find('.bi-pencil-fill')
      .click();
  }

  clickDelete(fieldName) {
    this.assertFieldVisible(fieldName);
    cy.contains(`${this.tableCard} ${this.nameCell}`, fieldName)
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

export default CustomFieldsPage;
