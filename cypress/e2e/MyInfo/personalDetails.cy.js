import MyInfoActions from '../../support/actions/MyInfoActions';
import PersonalDetailsPage from '../../support/pages/MyInfo/PersonalDetailsPage';
import AttachmentsPage from '../../support/pages/MyInfo/AttachmentsPage';
import PersonalDetailsData from '../../fixtures/PersonalDetailsData';
import { waitFor } from '../../support/utils/intercept';

describe('My Info - Personal Details', () => {
  const actions = new MyInfoActions();
  const personalPage = new PersonalDetailsPage();
  const attachmentsPage = new AttachmentsPage();

  beforeEach(() => {
    cy.intercept('PUT', '**/api/v2/pim/employees/*/personal-details').as('updatePersonal');
    cy.intercept('POST', '**/api/v2/pim/employees/*/screen/personal/attachments').as('createAttachment');
    cy.intercept('PUT', '**/api/v2/pim/employees/*/screen/personal/attachments/*').as('updateAttachment');
    cy.intercept('DELETE', '**/api/v2/pim/employees/*/screen/personal/attachments*').as('deleteAttachment');
    actions.goToPersonalDetails();
    personalPage.assertTitle('Personal Details');
    attachmentsPage.assertTitle('Attachments');
  });

  it('updates personal details successfully', () => {
    const data = PersonalDetailsData.valid;

    personalPage.fill(data);
    personalPage.submit();
    waitFor('@updatePersonal');
    personalPage.assertSuccess();
    personalPage.assertSaved(data);
  });

  it('shows required error when first or last name is missing', () => {
    personalPage.clearName();
    personalPage.submit();
    personalPage.assertRequired();
    cy.get('@updatePersonal.all').should('have.length', 0);
  });

  it('does not submit when date of birth is later than today', () => {
    personalPage.fill({ birthday: PersonalDetailsData.futureBirthday });
    personalPage.submit();
    personalPage.assertNotSubmitted();
  });

  it('adds an attachment', () => {
    const data = PersonalDetailsData.attachment;

    attachmentsPage.upload({ filePath: data.filePath, description: data.description });
    waitFor('@createAttachment');
    attachmentsPage.assertRow(data.fileName, data.description);
  });

  it('tracks missing document submission', () => {
    attachmentsPage.openAdd();
    attachmentsPage.fillModal('Add Attachment', { description: 'Missing document' });
    attachmentsPage.submitModal('Add Attachment');
    attachmentsPage.assertRequired();
    cy.get('@createAttachment.all').should('have.length', 0);
  });

  it('updates an attachment', () => {
    const data = PersonalDetailsData.attachment;
    const original = `${data.description} edit`;

    attachmentsPage.upload({ filePath: data.filePath, description: original });
    waitFor('@createAttachment');
    attachmentsPage.assertRow(data.fileName, original);

    attachmentsPage.update(original, {
      filePath: data.filePath,
      description: data.updatedDescription,
    });
    waitFor('@updateAttachment');
    attachmentsPage.assertRow(data.fileName, data.updatedDescription);
  });

  it('deletes an attachment', () => {
    const data = PersonalDetailsData.attachment;
    const description = `${data.description} delete`;

    attachmentsPage.upload({ filePath: data.filePath, description });
    waitFor('@createAttachment');
    attachmentsPage.assertRow(data.fileName, description);

    attachmentsPage.delete(description);
    waitFor('@deleteAttachment');
    attachmentsPage.assertDeleted(description);
  });
});
