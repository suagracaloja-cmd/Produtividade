// Gera os desenhos (home.html e produto.html) como arquivos únicos, sem internet.
// Uso: node gerar.mjs <pasta node_modules com @fontsource>
import { readFileSync, writeFileSync } from 'node:fs';

const aqui = new URL('.', import.meta.url).pathname;
const mods = process.argv[2];
const b64 = (p) => readFileSync(p).toString('base64');
const fonte = (familia, pacote, peso) =>
  `@font-face{font-family:${familia};font-weight:${peso};font-display:swap;src:url(data:font/woff2;base64,${b64(`${mods}/@fontsource/${pacote}/files/${pacote}-latin-${peso}-normal.woff2`)}) format('woff2')}`;
const logo = `data:image/jpeg;base64,${b64(`${aqui}../logo-amora-kids.jpg`)}`;

/* ---------- desenhos em SVG ---------- */
const svg = (vb, corpo, cls = '') => `<svg class="${cls}" viewBox="${vb}" aria-hidden="true" focusable="false">${corpo}</svg>`;

const amora = (cls = '') => {
  const gomos = [[38,46],[60,42],[82,46],[30,66],[52,63],[74,63],[91,67],[39,86],[62,84],[82,87],[52,102],[72,103]]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#C380F1" stroke="#8E52C4" stroke-width="2"/>`).join('');
  return svg('0 0 120 124', `<path d="M61 30C60 18 66 9 76 5" fill="none" stroke="#7A45AD" stroke-width="7" stroke-linecap="round"/>
    <path d="M57 26C44 6 24 6 12 14c8 17 28 23 45 12z" fill="#C2C863" stroke="#7F8A34" stroke-width="2"/>${gomos}
    <ellipse cx="60" cy="74" rx="34" ry="27" fill="#C380F1"/>
    <g class="olhos" fill="none" stroke="#3A1A52" stroke-width="3.5" stroke-linecap="round"><path d="M41 72q6-8 12 0"/><path d="M68 72q6-8 12 0"/></g>
    <path d="M54 82q7 8 14 0" fill="none" stroke="#3A1A52" stroke-width="3.5" stroke-linecap="round"/>
    <ellipse cx="38" cy="83" rx="6" ry="4" fill="#FE9EDB"/><ellipse cx="83" cy="83" rx="6" ry="4" fill="#FE9EDB"/>`, `amora ${cls}`);
};
const coracao = (cls) => svg('0 0 32 30', '<path d="M16 27C6 20 2 15 2 9.5 2 5 5.5 2 9.500 2c3 0 5 1.6 6.500 4 1.500-2.400 3.500-4 6.500-4C26.500 2 30 5 30 9.500 30 15 26 20 16 27z" fill="#FE9EDB" stroke="#4B2466" stroke-width="2.200"/>', cls);
const coroa = (cls) => svg('0 0 60 44', '<path d="M9 36 5 12l14 11L30 6l11 17 14-11-4 24z" fill="none" stroke="#C380F1" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/><g fill="#C380F1"><circle cx="5" cy="10" r="4"/><circle cx="30" cy="5" r="4"/><circle cx="55" cy="10" r="4"/></g>', cls);
const traco = (cls) => svg('0 0 220 40', '<path d="M4 20c30-18 58 14 96 6s52-12 80 2" fill="none" stroke="#C380F1" stroke-width="5" stroke-linecap="round"/><path d="M195 37c-11-7-16-13-13-19 3-5 10-4 13 1 3-5 10-6 13-1 3 6-2 12-13 19z" fill="#fff" stroke="#C380F1" stroke-width="4" stroke-linejoin="round"/>', cls);

