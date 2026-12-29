import PunchInOutPage from '../pages/Time/PunchInOutPage';

class AttendanceActions {
  constructor() {
    this.punchPage = new PunchInOutPage();
  }

  openAttendance(tab) {
    const urls = {
      'Punch In/Out': '/web/index.php/attendance/punchIn',
      Configuration: '/web/index.php/attendance/configure',
    };
    cy.visit(urls[tab]);
  }

  goToPunchInOut() {
    this.openAttendance('Punch In/Out');
  }

  goToAttendanceConfiguration() {
    this.openAttendance('Configuration');
  }

  ensurePunchedOut() {
    cy.xpath(this.punchPage.submitButton, { timeout: 20000 }).should('be.visible').then(($btn) => {
      if ($btn.text().includes('Out')) {
        this.punchPage.submit();
        this.punchPage.assertButton('In');
      }
    });
  }

  ensurePunchedIn() {
    this.ensurePunchedOut();
    this.punchPage.submit();
    this.punchPage.assertButton('Out');
  }
}

export default AttendanceActions;
