class PimActions {
  goToCustomFields() {
    cy.sideBar('PIM');
    cy.xpath("//li[contains(@class,'oxd-topbar-body-nav-tab') and contains(normalize-space(.),'Configuration')]").click();
    cy.xpath("//a[contains(@class,'oxd-topbar-body-nav-tab-link') and normalize-space()='Custom Fields']").click();
  }
}

export default PimActions;
