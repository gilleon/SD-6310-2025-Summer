import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
	{
		files: ["**/*.{js,mjs,cjs}"],
		rules: {
			"no-unused-vars": "error",
			"no-var": "error",
      "no-console": ["warn", { allow: ["error"] }],
      "no-useless-catch": "error",
      "prefer-const": "warn",
		},
	},
	{
		files: ["**/*.test.js"],
		languageOptions: {
			globals: {
				...globals.jest,
				...globals.node,
			},
		},
	},
]);