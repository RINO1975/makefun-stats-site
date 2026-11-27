import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { resolve, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Paket DataNusa dibentuk dari aset lokal, tanpa kompilasi atau jaringan.
const repository = fileURLToPath(new URL('.', import.meta.url));
const destination = resolve(process.env.MAKEFUN_OUTPUT_DIR || '/output');
if ([repository, join(repository, 'app'), join(repository, 'screenshots'), join(repository, 'vendor')].some(source => destination === resolve(source) || (source !== repository && destination.startsWith(resolve(source) + sep)))) {
  throw new Error('Direktori keluaran tidak boleh menimpa sumber.');
}
mkdirSync(destination, { recursive: true });
for (const folder of ['app', 'screenshots']) {
  // Bersihkan salinan sebelumnya agar berkas lama tidak ikut masuk dossier.
  rmSync(join(destination, folder), { recursive: true, force: true });
  cpSync(join(repository, folder), join(destination, folder), { recursive: true });
}
const dossier = buildDossier(destination, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
});
writeFileSync(join(destination, 'dossier.json'), dossier);
