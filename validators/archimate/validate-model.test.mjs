import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

import { validateModelFile } from './validate-model.mjs';

test('rejects an empty model file', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'archimate-validator-'));
  const file = path.join(directory, 'empty.archimate');
  try {
    await writeFile(file, '');
    await assert.rejects(validateModelFile(file), /Model file is empty/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

test('rejects malformed ArchiMate XML', async () => {
  const directory = await mkdtemp(path.join(os.tmpdir(), 'archimate-validator-'));
  const file = path.join(directory, 'malformed.archimate');
  try {
    await writeFile(file, '<model');
    await assert.rejects(validateModelFile(file));
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});
