#!/usr/bin/env node
// Downloads the temple's real logo, photos and posters from rammandir.ca
// into public/images/<group>/. Run from the project root: node scripts/fetch-assets.mjs
// Requires Node 18 or later (built-in fetch). Existing files are skipped.

import { mkdir, writeFile, access } from 'node:fs/promises';
import path from 'node:path';

const BASE = 'https://irp.cdn-website.com/69b6c52c/dms3rep/multi/opt/';

const ASSETS = {
  logo: {
    'logo-header.jpg': 'rammandir_logo_Final-2e8da1d6-b4286bdf-1920w.jpg',
    'logo-square.jpeg': 'Ram_Mandir_Logo-JPEG-1920w.jpeg',
    'logo-footer.png': 'Untitled+%28Logo%29+%281%29-1920w.png',
  },
  hall: {
    'hall-01.jpg': '9e2ead51-b119-4242-b0ce-22dc1a5b542f-1920w.JPG',
    'hall-02.jpg': 'ceb59e7c-73e6-4acd-80cb-582b69a3ac1b-1920w.JPG',
    'hall-03.jpg': '51db07fc-4d45-4f43-aa3b-01143e7aefb1-1920w.JPG',
    'hall-04.jpg': '4208b617-19c6-4fee-9228-0e73da4027ff-1920w.JPG',
    'hall-05.jpg': 'aaa4b6a6-bcd3-4f3c-bfae-a5705ebeb808-1920w.JPG',
    'hall-06.jpg': '3e402024-9b0f-4eb2-ae0f-2489e90f3090-1920w.JPG',
    'hall-07.jpeg': 'IMG_1221-1920w.jpeg',
    'hall-08.jpeg': 'IMG_1120-1920w.jpeg',
    'hall-09.jpeg': 'IMG_1122-1920w.jpeg',
    'hall-10.jpg': 'IMG-20261110-WA0002-1920w.jpg',
  },
  store: {
    'store-01.jpg': 'IMG-6461-1920w.jpg',
    'store-02.jpg': 'IMG-6457-0c8051a7-1920w.jpg',
    'store-03.jpg': 'IMG-6452--281-29-0fa76708-1920w.jpg',
    'store-04.jpg': 'IMG-6453-1920w.jpg',
  },
  gallery: {
    'gallery-2022-06-26-a.jpg': '20220626_105432-453w.jpg',
    'gallery-2022-06-26-b.jpg': 'IMG-20220626-WA0013-649h.jpg',
  },
  home: {
    'shoebox-raiser-2026-1.jpg': 'Shoebox-Raiser+2026+Poster-images-0-1158h.jpg',
    'shoebox-raiser-2026-2.jpg': 'Shoebox-Raiser+2026+Poster-images-1-1158h.jpg',
    'regular-timings.png': 'MISSISSAUGA-S+Ram+Mandir+regular+timing-1099h.png',
    'expansion-project-flyer.jpg': 'expansion+project+flyer+%281%29-1357h.jpg',
    'home-flyer-20.png': 'Untitled+design+%2820%29-1184h.png',
    'home-flyer-21.png': 'Untitled+design+%2821%29-1314h.png',
  },
  classes: {
    'baal-vihaar.png': 'Baala+Vihar+Flyer+2025-26-1920w.png',
    'hindi.png': 'Hindi+classesFlyer+2025-26-1920w.png',
    'music.png': 'Music+classes+2025-26-1920w.png',
    'tabla.png': '_Tabla+Class+Flyer+2025-26+%281%29-fb8759fd-1920w.png',
    'flute-check-with-temple.png': '_Tabla+Class+Flyer+2025-26-5bb94ab5-1920w.png',
    'kathak.png': 'kathak+flyer-1920w.png',
    'seniors-program.png': 'senior+program+%281%29-1920w.png',
  },
  posters: {
    'holika-dahan-2026.png': '_Holika+Dahan+2026-1920w.png',
    'maha-shivratri-2026.png': 'Maha+Shivratri+2026+%28US+Letter%29+%281%29-1920w.png',
    'vasant-panchami-2026.png': 'Vasant+Panchami+2026+%282%29-1920w.png',
    'matrimonial-meet-2026.png': 'Matrimonial+Meet+and+greet+March+15th+2026-1920w.png',
    'boat-cruise-2026.png': 'Boat+Cruise+2026-1920w.png',
    'navratri-mata-ki-chowki.png': 'Navratri+Mata+Ki+Chownki-1920w.png',
    'pitri-paksha.png': 'Pitri+Paksha-1920w.png',
    'janmashtami.png': 'Yellow+Red+and+Gold+Janmashtami+Instagram+Post-1920w.png',
    'sunderkand-path.png': 'SUNDERKAND+PATH-55821d16-1920w.png',
    'karwa-chauth-2025.png': 'Karwa+Chauth+2025+%281%29-1920w.png',
    'divali-nagar-2025.png': 'Divali+Nagar+Canada+2025-1920w.png',
    'garba-2025.jpg': 'Garba+2025+%281%29-1920w.jpg',
    'ganesh-visarjan-2025.png': 'Ganesh+Visarjan+2025-1920w.png',
    'ramleela-2025.jpg': 'Ramleela+flyer+2025+%285%29-1920w.jpg',
    'gita-jayanti-2025.png': '_Gita+Jayanti+2025+%281%29-1920w.png',
    'tulsi-vivah-2025.jpg': 'tulsi+vivaah+2025+%282%29+%281%29-1920w.jpg',
    'hanuman-jayanti-2025.jpg': 'Hanuman+Jayanti+2025+%286%29-1920w.jpg',
    'ram-navami.png': 'ram+navmi+%285%29-1920w.png',
    'chaitra-navratri-2025.jpg': 'Chaitra+Navratri+2025+%283%29-1920w.jpg',
    'diwali-show-2024.jpg': 'Share+the+Glow+Diwali+Show+2024-1920w.jpg',
    'holi-2024.jpg': 'Holi+2024+-1920w.jpg',
  },
};

const OUT = path.join(process.cwd(), 'public', 'images');

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

let ok = 0, skipped = 0, failed = 0;
for (const [group, files] of Object.entries(ASSETS)) {
  const dir = path.join(OUT, group);
  await mkdir(dir, { recursive: true });
  for (const [name, remote] of Object.entries(files)) {
    const dest = path.join(dir, name);
    if (await exists(dest)) { skipped++; continue; }
    try {
      const res = await fetch(BASE + remote);
      if (!res.ok) throw new Error('HTTP ' + res.status);
      await writeFile(dest, Buffer.from(await res.arrayBuffer()));
      ok++;
      console.log('saved', path.relative(process.cwd(), dest));
    } catch (err) {
      failed++;
      console.warn('failed', group + '/' + name, '-', err.message);
    }
  }
}
console.log(`\nDone: ${ok} downloaded, ${skipped} already present, ${failed} failed.`);
if (failed) process.exitCode = 1;
