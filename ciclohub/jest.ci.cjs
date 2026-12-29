const { jest: unit } = require("./package.json");

module.exports = {
  ...unit,
  testRegex: [unit.testRegex, "\\.e2e-spec\\.ts$"],
  coverageReporters: ["text", "html", "lcovonly", "json-summary", "cobertura"],
  reporters: [
    "default",
    "github-actions",
    [
      "jest-junit",
      {
        outputDirectory: "reports",
        addFileAttribute: "true",
        reportTestSuiteErrors: "true",
      },
    ],
  ],
};
