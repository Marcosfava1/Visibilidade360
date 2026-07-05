// deploy.mjs
// Wrapper local: reaproveita a ferramenta compartilhada em `_deploy`
// (mesmas credenciais Hostinger, sem duplicar .env aqui) para subir
// SOMENTE o site do Visibilidade360, sempre no slug "visibilidade360".
//
// Uso (dentro desta pasta):
//   npm run deploy
//   npm run deploy -- --force

import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const deployToolDir = path.resolve(__dirname, '../../../_deploy');
const deployScript = path.join(deployToolDir, 'deploy.mjs');
const slug = 'visibilidade360';
const extraArgs = process.argv.slice(2); // ex.: --force

execFileSync(
  process.execPath,
  [deployScript, __dirname, slug, ...extraArgs],
  { cwd: deployToolDir, stdio: 'inherit' }
);
