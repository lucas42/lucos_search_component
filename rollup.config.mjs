import resolve from '@rollup/plugin-node-resolve';

// Imports a CSS file as a string.
const css = {
	name: 'css-string',
	transform(code, id) {
		if (id.endsWith('.css')) return { code: `export default ${JSON.stringify(code)};`, map: { mappings: '' } };
	},
};

export default {
	input: 'index.js',
	output: {
		file: 'dist/index.js',
		format: 'esm'
	},
	plugins: [ 
		resolve(),
		css,
	],
};