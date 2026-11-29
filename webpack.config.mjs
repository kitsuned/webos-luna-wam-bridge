import { fileURLToPath } from 'node:url';

const context = fileURLToPath(new URL('.', import.meta.url));

const babel = {
	loader: 'babel-loader',
	options: {
		babelrc: false,
		configFile: false,
		sourceType: 'unambiguous',
		presets: [
			['@babel/preset-env', { targets: ['Safari 6'], modules: false }],
			['@babel/preset-typescript', { onlyRemoveTypeImports: true }],
		],
	},
};

const common = {
	context,
	mode: 'production',
	target: ['web', 'es5'],
	entry: './src/index.ts',
	devtool: 'source-map',
	resolve: {
		extensions: ['.ts', '.js', '.cjs', '.json'],
		conditionNames: ['node', 'import', 'require', 'default'],
	},
	module: {
		rules: [
			{ test: /\.m?js$/, resolve: { fullySpecified: false } },
			{ test: /\.[mc]?[jt]s$/, use: babel },
		],
	},
	optimization: { minimize: false },
	performance: { hints: false },
};

export default [
	{
		...common,
		name: 'esm',
		experiments: { outputModule: true },
		output: { path: `${context}/dist`, filename: 'index.js', library: { type: 'module' } },
	},
	{
		...common,
		name: 'cjs',
		output: { path: `${context}/dist`, filename: 'index.cjs', library: { type: 'commonjs2' } },
	},
];
