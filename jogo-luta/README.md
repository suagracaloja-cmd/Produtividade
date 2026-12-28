# Arena dos Césares (protótipo)

Luta 3D no navegador do celular: César contra um gladiador, duas câmeras (de lado ou nas costas), investidas, rajadas, carga de energia e raio especial. Separado do app da raiz.

```
npm install
npm test       # regras da luta
npm run build  # gera dist/jogo.html, que abre direto no navegador
```

- `tools/gerar_personagens.py`: gera `src/models.js` a partir do MakeHuman/MPFB (dados CC0)
- `tools/gerar_movimentos.py`: gera `src/clips.js` com captura de movimento real
- `src/combat.js`: regras e adversário do computador
- `src/fighter.js`: modelos e animação; `src/cape.js`: tecido da capa
- `src/arena.js`, `src/post.js`: senado (fundo desfocado) e deserto
- `src/fx.js`, `src/audio.js`: efeitos e sons
- `src/main.js`, `src/input.js`: câmera, placar e controles

Movimentos: dados obtidos de mocap.cs.cmu.edu, base criada com apoio da NSF EIA-0196217 (uso livre, inclusive comercial). Para gerar de novo, clone `una-dinosauria/cmu-mocap` e aponte `CMU_MOCAP` para a pasta.
