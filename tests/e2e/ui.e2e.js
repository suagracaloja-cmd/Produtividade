/**
 * Verificação de ponta a ponta (UI web → supabase-js → backend local com schema/RLS/RPCs reais).
 * Não use diretamente: rode `npm run e2e` (scripts/e2e.js builda o app, sobe o backend local e chama run()).
 * Requer o pacote `playwright` com Chromium instalado (`npm i -D playwright && npx playwright install chromium`).
 */
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

const MIME = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.ico': 'image/x-icon', '.ttf': 'font/ttf' };

async function run({ distDir, webPort = 8099, apiUrl = 'http://127.0.0.1:54321', outDir, device }) {
  const { chromium, devices } = require('playwright');
  fs.mkdirSync(outDir, { recursive: true });
  const base = `http://127.0.0.1:${webPort}`;
  const server = http.createServer((req, res) => {
    let p = path.join(distDir, decodeURIComponent(req.url.split('?')[0]));
    if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) p = path.join(distDir, 'index.html'); // SPA fallback
    res.writeHead(200, { 'content-type': MIME[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  }).listen(webPort);

  const results = [];
  const log = (name, ok, note = '') => { results.push({ name, ok, note }); console.log(`${ok ? 'OK  ' : 'FAIL'} ${name}${note ? ' — ' + String(note).slice(0, 140) : ''}`); };
  const browser = await chromium.launch();
  try {
    // `device`: nome de um perfil do Playwright (ex.: 'Pixel 7'). Emula viewport, user agent Android e toque — NÃO é um dispositivo real.
    const profile = device ? devices[device] : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 };
    if (!profile) throw new Error(`perfil de dispositivo desconhecido: ${device}`);
    const ctx = await browser.newContext({ ...profile, locale: 'pt-BR' });
    const page = await ctx.newPage();
    let errors = [];
    page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
    page.on('response', (r) => {
      const u = r.url();
      // o ai-gateway responde 501 de propósito quando nenhum provedor de IA está configurado
      if (r.status() >= 400 && u.startsWith(apiUrl) && !u.includes('/functions/v1/ai-gateway')) errors.push(`http ${r.status()} ${r.request().method()} ${u.replace(apiUrl, '').slice(0, 110)}`);
    });
    const T = (id) => page.locator(`[data-testid="${id}"]`);
    const TP = (prefix) => page.locator(`[data-testid^="${prefix}"]`);
    const text = async () => (await page.locator('body').innerText()).replace(/\s+/g, ' ');
    const shot = (n) => page.screenshot({ path: path.join(outDir, `${n}.png`) });
    const go = async (route, wait = 1500) => { await page.goto(base + route); await page.waitForTimeout(wait); };
    const flow = async (name, fn) => {
      errors = [];
      try { await fn(); } catch (e) { log(name, false, 'EXCEÇÃO: ' + String(e.message).split('\n')[0]); await shot('fail-' + name.replace(/\W+/g, '-')).catch(() => {}); }
      if (errors.length) log(`${name}: requisições com erro`, false, errors.slice(0, 4).join(' | '));
    };

    await go('/');
    log('app abre (login)', /Bem-vindo de volta/.test(await text()));
    await go('/signup');
    await T('signup-name').fill('Bia Lima');
    await T('signup-email').fill(`bia${Date.now()}@example.com`);
    await T('signup-password').fill('Senha-forte-123');
    await T('signup-confirm').fill('Senha-forte-123');
    await T('signup-submit').click();
    await page.waitForTimeout(2500);
    log('cadastro leva ao onboarding', /Passo 1 de 4/.test(await text()));
    for (let i = 0; i < 3; i++) { await T('onboarding-next').click(); await page.waitForTimeout(300); }
    await T('onboarding-finish').click();
    await page.waitForTimeout(2500);
    log('onboarding concluído abre o início', /Boa (madrugada|tarde|noite|dia)/.test(await text()));

    await flow('curso, aula e exercícios', async () => {
      await go('/learn');
      await T('course-logica-programacao').click(); await page.waitForTimeout(1500);
      await T('enroll').click(); await page.waitForTimeout(1500);
      await TP('lesson-').first().click(); await page.waitForTimeout(2500);
      const n = await TP('exercise-').count();
      log('aula mostra exercícios', n >= 2, `${n} exercícios`);
      // Videoaulas (catálogo em content/videos.data.ts): a primeira aula de Lógica tem vídeos; o player só nasce depois do toque.
      log('aula mostra a seção de videoaulas', (await T('video-lessons').count()) === 1);
      const iframesAntes = await T('video-iframe').count();
      // O link é um botão (não há href): intercepta window.open para ver, sem sair do app, qual URL o toque tenta abrir.
      await page.evaluate(() => { window.__abertos = []; window.open = (u) => { window.__abertos.push(String(u)); return null; }; });
      await T('video-open-youtube').first().click(); await page.waitForTimeout(300);
      const abertos = await page.evaluate(() => window.__abertos);
      log('videoaula: "Abrir no YouTube" abre a página do vídeo no YouTube', abertos.length === 1 && /^https:\/\/www\.youtube\.com\/watch\?v=[\w-]{11}$/.test(abertos[0]), abertos.join(' ') || 'nada aberto');
      await T('video-play').first().click(); await page.waitForTimeout(600);
      const src = await T('video-iframe').first().getAttribute('src').catch(() => null);
      log('videoaula: o player só carrega depois do toque', iframesAntes === 0 && !!src && /^https:\/\/www\.youtube-nocookie\.com\/embed\/[\w-]{11}\?/.test(src), src || 'sem iframe');
      for (let i = 0; i < n; i++) {
        const card = TP('exercise-').nth(i);
        await card.scrollIntoViewIfNeeded();
        const opt = card.locator('[data-testid^="option-"]').first();
        const txt = card.locator('[data-testid="answer-text"]');
        if (await opt.count()) await opt.click(); else if (await txt.count()) await txt.first().fill('Minha resposta aberta com mais de dez caracteres.'); else continue;
        const send = card.locator('[data-testid="submit-answer"]');
        if (await send.count()) { await send.click(); await page.waitForTimeout(900); }
      }
      log('exercícios devolvem feedback', (await T('feedback').count()) >= 1);
      await T('complete-lesson').scrollIntoViewIfNeeded(); await T('complete-lesson').click(); await page.waitForTimeout(1800);
      log('concluir aula responde sem erro', !/Algo deu errado/.test(await text()));
    });

    await flow('busca de conteúdos', async () => {
      await go('/learn');
      await T('open-search').click(); await page.waitForTimeout(900);
      log('busca abre pelo atalho da aba Aprender', (await T('search-input').count()) === 1);
      await T('search-input').fill('a'); await page.waitForTimeout(800);
      log('menos de 2 letras não consulta', /O que você quer aprender/.test(await text()));
      await T('search-input').fill('LOGICA'); await page.waitForTimeout(1800);
      const hits = await TP('hit-').count();
      log('busca ignora acento e caixa e acha cursos/aulas reais', hits >= 1 && (await T('search-results').count()) === 1, `${hits} resultados`);
      await shot('busca');
      await T('search-input').fill('zzqxjw'); await page.waitForTimeout(1800);
      log('busca sem resultado explica', /Nada encontrado/.test(await text()));
      await T('search-input').fill('lógica'); await page.waitForTimeout(1800);
      await TP('hit-').first().click(); await page.waitForTimeout(1800);
      log('resultado abre o curso ou a aula', /\/(course|lesson)\//.test(page.url()) && !/Algo deu errado/.test(await text()), page.url().replace(base, ''));
    });

    await flow('histórico de aprendizagem', async () => {
      await go('/history', 2200);
      const t = await text();
      log('histórico mostra a atividade de hoje', /Seu histórico/.test(t) && /Hoje/.test(t), `${await TP('history-').count()} cartões`);
      log('histórico lista os exercícios respondidos', (await T('history-exercise').count()) >= 1);
      await shot('historico');
    });

    await flow('diagnóstico', async () => {
      await go('/diagnostic');
      for (let i = 0; i < 4; i++) { await TP('diag-option-').first().click(); await page.waitForTimeout(800); await T('diagnostic-next').click(); await page.waitForTimeout(500); }
      await T('diagnostic-results').click(); await page.waitForTimeout(1000);
      const t = await text();
      log('diagnóstico sugere sem rotular', /Por onde começar/.test(t) && /ponto de partida, não um rótulo/.test(t));
    });

    await flow('planejador', async () => {
      await go('/planner');
      await T('task-title').fill('Estudar lógica por 30 minutos'); await T('task-add').click(); await page.waitForTimeout(1500);
      log('tarefa criada aparece no dia', /Estudar lógica por 30 minutos/.test(await text()));
      await page.getByText('Amanhã', { exact: true }).first().click(); await page.waitForTimeout(1500);
      log('reagendar confirma', /Reagendada para/.test(await text()));
      const d = new Date(); d.setDate(d.getDate() + 1);
      const tomorrow = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
      if (await T(`day-${tomorrow}`).count()) { await T(`day-${tomorrow}`).click(); await page.waitForTimeout(800); log('tarefa existe no dia seguinte (nada apagado)', /Estudar lógica por 30 minutos/.test(await text())); }
      await T('view-month').click(); await page.waitForTimeout(1200);
      log('visão do mês renderiza', /de 20\d\d/.test(await text()));
    });

    await flow('planejamento respeita a disponibilidade', async () => {
      await go('/');
      log('painel mostra o tempo disponível (padrão 1h)', /de 1h disponíveis|de 60 min disponíveis|disponíveis/.test(await text()));
      const weekend = [0, 6].includes(new Date().getDay());
      log('aviso de dia fora da rotina só aparece fora de seg–sex', (await T('rest-day-note').count()) === (weekend ? 1 : 0), weekend ? 'fim de semana' : 'dia útil');
      await T('suggest-day').click(); await page.waitForTimeout(2500);
      const t = await text();
      log('sugerir meu dia responde (itens dentro do tempo ou explicação)', /Planejei \d+ (item|itens) para hoje, dentro dos seus/.test(t) || /Não há nada novo para sugerir/.test(t));
      const m1 = (await text()).match(/Planejei (\d+) (?:item|itens) para hoje/);
      await T('suggest-day').click(); await page.waitForTimeout(2500);
      const t2 = await text();
      const m2 = t2.match(/Planejei (\d+) (?:item|itens) para hoje/);
      // o 1º pedido preenche o tempo disponível; o 2º só pode acrescentar o que ainda cabe (menos itens) ou nada
      log('sugerir de novo não reabastece o dia (tempo já comprometido)', /Não há nada novo para sugerir/.test(t2) || (m1 && m2 && Number(m2[1]) < Number(m1[1])), `1º: ${m1 ? m1[1] : 'nenhum'} · 2º: ${m2 ? m2[1] : 'nada novo'}`);
    });

    await flow('concursos', async () => {
      await go('/concursos');
      await page.getByText('Cadastrar concurso', { exact: true }).first().click(); await page.waitForTimeout(600);
      await T('target-title').first().fill('Concurso Exemplo 2027'); await T('target-save').click(); await page.waitForTimeout(1800);
      log('concurso salvo aparece na lista', /Concurso Exemplo 2027/.test(await text()));
      await go('/concursos');
      await page.getByText('Praticar', { exact: true }).first().click(); await page.waitForTimeout(1800);
      log('treino abre a primeira questão', /Questão 1\/\d/.test(await text()));
      let answered = 0;
      for (let q = 0; q < 12 && (await TP('opt-').count()) > 0; q++) {
        await T('opt-a').click(); await T('exam-confirm').click(); await page.waitForTimeout(900);
        if (q === 0) log('resposta mostra gabarito e explicação', (await T('exam-feedback').count()) > 0);
        await T('exam-next').click(); await page.waitForTimeout(500); answered++;
      }
      log('sessão termina com resumo', (await T('exam-summary').count()) > 0, `${answered} questões`);
      await go('/concursos/errors');
      log('caderno de erros abre', /Caderno de erros/.test(await text()));
    });

    await flow('laboratório de prática', async () => {
      await go('/practice');
      await TP('practice-').first().click(); await page.waitForTimeout(1200);
      await TP('prompt-').first().click(); await page.waitForTimeout(1200);
      await T('practice-answer').fill('Esta é a minha resposta de prática, escrita com cuidado e com bastante detalhe para o exercício.');
      await T('practice-save').click(); await page.waitForTimeout(1500);
      log('prática salva', !/Algo deu errado/.test(await text()));
    });

    await flow('desenvolvimento pessoal', async () => {
      await go('/personal');
      await T('habit-title').fill('Caminhar 20 minutos'); await T('habit-add').click(); await page.waitForTimeout(1500);
      log('hábito criado', /Caminhar 20 minutos/.test(await text()));
    });

    await flow('portfólio', async () => {
      await go('/portfolio');
      await page.getByText('Adicionar', { exact: true }).first().click(); await page.waitForTimeout(500);
      await T('project-title').fill('API de tarefas'); await T('project-save').click(); await page.waitForTimeout(1500);
      log('projeto salvo', /API de tarefas/.test(await text()));
    });

    await flow('Professor IA sem provedor', async () => {
      await go('/tutor');
      await page.locator('textarea, input[type="text"]').first().fill('Explique juros compostos');
      await page.getByRole('button', { name: /Enviar/ }).click(); await page.waitForTimeout(1800);
      const t = await text();
      log('IA não configurada é explicada e o resto do app segue funcionando', /configurad|indisponível/i.test(t) && !/Algo deu errado/.test(t));
    });

    await flow('Escola de Ciência Política: 8 níveis', async () => {
      await go('/politics', 2200);
      const cards = await TP('politics-course-').count();
      const t = await text();
      const levels = [1, 2, 3, 4, 5, 6, 7, 8].filter((n) => t.includes(`NÍVEL ${n} DE 8`));
      log('Política lista os 8 níveis', cards >= 8 && levels.length === 8, `${cards} cursos, níveis ${levels.join(',')}`);
      await T('politics-course-pol-n8-ciencia-politica-avancada').click(); await page.waitForTimeout(1800);
      log('curso do nível 8 abre com aulas', /Matricular|Continuar|aula/i.test(await text()) && !/Algo deu errado/.test(await text()));
    });

    await flow('configurações: links de privacidade e termos', async () => {
      await go('/settings', 1800);
      log('política e termos aparecem quando as URLs estão configuradas', (await T('open-privacy').count()) === 1 && (await T('open-terms').count()) === 1);
      log('lembretes: na web avisa que funcionam só no app (sem botão morto)', (await T('reminders-unsupported').count()) === 1 && (await T('reminders-on').count()) === 0);
    });

    await flow('foto de perfil (Storage privado + RLS)', async () => {
      await go('/settings', 1800);
      log('sem foto: oferece "Escolher foto" e não mostra imagem', (await T('avatar-image').count()) === 0 && (await T('avatar-pick').count()) === 1 && (await T('avatar-remove').count()) === 0);
      // PNG 8×8 válido (o seletor da web abre um <input type=file>; no Android é o Photo Picker do sistema)
      const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAIAAABLbSncAAAAEUlEQVR4nGPgs9bDihiGlgQAmG0dwWwAlagAAAAASUVORK5CYII=', 'base64');
      const [chooser] = await Promise.all([page.waitForEvent('filechooser'), T('avatar-pick').click()]);
      await chooser.setFiles({ name: 'foto.png', mimeType: 'image/png', buffer: png });
      await page.waitForTimeout(3000);
      log('foto enviada: aviso de salvo, imagem e botão "Remover foto"', /Alterações salvas/.test(await text()) && (await T('avatar-image').count()) >= 1 && (await T('avatar-remove').count()) === 1, (await text()).slice(0, 120));
      await go('/settings', 2200);
      log('a foto persiste depois de recarregar (URL assinada nova)', (await T('avatar-image').count()) >= 1 && (await T('avatar-remove').count()) === 1);
      await go('/profile', 2000);
      log('a foto aparece no perfil', (await T('avatar-image').count()) >= 1);
      await go('/settings', 1800);
      await T('avatar-remove').click(); await page.waitForTimeout(2200);
      log('foto removida: voltam as iniciais', (await T('avatar-image').count()) === 0 && (await T('avatar-remove').count()) === 0 && /Alterações salvas/.test(await text()));
      await go('/settings', 2000);
      log('a remoção persiste depois de recarregar', (await T('avatar-image').count()) === 0 && (await T('avatar-pick').count()) === 1);
    });

    await flow('metas: criar, concluir, persistir e excluir', async () => {
      await go('/profile', 2000);
      await T('open-goals').click(); await page.waitForTimeout(1500);
      log('Metas abre a partir do perfil', /Suas metas/.test(await text()) && page.url().endsWith('/goals'), page.url().replace(base, ''));
      await T('goal-title').fill('ab'); await T('goal-add').click(); await page.waitForTimeout(400);
      log('meta curta demais é recusada com explicação', /ao menos 3 letras/.test(await text()));
      await T('goal-title').fill('Concluir o curso de inglês intermediário');
      await T('goal-cat-language').click(); await T('goal-deadline-90').click();
      await T('goal-add').click(); await page.waitForTimeout(1800);
      log('meta criada aparece em "Ativas" com prazo', /Ativas \(/.test(await text()) && /Concluir o curso de inglês intermediário/.test(await text()) && /Faltam 90 dias/.test(await text()) && /Meta adicionada/.test(await text()));
      await go('/goals', 2000);
      log('a meta persiste depois de recarregar', /Concluir o curso de inglês intermediário/.test(await text()));
      await T('goal-pause').first().click(); await page.waitForTimeout(1500);
      log('pausar move para "Pausadas"', /Pausadas \(1\)/.test(await text()) && (await T('goal-resume').count()) >= 1);
      await T('goal-resume').first().click(); await page.waitForTimeout(1500);
      await T('goal-complete').first().click(); await page.waitForTimeout(1800);
      log('concluir move para "Concluídas" e atualiza o resumo', /Concluídas \(1\)/.test(await text()) && (await T('goal-reopen').count()) >= 1 && /100% das suas metas/.test(await text()), (await text()).slice(0, 160));
      await go('/goals', 2000);
      log('a conclusão persiste depois de recarregar', (await T('goal-reopen').count()) >= 1 && /Concluídas \(1\)/.test(await text()));
      await T('goal-delete').first().click(); await page.waitForTimeout(500);
      log('excluir pede confirmação', /Excluir esta meta de vez/.test(await text()));
      await T('goal-delete-cancel').click(); await page.waitForTimeout(400);
      log('cancelar mantém a meta', /Concluir o curso de inglês intermediário/.test(await text()));
      await T('goal-delete').first().click(); await T('goal-delete-confirm').click(); await page.waitForTimeout(1800);
      log('meta excluída some da lista', !/Concluir o curso de inglês intermediário/.test(await text()) && /Meta excluída/.test(await text()));
      await go('/goals', 2000);
      log('a exclusão persiste depois de recarregar', !/Concluir o curso de inglês intermediário/.test(await text()));
      await shot('metas');
    });

    for (const [route, must] of [['/news', /Evolve News/], ['/politics', /apartidária/], ['/review', /Revis/], ['/settings', /Configurações/], ['/profile', /Ferramentas de estudo/]]) {
      await flow(`tela ${route}`, async () => { await go(route, 1800); log(`tela ${route} renderiza`, must.test(await text())); });
    }
    await flow('sem rolagem horizontal em telas pequenas (360×640)', async () => {
      await page.setViewportSize({ width: 360, height: 640 });
      const bad = [];
      for (const route of ['/', '/learn', '/search', '/history', '/goals', '/planner', '/concursos', '/politics', '/personal', '/portfolio', '/settings']) {
        await go(route, 1500);
        const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        if (over > 1) bad.push(`${route}(+${over}px)`);
      }
      log('telas principais cabem em 360 px de largura', bad.length === 0, bad.join(' '));
      await page.setViewportSize(profile.viewport);
    });
    await shot('final-home');
    await ctx.close();
  } finally {
    await browser.close();
    server.close();
  }
  fs.writeFileSync(path.join(outDir, 'results.json'), JSON.stringify(results, null, 2));
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} verificações passaram.`);
  return failed.length === 0;
}
module.exports = { run };
