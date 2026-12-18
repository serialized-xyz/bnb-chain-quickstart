// Minimal Serialized API client: native fetch, no dependency (Node.js 18+).
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
export const config = JSON.parse(readFileSync(join(root, 'config', 'networks.json'), 'utf8'));
export const bsc = config.networks[config.defaultNetwork];

// Reads SERIALIZED_API_KEY from the environment, or from a local .env file.
function apiKey() {
  if (process.env.SERIALIZED_API_KEY) return process.env.SERIALIZED_API_KEY;
  const envFile = join(root, '.env');
  if (existsSync(envFile)) {
    const line = readFileSync(envFile, 'utf8').split('\n').find((l) => l.startsWith('SERIALIZED_API_KEY='));
    if (line) return line.slice('SERIALIZED_API_KEY='.length).trim();
  }
  throw new Error('Set SERIALIZED_API_KEY (get a key at https://serialized.xyz)');
}

export async function get(path, params) {
  const url = new URL(path, config.apiBaseUrl);
  for (const [k, v] of Object.entries(params)) if (v !== undefined) url.searchParams.set(k, String(v));
  const res = await fetch(url, { headers: { Authorization: apiKey() } });
  const body = await res.json();
  if (!res.ok) throw new Error(`${res.status} ${JSON.stringify(body)}`);
  return body;
}

export const print = (data) => console.log(JSON.stringify(data, null, 2));