const ico = (d, extra = '') => svg('0 0 24 24', `<g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${d}</g>`, 'ico');
const iMenu = ico('<path d="M4 7h16M4 12h16M4 17h10"/>');
const iBusca = ico('<circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/>');
const iSacola = ico('<path d="M5 8h14l-1 12H6z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>');
const iZap = ico('<path d="M4 20l1.300-4A8.500 8.500 0 1 1 8.500 19z"/><path d="M9 8.500c0 4 2.500 6.500 6.500 6.500l1-1.800-2.200-1-1 1c-1.200-.5-2.200-1.500-2.700-2.700l1-1-1-2.200z"/>');
const iTroca = ico('<path d="M4 8h13l-3-3M20 16H7l3 3"/>');
const iCaminhao = ico('<path d="M3 6h11v10H3zM14 9h4l3 4v3h-7"/><circle cx="7" cy="17.500" r="1.700"/><circle cx="17" cy="17.500" r="1.700"/>');

const flor = (x, y, c) => `<g transform="translate(${x} ${y})"><g fill="${c}"><circle cy="-5" r="4.500"/><circle cx="5" r="4.500"/><circle cy="5" r="4.500"/><circle cx="-5" r="4.500"/></g><circle r="3" fill="#FCDD46"/></g>`;
const st = 'stroke="#4B2466" stroke-width="2.500" stroke-linejoin="round"';
const PECAS = {
  vestido: (c) => `<path d="M76 40q24 16 48 0l24 12-10 26-14-6-2 22 38 78q-60 22-120 0l38-78-2-22-14 6-10-26z" fill="${c}" ${st}/><path d="M78 94h44" ${st} fill="none"/>${flor(75,142,'#fff')}${flor(112,125,'#FE9EDB')}${flor(135,160,'#fff')}${flor(98,166,'#99D8D0')}`,
  pijama: (c) => `<path d="M68 30q32 18 64 0l34 20-12 30-18-8v42H64V72l-18 8-12-30z" fill="${c}" ${st}/><path d="M66 120h68l8 66h-32l-10-46-10 46H58z" fill="${c}" ${st}/>${flor(82,70,'#fff')}${flor(116,92,'#FCDD46')}${flor(76,160,'#fff')}${flor(126,168,'#fff')}`,
  conjunto: (c) => `<path d="M70 32q30 18 60 0l32 18-12 28-16-7v43H66V71l-16 7-12-28z" fill="${c}" ${st}/><path d="M66 122h68l10 50h-34l-10-22-10 22H56z" fill="#FDBD7B" ${st}/><path d="M100 98c-10-7-15-12-12-18 3-5 9-4 12 1 3-5 9-6 12-1 3 6-2 11-12 18z" fill="#fff" ${st}/>`,
  moletom: (c) => `<path d="M74 44q26-34 52 0l28 16 22 86-24 7-16-62v66H64V91l-16 62-24-7 22-86z" fill="${c}" ${st}/><path d="M74 44q26 34 52 0M80 124h40l8 24H72zM90 66v22M110 66v22" fill="none" ${st}/><path d="M64 157h72v14H64z" fill="${c}" ${st}/>`,
  body: (c) => `<path d="M72 44q28 20 56 0l32 18-12 28-16-8v48q-4 34-22 40H90q-18-6-22-40V82l-16 8-12-28z" fill="${c}" ${st}/><circle cx="92" cy="160" r="3" fill="#4B2466"/><circle cx="108" cy="160" r="3" fill="#4B2466"/>${flor(100,100,'#FE9EDB')}`,
};
const peca = (tipo, cor) => svg('0 0 200 210', PECAS[tipo](cor), 'peca');

/* ---------- blocos ---------- */
const V = (t = '') => `<span class="vazio">R$ __,__</span>${t}`;
const cartao = (tipo, cor, fundo, nome, tam) => `<a class="cartao" href="produto.html">
  <div class="foto" style="--f:${fundo}">${peca(tipo, cor)}<span class="exemplo">Exemplo</span></div>
  <h3>${nome}</h3><p class="tam">${tam}</p><p class="preco">${V()}</p><p class="pix">__% off no Pix</p></a>`;

