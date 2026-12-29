import assert from 'node:assert/strict';
import test from 'node:test';
import { toStoryCanvas } from '../src/story-url.mjs';

const base = 'https://goodwidgets.gooddollar.org';
const claim = 'widgets-citizenclaimwidget-showcase--injected-wallet';
const reserve = 'qa-goodreservewidget-runtime-fixtures--quote-ready-xdc';
const expected = (id) => base + '/iframe.html?id=' + id + '&viewMode=story';

test('converts the Claim page link to its canvas', () => {
    assert.equal(toStoryCanvas(base + '/?path=/story/' + claim + '\n'), expected(claim));
});
test('the same renderer selects a second story', () => {
    assert.equal(toStoryCanvas(base + '/?path=%2Fstory%2F' + reserve), expected(reserve));
});
test('forces story view and drops unrelated canvas parameters', () => {
    assert.equal(toStoryCanvas(base + '/iframe.html?id=' + claim + '&viewMode=docs&args=extra'), expected(claim));
});
test('rejects off-host, insecure, credentialed, non-story and malformed links', () => {
    for (const input of [
        undefined,
        'not a URL',
        'http://goodwidgets.gooddollar.org/?path=/story/' + claim,
        'https://goodwidgets.gooddollar.org.example.com/?path=/story/' + claim,
        'https://user@goodwidgets.gooddollar.org/?path=/story/' + claim,
        base + '/other?path=/story/' + claim,
        base + '/?path=/docs/' + claim,
        base + '/iframe.html?id=%2F%2Fexample.com',
        base + '/iframe.html',
    ]) assert.equal(toStoryCanvas(input), undefined, String(input));
});
