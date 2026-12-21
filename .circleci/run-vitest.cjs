const { spawnSync } = require('node:child_process');

const [config, junitPath, testAtoms] = process.argv.slice(2);
const normalizePath = (path) => path.replaceAll('\\', '/');
const atoms = testAtoms.split(/\s+/).filter(Boolean);
const args = [
  'run',
  '--config',
  config,
  '--reporter=junit',
  '--outputFile',
  normalizePath(junitPath),
  '--silent=true',
  ...atoms.map(normalizePath),
];

const result = spawnSync(
  process.execPath,
  ['node_modules/vitest/vitest.mjs', ...args],
  { stdio: 'inherit' },
);

process.exit(result.status ?? 1);
