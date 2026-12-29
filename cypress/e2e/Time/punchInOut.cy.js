import AttendanceActions from '../../support/actions/AttendanceActions';
import PunchInOutPage from '../../support/pages/Time/PunchInOutPage';
import PunchInOutData from '../../fixtures/PunchInOutData';

describe('Time - Attendance - Punch In/Out', () => {
  const actions = new AttendanceActions();
  const punchPage = new PunchInOutPage();

  beforeEach(() => {
    cy.login();
    actions.goToPunchInOut();
  });

  it('punches in', () => {
    actions.ensurePunchedOut();
    punchPage.submit();
    punchPage.assertButton('Out');
  });

  it('punches out', () => {
    actions.ensurePunchedIn();
    punchPage.submit();
    punchPage.assertButton('In');
  });

  it('punches in and out with notes', () => {
    const data = PunchInOutData.valid;

    actions.ensurePunchedOut();
    punchPage.fillNote(data.inNote);
    punchPage.submit();
    punchPage.assertButton('Out');

    punchPage.fillNote(data.outNote);
    punchPage.submit();
    punchPage.assertButton('In');
  });

  it('does not punch out when time is earlier than punch in', () => {
    actions.ensurePunchedIn();
    punchPage.fillTime('01:00 AM');
    punchPage.submit();
    cy.contains('Punch out Time Should Be Later Than Punch in Time').should('be.visible');
    punchPage.assertButton('Out');
  });
});
