import PimActions from '../../support/actions/PimActions';
import CustomFieldsPage from '../../support/pages/PIM/CustomFieldsPage';
import data from '../../fixtures/customFields.json';
import { waitFor } from '../../support/utils/intercept';

describe('PIM - Configuration - Custom Fields', () => {
  const pimActions = new PimActions();
  const customFieldsPage = new CustomFieldsPage();
  const { requiredMessage, alreadyExistsMessage, exceedMessage, add, edit, delete: del } = data;

  beforeEach(() => {
    customFieldsPage.interceptList();
    pimActions.goToCustomFields();
    waitFor('@loadCustomFields');
  });

  describe('Add Custom Field', () => {
    it('adds a custom field successfully', () => {
      const fieldName = `${add.positive.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: add.positive.screen,
        type: add.positive.type,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.deleteCustomField(fieldName);
    });

    it('adds a drop down custom field with select options', () => {
      const fieldName = `${add.dropDown.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: add.dropDown.screen,
        type: add.dropDown.type,
        selectOptions: add.dropDown.selectOptions,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.deleteCustomField(fieldName);
    });

    it('cancels add and does not create the custom field', () => {
      const fieldName = `${add.cancel.prefix}${Date.now()}`;

      customFieldsPage.clickAdd();
      customFieldsPage.fillCustomFieldForm({
        fieldName,
        screen: add.cancel.screen,
        type: add.cancel.type,
      });
      customFieldsPage.clickCancel();

      customFieldsPage.assertFieldNotVisible(fieldName);
    });

    it('shows required validation when field name is empty', () => {
      customFieldsPage.clickAdd();
      customFieldsPage.fillCustomFieldForm({
        screen: add.positive.screen,
        type: add.positive.type,
      });
      customFieldsPage.clickSave();

      customFieldsPage.assertFieldError('Field Name', requiredMessage);
    });

    it('shows required validation when screen and type are empty', () => {
      const fieldName = `${add.positive.prefix}${Date.now()}`;

      customFieldsPage.clickAdd();
      customFieldsPage.enterFieldName(fieldName);
      customFieldsPage.clickSave();

      customFieldsPage.assertFieldError('Screen', requiredMessage);
      customFieldsPage.assertFieldError('Type', requiredMessage);
    });

    it('shows validation when field name already exists', () => {
      const fieldName = `${add.duplicate.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: add.duplicate.screen,
        type: add.duplicate.type,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.clickAdd();
      customFieldsPage.fillCustomFieldForm({
        fieldName,
        screen: data.screens.contactDetails,
        type: add.duplicate.type,
      });
      customFieldsPage.clickSave();

      customFieldsPage.assertFieldError('Field Name', alreadyExistsMessage);
      customFieldsPage.clickCancel();
      customFieldsPage.deleteCustomField(fieldName);
    });

  });

  describe('Edit Custom Field', () => {
    it('updates a custom field successfully', () => {
      const fieldName = `${edit.positive.prefix}${Date.now()}`;
      const updatedName = `${fieldName}${edit.positive.updatedSuffix}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: edit.positive.screenBefore,
        type: edit.positive.typeBefore,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.editCustomField(fieldName, {
        fieldName: updatedName,
        screen: edit.positive.screenAfter,
        type: edit.positive.typeAfter,
        selectOptions: edit.positive.selectOptions,
      });

      customFieldsPage.assertFieldVisible(updatedName);
      customFieldsPage.assertFieldNotVisible(fieldName);
      customFieldsPage.deleteCustomField(updatedName);
    });

    it('cancels edit and keeps original custom field', () => {
      const fieldName = `${edit.cancel.prefix}${Date.now()}`;
      const updatedName = `${fieldName}${edit.cancel.updatedSuffix}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: edit.cancel.screen,
        type: edit.cancel.type,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.clickEdit(fieldName);
      customFieldsPage.fillCustomFieldForm({
        fieldName: updatedName,
        screen: data.screens.job,
      });
      customFieldsPage.clickCancel();

      customFieldsPage.assertFieldVisible(fieldName);
      customFieldsPage.assertFieldNotVisible(updatedName);
      customFieldsPage.deleteCustomField(fieldName);
    });

    it('shows required validation when editing field name to empty', () => {
      const fieldName = `${edit.required.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: edit.cancel.screen,
        type: data.types.textOrNumber,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.clickEdit(fieldName);
      customFieldsPage.clearFieldName();
      customFieldsPage.clickSave();

      customFieldsPage.assertFieldError('Field Name', requiredMessage);
      customFieldsPage.clickCancel();
      customFieldsPage.deleteCustomField(fieldName);
    });

    it('shows validation when editing to an existing field name', () => {
      const firstField = `${edit.duplicate.prefix}${Date.now()}`;
      const secondField = `${firstField}_OTHER`;

      customFieldsPage.createCustomField({
        fieldName: firstField,
        screen: edit.duplicate.screen,
        type: edit.duplicate.type,
      });
      customFieldsPage.createCustomField({
        fieldName: secondField,
        screen: edit.duplicate.screen,
        type: edit.duplicate.type,
      });

      customFieldsPage.clickEdit(firstField);
      customFieldsPage.enterFieldName(secondField);
      customFieldsPage.clickSave();

      customFieldsPage.assertFieldError('Field Name', alreadyExistsMessage);
      customFieldsPage.clickCancel();
      customFieldsPage.deleteCustomField(firstField);
      customFieldsPage.deleteCustomField(secondField);
    });
  });

  describe('Delete Custom Field', () => {
    it('cancels delete and keeps the custom field', () => {
      const fieldName = `${del.cancel.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: edit.cancel.screen,
        type: data.types.textOrNumber,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.clickDelete(fieldName);
      customFieldsPage.cancelDelete();

      customFieldsPage.assertFieldVisible(fieldName);
      customFieldsPage.deleteCustomField(fieldName);
    });

    it('deletes a custom field successfully', () => {
      const fieldName = `${del.positive.prefix}${Date.now()}`;

      customFieldsPage.createCustomField({
        fieldName,
        screen: edit.cancel.screen,
        type: data.types.textOrNumber,
      });
      customFieldsPage.assertFieldVisible(fieldName);

      customFieldsPage.deleteCustomField(fieldName);
      customFieldsPage.assertFieldNotVisible(fieldName);
    });
  });
});
