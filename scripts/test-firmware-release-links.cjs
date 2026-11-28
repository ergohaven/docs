// Deterministic regression controls; --live also checks GitHub's actual release API
const assert = require('node:assert/strict');
const { parseFirmwareLink, resolveRmk, resolveQmk } = require('../assets/js/firmware-release-links.js');
const models = ['phenom', 'phenom-mini', 'phenom-micro'];
const url = (model, tag) => `https://github.com/ergohaven/rmk/releases/download/${tag}/${model}-${tag}.zip`;
const entries = models.map(model => parseFirmwareLink(url(model, 'v0.3.0')));
assert.deepEqual(entries.map(entry => entry.key), models);
const release = (tag, keys = models, extra = {}) => ({ tag_name: tag, draft: false, prerelease: false, assets: keys.map(model => ({ name: `${model}-${tag}.zip`, state: 'uploaded', size: 123, browser_download_url: url(model, tag) })), ...extra });
const resolved = resolveRmk(entries, [release('v0.2.0'), release('v0.3.0')]);
assert.deepEqual(resolved.map(r => r.tag), models.map(() => 'v0.3.0'));
assert.deepEqual(resolveRmk(entries, [release('v0.4.0', ['phenom']), release('v0.3.0')]).map(r => r.tag), ['v0.4.0', 'v0.3.0', 'v0.3.0']);
assert.deepEqual(resolveRmk(entries, [release('v0.4.0', models, { prerelease: true }), release('v0.3.0')]).map(r => r.tag), models.map(() => 'v0.3.0'));
assert.deepEqual(resolveRmk(entries, [release('v0.4.0', models, { draft: true })]), []);
const malicious = release('v0.3.0'); malicious.assets[0].browser_download_url = 'https://example.com/phenom-v0.3.0.zip';
assert.equal(resolveRmk(entries, [malicious]).length, 2);
const duplicate = release('v0.3.0'); duplicate.assets.push(duplicate.assets[0]);
assert.equal(resolveRmk(entries, [duplicate]).length, 2);
assert.equal(parseFirmwareLink(url('phenom', 'v0.3.0') + '?download=1'), null);
assert.equal(parseFirmwareLink('https://github.com/another/rmk/releases/download/v0.3.0/phenom-v0.3.0.zip'), null);
const k04 = parseFirmwareLink(url('k04', 'v0.1.9'));
assert.equal(resolveRmk([k04], [release('v0.3.0', ['phenom']), release('v0.1.9', ['k04'])])[0].tag, 'v0.1.9');
const qmk = parseFirmwareLink('https://github.com/ergohaven/vial-qmk/releases/download/4.0.6/4.0.6_phenom_v1.uf2');
assert.equal(qmk.key, 'phenom_v1');
assert.equal(resolveQmk([qmk], [{ tag_name: '4.0.6', draft: false, prerelease: false, assets: [{ name: '4.0.6_phenom_v1.uf2', state: 'uploaded', size: 1, browser_download_url: qmk.fallbackUrl }] }])[0].tag, '4.0.6');
// Two-component tags and a release-version reset must follow publication order.
assert.ok(parseFirmwareLink(url('k04', 'v0.4')));
const qmkUrl = (key, tag) => `https://github.com/ergohaven/vial-qmk/releases/download/${tag}/${tag}_${key}.uf2`;
const qmkRelease = (tag, keys, date, extra = {}) => ({tag_name: tag, draft: false, prerelease: false, published_at: date, assets: keys.map(key => ({name: `${tag}_${key}.uf2`, state: 'uploaded', size: 123, browser_download_url: qmkUrl(key, tag)})), ...extra});
const currentKeys = ['phenom_v1', 'sm62_v1'];
const currentEntries = currentKeys.map(key => parseFirmwareLink(qmkUrl(key, '1.0')));
assert.ok(currentEntries.every(Boolean));
const recent = qmkRelease('1.0', currentKeys, '2026-11-27T15:08:59Z');
const old = qmkRelease('4.2.0', currentKeys, '2026-11-01T00:00:00Z');
assert.deepEqual(resolveQmk(currentEntries, [old, recent]).map(r => r.tag), ['1.0', '1.0']);
assert.deepEqual(resolveQmk(currentEntries, [qmkRelease('1.1', ['phenom_v1'], '2026-12-01T00:00:00Z'), recent]).map(r => r.tag), ['1.1', '1.0']);
assert.deepEqual(resolveQmk(currentEntries, [{...recent, prerelease: true}, old]).map(r => r.tag), ['4.2.0', '4.2.0']);
assert.deepEqual(resolveQmk(currentEntries, [{...recent, draft: true}, old]).map(r => r.tag), ['4.2.0', '4.2.0']);
const invalidQmk = qmkRelease('1.0', currentKeys, recent.published_at);
invalidQmk.assets[0].browser_download_url = 'https://example.com/fake.uf2';
assert.deepEqual(resolveQmk(currentEntries, [invalidQmk, old]).map(r => r.tag), ['4.2.0', '1.0']);
const rmkCurrent = {...release('v0.4', ['k04']), published_at: '2026-11-28T09:35:26Z'};
assert.equal(resolveRmk([k04], [rmkCurrent, {...release('v0.3.0', ['k04']), published_at: old.published_at}])[0].tag, 'v0.4');
console.log('PASS deterministic RMK/QMK release resolver regression controls');
if (process.argv.includes('--live')) {
  (async () => {
    const response = await fetch('https://api.github.com/repos/ergohaven/rmk/releases?per_page=30', { headers: { Accept: 'application/vnd.github+json' } });
    assert.equal(response.status, 200);
    const releases = await response.json();
    const live = resolveRmk(['k04', 'k04-mini', 'k04-micro'].map(model => parseFirmwareLink(url(model, 'v0.4'))), releases);
    assert.equal(live.length, 3);
    for (const model of ['k04', 'k04-mini', 'k04-micro']) {
      const match = live.find(r => r.entry.key === model);
      assert.equal(match.tag, 'v0.4');
      assert.equal(match.asset.browser_download_url, url(model, 'v0.4'));
      console.log(`PASS live release API: ${match.asset.browser_download_url}`);
    }
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
