export default class PersonalDetailsData {
  static valid = {
    middleName: 'Test',
    otherId: 'E102',
    drivingLicenseNo: 'DL-12345',
    drivingLicenseExpiredDate: '2030-12-31',
    birthday: '1990-01-15',
    maritalStatus: 'Single',
    gender: 'Male',
  };

  static futureBirthday = new Date(Date.now() + 365 * 86400000)
    .toISOString()
    .slice(0, 10);

  static attachment = {
    fileName: 'data1.png',
    filePath: 'cypress/fixtures/data1.png',
    description: 'Profile document',
    updatedDescription: 'Updated profile document',
  };
}
