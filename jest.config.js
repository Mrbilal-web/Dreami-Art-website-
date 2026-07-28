module.exports = {
  testEnvironment: "jsdom",
  testMatch: ["**/tests/**/*.test.js"],
  setupFiles: ["<rootDir>/tests/helpers/jest-setup.js"],
  collectCoverageFrom: [
    "script.js",
    "about/script.js",
    "service/script.js",
    "Perloder/script.js"
  ],
  coverageReporters: ["text", "lcov"],
  coverageDirectory: "coverage"
};
