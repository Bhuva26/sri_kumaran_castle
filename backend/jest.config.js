module.exports = {
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.js'],
  collectCoverageFrom: [
    'src/models/**/*.js',
    'src/middleware/**/*.js',
  ],
  coverageDirectory: 'coverage',
  clearMocks: true,
};
