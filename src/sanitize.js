export function escapeInline(value = '') {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

export function safeUrl(url = '') {
  try {
    const parsed = new URL(url);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    return 'about:blank';
  }
  return 'about:blank';
}

export function redact(text = '') {
  return String(text)
    .replace(/(ghp_[A-Za-z0-9_]+|github_pat_[A-Za-z0-9_]+|Bearer\s+[A-Za-z0-9._-]+)/gi, '[REDACTED]')
    .replace(/(token|secret|password)=\S+/gi, '$1=[REDACTED]');
}
