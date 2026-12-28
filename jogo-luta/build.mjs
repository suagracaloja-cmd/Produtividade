// Junta tudo num único HTML, que abre sem servidor.
import { build } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const out = await build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', write: false, tsconfigRaw: '{}' });
const js = out.outputFiles[0].text.replaceAll('</script', '<\\/script');
mkdirSync('dist', { recursive: true });
writeFileSync('dist/jogo.html', readFileSync('src/index.html', 'utf8').replace('/*JS*/', () => js));
console.log('dist/jogo.html', (js.length / 1024).toFixed(0), 'kB');
