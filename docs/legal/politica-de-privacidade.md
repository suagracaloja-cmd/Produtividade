> **RASCUNHO TÉCNICO — NÃO É ASSESSORIA JURÍDICA.** Descreve o que o app OLVE efetivamente faz com dados (conferido no código e no
> esquema do banco em 2026-12-06). Substitua todos os `[…]`, ajuste ao seu caso e **faça revisão por advogado** antes de publicar.
> Remova este aviso somente depois da revisão.

# Política de Privacidade do OLVE

Vigência: [DATA]. Versão 0.1 (rascunho).

## 1. Quem é o controlador dos dados
[RAZÃO SOCIAL / NOME], CPF/CNPJ [•], endereço [•]. Encarregado (DPO) / canal de privacidade: [E-MAIL DE PRIVACIDADE].

## 2. Quais dados tratamos e para quê

| Dados | Origem | Finalidade | Base legal (LGPD, art. 7º) — ⚖️ confirmar |
|---|---|---|---|
| E-mail, senha (armazenada apenas como *hash* pelo serviço de autenticação), nome | você, no cadastro | criar e proteger sua conta, entrar, recuperar senha | execução de contrato |
| Preferências (tema, tamanho do texto, tempo e dias de estudo, lembretes ligados/desligados e horário), objetivos e respostas do onboarding | você | personalizar plano e interface | execução de contrato |
| Progresso: matrículas, aulas, tentativas de exercícios e avaliações, competências, conquistas, revisão espaçada, diagnóstico | gerado pelo uso | ensinar, corrigir, mostrar evolução | execução de contrato |
| Planejamento: metas, tarefas, sessões de estudo; hábitos e check-ins; diário; projetos de portfólio; respostas do laboratório de prática | você | funcionalidades que você usa | execução de contrato |
| Concursos: concursos-alvo, disciplinas, respostas e caderno de erros | você | treino e estatísticas | execução de contrato |
| Notícias: favoritos, histórico de leitura e assuntos de interesse que você cadastra | gerado pelo uso | personalização e retomada | execução de contrato / legítimo interesse |
| Conversas com o Professor IA (suas mensagens e as respostas) e contagem de uso diário | você | responder, aplicar limite diário e prevenir abuso | execução de contrato |
| Foto de perfil (opcional): a imagem que você escolhe, reduzida no aparelho para 512 px, e a data da última troca | você | mostrar sua foto no app; guardada em armazenamento **privado**, visível só para você (acesso por link temporário) | execução de contrato / consentimento |
| Registros de limitação de taxa (identificador da conta, ação, horário) | gerado pelo uso | segurança e prevenção de abuso | legítimo interesse |

O app **não** usa publicidade, não vende dados, não inclui SDKs de rastreamento/analytics de terceiros nem solicita localização,
contatos, câmera ou microfone. Para a foto de perfil o app abre o seletor de fotos do próprio sistema, em que você escolhe uma imagem; o app não recebe acesso à sua galeria. No Android o app declara apenas: acesso à internet e ao estado da conexão (não exigem autorização em tempo de uso), **notificações** (o Android 13+ pergunta só quando você liga os lembretes de estudo; recusar não impede o uso do app) receber o aviso de reinício do aparelho (para recolocar seus lembretes no horário) e manter o aparelho acordado o tempo de entregar o aviso (todas “normais”, sem pedido a você, exceto notificações). Os lembretes são notificações **locais**, criadas no próprio aparelho: não usam servidor de envio, não identificam você e nada sai do aparelho para isso. [⚖️ confirmar com a lista de permissões do APK final antes de publicar]

## 3. Com quem compartilhamos
* **Supabase** (hospedagem do banco, autenticação e funções) — região do projeto: [REGIÃO]. Operador de dados.
* **Provedor de IA** [NOME DO PROVEDOR, se configurado]: o texto que você escreve no Professor IA, junto de contexto mínimo da lição, é enviado ao provedor para gerar a resposta. **Não escreva dados sensíveis nesse campo.** Se nenhum provedor estiver configurado, nada é enviado.
* **Fontes de notícia (RSS)**: o OLVE coleta feeds públicos no servidor; seus dados pessoais não são enviados a elas.
* **YouTube (Google)** — videoaulas: ao abrir uma aula que tem vídeo, o app carrega a **miniatura** do vídeo dos servidores do Google (`i.ytimg.com`), o que expõe ao Google o endereço IP e dados técnicos do aparelho. Na versão web, o **player** só é carregado depois que você toca em reproduzir; no Android/iOS, ao tocar, o vídeo abre no aplicativo do YouTube ou no navegador. A partir daí vale a política do Google/YouTube. O OLVE não envia seu nome, e-mail nem dados da conta ao YouTube. Os vídeos pertencem aos canais indicados na tela.
* Autoridades, quando a lei exigir.

Não há transferência internacional além da decorrente da localização dos servidores do Supabase e do provedor de IA acima. [⚖️ detalhar salvaguardas, art. 33]

## 4. Por quanto tempo guardamos
Enquanto sua conta existir. Ao **excluir a conta** (Configurações → Excluir minha conta) removemos sua conta e todos os dados privados listados acima, de forma definitiva (exclusão em cascata no banco). Cópias de segurança do provedor podem persistir por até [PRAZO] antes de serem sobrescritas. Dados exigidos por lei podem ser mantidos pelo prazo legal.

## 5. Seus direitos (LGPD, art. 18)
Confirmação e acesso, correção, anonimização/bloqueio/eliminação, portabilidade, informação sobre compartilhamento, revogação de consentimento e oposição. Você corrige o nome em Configurações e exclui a conta no app; para os demais, escreva para [E-MAIL DE PRIVACIDADE]. Responderemos em até [15] dias. Você também pode reclamar à ANPD.

## 6. Segurança
Comunicação por HTTPS; isolamento por usuário no banco (RLS em todas as tabelas); gabaritos fora do alcance do app; limites de uso; sessão guardada no armazenamento seguro do aparelho; backup automático do Android desativado para a sessão. Nenhum sistema é 100 % seguro; em incidente relevante, notificaremos você e a ANPD conforme a lei.

## 7. Crianças e adolescentes
[⚖️ DEFINIR idade mínima. Se o público incluir menores de 18 anos, a LGPD (art. 14) exige tratamento no melhor interesse do menor e, para menores de 12, consentimento específico de responsável. Descreva o mecanismo adotado.]

## 8. Conteúdo educacional e política
O conteúdo de Ciência Política é apartidário e informativo; o OLVE não recomenda candidatos, partidos ou posições e não usa seus dados para perfilamento político. O app não oferece aconselhamento jurídico, financeiro ou profissional individual.

## 9. Mudanças nesta política
Avisaremos no app em caso de mudança relevante. A versão vigente fica em [URL DA POLÍTICA].

## 10. Contato
[E-MAIL DE PRIVACIDADE] · [ENDEREÇO]