const topo = `<a class="pular" href="#conteudo">Pular para o conteúdo</a>
<div class="frete">${iCaminhao}<span>Frete grátis a partir de <b>R$ __,__</b></span></div>
<header class="cab"><button class="bt-ico" aria-label="Abrir menu">${iMenu}</button>
  <a class="marca" href="home.html"><span class="selo-logo"><img src="${logo}" alt="Amora Kids"></span></a>
  <nav class="menu"><a href="#">Menina</a><a href="#">Menino</a><a href="#">Bebê</a><a href="#">Kits</a><a href="#">Ofertas</a></nav>
  <div class="acoes"><button class="bt-ico" aria-label="Buscar">${iBusca}</button><button class="bt-ico sacola" aria-label="Carrinho, 0 itens">${iSacola}<i>0</i></button></div></header>`;

const rodape = `<footer class="rodape listras"><div class="papel">${amora('pisca')}
  <p class="ft">Amora Kids</p>
  <ul><li><a href="#">Trocas e devoluções</a></li><li><a href="#">Privacidade</a></li><li><a href="#">Contato</a></li><li><a href="#">Minha conta</a></li></ul>
  <p class="min">Arrependimento em até 7 dias após o recebimento.<br>CNPJ: PREENCHER. Endereço: PREENCHER.</p></div></footer>`;

const zap = (msg) => `<a class="zap" href="https://wa.me/PREENCHER?text=${encodeURIComponent(msg)}" aria-label="Falar no WhatsApp">${iZap}</a>`;

/* ---------- home ---------- */
const home = `${topo}<main id="conteudo">
<section class="abre listras"><div class="roda">
    ${coroa('d-coroa')}${coracao('d-c1')}${coracao('d-c2')}
    <h1 class="adesivo">Roupa boa de brincar e de sonhar</h1>
    ${traco('d-traco')}
    <p>Do RN ao 16. Monte um kit ou escolha peça por peça.</p>
    <a class="botao" href="#kits">Montar meu kit</a>
  </div></section>

<section class="varal" aria-label="Categorias">
  ${svg('0 0 400 40', '<path d="M0 8Q200 46 400 8" fill="none" stroke="#C380F1" stroke-width="3" vector-effect="non-scaling-stroke"/>', 'corda').replace('<svg ', '<svg preserveAspectRatio="none" ')}
  <ul>
    <li><a class="etiqueta" style="--e:#FEC5E8" href="#">${peca('vestido', '#C380F1')}<b>Menina</b></a></li>
    <li><a class="etiqueta" style="--e:#99D8D0" href="#">${peca('conjunto', '#fff')}<b>Menino</b></a></li>
    <li><a class="etiqueta" style="--e:#FDBD7B" href="#">${peca('body', '#fff')}<b>Bebê</b></a></li>
  </ul></section>

<section class="bloco"><h2 class="adesivo">Qual é o tamanho?</h2>
  <div class="fita" role="list">${['RN','P','M','G','1','2','3','4','6','8','10','12','14','16'].map((t) => `<a role="listitem" href="#">${t}</a>`).join('')}</div>
  <p class="nota">Deslize a fita métrica para ver todos.</p></section>

<section class="bloco listras" id="kits"><h2 class="adesivo">Kits de preço redondo</h2>
  <div class="kits">
    <article class="kit"><div class="pilha">${peca('pijama','#99D8D0')}${peca('pijama','#FEC5E8')}${peca('pijama','#C380F1')}</div>
      <h3>3 pijamas por ${V()}</h3><p>Você escolhe cor e tamanho de cada um.</p><a class="botao" href="#">Escolher pijamas</a></article>
    <article class="kit"><div class="pilha">${peca('conjunto','#FE9EDB')}${peca('conjunto','#99D8D0')}${peca('conjunto','#fff')}${peca('conjunto','#C380F1')}</div>
      <h3>4 conjuntos por ${V()}</h3><p>Pode misturar tamanhos para irmãos.</p><a class="botao" href="#">Escolher conjuntos</a></article>
  </div></section>

<section class="bloco"><h2 class="adesivo">Novidades</h2>
  <div class="grade">
    ${cartao('vestido','#C380F1','#FCE2EF','Vestido florido','2 ao 8')}
    ${cartao('pijama','#99D8D0','#FDE7F4','Pijama de algodão','1 ao 10')}
    ${cartao('conjunto','#FE9EDB','#FDE7F4','Conjunto coração','4 ao 12')}
    ${cartao('moletom','#FDBD7B','#FCE2EF','Moletom com capuz','6 ao 16')}
  </div></section>

<section class="bloco"><div class="oferta"><span class="selo">Oferta</span>
  <h2>Tudo até R$ __</h2><p>Peças separadas com preço fixo máximo.</p><a class="botao" href="#">Ver ofertas</a></div></section>

<section class="bloco listras"><h2 class="adesivo">Para cada estação</h2>
  <ul class="tipos">${[['conjunto','Conjuntos'],['pijama','Pijamas'],['vestido','Vestidos'],['moletom','Moletom']].map(([t, n]) => `<li><a href="#">${peca(t, '#fff')}<span>${n}</span></a></li>`).join('')}</ul></section>
</main>${rodape}${zap('Oi, Amora Kids! Quero ajuda para escolher uma roupa.')}`;

