# Arena dos Césares (protótipo)

Luta 3D no navegador do celular: César contra um gladiador, câmera atrás do jogador,
voo, investidas, rajadas, carga de energia e raio especial. Separado do app da raiz.

```
npm install
npm test       # regras da luta
npm run build  # gera dist/jogo.html, que abre direto no navegador
```

- `src/combat.js`: regras e adversário do computador
- `src/fighter.js`: modelos e poses
- `src/arena.js`, `src/fx.js`, `src/audio.js`: cenário, efeitos e sons
- `src/main.js`, `src/input.js`: câmera, placar e controles
