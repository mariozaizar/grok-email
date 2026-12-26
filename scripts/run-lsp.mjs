#!/usr/bin/env node
/**
 * Zero-dependency launcher for email-language-server.cjs from mariozaizar/email-language-server.
 *
 * Resolution order:
 *   1. EMAIL_LANGUAGE_SERVER_PATH environment variable
 *   2. `email-language-server` executable on PATH
 *   3. Cached GitHub Release bundle (downloaded and SHA-256 verified on first run)
 */
import { createHash } from 'node:crypto';
import { spawn, spawnSync } from 'node:child_process';
import * as fs from 'node:fs/promises';
import * as os from 'node:os';
import * as path from 'node:path';
import * as process from 'node:process';

const DEFAULT_RELEASE_TAG = 'v0.4.1';
const DEFAULT_ASSET_SHA256 = '1e7462dd3bd6bdfb6c4723431be005b0d69f6f198f4b8e0ba81ad6f4a12cb43d';
const RELEASE_TAG = process.env.EMAIL_LS_VERSION || DEFAULT_RELEASE_TAG;
const ASSET_NAME = 'email-language-server.cjs';
const RELEASE_BASE = `https://github.com/mariozaizar/email-language-server/releases/download/${RELEASE_TAG}`;

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

function findOnPath(binaryName) {
  const probe = spawnSync(process.platform === 'win32' ? 'where' : 'which', [binaryName], {
    encoding: 'utf8',
  });
  if (probe.status === 0 && probe.stdout.trim()) {
    return probe.stdout.trim().split(/\r?\n/)[0];
  }
  return null;
}

async function ensureCachedBundle() {
  const cacheDir = path.join(os.homedir(), '.cache', 'email-language-server', RELEASE_TAG);
  const bundlePath = path.join(cacheDir, ASSET_NAME);
  if (await fileExists(bundlePath)) {
    return bundlePath;
  }

  await fs.mkdir(cacheDir, { recursive: true });
  const usePinnedSha = RELEASE_TAG === DEFAULT_RELEASE_TAG && /^[0-9a-f]{64}$/i.test(DEFAULT_ASSET_SHA256);

  const [bundleRes, shaRes] = await Promise.all([
    fetch(`${RELEASE_BASE}/${ASSET_NAME}`),
    usePinnedSha ? Promise.resolve(null) : fetch(`${RELEASE_BASE}/${ASSET_NAME}.sha256`),
  ]);

  if (!bundleRes.ok) {
    throw new Error(`Failed to download ${ASSET_NAME} (${bundleRes.status} ${bundleRes.statusText})`);
  }

  const bundleBytes = Buffer.from(await bundleRes.arrayBuffer());

  let expectedHash;
  if (usePinnedSha) {
    expectedHash = DEFAULT_ASSET_SHA256.toLowerCase();
  } else {
    if (!shaRes || !shaRes.ok) {
      throw new Error(
        `Failed to download ${ASSET_NAME}.sha256 (${shaRes ? `${shaRes.status} ${shaRes.statusText}` : 'no response'})`
      );
    }
    const expectedLine = (await shaRes.text()).trim();
    expectedHash = expectedLine.split(/\s+/)[0]?.toLowerCase();
  }

  if (!expectedHash || !/^[0-9a-f]{64}$/.test(expectedHash)) {
    throw new Error(`Invalid SHA-256 checksum format for ${ASSET_NAME}`);
  }

  const actualHash = createHash('sha256').update(bundleBytes).digest('hex').toLowerCase();
  if (actualHash !== expectedHash) {
    throw new Error(
      `SHA-256 mismatch for ${ASSET_NAME}: expected ${expectedHash}, got ${actualHash}`
    );
  }

  const tmpPath = `${bundlePath}.${process.pid}.tmp`;
  await fs.writeFile(tmpPath, bundleBytes, { mode: 0o755 });
  await fs.rename(tmpPath, bundlePath);
  return bundlePath;
}

async function main() {
  const envPath = process.env.EMAIL_LANGUAGE_SERVER_PATH?.trim();
  if (envPath && (await fileExists(envPath))) {
    const child = spawn(process.execPath, [envPath, ...process.argv.slice(2)], {
      stdio: 'inherit',
    });
    child.on('exit', (code) => process.exit(code ?? 0));
    return;
  }

  const pathBin = findOnPath('email-language-server');
  if (pathBin) {
    const child = spawn(pathBin, process.argv.slice(2), { stdio: 'inherit' });
    child.on('exit', (code) => process.exit(code ?? 0));
    return;
  }

  const cachedPath = await ensureCachedBundle();
  const child = spawn(process.execPath, [cachedPath, ...process.argv.slice(2)], {
    stdio: 'inherit',
  });
  child.on('exit', (code) => process.exit(code ?? 0));
}

main().catch((err) => {
  process.stderr.write(`[email] Failed to start email-language-server: ${err.message}\n`);
  process.exit(1);
});