/* ---------- produto ---------- */
const medidas = ['2 anos','3 anos','4 anos','6 anos','8 anos'];
const produto = `${topo}<main id="conteudo" class="produto">
<nav class="trilha" aria-label="Você está em"><a href="home.html">Início</a> / <a href="#">Menina</a> / <a href="#">Vestidos</a></nav>
<div class="colunas">
<section class="galeria" aria-label="Fotos do produto">
  <div class="principal listras"><div class="moldura">${peca('vestido','#C380F1')}<span class="exemplo">Exemplo</span></div></div>
  <div class="minis">${['#C380F1','#FE9EDB','#99D8D0','#FDBD7B'].map((c, i) => `<button aria-label="Foto ${i + 1}"${i ? '' : ' aria-current="true"'}>${peca('vestido', c)}</button>`).join('')}</div>
</section>
<section class="info">
  <h1>Vestido florido</h1>
  <p class="preco grande">${V()}</p>
  <p class="pix">__% de desconto no Pix, ou em até __x no cartão</p>
  <fieldset><legend>Cor: lilás</legend><div class="cores">${[['#C380F1','Lilás'],['#FE9EDB','Rosa'],['#99D8D0','Verde água'],['#FDBD7B','Laranja']].map(([c, n], i) => `<label><input type="radio" name="cor"${i ? '' : ' checked'}><span style="--c:${c}"></span><em>${n}</em></label>`).join('')}</div></fieldset>
  <fieldset><legend>Tamanho (idade)</legend><div class="tamanhos">${[['2',''],['3',''],['4','ultimas'],['6',''],['8','esgotado']].map(([t, e]) => `<label class="${e}"><input type="radio" name="t"${t === '4' ? ' checked' : ''}${e === 'esgotado' ? ' disabled' : ''}><span>${t}</span></label>`).join('')}</div>
    <p class="estoque">Tamanho 4: restam __ peças. Tamanho 8: esgotado.</p><a class="link" href="#medidas">Ver tabela de medidas</a></fieldset>
  <button class="botao cheio">Colocar no carrinho</button>
  <a class="botao claro cheio" href="#">${iZap} Perguntar no WhatsApp</a>
  <div class="cep"><label for="cep">Calcular frete</label><div><input id="cep" inputmode="numeric" placeholder="00000-000"><button class="botao claro">Calcular</button></div>
    <p>${iCaminhao} Faltam <b>R$ __,__</b> para o frete grátis.</p><div class="barra" aria-hidden="true"><i></i></div></div>
  <a class="vira-kit" href="#">${amora()}<span><b>Leve em kit</b><br>3 vestidos por R$ __,__</span></a>
  <div id="medidas" class="medidas"><h2>Medidas por idade</h2>
    <table><thead><tr><th>Idade</th><th>Altura</th><th>Peito</th><th>Comprimento</th></tr></thead>
    <tbody>${medidas.map((m) => `<tr><th>${m}</th><td>__ cm</td><td>__ cm</td><td>__ cm</td></tr>`).join('')}</tbody></table>
    <p class="nota">PREENCHER com as medidas reais de cada modelo.</p></div>
  <details open><summary>Sobre a peça</summary><p>PREENCHER: tecido, composição e como lavar.</p></details>
  <details><summary>${iTroca} Trocas e devoluções</summary><p>Você pode se arrepender da compra em até 7 dias após receber. Prazos e condições de troca: PREENCHER.</p></details>
</section></div>
<section class="bloco"><h2 class="adesivo">Combina com</h2><div class="grade">
  ${cartao('conjunto','#FE9EDB','#FDE7F4','Conjunto coração','4 ao 12')}${cartao('pijama','#99D8D0','#FCE2EF','Pijama de algodão','1 ao 10')}
  ${cartao('moletom','#FDBD7B','#FDE7F4','Moletom com capuz','6 ao 16')}${cartao('body','#fff','#FCE2EF','Body manga curta','RN ao G')}</div></section>
</main>${rodape}
<div class="compra-fixa"><div><b>R$ __,__</b><span>Tamanho 4, lilás</span></div><button class="botao">Colocar no carrinho</button></div>
${zap('Oi, Amora Kids! Tenho uma dúvida sobre o Vestido florido (lilás, tamanho 4).')}`;

