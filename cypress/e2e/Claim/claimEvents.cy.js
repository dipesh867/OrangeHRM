import ClaimActions from '../../support/actions/ClaimActions';
import ClaimEventsPage from '../../support/pages/Claim/ClaimEventsPage';
import data from '../../fixtures/claimEvents.json';

describe('Claim - Configuration - Events', () => {
  const claimActions = new ClaimActions();
  const claimEventsPage = new ClaimEventsPage();
  const { requiredMessage, alreadyExistsMessage, searchNotFoundName, add, search, edit, delete: del } = data;

  beforeEach(() => {
    claimEventsPage.interceptList();
    claimActions.goToClaimEvents();
    claimEventsPage.waitForList();
  });

  describe('Add Event', () => {
    it('adds an event successfully', () => {
      const name = `${add.positive.prefix}${Date.now()}`;

      claimEventsPage.createEvent({
        name,
        description: add.positive.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.deleteEvent(name);
    });

    it('shows required validation when event name is empty', () => {
      claimEventsPage.clickAdd();
      claimEventsPage.clickSave();

      claimEventsPage.assertFieldError('Event Name', requiredMessage);
    });

    it('shows validation when event name already exists', () => {
      const name = `${add.duplicate.prefix}${Date.now()}`;

      claimEventsPage.createEvent({
        name,
        description: add.duplicate.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.clickAdd();
      claimEventsPage.fillEventForm({ name });
      claimEventsPage.clickSave();

      claimEventsPage.assertFieldError('Event Name', alreadyExistsMessage);
      claimEventsPage.clickCancel();
      claimEventsPage.searchEvent(name);
      claimEventsPage.deleteEvent(name);
    });
  });

  describe('Search Event', () => {
    it('finds an existing event', () => {
      const name = `${search.prefix}${Date.now()}`;

      claimEventsPage.createEvent({
        name,
        description: search.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.deleteEvent(name);
    });

    it('shows no result for non existing event', () => {
      claimEventsPage.searchEvent(searchNotFoundName);
      claimEventsPage.assertEventNotVisible(searchNotFoundName);
    });
  });

  describe('Edit Event', () => {
    it('updates an event successfully', () => {
      const name = `${edit.positive.prefix}${Date.now()}`;
      const updatedName = `${name}${edit.positive.updatedSuffix}`;

      claimEventsPage.createEvent({
        name,
        description: edit.positive.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.clickEdit(name);
      claimEventsPage.fillEventForm({
        name: updatedName,
        description: edit.positive.updatedDescription,
      });
      claimEventsPage.clickSave();
      claimEventsPage.waitForList();

      claimEventsPage.searchEvent(updatedName);
      claimEventsPage.assertEventVisible(updatedName);
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventNotVisible(name);

      claimEventsPage.searchEvent(updatedName);
      claimEventsPage.deleteEvent(updatedName);
    });

    it('shows required validation when editing event name to empty', () => {
      const name = `${edit.required.prefix}${Date.now()}`;

      claimEventsPage.createEvent({
        name,
        description: edit.required.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.clickEdit(name);
      claimEventsPage.clearEventName();
      claimEventsPage.clickSave();

      claimEventsPage.assertFieldError('Event Name', requiredMessage);
      claimEventsPage.clickCancel();
      claimEventsPage.searchEvent(name);
      claimEventsPage.deleteEvent(name);
    });
  });

  describe('Delete Event', () => {
    it('deletes an event successfully', () => {
      const name = `${del.positive.prefix}${Date.now()}`;

      claimEventsPage.createEvent({
        name,
        description: del.positive.description,
      });
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventVisible(name);

      claimEventsPage.deleteEvent(name);
      claimEventsPage.searchEvent(name);
      claimEventsPage.assertEventNotVisible(name);
    });
  });
});
