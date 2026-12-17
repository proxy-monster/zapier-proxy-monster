const test = require('node:test');
const assert = require('node:assert');
const zapier = require('zapier-platform-core');
const App = require('../index');

test('app definition is valid', () => {
  const errors = require('zapier-platform-core/src/tools/schema').validateApp(App);
  assert.deepStrictEqual(errors.map((e) => e.stack ?? String(e)), []);
});

test('bad token is refused by the API', async () => {
  const appTester = zapier.createAppTester(App);
  await assert.rejects(appTester(App.authentication.test, { authData: { apiToken: 'pm_live_invalid' } }));
});