/* ---------- estilo ---------- */
const css = `${[500, 600, 700].map((p) => fonte('Fredoka', 'fredoka', p)).join('')}${[400, 600, 800].map((p) => fonte('Nunito', 'nunito', p)).join('')}
:root{--lilas:#C380F1;--borda:#CE8DF5;--rosa:#FEC5E8;--rosa2:#FCE2EF;--suave:#FDE7F4;--coracao:#FE9EDB;--laranja:#FDBD7B;--agua:#99D8D0;--amarelo:#FCDD46;--folha:#C2C863;--roxo:#4B2466}
*{box-sizing:border-box;margin:0;padding:0}
html{scroll-behavior:smooth}
body{font:400 16px/1.5 Nunito,sans-serif;color:var(--roxo);background:#fff;overflow-x:hidden}
h1,h2,h3,legend,summary,.botao,.ft,.etiqueta b,.selo,.fita a,.tamanhos span,.preco{font-family:Fredoka,sans-serif;font-weight:600;line-height:1.15}
a{color:inherit;text-decoration:none}ul{list-style:none}
:focus-visible{outline:3px solid var(--roxo);outline-offset:3px}
.pular{position:absolute;left:-999px}.pular:focus{left:8px;top:8px;background:#fff;padding:8px;z-index:9}
.ico{width:24px;height:24px;flex:none}
.listras{background:repeating-linear-gradient(to bottom,var(--rosa) 0 28px,var(--rosa2) 28px 56px)}
.frete{background:var(--roxo);color:#fff;display:flex;gap:8px;justify-content:center;align-items:center;padding:7px 12px;font-size:14px}
.frete .ico{width:20px}
.cab{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:6px 12px;border-bottom:2px dashed var(--borda);background:var(--suave)}
.bt-ico{background:none;border:0;color:var(--roxo);width:44px;height:44px;display:grid;place-items:center;cursor:pointer;position:relative}
.sacola i{position:absolute;top:4px;right:2px;background:var(--roxo);color:#fff;border-radius:99px;font:600 11px/18px Nunito;min-width:18px;font-style:normal}
.acoes{display:flex}.menu{display:none}
.selo-logo{display:block;width:80px;height:80px;border-radius:50%;overflow:hidden}
.selo-logo img{width:111%;height:111%;margin:-5.5%;display:block}
.marca{margin-left:44px}
.botao{display:inline-flex;gap:8px;align-items:center;justify-content:center;background:var(--roxo);color:#fff;border:2px solid var(--roxo);border-radius:99px;padding:13px 24px;font-size:17px;cursor:pointer;min-height:48px}
.botao.claro{background:#fff;color:var(--roxo)}.cheio{width:100%}
.adesivo{color:var(--lilas);-webkit-text-stroke:7px #fff;paint-order:stroke fill;text-wrap:balance}
.abre{padding:22px 16px 30px}
.roda{position:relative;background:var(--suave);border:5px solid var(--borda);border-radius:50%;aspect-ratio:1;max-width:460px;margin:auto;outline:2px dashed var(--borda);outline-offset:-15px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:30px}
.roda h1{font-size:clamp(30px,9.4vw,46px);font-weight:700;max-width:9.5em}
.roda p{max-width:17em;margin:2px 0 14px;font-weight:600;font-size:15px}
.d-traco{width:150px;height:28px;margin:4px 0}
.d-coroa{width:46px;margin:-6px 0 2px;rotate:-6deg}
.d-c1{position:absolute;width:28px;top:11%;right:20%;rotate:12deg}
.d-c2{position:absolute;width:20px;bottom:11%;left:19%;rotate:-14deg}
.varal{position:relative;max-width:720px;margin:0 auto;padding:18px 8px 6px}
.corda{position:absolute;top:18px;left:0;width:100%;height:40px}
.varal ul{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.varal li{padding-top:42px;position:relative}
.varal li:nth-child(2){padding-top:54px}
.varal li::before{content:'';position:absolute;left:50%;top:22px;height:36px;border-left:2px solid var(--roxo)}
.varal li:nth-child(2)::before{top:28px;height:42px}
.etiqueta{position:relative;display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--e);padding:30px 6px 12px;clip-path:polygon(22% 0,78% 0,100% 16%,100% 100%,0 100%,0 16%)}
.etiqueta::before{content:'';position:absolute;top:9px;left:calc(50% - 7px);width:14px;height:14px;border-radius:50%;background:#fff;border:2px solid var(--roxo)}
.etiqueta::after{content:'';position:absolute;inset:28px 6px 6px;border:2px dashed var(--roxo);opacity:.45;border-radius:6px}
.etiqueta .peca{width:80%;max-width:130px}.etiqueta b{font-size:19px}
.bloco{padding:34px 16px;text-align:center}
.bloco>h2{font-size:30px;margin-bottom:18px}
.fita{display:flex;overflow-x:auto;max-width:900px;margin:auto;background:var(--amarelo);border-block:2px solid var(--roxo);scrollbar-width:none;background-image:repeating-linear-gradient(90deg,var(--roxo) 0 2px,transparent 2px 11px);background-size:100% 10px;background-repeat:no-repeat}
.fita a{flex:1 0 60px;padding:20px 0 12px;font-size:21px;border-right:2px solid var(--roxo)}
.nota{font-size:14px;margin-top:8px}
.kits{display:grid;gap:18px;max-width:900px;margin:auto}
.kit{background:#fff;border-radius:28px;padding:18px;outline:2px dashed var(--borda);outline-offset:-9px}
.kit h3{font-size:24px;margin:6px 0}.kit p{margin-bottom:14px}
.pilha{display:flex;justify-content:center}.pilha .peca{width:36%;max-width:120px;margin:0 -5%}
.pilha .peca:nth-child(odd){rotate:-6deg}.pilha .peca:nth-child(even){rotate:6deg}
.vazio{white-space:nowrap;background:linear-gradient(transparent 62%,var(--amarelo) 62%)}
.grade{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;max-width:1040px;margin:auto;text-align:left}
.cartao{background:#fff;border:2px dashed var(--borda);border-radius:22px;padding:7px 7px 12px}
.foto{position:relative;background:var(--f);border-radius:16px;aspect-ratio:1;display:grid;place-items:center}
.foto .peca{width:82%}
.exemplo{position:absolute;top:8px;left:8px;background:#fff;border:1.500px solid var(--roxo);border-radius:99px;font-size:12px;font-weight:800;padding:0 9px}
.cartao h3{font-size:17px;margin:9px 5px 0}.cartao p{margin:2px 5px 0;font-size:14px}.cartao .preco{font-size:19px}
.pix{font-weight:600}
.oferta{position:relative;max-width:900px;margin:auto;background:var(--agua);border-radius:30px;padding:36px 20px 26px;outline:2px dashed var(--roxo);outline-offset:-10px}
.oferta h2{font-size:34px}.oferta p{margin:6px 0 16px}
.selo{position:absolute;top:-22px;right:10px;width:74px;height:74px;border-radius:50%;background:var(--amarelo);display:grid;place-items:center;outline:2px dashed var(--roxo);outline-offset:-7px;rotate:10deg;font-size:16px}
.tipos{display:grid;grid-template-columns:repeat(2,1fr);gap:12px;max-width:900px;margin:auto}
.tipos a{display:flex;align-items:center;gap:8px;background:#fff;border-radius:99px;padding:6px 14px 6px 8px;font:600 17px Fredoka;border:2px solid var(--borda)}
.tipos .peca{width:48px;flex:none}
.rodape{padding:28px 16px 96px}
.papel{background:#fff;border-radius:28px;max-width:560px;margin:auto;padding:20px;text-align:center;outline:2px dashed var(--borda);outline-offset:-9px}
.papel .amora{width:56px}.ft{font-size:24px;color:var(--lilas)}
.papel ul{display:flex;flex-wrap:wrap;justify-content:center;gap:4px 18px;margin:10px 0}
.papel li a{display:inline-block;padding:8px 0;text-decoration:underline}.min{font-size:13px}
.zap{position:fixed;right:14px;bottom:16px;width:56px;height:56px;border-radius:50%;background:var(--roxo);color:#fff;display:grid;place-items:center;border:3px solid #fff;z-index:5}
.zap .ico{width:30px;height:30px}
@media(prefers-reduced-motion:no-preference){.pisca .olhos{animation:pisca 5s infinite;transform-origin:60px 72px}@keyframes pisca{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.15)}}}
.trilha{padding:10px 16px;font-size:14px;max-width:1040px;margin:auto}
.colunas{max-width:1040px;margin:auto}
.principal{padding:18px}
.moldura{position:relative;background:#fff;border-radius:28px;aspect-ratio:1;display:grid;place-items:center;outline:2px dashed var(--borda);outline-offset:-10px}
.moldura .peca{width:84%}.moldura .exemplo{top:20px;left:20px}
.minis{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:10px 16px}
.minis button{background:var(--suave);border:2px solid transparent;border-radius:14px;padding:4px}.minis button[aria-current]{border-color:var(--roxo)}
.minis .peca{width:100%;display:block}
.info{padding:8px 16px 24px}
.info h1{font-size:30px}.preco.grande{font-size:32px;margin-top:4px}
fieldset{border:0;margin-top:20px}legend{font-size:18px;margin-bottom:10px}
.cores{display:flex;gap:10px}.cores label{display:flex;flex-direction:column;align-items:center;gap:2px;font-size:12px;width:62px;position:relative}
.cores input,.tamanhos input{position:absolute;opacity:0}
.cores span{width:44px;height:44px;border-radius:50%;background:var(--c);border:3px solid #fff;box-shadow:0 0 0 2px var(--borda)}
.cores input:checked+span{box-shadow:0 0 0 3px var(--roxo)}.cores em{font-style:normal;text-align:center}
input:focus-visible+span{outline:3px solid var(--roxo);outline-offset:5px}
.tamanhos{display:flex;gap:10px;flex-wrap:wrap}.tamanhos label{position:relative}
.tamanhos span{display:grid;place-items:center;width:52px;height:52px;border-radius:50%;border:2px solid var(--borda);font-size:20px;cursor:pointer}
.tamanhos input:checked+span{background:var(--roxo);border-color:var(--roxo);color:#fff}
.tamanhos .esgotado span{border-style:dashed;background:linear-gradient(to top right,transparent calc(50% - 1px),var(--roxo) 50%,transparent calc(50% + 1px)),var(--rosa2)}
.estoque{font-size:14px;margin:8px 0 2px}.link{text-decoration:underline;font-weight:800;display:inline-block;padding:8px 0}
.info>.cheio{margin-top:12px}
.cep{margin-top:22px;border-block:2px dashed var(--borda);padding:16px 0}
.cep label{font-weight:800}.cep>div:not(.barra){display:flex;gap:8px;margin:8px 0}
.cep input{flex:1;min-width:0;border:2px solid var(--borda);border-radius:99px;padding:0 18px;font:600 16px Nunito;color:var(--roxo)}
.cep p{display:flex;gap:8px;align-items:center;font-size:15px}
.barra{height:12px;background:var(--rosa2);border-radius:99px;margin-top:8px;overflow:hidden}.barra i{display:block;height:100%;width:55%;background:var(--roxo);border-radius:99px}
.vira-kit{display:flex;gap:12px;align-items:center;background:var(--amarelo);border-radius:22px;padding:14px;margin-top:18px;outline:2px dashed var(--roxo);outline-offset:-7px}
.vira-kit .amora{width:58px;flex:none;margin-left:6px}
.medidas{margin-top:28px;scroll-margin-top:12px}.medidas h2{font-size:22px;margin-bottom:10px}
table{width:100%;border-collapse:collapse;font-size:14px;text-align:center}thead tr{background:var(--rosa)}tbody tr:nth-child(even){background:var(--suave)}th,td{padding:9px 4px}
details{border-top:2px dashed var(--borda);padding:14px 0;margin-top:8px}summary{font-size:18px;cursor:pointer}summary .ico{vertical-align:middle}details p{margin-top:8px}
.compra-fixa{position:fixed;inset:auto 0 0;background:#fff;border-top:2px dashed var(--borda);display:flex;gap:12px;align-items:center;justify-content:space-between;padding:10px 14px;z-index:4}
.compra-fixa div{display:flex;flex-direction:column;font-size:13px}.compra-fixa b{font:600 20px Fredoka}
.compra-fixa~.zap{bottom:92px}
@media(min-width:820px){
 .menu{display:flex;gap:28px;font:600 18px Fredoka}.cab{padding:8px 40px}.cab>.bt-ico{display:none}.marca{margin:0}.selo-logo{width:92px;height:92px}
 .abre{padding:36px}.roda{max-width:540px}.roda h1{font-size:52px}
 .fita+.nota{display:none}.kits{grid-template-columns:1fr 1fr}.grade{grid-template-columns:repeat(4,minmax(0,1fr))}.tipos{grid-template-columns:repeat(4,1fr)}
 .colunas{display:grid;grid-template-columns:1.1fr 1fr;gap:28px;align-items:start;padding:0 16px}.galeria{position:sticky;top:12px}
 .principal{border-radius:36px}.compra-fixa{display:none}.compra-fixa~.zap{bottom:16px}
}`;

const pagina = (titulo, corpo) => `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${titulo}</title><style>${css}</style></head><body>${corpo}</body></html>`;
writeFileSync(`${aqui}home.html`, pagina('Amora Kids: desenho da página inicial', home));
writeFileSync(`${aqui}produto.html`, pagina('Amora Kids: desenho da página de produto', produto));
