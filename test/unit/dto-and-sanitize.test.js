import test from 'node:test';
import assert from 'node:assert/strict';
import { NOT_FOUND, createDocDto } from '../../src/dto.js';
import { escapeInline, redact, safeUrl } from '../../src/sanitize.js';

test('AC-1: missing fields use NOT_FOUND constant', () => {
  const dto = createDocDto({});
  assert.equal(dto.title, NOT_FOUND);
  assert.equal(dto.repoUrl, NOT_FOUND);
});

test('AC-2: sanitize helpers escape text, block unsafe URLs, and redact secrets', () => {
  assert.equal(escapeInline('<script>'), '&lt;script&gt;');
  assert.equal(safeUrl('javascript:alert(1)'), 'about:blank');
  assert.equal(safeUrl('https://example.com'), 'https://example.com/');
  assert.equal(redact('token=ghp_secret123'), 'token=[REDACTED]');
});
