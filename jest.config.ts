const { getJestProjectsAsync } = require("@nx/jest");

module.exports = async () => ({
  projects: await getJestProjectsAsync(),
  modulePathIgnorePatterns: ["__data__"],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
});
