=== HERO / NAV / QUIZ ===
# Monte a sua própria fábrica de software com IA
Um curso gratuito do zero, em 10 passos. Todo prompt e todo comando prontos pra copiar.
Nunca usei um agente de códigoJá uso agentes de IA
Começar o passo 1Baixar coding.md
## Ordem de confiança, de baixo pra cima
comece aquiSeu códigoChecagensProvaUm pouco de textoA fábrica
## Seu código
Código limpo é a maior entrada do agente. Ele copia o que vê.
Aprenda nos passos 2 e 3
2Configure o seu agente
3Dê ao agente o contexto certoComeçar o passo 2
## Por onde começar?
Oito perguntas de sim ou não, uma pra cada coisa que o curso ensina. O seu primeiro “Ainda não” é o passo por onde começar.
Você já rodou um agente de código no seu próprio projeto?
SimAinda não
O seu projeto tem um CLAUDE.md ou AGENTS.md que o agente lê?
SimAinda não
Você escreve uma spec antes de o agente programar?
SimAinda não
Cada sessão faz uma tarefa pequena?
SimAinda não
O agente roda testes e confere o próprio trabalho?
SimAinda não
Você usa skills ou hooks?
SimAinda não
Um revisor novo confere cada diff?
SimAinda não
Vários agentes trabalham ao mesmo tempo, em worktrees separados?
SimAinda não
Responda as perguntas e o seu primeiro passo aparece aqui.
## Os 10 passos
Um curso gratuito em 10 passos: do seu primeiro agente de código até uma pequena fábrica de software onde os agentes pegam tarefas, escrevem o código, testam, revisam e fazem o merge com travas.
É pra quem nunca usou um agente de código na vida, e também pra quem já programa com IA e quer chegar no nível de fábrica.
Nunca usou um agente de código? Comece no Passo 1 e siga na ordem. Já usa Claude Code, Codex, Antigravity, Cursor ou Copilot? Pule pro Passo 6.
[DIAGRAM: você]
Vibe coding
Programação com IA
Engenharia agêntica
Fábrica de software
Passo 1: A escada
Passo 2: Configure o seu agente
Passo 3: Dê ao agente o contexto certo
Passo 4: Planeje antes de codar
Passo 5: Construa em passos pequenos
Passo 6: Loops de feedback
Passo 7: Skills, slash commands, hooks, MCP
Passo 8: Revise, depure e fique seguro
Passo 9: Agentes em paralelo, AFK e na nuvem
Passo 10: A sua fábrica de software
[DIAGRAM: você]
Vibe coding
Programação com IA
Engenharia agêntica
Fábrica de software
Passo 1: A escada
Passo 2: Configure o seu agente
Passo 3: Dê ao agente o contexto certo
Passo 4: Planeje antes de codar
Passo 5: Construa em passos pequenos
Passo 6: Loops de feedback
Passo 7: Skills, slash commands, hooks, MCP
Passo 8: Revise, depure e fique seguro
Passo 9: Agentes em paralelo, AFK e na nuvem
Passo 10: A sua fábrica de software
Comece pelo passo 1Baixar coding.md
## Configure o seu projeto em um comando
Rode dentro da pasta do seu projeto. Ele adiciona quatro arquivos e nunca sobrescreve um que você já tem.
macOS / LinuxWindows

=== PER STEP: goal line, diagram labels (desktop), caption ===

## A escada: do vibe coding até uma fábrica de software
GOAL: Depois deste passo você consegue nomear o seu degrau na escada e dizer o que ainda faz na mão.
LABELS: [DIAGRAM: fábrica de software | tarefas entram, PRs mesclados saem, as checagens são suas | engenharia agêntica | agentes escrevem a maior parte, você planeja e verifica | programação com IA | o agente escreve partes, você revisa tudo | vibe coding | você para de ler o código | você está aqui | os dez passos sobem até aqui]
CAPTION: A escada tem quatro degraus, do vibe coding embaixo até uma fábrica de software no topo.

