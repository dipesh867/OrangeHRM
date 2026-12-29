import AdminActions from '../../../support/actions/AdminActions';
import JobTitlesPage from '../../../support/pages/Admin/JobTitlesPage';
import data from '../../../fixtures/jobTitles.json';
import { waitFor } from '../../../support/utils/intercept';

describe('Admin - Job Titles', () => {
  const adminActions = new AdminActions();
  const jobTitlesPage = new JobTitlesPage();
  const { add, edit, delete: del } = data;

  beforeEach(() => {
    jobTitlesPage.interceptList();
    adminActions.goToJobTitles();
    waitFor('@loadJobTitles');
  });

  describe('Add Job Title', () => {
    it('adds a job title successfully', () => {
      const title = `${add.positive.prefix}${Date.now()}`;

      jobTitlesPage.createJobTitle({
        title,
        description: add.positive.description,
        note: add.positive.note,
      });

      jobTitlesPage.assertJobTitleVisible(title);
    });

    it('cancels add and does not create the job title', () => {
      const title = `${add.cancel.prefix}${Date.now()}`;

      jobTitlesPage.clickAdd();
      jobTitlesPage.fillJobTitleForm({
        title,
        description: add.cancel.description,
      });
      jobTitlesPage.clickCancel();

      jobTitlesPage.assertJobTitleNotVisible(title);
    });

    it('shows required validation when job title is empty', () => {
      jobTitlesPage.clickAdd();
      jobTitlesPage.clickSave();

      jobTitlesPage.assertFieldError('Job Title', add.empty.requiredMessage);
    });

    it('shows validation when job title already exists', () => {
      const title = `${add.duplicate.prefix}${Date.now()}`;

      jobTitlesPage.createJobTitle({ title });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.clickAdd();
      jobTitlesPage.enterJobTitle(title);
      jobTitlesPage.clickSave();

      jobTitlesPage.assertFieldError('Job Title', add.duplicate.existsMessage);
    });
  });

  describe('Edit Job Title', () => {
    it('updates a job title successfully', () => {
      const title = `${edit.positive.prefix}${Date.now()}`;
      const updatedTitle = `${title}${edit.positive.updatedSuffix}`;

      jobTitlesPage.createJobTitle({ title, description: edit.positive.descriptionBefore });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.editJobTitle(title, {
        newTitle: updatedTitle,
        description: edit.positive.descriptionAfter,
        note: edit.positive.noteAfter,
      });

      jobTitlesPage.assertJobTitleVisible(updatedTitle);
      jobTitlesPage.assertJobTitleNotVisible(title);
    });

    it('cancels edit and keeps original job title', () => {
      const title = `${edit.cancel.prefix}${Date.now()}`;
      const updatedTitle = `${title}${edit.cancel.updatedSuffix}`;

      jobTitlesPage.createJobTitle({ title });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.clickEdit(title);
      jobTitlesPage.fillJobTitleForm({
        title: updatedTitle,
        description: edit.cancel.description,
      });
      jobTitlesPage.clickCancel();

      jobTitlesPage.assertJobTitleVisible(title);
      jobTitlesPage.assertJobTitleNotVisible(updatedTitle);
    });

    it('shows required validation when editing job title to empty', () => {
      const title = `${edit.empty.prefix}${Date.now()}`;

      jobTitlesPage.createJobTitle({ title });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.clickEdit(title);
      jobTitlesPage.clearJobTitle();
      jobTitlesPage.clickSave();

      jobTitlesPage.assertFieldError('Job Title', edit.empty.requiredMessage);
    });
  });

  describe('Delete Job Title', () => {
    it('cancels delete and keeps the job title', () => {
      const title = `${del.cancel.prefix}${Date.now()}`;

      jobTitlesPage.createJobTitle({ title });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.clickDelete(title);
      jobTitlesPage.cancelDelete();

      jobTitlesPage.assertJobTitleVisible(title);
    });

    it('deletes a job title successfully', () => {
      const title = `${del.positive.prefix}${Date.now()}`;

      jobTitlesPage.createJobTitle({ title });
      jobTitlesPage.assertJobTitleVisible(title);

      jobTitlesPage.deleteJobTitle(title);
      jobTitlesPage.assertJobTitleNotVisible(title);
    });
  });
});
