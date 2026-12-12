import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const root = new URL('../', import.meta.url);
const [app, html, css, sw] = await Promise.all([
  readFile(new URL('app.js', root), 'utf8'),
  readFile(new URL('index.html', root), 'utf8'),
  readFile(new URL('styles.css', root), 'utf8'),
  readFile(new URL('sw.js', root), 'utf8')
]);

test('exercise media is keyboard accessible and opens an in-app lightbox', () => {
  assert.match(app, /data-image-preview/);
  assert.match(app, /function openImageLightbox/);
  assert.match(app, /e\.key==='Enter'\|\|e\.key===' '/);
  assert.match(css, /\.image-lightbox\{/);
  assert.match(css, /\.workout-exercise \.exercise-toggle \.workout-thumb\{width:100%/);
});

test('rest timer has a viewport-fixed popup and remains synced with the sidebar', () => {
  assert.match(html, /id="restTimerPopover"/);
  assert.match(html, /data-timer-display/);
  assert.match(app, /document\.querySelectorAll\('\[data-timer-display\]'\)/);
  assert.match(app, /function addRestTime/);
  assert.match(css, /\.rest-timer-popover\{position:fixed/);
});

test('PWA cache is bumped for the UI release', () => {
  assert.match(sw, /gymos-static-v520/);
});
