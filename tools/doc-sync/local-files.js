import fs from 'node:fs/promises';
import path from 'node:path';

export async function writeLfFile(filePath, content) {
  const normalized = String(content).replace(/\r\n/g, '\n');
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, normalized, { encoding: 'utf8' });
}
