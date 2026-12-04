import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT } from './_load';

const OUT = join(ROOT, 'tests', 'visual', 'out');
mkdirSync(OUT, { recursive: true });

async function waitServer(url: string, timeoutMs = 15000): Promise<void> {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(url);
      if (r.ok) return;
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error('Vite preview server timeout');
}

async function main() {
  const proc = spawn('npx.cmd', ['vite', 'preview', '--port', '4199', '--strictPort', '--host', '127.0.0.1'], {
    cwd: ROOT,
    shell: true,
    stdio: 'ignore',
  });

  try {
    const base = 'http://127.0.0.1:4199';
    await waitServer(base);
    const browser = await chromium.launch({
      headless: true,
      args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-webgl', '--ignore-gpu-blocklist'],
    });
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
    const errors: string[] = [];
    page.on('pageerror', (e) => {
      errors.push(e.message);
      console.error('PAGEERROR:', e.message);
    });
    page.on('console', (m) => {
      if (m.type() === 'error') console.error('CONSOLE:', m.text());
    });

    // 1. Capa fechada na mesa
    await page.goto(base, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: join(OUT, '01_capa.png') });

    // 2. Livro aberto nas páginas 1-2
    await page.goto(`${base}/?open=1`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1600);
    await page.screenshot({ path: join(OUT, '02_spread_1_2.png') });

    // 3. Caderno expandido
    await page.click('.nb-compact');
    await page.waitForTimeout(400);
    await page.screenshot({ path: join(OUT, '03_caderno.png') });
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);

    // 4. Salto de página (tecla 1) -> captura no meio da animação e ao chegar
    await page.keyboard.press('1');
    await page.waitForTimeout(750);
    await page.screenshot({ path: join(OUT, '04_flip_mid.png') });
    await page.waitForTimeout(2200);
    await page.screenshot({ path: join(OUT, '05_after_flip.png') });

    // 5. Debug de absorção capilar de tinta (100% + zoom 500%)
    await page.goto(`${base}/?debug=ink`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    await page.screenshot({ path: join(OUT, '06_ink_debug.png') });

    await browser.close();
    if (errors.length) {
      console.error('ERROS DE PÁGINA:', errors);
      process.exitCode = 1;
    } else {
      console.log('SCREENSHOTS OK:', OUT);
    }
  } finally {
    proc.kill();
  }
}

void main();
