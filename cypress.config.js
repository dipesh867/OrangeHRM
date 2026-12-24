const { defineConfig } = require("cypress");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { parse } = require("csv-parse/sync");

module.exports = defineConfig({
  defaultCommandTimeout: 8000,
  requestTimeout: 30000,
  e2e: {
    baseUrl: "https://opensource-demo.orangehrmlive.com",
    setupNodeEvents(on, config) {
      const csv = readFileSync(
        join(__dirname, "cypress/fixtures/loginData.csv"),
        "utf8"
      );
      const loginData = parse(csv, {
        columns: true,
        skip_empty_lines: true,
        trim: true,
      });

      config.expose = { ...config.expose, loginData };

      return config;
    },
    screenshotOnRunFailure: true
  },
});

