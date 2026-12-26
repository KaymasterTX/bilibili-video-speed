'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

async function install(saved = {}, reason = 'install') {
  const store = structuredClone(saved);
  const event = () => ({addListener(fn) { this.fire = fn; }});
  const chrome = {
    action: {setIcon: async () => {}},
    runtime: {onStartup: event(), onInstalled: event()},
    storage: {onChanged: event(), sync: {
      get: async key => typeof key === 'string' ? {[key]: store[key]} : {...key, ...store},
      set: async data => Object.assign(store, structuredClone(data)),
      remove: async keys => keys.forEach(key => delete store[key])
    }}
  };
  vm.runInNewContext(read('background.js'), {chrome, console: {log() {}, info() {}, error(msg,e) {throw e;}}});
  await chrome.runtime.onInstalled.fire({reason});
  return store;
}

test('fresh install separates speed keys from jump and enables speed memory', async () => {
  const saved = await install();
  const keys = saved.keyBindings;
  assert.equal(keys.length, new Set(keys.map(b => b.code)).size);
  const source = read('inject.js');
  const start = source.indexOf('    findMatchingBinding(event) {');
  assert.ok(start >= 0);
  const method = source.slice(start, source.indexOf('    /**', start));
  const matcher = vm.runInNewContext('({' + method + '})');
  matcher.config = {settings: saved};
  for (const [code, action] of [['KeyJ', 'jump'], ['KeyS', 'slower'], ['KeyD', 'faster']]) {
    assert.equal(matcher.findMatchingBinding({code}).action, action);
  }
  assert.equal(saved.rememberSpeed, true);
  for (const file of ['content-bridge.js', 'inject.js', 'ui/options/options.js']) {
    assert.ok(read(file).includes('rememberSpeed: preference(true, readBoolean)'));
  }
  assert.ok(read('ui/options/options.html').includes('<strong>on</strong> (default)'));
});

async function oldSettings() {
  const saved = await install();
  saved.rememberSpeed = false;
  for (const [i, letter] of ['J', 'K'].entries()) {
    const key = letter.charCodeAt(0);
    Object.assign(saved.keyBindings[i], {key, keyCode: key, code: 'Key' + letter, displayKey: letter.toLowerCase()});
  }
  return saved;
}

test('upgrade repairs only the old preset and preserves preferences', async () => {
  const updated = await install(await oldSettings(), 'update');
  assert.deepEqual(updated.keyBindings, (await install()).keyBindings);
  assert.equal(updated.rememberSpeed, false);
  assert.deepEqual(await install(updated, 'update'), updated);
});

test('upgrade preserves a modified shortcut set', async () => {
  const custom = await oldSettings();
  custom.keyBindings[0].modifiers = {shift: true};
  assert.deepEqual(await install(custom, 'update'), custom);
});
