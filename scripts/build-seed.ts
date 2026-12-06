/* Uso: npm run content:build   → escreve supabase/seed/*.sql
 *      npm run content:check   → falha se o SQL em disco divergir do gerado (útil em CI)  */
import { mkdirSync, readFileSync, existsSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { bundle } from '../content';
import { validateBundle } from '../content/validate';
import { newsSources } from '../content/reference/news-sources';
import { curriculumSql, referenceSql } from './seed-sql';
import { politicalCases, politicalConcepts, politicalReadings } from '../content/reference/politics';

const check = process.argv.includes('--check');
const result = validateBundle(bundle);
if (!result.ok) {
  console.error(`Conteúdo inválido (${result.errors.length} problema(s)):`);
  for (const e of result.errors) console.error(` - ${e}`);
  process.exit(1);
}
console.log('Conteúdo válido:', JSON.stringify(result.stats));

const dir = join(__dirname, '..', 'supabase', 'seed');
mkdirSync(dir, { recursive: true });
const files: Record<string, string> = {
  '010_curriculum.sql': curriculumSql(bundle),
  '020_reference.sql': referenceSql(bundle, {
    concepts: politicalConcepts, readings: politicalReadings, cases: politicalCases, sources: newsSources,
  }),
};
let drift = false;
for (const [name, sql] of Object.entries(files)) {
  const p = join(dir, name);
  if (check) {
    if (!existsSync(p) || readFileSync(p, 'utf8') !== sql) { console.error(`DRIFT: ${name} difere do gerado`); drift = true; }
  } else {
    writeFileSync(p, sql);
    console.log(`escrito ${p} (${(sql.length / 1024).toFixed(0)} KB)`);
  }
}
if (drift) process.exit(2);