## Configure o seu agente
GOAL: Depois deste passo você consegue rodar um agente de código no seu projeto, com o git como rede de segurança.
LABELS: [DIAGRAM: $ claude | você aceita | seu projeto | no git desde o começo | agente no terminal | você aprova cada edição | um commit por mudança | sua rede de segurança | volte a qualquer commit]
CAPTION: O seu projeto fica no git, o agente trabalha no terminal, e toda mudança que você aceita vira um commit pra onde dá pra voltar.

## Dê ao agente o contexto certo
GOAL: Depois deste passo você consegue dar ao seu agente um arquivo de contexto curto que diz como buildar, como testar e o que significa "pronto".
LABELS: [DIAGRAM: entra | CLAUDE.md | ou AGENTS.md | menos de 200 linhas | como rodar | como testar | regras que ele não acha | o que é pronto | fica de fora | o que o código mostra | como cada arquivo funciona | o desenho das pastas | ele lê isso no próprio código | toda sessão | o agente | sabe buildar e conferir]
CAPTION: O arquivo de contexto guarda o que o agente não acha sozinho, como rodar e testar o projeto, e deixa de fora o que o código já mostra.

## Planeje antes de codar
GOAL: Depois deste passo você consegue começar toda funcionalidade por uma spec que o agente escreveu com você, dividida em tickets pequenos.
LABELS: [DIAGRAM: uma pergunta | sua resposta | SPEC.md | $ /clear | grill me | ele pergunta até conseguir escrever a spec | a spec | escrita pelo agente | tickets pequenos | fatias finas, uma por sessão | sessão nova | constrói a partir da spec | próximo ticket]
CAPTION: O agente te entrevista, escreve o SPEC.md, divide em tickets pequenos, e uma sessão nova constrói um ticket por vez.

## Construa em passos pequenos
GOAL: Depois deste passo você consegue fazer cada sessão entregar uma coisa pequena e conferível, e passar o bastão limpo pra próxima.
LABELS: [DIAGRAM: critérios de sucesso | testes passam | o comportamento funciona | nada mais mudou | uma tarefa | build, teste, conserto | até marcar tudo | tarefa pronta | handoff | o que a próxima sessão precisa | próxima tarefa | sessão nova | começa pela nota]
CAPTION: Cada sessão pega uma tarefa e roda em loop até os critérios de sucesso passarem, e deixa uma nota de handoff pra próxima sessão nova.

## Loops de feedback: faça o agente provar que funciona
GOAL: Depois deste passo você consegue fazer o agente conferir o próprio trabalho e te mostrar a evidência.
LABELS: [DIAGRAM: O agente escreve o código | Roda as checagens | testes, lint e o próprio app | Mostra a prova | um print ou a saída do comando | passou | falhou: o erro volta para ele | Pronto significa prova | que você vê, não “compilou”]
CAPTION: O agente escreve o código e roda as checagens. A falha devolve o erro pra ele, e passar termina com uma prova que você vê.

## Skills, slash commands, hooks, MCP
GOAL: Depois deste passo você consegue instalar skills prontas, adicionar hooks e servidores MCP, e transformar trabalho repetido em um comando só.
LABELS: [DIAGRAM: Skills | conhecimento que o agente carrega quando cabe | Slash commands | uma palavra dispara uma rotina salva | Hooks | regras que rodam toda vez | MCP | ferramentas de fora, como navegador ou docs | Seu agente | Regra que não pode dobrar vai num hook]
CAPTION: Skills, slash commands, hooks e servidores MCP se plugam no seu agente e dão mais com o que trabalhar.

## Revise, depure e fique seguro
GOAL: Depois deste passo você consegue garantir que nada entra no merge sem uma checagem independente, e reverter qualquer mudança.
LABELS: [DIAGRAM: SPEC.md | Seu diff | a mudança que o agente fez | Um revisor novo | não viu o chat, confere contra a spec | Você decide | o que entra | Desfaça qualquer passo: /rewind, ou volte pelo git | rm -rf | um hook barra antes de rodar]
CAPTION: Um revisor novo confere o seu diff contra a spec antes de você decidir, qualquer passo pode ser desfeito, e um hook barra o rm -rf antes de ele rodar.

