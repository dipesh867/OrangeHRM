# OrangeHRM Cypress Automation Project

## Project Overview

This project automates end-to-end testing of the OrangeHRM application using Cypress and JavaScript.

The following modules are covered:

- Login
- Profile
- Job Titles
- Custom Fields

## Project Organization

The project is divided into four main folders:

- **e2e:** Contains automation test cases for Login, Profile, Job Titles, and Custom Fields.
- **fixtures:** Stores external test data. CSV files are used for login testing, while JSON files are used for the other modules.
- **pages:** Contains Page Object Model (POM) classes for each page. These classes manage element locators and page actions, which are called from the test scripts.
- **support:** Contains reusable functions, classes, and custom commands. A custom `login()` command is used to handle authentication, while reusable functions help with common operations such as navigating to specific tabs.

## Automation Approach

Login testing uses Data-Driven Testing (DDT) with CSV files to cover different combinations of valid and invalid credentials.

For the other modules, JSON files provide the required test data. Since authentication is required, a custom `login()` command is called inside the `beforeEach` hook to log in before each test.

The test scripts in the `e2e` folder use page classes from the `pages` folder and reusable functions and commands from the `support` folder. This reduces code duplication and makes the automation easier to maintain.

## How to Run the Project

**1. Install dependencies**

```bash
npm install
```

**2. Open Cypress Test Runner**

```bash
npx cypress open
```

Select E2E Testing, choose a browser, and select the test file you want to execute.

**3. Run all tests in headless mode**

```bash
npx cypress run
```

## Technologies Used

- Cypress
- JavaScript
- XPath
- CSV and JSON
- Page Object Model (POM)
- Data-Driven Testing (DDT)