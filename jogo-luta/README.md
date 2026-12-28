# Arena dos Césares (protótipo)

Luta 3D no navegador do celular: César contra um gladiador, duas câmeras (de lado ou nas costas), investidas, rajadas, carga de energia e raio especial. Separado do app da raiz.

```
npm install
npm test       # regras da luta
npm run build  # gera dist/jogo.html, que abre direto no navegador
```

- `tools/gerar_personagens.py`: gera `src/models.js` a partir do MakeHuman/MPFB (dados CC0)
- `src/combat.js`: regras e adversário do computador
- `src/fighter.js`: modelos e poses
- `src/arena.js`, `src/post.js`: senado (fundo desfocado) e deserto
- `src/fx.js`, `src/audio.js`: efeitos e sons
- `src/main.js`, `src/input.js`: câmera, placar e controles
