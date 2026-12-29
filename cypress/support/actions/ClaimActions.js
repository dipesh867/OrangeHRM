class ClaimActions {
  goToClaimEvents() {
    cy.sideBar('Claim');
    cy.xpath("//li[contains(@class,'oxd-topbar-body-nav-tab') and contains(normalize-space(.),'Configuration')]").click();
    cy.xpath("//a[contains(@class,'oxd-topbar-body-nav-tab-link') and normalize-space()='Events']").click();
  }
}

export default ClaimActions;
