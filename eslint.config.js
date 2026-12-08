const sonarjs = require("eslint-plugin-sonarjs");

module.exports = [
  {
    ignores: ["node_modules/**", "coverage/**", "database/**", "logs/**", "*.sqlite"]
  },
  {
    files: ["**/*.js"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "commonjs"
    },
    plugins: {
      sonarjs
    },
    rules: {
      "complexity": ["warn", 6],
      "max-lines-per-function": ["warn", { "max": 40, "skipBlankLines": true, "skipComments": true }],
      "max-depth": ["warn", 3],
      "no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
      "no-console": "warn",
      "eqeqeq": ["error", "always"],
      "no-var": "error",
      "prefer-const": "error",
      "no-eval": "error",
      "sonarjs/cognitive-complexity": ["warn", 10],
      "sonarjs/no-duplicate-string": ["warn", { "threshold": 3 }],
      "sonarjs/no-identical-functions": "error"
    }
  }
];
