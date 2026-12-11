# OLVE — Checklist de publicação: o que falta e quem fornece

Estado em 2026-12-06. **Nada foi publicado em loja.** Este arquivo lista, de forma exata, o que ainda depende de você (dados, contas, decisões)
e o que já está pronto no repositório. Convenções: 🔑 conta/credencial · ⚖️ decisão ou revisão jurídica · 📱 precisa de aparelho/emulador · ✅ pronto.

Fluxo completo e comandos: [`RELEASE.md`](RELEASE.md) (roteiro), [`BUILD_ANDROID.md`](BUILD_ANDROID.md) (EAS/APK/aparelho),
[`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md) (projeto de teste).

## 1. Dados que só você pode fornecer

Os documentos jurídicos contêm marcadores `[…]`. **Eu não inventei nenhum desses dados.** Enquanto houver `[…]` ou o aviso de rascunho, não publique.

### 1.1 Identidade do controlador (política **e** termos)

| Dado | Onde aparece | Observação |
|---|---|---|
| Razão social ou nome completo | política §1 · termos §1 | quem responde pelo app perante a LGPD e o consumidor |
| CPF ou CNPJ | política §1 · termos §1 | |
| Endereço | política §1 e §10 | |
| E-mail de privacidade (canal do encarregado/DPO) | política §1, §5, §10 · ficha das lojas | caixa que você de fato lê; é público |
| E-mail de suporte | termos §12 | pode ser o mesmo |
| Titular da propriedade intelectual | termos §7 | geralmente o mesmo controlador |
| Data de vigência | política (topo) · termos (topo) | data em que for publicar |

### 1.2 Decisões jurídicas (⚖️ — recomenda-se advogado)

| Decisão | Onde | Contexto |
|---|---|---|
| Idade mínima e mecanismo para menores | política §7 · termos §2 | LGPD art. 14: menores de 18 exigem “melhor interesse”; menores de 12, consentimento de responsável. O app **não** tem hoje verificação de idade nem fluxo de responsável — se a idade mínima for < 18, isso vira trabalho de produto |
| Bases legais por finalidade | política §2 (tabela) | proposta técnica; confirmar |
| Salvaguardas de transferência internacional | política §3 | servidores do Supabase/provedor de IA fora do Brasil? depende da região escolhida |
| Prazo de retenção de backups do provedor | política §4 (`[PRAZO]`) | consulte o plano do Supabase escolhido |
| Prazo de resposta a titulares | política §5 (`[15] dias`) | 15 dias é a sugestão; confirme |
| Há cobrança? | termos §9 | hoje o app **não cobra**; se for cobrar, preço, renovação e reembolso (CDC) |
| Foro | termos §11 | proposta: domicílio do consumidor |

### 1.3 Dependem de configuração técnica sua

| Dado | Onde | Como obter |
|---|---|---|
| Região do projeto Supabase | política §3 `[REGIÃO]` | a que você escolher ao criar o projeto de teste/produção |
| Provedor de IA (ou “nenhum”) | política §3 | o que você configurar em `AI_PROVIDER`; sem provedor nada é enviado e o texto deve dizer isso |
| URL pública da política e dos termos (https) | política §9 · ficha das lojas · variáveis `EXPO_PUBLIC_PRIVACY_URL` / `EXPO_PUBLIC_TERMS_URL` | página estática sua; sem as variáveis a seção não aparece em Configurações |
| Permissões do APK final | política §2 (⚖️ confirmar) | rode `scripts/android-device-check.sh` com o APK instalado; o texto deve bater com a lista impressa |

### 1.4 Contas e credenciais (🔑)

| Item | Para quê | Detalhe |
|---|---|---|
| Conta Expo + `eas login` + `eas init` | `extra.eas.projectId` e builds | [`BUILD_ANDROID.md`](BUILD_ANDROID.md) §1 |
| 4 variáveis `EXPO_PUBLIC_*` em `preview` e `production` | o APK conversar com o Supabase e mostrar os links legais | `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `PRIVACY_URL`, `TERMS_URL` — [`BUILD_ANDROID.md`](BUILD_ANDROID.md) §2 |
| Projeto Supabase **exclusivo de teste** (ref, senha do banco, chave anon) | validação real | decisão de custo/limite da sua organização; liberar o host `REF.supabase.co` no ambiente — [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md) |
| Conta Google Play Console | publicar | taxa única; contas pessoais novas podem precisar de teste fechado antes da produção (regra vigente: confirmar no Console) |
| Chave de serviço do Google Play | `eas submit` | fica **fora do git** |
| Provedor de IA + chave; SMTP; `CRON_SECRET` | Professor IA, e-mails de Auth, coleta de notícias | opcionais para o preview; obrigatórios para as funções correspondentes |
| Apple Developer Program | só se for publicar no iOS | opcional, depois |

## 2. Recursos gráficos

Especificações conferidas na página oficial do Play Console (“Add preview assets”) em 2026-12-06; confirme de novo no Console no dia do envio, elas mudam.

| Recurso | Especificação | Estado |
|---|---|---|
| Ícone do app (Play) | PNG 32 bits com alpha, **512×512**, ≤ 1024 KB; sem selos/preço/ranking | 🟡 **provisório**: `docs/store/assets/play-icon-512.png` |
| Imagem de destaque | JPEG ou PNG 24 bits **sem alpha**, **1024×500**; evitar a marca do ícone repetida e itens importantes nas bordas | 🟡 **rascunho** só com texto: `docs/store/assets/play-feature-graphic-1024x500.png` |
| Capturas de tela (celular) | **2 a 8**, PNG/JPEG **sem alpha**, ≤ 8 MB cada, cada lado entre 320 e 3840 px, lado maior **≤ 2,3×** o menor. Para elegibilidade a destaques: ≥ 4 capturas, 9:16, ≥ 1080×1920 | 🔴 **faltam** — precisam ser do app real |
| Texto alternativo de cada imagem | até 140 caracteres, sem “imagem de” | 🔴 a escrever junto das capturas (rascunho abaixo) |
| Ícone do launcher e splash (dentro do app) | `assets/images/*` (1024²) | 🟡 provisórios (ver §2.1) |
| Vídeo de prévia | opcional | — |

### 2.1 Sobre os ícones provisórios

Até o commit que introduziu `scripts/brand/generate-provisional-assets.py`, **`assets/images/*` eram os arquivos padrão do template do Expo** (ícone
genérico; splash em branco). Um APK de preview sairia assim. Agora são um “O” em Fraunces SemiBold, gelo `#F2F8FF` sobre azul-marinho `#0A2F57`, com ponto de acento
água-marinha `#3FE0D0` (tokens de `src/theme/tokens.ts`). **Não é a marca definitiva — é um substituto digno para teste.** Como trocar:

* Substitua os arquivos mantendo nomes e tamanhos, **ou** ajuste as constantes do script e rode `python3 scripts/brand/generate-provisional-assets.py` (precisa de Pillow e `npm install`).
* `icon.png` 1024² **sem transparência** (iOS); camadas adaptativas do Android 1024² com o desenho **dentro do círculo central de 66/108 ≈ 61 %** (o script mede e **falha** se sair: pixel mais distante a ≈ 260 px do centro, limite 313 px);
  `android-icon-monochrome.png` só silhueta (o Android 13+ pinta a cor do tema); `splash-icon.png` desenho sobre transparente (o fundo `#04101D` vem do `app.json`); `favicon.png` 48².
* `app.json › expo-splash-screen › imageWidth` passou de 76 para 200 junto com o novo splash (o PNG anterior era 228×213 em branco).
* Se a marca definitiva tiver outra cor de fundo, altere também `android.adaptiveIcon.backgroundColor` e o `backgroundColor` do splash no `app.json`.

### 2.2 Como produzir as capturas de tela (📱)

1. Instale o APK de preview (ver [`BUILD_ANDROID.md`](BUILD_ANDROID.md) §4) e entre com a **conta de teste** (dados reais do Supabase de teste — sem dados fictícios).
2. Prepare o estado: matrícula em um curso, algumas tarefas no dia, notícias já coletadas. Barra de status limpa (sem notificações).
3. Capture pelo cabo: `adb exec-out screencap -p > captura-01.png` (cada tela: Painel, Aprender/curso, Aula com exercício, Planejador, Jornal, Concursos).
4. Remova o canal alpha (o Play pede PNG 24 bits): `python3 -c "from PIL import Image; import sys; [Image.open(f).convert('RGB').save(f) for f in sys.argv[1:]]" captura-*.png`.
5. Confira lado maior ÷ lado menor ≤ 2,3: telas 20:9 (2,22) passam; 21:9 (≈2,33) não — nesse caso corte a barra de navegação ou capture em outro aparelho/emulador; não estique a imagem.

Textos alternativos propostos (ajuste ao que a captura mostrar):

* Ícone: “Letra O em gelo sobre fundo azul-marinho, com um ponto água-marinha no centro.”
* Destaque: “Estude. Evolua. Planeje. Cursos, concursos e carreira, em português.”

## 3. Textos da ficha e formulários das lojas

| Item | Onde está | Estado |
|---|---|---|
| Nome, descrição curta (≤ 80), descrição completa, categoria | [`store/ficha-das-lojas.md`](store/ficha-das-lojas.md) | ✅ pronto; revisar tom da marca |
| Segurança dos dados (Play) e Privacidade do app (Apple) | idem | ✅ proposta conferida no código; **confirme contra o formulário vigente** e contra a política final |
| Credenciais de teste para o revisor (o app exige login) | campo “Acesso ao app” no Play Console | 🔑 crie uma conta de demonstração no Supabase real e informe e-mail/senha |
| Questionário de classificação de conteúdo, público-alvo, declaração de anúncios (nenhum) | Play Console › Conteúdo do app | ⚖️ respostas suas; o conteúdo é apartidário, sem violência/jogos/compras |
| Exclusão de conta | no app: Configurações › Excluir minha conta (a função do banco é testada em `tests/db/*`; o fluxo na tela **ainda não foi exercitado** no e2e nem em aparelho — valide no passo 4) | confirme se o Play Console exige também um **link web** para pedir a exclusão; se exigir, a página da política com o e-mail de privacidade serve de base |
| App de notícias? | Play Console › Conteúdo do app | confira se a seção Evolve News (títulos + link para a fonte) exige declaração específica; não presumi |
| Declaração de criptografia (iOS) | `ITSAppUsesNonExemptEncryption` | ⚖️ só HTTPS padrão, mas a declaração é sua |

## 4. Ordem sugerida (quem faz o quê)

1. **Você** — preencher §1 e publicar política e termos num URL https. *(eu atualizo os `.md` com os dados que você passar e removo o aviso de rascunho só depois da sua confirmação da revisão jurídica.)*
2. **Você** — projeto Supabase de teste + `eas login`/`eas init` + variáveis (§1.4).
3. **Eu/você** — rodar [`SUPABASE_VALIDATION.md`](SUPABASE_VALIDATION.md); só avançar se tudo passar.
4. **Você** — build `preview`, instalar no aparelho, `scripts/android-device-check.sh`, checklist de [`ANDROID.md`](ANDROID.md).
5. **Você** — capturas (§2.2), decisão da marca (substituir ou aceitar os ícones provisórios).
6. **Você** — Play Console: ficha, formulários, trilha interna → teste fechado → produção.

## 5. O que este repositório **não** garante

* Revisão por especialistas do conteúdo de Política, Direito e Concursos ([`CONTENT_REVIEW.md`](CONTENT_REVIEW.md)).
* Parecer jurídico: os textos de [`legal/`](legal/) descrevem o que o app faz (conferido no código e no esquema), mas são **rascunho**.
* Teste em aparelho real: nenhum foi feito; o que foi e não foi verificado está em [`ANDROID.md`](ANDROID.md).
