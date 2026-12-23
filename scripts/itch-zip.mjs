// Archive pour itch.io : tout dist-itch/ sauf ce qui ne sert pas dans la page intégrée (service worker, page des testeurs).
// Écrit le ZIP sans dépendance, avec des « / » dans les chemins (le serveur d'itch.io l'exige).
// Usage : `npm run build:itch` → store-assets/itch/prisma-blast-itch.zip.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { crc32, deflateRawSync } from 'node:zlib';

const DIR = 'dist-itch';
const OUT = 'store-assets/itch/prisma-blast-itch.zip';
for (const name of ['sw.js', 'testeurs.html']) rmSync(join(DIR, name), { force: true });

const files = readdirSync(DIR, { recursive: true, withFileTypes: true })
  .filter((f) => f.isFile())
  .map((f) => relative(DIR, join(f.parentPath, f.name)).replaceAll('\\', '/'))
  .sort();
if (!files.includes('index.html')) throw new Error('index.html absent');
if (/(?:src|href)="\//.test(readFileSync(join(DIR, 'index.html'), 'utf8'))) throw new Error('chemin absolu dans index.html');

const parts = [];
const central = [];
let offset = 0;
for (const name of files) {
  const data = readFileSync(join(DIR, name));
  const packed = deflateRawSync(data, { level: 9 });
  const path = Buffer.from(name, 'utf8');
  // Champs communs aux deux en-têtes : version, drapeau UTF-8, deflate, date fixe (1/1/2026), CRC, tailles, nom.
  const common = Buffer.alloc(26);
  common.writeUInt16LE(20, 0);
  common.writeUInt16LE(0x0800, 2);
  common.writeUInt16LE(8, 4);
  common.writeUInt16LE(0, 6);
  common.writeUInt16LE((46 << 9) | (1 << 5) | 1, 8);
  common.writeUInt32LE(crc32(data), 10);
  common.writeUInt32LE(packed.length, 14);
  common.writeUInt32LE(data.length, 18);
  common.writeUInt16LE(path.length, 22);
  const local = Buffer.concat([Buffer.from('PK\x03\x04', 'latin1'), common, path, packed]);
  const tail = Buffer.alloc(14);
  tail.writeUInt32LE(offset, 10);
  central.push(Buffer.concat([Buffer.from('PK\x01\x02\x14\x00', 'latin1'), common, tail, path]));
  parts.push(local);
  offset += local.length;
}
const directory = Buffer.concat(central);
const end = Buffer.alloc(22);
end.write('PK\x05\x06', 0, 'latin1');
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(directory.length, 12);
end.writeUInt32LE(offset, 16);
mkdirSync('store-assets/itch', { recursive: true });
writeFileSync(OUT, Buffer.concat([...parts, directory, end]));
console.log(`${OUT} : ${files.length} fichiers, ${Math.round((offset + directory.length) / 1024)} Ko`);
