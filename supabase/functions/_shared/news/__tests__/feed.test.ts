import { decodeEntities, parseFeed, safeHttpUrl, toPlainText } from '../feed';

const RSS = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/" xmlns:media="http://search.yahoo.com/mrss/">
<channel><title>Feed de teste</title><link>https://exemplo.test</link>
<item>
  <title><![CDATA[Governo anuncia &amp; detalha medida]]></title>
  <link>https://exemplo.test/materia-1?utm_source=rss</link>
  <guid isPermaLink="false">abc-123</guid>
  <pubDate>Mon, 02 Jan 2026 15:04:05 -0300</pubDate>
  <dc:creator>Maria Silva</dc:creator>
  <description><![CDATA[<p>Resumo da <b>matéria</b> com &quot;aspas&quot;.</p><img src="https://exemplo.test/foto.jpg"/>]]></description>
  <media:content url="https://exemplo.test/media.png" medium="image"/>
</item>
<item>
  <title>Item sem link</title>
  <description>Sem URL</description>
  <pubDate>Mon, 02 Jan 2026 15:04:05 GMT</pubDate>
</item>
<item>
  <title>Link perigoso</title>
  <link>javascript:alert(1)</link>
  <pubDate>Mon, 02 Jan 2026 15:04:05 GMT</pubDate>
</item>
</channel></rss>`;

const ATOM = `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>Atom</title>
<entry>
  <title>Entrada Atom</title>
  <id>tag:exemplo.test,2026:1</id>
  <link rel="self" href="https://exemplo.test/self"/>
  <link rel="alternate" href="https://exemplo.test/entrada-1"/>
  <updated>2026-01-02T10:00:00Z</updated>
  <author><name>Equipe</name></author>
  <summary type="html">&lt;p&gt;Texto &amp;amp; mais&lt;/p&gt;</summary>
</entry></feed>`;

describe('parseFeed', () => {
  it('lê RSS: CDATA, entidades, autor, data, imagem e remove HTML', () => {
    const f = parseFeed(RSS);
    expect(f.kind).toBe('rss');
    expect(f.items).toHaveLength(3);
    const a = f.items[0]!;
    expect(a.title).toBe('Governo anuncia & detalha medida');
    expect(a.guid).toBe('abc-123');
    expect(a.author).toBe('Maria Silva');
    expect(a.published).toBe('Mon, 02 Jan 2026 15:04:05 -0300');
    expect(a.summary).toBe('Resumo da matéria com "aspas".');
    expect(a.image).toBe('https://exemplo.test/media.png');
  });

  it('rejeita esquemas perigosos (javascript:) e mantém link ausente como null', () => {
    const f = parseFeed(RSS);
    expect(f.items[1]!.link).toBeNull();
    expect(f.items[2]!.link).toBeNull();
  });

  it('lê Atom: escolhe rel=alternate, texto escapado e autor', () => {
    const f = parseFeed(ATOM);
    expect(f.kind).toBe('atom');
    expect(f.items[0]).toMatchObject({ title: 'Entrada Atom', link: 'https://exemplo.test/entrada-1', author: 'Equipe', summary: 'Texto & mais', published: '2026-01-02T10:00:00Z' });
  });

  it('falha com mensagem clara quando não é RSS/Atom (ex.: página HTML de erro)', () => {
    expect(() => parseFeed('<html><body>403</body></html>')).toThrow(/Formato não reconhecido/);
  });

  it('feed válido sem itens retorna lista vazia', () => {
    expect(parseFeed('<rss version="2.0"><channel><title>x</title></channel></rss>').items).toEqual([]);
  });
});

describe('utilitários', () => {
  it('decodeEntities cobre nomeadas, decimais e hexadecimais', () => {
    expect(decodeEntities('a &amp; b &#233; &#xE9; &unknown;')).toBe('a & b é é &unknown;');
  });
  it('toPlainText remove script/style e colapsa espaços', () => {
    expect(toPlainText('<style>x{}</style><p>Olá</p>\n<p>mundo</p><script>alert(1)</script>')).toBe('Olá mundo');
  });
  it('safeHttpUrl aceita apenas http(s)', () => {
    expect(safeHttpUrl('https://a.test/x')).toBe('https://a.test/x');
    expect(safeHttpUrl('data:text/html,hi')).toBeNull();
    expect(safeHttpUrl('ftp://a.test')).toBeNull();
    expect(safeHttpUrl(null)).toBeNull();
  });
});
