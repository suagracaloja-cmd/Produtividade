import { courses } from '../index';
import { LESSON_VIDEOS, VIDEO_META, YOUTUBE_ID_RE, videosForLesson, youtubeEmbedUrl, youtubeThumbUrl, youtubeWatchUrl } from '../videos';

const lessons: { slug: string }[] = [];
for (const c of courses) for (const u of c.units) for (const m of u.modules) for (const l of m.lessons) lessons.push({ slug: l.slug });

describe('videoaulas do YouTube', () => {
  it('toda chave aponta para uma aula que existe (sem vídeo "órfão")', () => {
    const lessonSlugs = new Set(lessons.map((l) => l.slug));
    expect(Object.keys(LESSON_VIDEOS).filter((s) => !lessonSlugs.has(s))).toEqual([]);
  });

  it('todo ID tem o formato do YouTube e metadados (título e canal)', () => {
    const used = new Set(Object.values(LESSON_VIDEOS).flat());
    for (const id of used) {
      expect(id).toMatch(YOUTUBE_ID_RE);
      const m = VIDEO_META[id];
      expect(m).toBeDefined();
      expect(m!.title.trim().length).toBeGreaterThan(3);
      expect(m!.channel.trim().length).toBeGreaterThan(1);
      expect(['pt', 'en']).toContain(m!.lang);
    }
    // nenhum metadado sem uso: o catálogo não acumula lixo
    expect(Object.keys(VIDEO_META).filter((id) => !used.has(id))).toEqual([]);
  });

  it('não repete o mesmo vídeo duas vezes na mesma aula', () => {
    for (const [k, ids] of Object.entries(LESSON_VIDEOS)) {
      expect({ k, dup: ids.length - new Set(ids).size }).toEqual({ k, dup: 0 });
      expect(ids.length).toBeGreaterThan(0);
      expect(ids.length).toBeLessThanOrEqual(4);
    }
  });

  it('cobre a grande maioria das aulas e lista as que ficaram sem vídeo (nada inventado)', () => {
    const without = lessons.filter((l) => videosForLesson(l.slug).length === 0).map((l) => l.slug);
    // aulas sem vídeo adequado ficam sem vídeo: preferimos lacuna a vídeo fora do assunto
    expect(without.sort()).toEqual([
      'pol5-comercio-regulacao', 'pol7-comportamento-escrita', 'pol8-administracao-publica', 'pol8-metodos-pesquisa', 'pol8-sistemas-comparados', 'pol8-teoria-democratica',
    ]);
    expect((lessons.length - without.length) / lessons.length).toBeGreaterThan(0.9);
  });

  it('devolve os vídeos da aula (o mais indicado primeiro) e lista vazia quando não há', () => {
    expect(videosForLesson('repeticoes').map((v) => v.id)).toEqual(['U5PnCt58Q68', 'fP49L1i_-HU', 'WJQz20i7CyI']);
    expect(videosForLesson('pol8-metodos-pesquisa')).toEqual([]);
    expect(videosForLesson('nao-existe')).toEqual([]);
    expect(videosForLesson(undefined)).toEqual([]);
  });

  it('URLs montadas só com o ID validado (nada de entrada arbitrária)', () => {
    expect(youtubeWatchUrl('8mei6uVttho')).toBe('https://www.youtube.com/watch?v=8mei6uVttho');
    expect(youtubeThumbUrl('8mei6uVttho')).toBe('https://i.ytimg.com/vi/8mei6uVttho/hqdefault.jpg');
    expect(youtubeEmbedUrl('8mei6uVttho')).toMatch(/^https:\/\/www\.youtube-nocookie\.com\/embed\/8mei6uVttho\?/);
    expect('"><script>'.match(YOUTUBE_ID_RE)).toBeNull();
  });
});