## Agentes em paralelo, AFK e na nuvem
GOAL: Depois deste passo você consegue rodar vários agentes ao mesmo tempo, inclusive enquanto você dorme, sem que eles atrapalhem uns aos outros.
LABELS: [DIAGRAM: Turno do dia | Você planeja | e escreve os tickets | Turno da noite | Agente 1, no worktree dele | Agente 2, no worktree dele | Agente 3, no worktree dele | branch main | Os três constroem ao mesmo tempo]
CAPTION: De dia você planeja e escreve os tickets. De noite três agentes constroem ao mesmo tempo, cada um no worktree dele, e o trabalho deles entra na main.

## A sua fábrica de software
GOAL: Depois deste passo você consegue colocar tarefas na entrada e tirar PRs verificados na saída, enquanto o código melhora sozinho.
LABELS: [DIAGRAM: Ticket entra | Planejar | Codar | Testar | Revisar | Merge | teste ou revisão falha: volta para o código | Baixo risco entra sozinho. O resto espera você. | Depois de cada falha, melhore as checagens.]
CAPTION: O ticket passa por plano, código, teste, revisão e merge. A falha volta pro código, o trabalho de baixo risco entra sozinho, e cada falha melhora as checagens.

=== GLOSSARY ===
## Palavras usadas neste curso
Na primeira vez que o curso usa uma dessas palavras, ela aparece pontilhada. Toque ou clique pra ler o que significa, ou leia todas aqui.
AFK :: Away from keyboard, longe do teclado. Os agentes tocam os tickets sozinhos enquanto você não está, e você lê os resultados quando volta. Só funciona depois que as suas checagens estão firmes. :: Visto no passo 9
agente de código :: Uma IA que trabalha dentro do seu projeto. Ela lê os seus arquivos, edita e roda comandos, e você diz em palavras simples o que quer construir. :: Visto no passo 2
AGENTS.md :: A mesma ideia do CLAUDE.md, com um nome comum que o Codex, o Copilot e muitos outros agentes leem. Mantenha curto: como buildar, testar e rodar o projeto. :: Visto no passo 3
CI :: Integração contínua: um servidor que roda os seus testes e checagens a cada push ou pull request, então você vê a falha antes de qualquer merge. :: Visto no passo 8
CLAUDE.md :: Um arquivo de texto na raiz do seu projeto que o Claude Code lê no começo de toda sessão. Ponha nele os comandos de build e de teste, e as regras que o agente vive esquecendo. :: Visto no passo 3
commit :: Um retrato salvo do seu projeto no git, com uma nota curta do que mudou. Se o agente quebrar alguma coisa, você volta pro último commit. :: Visto no passo 2
diff :: As linhas exatas que uma mudança adicionou e removeu. Ler o diff é como você vê o que o agente fez de verdade, inclusive edições que você não pediu. :: Visto no passo 8
engenharia agêntica :: Os agentes escrevem a maior parte do código enquanto você planeja, direciona e confere o trabalho deles. Karpathy escolheu esse nome em 2026 pro jeito profissional de construir com agentes. :: Visto no passo 1
fábrica de software :: Tarefas entram e pull requests mesclados saem. Os agentes planejam, escrevem, testam e revisam o código, e o seu trabalho são as checagens em volta deles. :: Visto no passo 10
git :: Um programa que salva toda versão do seu projeto. Com ele você vê o que mudou, desfaz uma edição ruim e mantém linhas de trabalho separadas. :: Visto no passo 2
handoff :: Uma nota curta que o agente escreve antes de a sessão acabar: o que está pronto, o que vem depois e quais arquivos importam. A próxima sessão nova lê a nota e continua sem você explicar tudo de novo. :: Visto no passo 5
headless :: Rodar o agente por um comando só, sem janela de chat, por exemplo claude -p "...". Ponha limite de turnos e de gasto, porque ninguém está olhando. :: Visto no passo 9
hook :: Um script que o seu agente roda sozinho num momento definido, como antes de um comando ou quando ele quer parar. Regra escrita dá pra ignorar, mas hook roda toda vez. :: Visto no passo 7
janela de contexto :: Tudo que o agente enxerga de uma vez: as suas mensagens, os arquivos que ele leu e a saída dos comandos dele. Tem limite de tamanho, e o agente piora conforme ela enche. :: Visto no passo 3
MCP :: Model Context Protocol, um jeito padrão de plugar ferramentas de fora no seu agente, como um navegador de verdade, o Notion ou a documentação atualizada de uma biblioteca. Cada ferramenta roda como um servidor MCP que o agente chama. :: Visto no passo 7
plan mode :: Um modo em que o agente lê o seu código e propõe um plano sem editar nada. Você corrige o plano primeiro, depois deixa ele construir. :: Visto no passo 4
pull request :: Um pedido pra mesclar um conjunto de mudanças no código principal. Ele mostra o diff, roda as checagens e junta os comentários de revisão antes de qualquer merge. :: Visto no passo 8
Ralph loop :: Um script que dá o mesmo prompt pro agente várias e várias vezes. Cada passada faz uma tarefa em contexto novo e salva o progresso em arquivos. Veio de Geoffrey Huntley, e só se roda dentro de um sandbox. :: Visto no passo 9
regra de lint :: Uma checagem automática que varre o código atrás de um padrão que você proibiu e acusa a cada rodada. Transforme uma correção que você vive repetindo numa regra de lint, e o agente é pego toda vez. :: Visto no passo 6
repo :: Abreviação de repositório. É a pasta do seu projeto mais todo o histórico que o git guarda dela. :: Visto no passo 2
sandbox :: Um lugar isolado pra rodar um agente, como um container, onde os comandos dele só alcançam o que você permite. Todo loop que pula a checagem de permissão roda dentro de um. :: Visto no passo 9
skill :: Uma pasta com um arquivo SKILL.md de instruções, às vezes com scripts, que o agente carrega quando a tarefa pede. Instale as prontas, ou escreva as suas pro trabalho que você repete. :: Visto no passo 7
slash command :: Um atalho que você digita no chat do agente, começando com barra, como /plan ou /handoff. Ele roda uma ação nativa ou um prompt salvo. :: Visto no passo 7
spec :: Um plano curto e escrito pra uma funcionalidade: o que ela deve fazer e como você vai saber que funciona. O agente te entrevista e escreve a spec, e depois uma sessão nova constrói a partir dela. :: Visto no passo 4
subagente :: Um agente auxiliar que o seu agente principal abre pra um trabalho só, como procurar no código. Ele trabalha num contexto novo próprio e devolve uma resposta curta, então a sua sessão principal fica limpa. :: Visto no passo 3
TDD :: Test-driven development, desenvolvimento guiado por testes. Você faz o agente escrever primeiro um teste que falha, e depois só o código que faz ele passar. O teste passando é a prova de que a mudança funciona. :: Visto no passo 6
ticket :: Um pedaço pequeno de trabalho escrito, muitas vezes como uma issue no GitHub, com um teste claro de quando está pronto. Dê um ticket por sessão ao agente. :: Visto no passo 4
tracer bullet :: Uma fatia fina de uma funcionalidade que atravessa todas as camadas, da tela até o dado, e funciona de ponta a ponta. Você constrói fatia por fatia em vez de uma camada inteira por vez. :: Visto no passo 4
vibe coding :: Você descreve o que quer e aceita o código da IA sem ler. Andrej Karpathy batizou isso em fevereiro de 2025, pensando em projetinho descartável de fim de semana. :: Visto no passo 1
worktree :: Uma segunda pasta de trabalho do mesmo repo git, numa branch própria. Dê um worktree pra cada agente, assim agentes trabalhando ao mesmo tempo nunca dividem a mesma pasta. :: Visto no passo 9
