class AdminActions {
  goToJobTitles() {
    cy.sideBar('Admin');
    cy.xpath("//span[normalize-space()='Job']").click();
    cy.xpath("//a[text()='Job Titles']").click();
  }
}

export default AdminActions;
