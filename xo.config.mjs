/**
@type {import('xo').FlatXoConfig}
*/
const xoConfig = [
	{
		files: ['src/**/*.js'],
		rules: {
			// The bundle targets old browsers (ES5, Safari 7). Babel transpiles
			// syntax only, so these rules would add runtime features that
			// are not available there (String#replaceAll, the regex v flag).
			'unicorn/prefer-string-replace-all': 'off',
			'require-unicode-regexp': 'off',
			// Renaming public option names is not worth the churn.
			'unicorn/consistent-boolean-name': 'off',
		},
	},
	{
		// SVG path data is long by nature.
		files: ['src/paths.js'],
		rules: {
			'@stylistic/max-len': 'off',
		},
	},
	{
		// Tests are CommonJS and load the published UMD bundle with require().
		files: ['tests/**/*.js'],
		rules: {
			'unicorn/prefer-module': 'off',
			'unicorn/no-anonymous-default-export': 'off',
			'n/prefer-global/process': 'off',
		},
	},
];

export default xoConfig;
