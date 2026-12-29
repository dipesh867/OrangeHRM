import AdminActions from '../../../support/actions/AdminActions';
import JobTitlesPage from '../../../support/pages/Admin/JobTitlesPage';
import data from '../../../fixtures/jobTitles.json';
import { waitFor } from '../../../support/utils/intercept';

describe('Admin - Job Titles CRUD', () => {
  const adminActions = new AdminActions();
  const jobTitlesPage = new JobTitlesPage();
  const { crud } = data;

  beforeEach(() => {
    jobTitlesPage.interceptList();
    adminActions.goToJobTitles();
    waitFor('@loadJobTitles');
  });

  it('creates, reads, updates and deletes a job title', () => {
    const title = `${crud.prefix}${Date.now()}`;
    const updatedTitle = `${title}${crud.updatedSuffix}`;

    jobTitlesPage.createJobTitle({
      title,
      description: crud.description,
      note: crud.note,
    });
    jobTitlesPage.assertJobTitleVisible(title);

    jobTitlesPage.editJobTitle(title, {
      newTitle: updatedTitle,
      description: crud.updatedDescription,
      note: crud.updatedNote,
    });

    jobTitlesPage.assertJobTitleVisible(updatedTitle);
    jobTitlesPage.assertJobTitleNotVisible(title);

    jobTitlesPage.deleteJobTitle(updatedTitle);
    jobTitlesPage.assertJobTitleNotVisible(updatedTitle);
  });
});
