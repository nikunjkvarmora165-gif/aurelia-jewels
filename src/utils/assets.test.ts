import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveAssetPath } from './assets';

test('resolveAssetPath keeps root-relative asset paths intact at root base "/"', () => {
  assert.equal(
    resolveAssetPath('/src/assets/images/sample.jpg', '/'),
    '/src/assets/images/sample.jpg'
  );
});

test('resolveAssetPath prefixes GitHub Pages subpath without double slashes', () => {
  assert.equal(
    resolveAssetPath('/src/assets/images/sample.jpg', '/aurelia-jewels/'),
    '/aurelia-jewels/src/assets/images/sample.jpg'
  );
  assert.equal(
    resolveAssetPath('/src/assets/images/sample.jpg', '/aurelia-jewels'),
    '/aurelia-jewels/src/assets/images/sample.jpg'
  );
});

test('resolveAssetPath avoids double-prefixing already resolved subpath URLs', () => {
  assert.equal(
    resolveAssetPath('/aurelia-jewels/src/assets/images/sample.jpg', '/aurelia-jewels/'),
    '/aurelia-jewels/src/assets/images/sample.jpg'
  );
});

test('resolveAssetPath leaves external URLs, data URIs, and blob URIs untouched', () => {
  assert.equal(
    resolveAssetPath('https://example.com/a.jpg', '/aurelia-jewels/'),
    'https://example.com/a.jpg'
  );
  assert.equal(
    resolveAssetPath('data:image/png;base64,abc', '/aurelia-jewels/'),
    'data:image/png;base64,abc'
  );
  assert.equal(
    resolveAssetPath('blob:https://example.com/123', '/aurelia-jewels/'),
    'blob:https://example.com/123'
  );
});
