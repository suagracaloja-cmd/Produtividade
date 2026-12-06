import fs from 'node:fs';
import path from 'node:path';
import { TOOLS } from '../tools';

const appDir = path.resolve(__dirname, '../../../app/(app)');

describe('ferramentas de estudo', () => {
  it('chaves e rotas são únicas', () => {
    expect(new Set(TOOLS.map((t) => t.key)).size).toBe(TOOLS.length);
    expect(new Set(TOOLS.map((t) => t.route)).size).toBe(TOOLS.length);
  });
  it('cada rota aponta para uma tela que existe (nada de "em breve")', () => {
    for (const t of TOOLS) {
      const base = path.join(appDir, t.route.slice(1));
      expect(fs.existsSync(`${base}.tsx`) || fs.existsSync(path.join(base, 'index.tsx'))).toBe(true);
    }
  });
  it('cada rota está registrada no Stack protegido do app', () => {
    const layout = fs.readFileSync(path.join(appDir, '_layout.tsx'), 'utf8');
    for (const t of TOOLS) {
      const name = t.route.slice(1);
      expect(layout.includes(`name="${name}"`) || layout.includes(`name="${name}/index"`)).toBe(true);
    }
  });
  it('nenhum texto promete algo "em breve"', () => {
    for (const t of TOOLS) expect(`${t.title} ${t.description}`).not.toMatch(/em breve|coming soon/i);
  });
});
