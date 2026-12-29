import DashboardActions from '../../support/actions/DashboardActions';
import DashboardPage from '../../support/pages/Dashboard/DashboardPage';
import data from '../../fixtures/dashboard.json';

describe('Dashboard', () => {
  const dashboardActions = new DashboardActions();
  const dashboardPage = new DashboardPage();

  beforeEach(() => {
    dashboardActions.goToDashboard();
  });

  it('shows Time at Work card', () => {
    dashboardPage.assertCardVisible(data.cards[0]);
  });

  it('shows My Actions card', () => {
    dashboardPage.assertCardVisible(data.cards[1]);
  });

  it('shows Quick Launch card', () => {
    dashboardPage.assertCardVisible(data.cards[2]);
  });

  it('shows Buzz Latest Posts card', () => {
    dashboardPage.assertCardVisible(data.cards[3]);
  });

  it('shows Employees on Leave Today card', () => {
    dashboardPage.assertCardVisible(data.cards[4]);
  });

  it('shows Employee Distribution by Sub Unit card', () => {
    dashboardPage.assertCardVisible(data.cards[5]);
  });

  it('shows Employee Distribution by Location card', () => {
    dashboardPage.assertCardVisible(data.cards[6]);
  });
});
