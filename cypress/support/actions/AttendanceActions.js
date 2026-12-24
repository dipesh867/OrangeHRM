class AttendanceActions {
  goToPunchInOut() {
    cy.sideBar('Time');
    cy.xpath("//li[contains(@class,'oxd-topbar-body-nav-tab') and contains(normalize-space(.),'Attendance')]").click();
    cy.xpath("//a[contains(@class,'oxd-topbar-body-nav-tab-link') and normalize-space()='Punch In/Out']").click();
  }
}

export default AttendanceActions;
