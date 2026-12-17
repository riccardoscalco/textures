// Guards the public contract of the published files in dist/.
// Consumers depend on these, so a change here means a breaking release.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const url = require('node:url');
const vm = require('node:vm');
const tape = require('tape');
const pkg = require('../package.json');

const root = path.join(__dirname, '..');
const api = ['circles', 'lines', 'paths'];

const hasApi = (t, textures) => {
	t.equal(typeof textures, 'object', 'textures is exported');
	if (!textures) {
		return;
	}

	for (const name of api) {
		t.equal(typeof textures[name], 'function', `textures.${name} is a function`);
		t.equal(typeof textures[name]().url, 'function', `textures.${name}().url is a function`);
	}
};

tape('package.json points to the published files', t => {
	t.equal(pkg.main, 'dist/textures.js');
	t.equal(pkg.module, 'dist/textures.esm.js');
	t.equal(pkg.exports, undefined, 'no "exports" field (it would block deep imports)');
	t.notEqual(pkg.type, 'module', 'package stays CommonJS by default');
	t.end();
});

tape('UMD bundle works with require()', t => {
	hasApi(t, require(path.join(root, pkg.main)));
	t.end();
});

tape('UMD bundle exposes the global "textures" in a <script> context', t => {
	const code = fs.readFileSync(path.join(root, pkg.main), 'utf8');
	const context = {};
	context.self = context;
	vm.runInNewContext(code, context);
	hasApi(t, context.textures);
	t.end();
});

tape('ESM bundle has a default export with the same API', async t => {
	// Copy to .mjs so Node loads it as ESM, as bundlers do via the "module" field.
	const temporary = path.join(os.tmpdir(), `textures-${process.pid}.mjs`);
	fs.copyFileSync(path.join(root, pkg.module), temporary);
	try {
		const module = await import(url.pathToFileURL(temporary).href);
		hasApi(t, module.default);
	} finally {
		fs.unlinkSync(temporary);
	}
});
