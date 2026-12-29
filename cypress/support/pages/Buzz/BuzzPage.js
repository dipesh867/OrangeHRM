class BuzzPage {
  postInput = '.orangehrm-buzz-create-post .oxd-buzz-post-input';
  postButton = '.orangehrm-buzz-create-post button[type="submit"]';
  sharePhotosButton = '.orangehrm-buzz-create-post-actions button';
  modal = '.orangehrm-dialog-modal';
  modalInput = '.orangehrm-dialog-modal .orangehrm-buzz-post-modal-header-text .oxd-buzz-post-input';
  modalFileInput = '.orangehrm-dialog-modal input[type="file"]';
  modalSubmitButton = "//div[contains(@class,'orangehrm-buzz-post-modal-actions')]//button[@type='submit']";
  postCard = '.orangehrm-buzz';
  postText = '.orangehrm-buzz-post-body-text';
  confirmDeleteButton = "//button[normalize-space()='Yes, Delete']";

  interceptFeed() {
    cy.intercept('GET', '**/api/v2/buzz/feed*').as('buzzFeed');
    cy.intercept('POST', '**/api/v2/buzz/posts').as('createBuzzPost');
    cy.intercept('PUT', '**/api/v2/buzz/posts/*').as('updateBuzzPost');
    cy.intercept('DELETE', '**/api/v2/buzz/shares/*').as('deleteBuzzPost');
    cy.intercept('POST', '**/api/v2/buzz/shares/*/likes').as('likeBuzzPost');
    cy.intercept('POST', '**/api/v2/buzz/shares/*/comments').as('commentBuzzPost');
    cy.intercept('POST', '**/api/v2/buzz/shares').as('shareBuzzPost');
  }

  waitForFeed() {
    cy.wait('@buzzFeed');
  }

  postByText(text) {
    return cy.contains(this.postCard, text);
  }

  selectFilter(option) {
    cy.contains('.orangehrm-post-filters-button', option).click();
    this.waitForFeed();
  }

  assertFilterSelected(option) {
    cy.contains('.orangehrm-post-filters-button', option)
      .should('have.class', 'oxd-button--label-warn');
  }

  createTextPost(text) {
    cy.get(this.postInput).type(text);
    cy.get(this.postInput).should('have.value', text);
    cy.get(this.postButton).click();
    this.waitForFeed();
    cy.get(this.postInput).should('have.value', '');
    this.assertPostVisible(text);
  }

  createPhotoPost(filePath, text) {
    cy.get(this.sharePhotosButton).first().click();
    cy.get(this.modal).should('be.visible');
    cy.get(this.modalInput).type(text);
    cy.get(this.modalInput).should('have.value', text);
    cy.get(this.modalFileInput).selectFile(filePath, { force: true });
    cy.xpath(this.modalSubmitButton).click();
    this.waitForFeed();
    cy.get(this.modal).should('not.exist');
    this.assertPostVisible(text);
  }

  assertPostVisible(text) {
    cy.contains(this.postText, text).should('be.visible');
  }

  assertPostNotVisible(text) {
    cy.contains(this.postText, text).should('not.exist');
  }

  openPostMenu(text) {
    this.postByText(text)
      .find('.orangehrm-buzz-post-header-config .oxd-icon-button')
      .click();
  }

  editPost(oldText, newText) {
    this.openPostMenu(oldText);
    cy.xpath("//p[normalize-space()='Edit Post']").click();
    cy.get(this.modalInput).clear().type(newText);
    cy.xpath(this.modalSubmitButton).click();
    cy.wait('@updateBuzzPost');
    cy.get(this.modal).should('not.exist');
    this.assertPostVisible(newText);
  }

  deletePost(text) {
    this.openPostMenu(text);
    cy.xpath("//p[normalize-space()='Delete Post']").click();
    cy.xpath(this.confirmDeleteButton).click();
    cy.wait('@deleteBuzzPost');
    this.waitForFeed();
    this.assertPostNotVisible(text);
  }

  likePost(text) {
    this.postByText(text)
      .find('.orangehrm-buzz-post-actions .orangehrm-heart-icon')
      .click();
    cy.wait('@likeBuzzPost');
  }

  commentOnPost(text, comment) {
    this.postByText(text)
      .find('.orangehrm-buzz-post-actions .oxd-icon-button')
      .eq(0)
      .click();
    this.postByText(text)
      .find('.orangehrm-buzz-comment-add input')
      .type(`${comment}{enter}`);
    cy.wait('@commentBuzzPost');
  }

  sharePost(text, comment) {
    this.postByText(text)
      .find('.orangehrm-buzz-post-actions .oxd-icon-button')
      .eq(1)
      .click();
    cy.get(this.modal).should('be.visible');
    cy.get(this.modalInput).clear().type(comment);
    cy.xpath(this.modalSubmitButton).click();
    cy.wait('@shareBuzzPost');
    this.waitForFeed();
    cy.get(this.modal).should('not.exist');
    this.assertPostVisible(comment);
  }
}

export default BuzzPage;
