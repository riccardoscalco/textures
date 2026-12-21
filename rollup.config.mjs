import {readFileSync} from 'node:fs';
import {babel} from '@rollup/plugin-babel';
import terser from '@rollup/plugin-terser';

const pkg = JSON.parse(readFileSync(new URL('package.json', import.meta.url), 'utf8'));

const babelPlugin = () => babel({
	babelHelpers: 'bundled',
	exclude: ['node_modules/**'],
});

const config = [
	{
		input: 'src/main.js',
		output: {
			name: 'textures',
			file: pkg.main,
			format: 'umd',
		},
		plugins: [
			babelPlugin(),
			terser({ecma: 5, safari10: true}),
		],
	},
	{
		input: 'src/main.js',
		output: {file: pkg.module, format: 'es'},
		plugins: [
			babelPlugin(),
		],
	},
];

export default config;
