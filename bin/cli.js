#!/usr/bin/env node
'use strict';

const path = require('path');
const { spawnSync } = require('child_process');

const script = path.join(__dirname, '..', 'src', 'index.ts');
const args = process.argv.slice(2);
const command = args[0] || 'start';

const result = spawnSync(
  'node',
  [
    '--require',
    path.join(__dirname, '..', 'node_modules', 'tsx', 'dist', 'cjs', 'index.cjs'),
    script,
    command
  ],
  { stdio: 'inherit', cwd: path.join(__dirname, '..') }
);

process.exit(result.status || 0);