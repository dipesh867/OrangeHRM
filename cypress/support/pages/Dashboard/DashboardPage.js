class DashboardPage {
  card(name) {
    return `//div[contains(@class,'orangehrm-dashboard-widget')]//p[normalize-space()='${name}']`;
  }

  assertCardVisible(name) {
    cy.xpath(this.card(name)).should('be.visible');
  }
}

export default DashboardPage;
