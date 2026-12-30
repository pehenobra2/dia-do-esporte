# Fut de Terça — organizador de times

App de página única (`index.html`, sem build, sem backend, sem banco de dados) pra organizar os times do futsal de terça: cadastro por ordem de chegada, cronômetro de partida, gol + assistência, e estatísticas no fim da noite.

## Dois modos de jogo

Na primeira tela (sessão zerada) você escolhe **como vai ser o fut**. A escolha trava assim que o primeiro jogador (ou equipe com jogador) entra; pra mudar, é só encerrar a sessão (🗑).

- **🔁 Fila por chegada** (padrão): o fut de terça de sempre — times montados pela ordem de chegada, quem ganha fica. Tudo que está descrito nas seções abaixo vale pra esse modo.
- **🛡️ Times fechados**: pra campeonato ou amistoso, em que cada equipe já vem pronta. Veja a próxima seção.

## Modo "Times fechados"

A aba **Fila** passa a se chamar **Equipes**:

1. Escolha **quantas equipes** (botões − / + ou atalhos 2, 3, 4, 6, 8) — abre um card pra cada uma.
2. Cada equipe **precisa de um nome** (campo no topo do card) e tem o seu próprio campo pra **adicionar jogadores**. Pode ter **quantos jogadores quiser e tamanhos diferentes** entre as equipes (ex.: uma com 6, outra com 3, outra com 9), porque a ideia é ter reservas que vão revezando.
3. Equipes com o mesmo nome são sinalizadas (o app não deixa começar uma partida entre duas equipes de nome igual). Equipe sem nome ou sem jogador não aparece na hora de escolher quem joga.
4. Tocar no nome de um jogador abre o menu: **🔀 Mover pra outra equipe**, **✏️ Renomear** ou **✕ Remover** (quem já jogou/marcou continua nas estatísticas; quem nunca apareceu em nada some de vez).
5. Equipe que **já jogou (ou está jogando)** não pode ser removida — senão o histórico ficaria incompleto. Equipe vazia que ainda não jogou sai direto pelo "–".

**Tela de Partida nesse modo:** não tem fila nem "quem ganha fica". Você escolhe as **duas equipes que vão jogar** (dois seletores — qualquer equipe contra qualquer equipe, sem depender do resultado da partida anterior) e, logo abaixo, a **escalação**: todo o elenco já vem marcado, e você toca no nome de quem não veio pra tirar. Quem estava de fora da escalação e entra depois **é incluído automaticamente** assim que marcar gol ou der assistência. Só quem está na escalação ganha "J" (jogo) nas estatísticas.

Cada card de equipe tem uma fileira de cores: toque na **cor do colete** daquela equipe (toque de novo pra tirar). Durante a partida o placar, o botão de gol e o histórico usam essas cores. Equipe sem cor fica preta (lado A) ou verde (lado B). Se as duas equipes da partida tiverem a mesma cor, o lado B ganha outra cor só na tela, pra dar pra diferenciar.

Durante a partida o placar mostra o **nome das equipes**. O botão de gol lista os jogadores da escalação do time escolhido, e o select "Foi outra pessoa?" cobre o resto do elenco e gol contra. **Fim da partida**: pelo placar, direto — empate é só empate (sem pergunta de quem sobe). Cronômetro, vibração e beep funcionam igual.

Nas Estatísticas, cada jogador aparece com o nome da equipe embaixo, e o histórico mostra as equipes pelo nome.

## Jogadores por time (modo Fila por chegada)

Antes de cadastrar o primeiro jogador, a tela de Fila mostra um seletor de **jogadores por time** (atalhos pra Futsal = 4, Fut7 = 7, Campo = 11, ou qualquer número customizado). Assim dá pra usar o mesmo app numa pelada de campo ou num fut7, não só no futsal de terça.

Esse número **trava assim que o primeiro jogador é adicionado** — pra mudar, é só encerrar a sessão (🗑) e configurar de novo antes do próximo jogador entrar. Isso evita bagunçar times que já foram montados com outro tamanho.

## Nome e cor dos times (modo Fila por chegada)

Os dois times que jogam não precisam ser Preto e Verde. Na aba **Fila** (e também na tela de **Partida**, antes de iniciar) tem o botão **✏️ Editar nomes e cores**. Lá você digita o nome de cada time (ex.: "Azul", "Os Craques") e escolhe a cor entre 10 opções (preto, verde, azul, vermelho, amarelo, laranja, roxo, branco, rosa e cinza). A cor continua grudada no time, igual o colete: quem vence mantém nome e cor na partida seguinte.

- Os dois nomes precisam ser diferentes, e as duas cores também.
- O nome novo aparece em tudo: fila, placar, botão de gol, pergunta do empate e histórico (inclusive nas partidas que já aconteceram).
- Fica salvo à parte da sessão. Ao apertar 🗑 **Encerrar sessão**, jogadores e partidas são apagados, mas os nomes e cores escolhidos continuam pra próxima terça. Dá pra voltar pro padrão (Preto e Verde) no mesmo editor.
- No modo Times fechados cada equipe já tem o próprio nome, então esse botão não aparece.

Onde este README fala em "Time Preto" e "Time Verde", leia como os dois nomes que você escolheu.

## Exportar as estatísticas em imagem

No topo da aba **Estatísticas** tem dois botões, cada um gera **uma foto só** (do tamanho que precisar, sem cortar nada):

- **📷 Imagem dos jogadores** (o principal): título e data, total de partidas, gols e jogadores, e a tabela de **todos** os jogadores (J, G, A, V), não importa se são 12 ou 40.
- **📷 Imagem dos jogos**: o mesmo cabeçalho, e abaixo cada partida em ordem (Jogo 1, Jogo 2...) com placar, nome dos times e cada gol com a assistência. O botão fica desativado enquanto não houver partida.

Depois de gerar aparece a prévia, com **📤 Compartilhar** (abre o compartilhamento do celular, direto pro WhatsApp; só aparece nos aparelhos que suportam) e **💾 Salvar imagem** (baixa o PNG). Se o salvar não funcionar no seu navegador, segure o dedo na prévia e escolha salvar. A imagem é desenhada no próprio aparelho, sem enviar nada pra internet.

## Como montar os primeiros times

Na aba **Fila** (modo Fila por chegada) tem o card **Como montar os primeiros times?**. Dá pra trocar o método a qualquer momento **até a 1ª partida começar**; ao trocar, os times são refeitos pela ordem de chegada. O método escolhido fica salvo e continua o mesmo depois de **Encerrar sessão**.

- **🔀 Alternado** (padrão): quem chega vai alternando entre o time 1 e o time 2 até completar os dois. Do jogador seguinte em diante, segue a ordem de chegada.
- **➡️ Por ordem**: os primeiros a chegar fecham o time 1, os próximos fecham o time 2, e assim por diante. Ex.: no futsal, os 4 primeiros são o time 1 e os 4 seguintes o time 2.
- **🎲 Sorteio**: cadastre todo mundo e toque em **Sortear times**. Todos são embaralhados, inclusive quem ia ficar na fila. Os times que aparecem antes do sorteio são provisórios, e o app não deixa iniciar a partida até sortear. Dá pra tocar em **Sortear de novo** quantas vezes quiser. Quem chega depois do sorteio entra no fim da fila, sem precisar sortear de novo.
- **🎲 Sorteio dos 2 primeiros**: só quem vai jogar primeiro (os 2× o tamanho do time) entra no sorteio. Quem chegou depois segue a ordem de chegada.

## Como funciona a fila de times

- No método **Alternado**, os **2× o tamanho do time** primeiros a chegar formam os dois primeiros times, pra já sair um confronto equilibrado. Ex.: no futsal (4 por time) são os 8 primeiros; no fut7, os 14 primeiros.
- Do jogador seguinte em diante, os times seguem só a ordem de chegada mesmo, sem numeração — são só "Time", um atrás do outro na fila.
- **Os dois times que entram em quadra são sempre chamados de Time Preto e Time Verde**, pra bater com as cores reais dos coletes de vocês. A cor **gruda em quem tá jogando, não num "papel" fixo**: se o Time Verde vencer, ele continua Verde na partida seguinte — ninguém troca de colete só porque virou "o time da vez". Quem entra desafiando de novo é que veste a cor que sobrou (a do time que acabou de sair).
- Depois da primeira partida, o time vencedor **fica** (vira "Time da vez", com a cor que já estava usando) e o time perdedor volta pro **fim da fila**, jogador por jogador, completando o time que estiver incompleto antes de abrir um time novo.
- Quem chega depois (ex.: Nicolas) sempre entra no fim da fila atual.

## Durante a partida

Na tela da partida, logo abaixo dos botões, tem a **tabelinha dos jogadores** de cada time. Cada gol vira um ⚽ ao lado do nome de quem marcou e cada assistência vira uma 👟 ao lado de quem deu. Com 2 ou mais, aparece o número embaixo do emoji. Gol contra não conta como gol de quem fez. Quem marcou ou assistiu sem estar em quadra (goleiro fixo, por exemplo) aparece no fim da lista do time, e quem saiu da partida depois de marcar continua aparecendo. Abaixo da tabelinha fica a lista de lances com o **Tirar**, e a tabelinha acompanha quando um lance é tirado.

Enquanto uma partida está rolando, a aba Fila mostra os dois times que estão em quadra (Time Preto e Time Verde, com uma tag "Em quadra") e, logo abaixo, o **próximo desafiante** — o time que vai encarar quem vencer. Como o confronto seguinte depende do resultado, não dá pra saber os dois lados antes da hora; por isso só o desafiante aparece, não uma "próxima partida" fechada.

## Tirar um gol marcado errado

- Logo depois de marcar um gol aparece um aviso embaixo da tela, por 8 segundos, com o botão **Desfazer**. Um toque e o gol sai.
- Passou o aviso? No placar, cada lance da lista tem o botão **Tirar** (e a linha toda também é tocável). O app mostra qual gol é e como o placar fica, e pede confirmação.
- Depois que a partida acabou, use **✏️ Editar partida** nas Estatísticas.

## Defesas difíceis (goleiros)

Na tela da partida tem o botão **🧤 Defesa difícil**. Escolha o time que defendeu e quem defendeu. Só os **goleiros fixos** aparecem como opção, e o select "Foi outra pessoa?" cobre o resto. Se a pelada **não tem goleiro fixo**, a lista mostra direto **quem está de fora da partida** (a fila de espera), que é quem costuma ficar no gol. Jogador de linha do time em quadra não aparece como opção. A defesa entra na lista de lances (com **Desfazer** e **Tirar**, igual ao gol).

Nas Estatísticas a coluna **D** (defesas difíceis) aparece sempre, tanto na tabela quanto na imagem dos jogadores. Como gols e jogos, as defesas entram na contagem quando a partida termina. O histórico e a imagem dos jogos mostram quem fez defesa em cada partida. Dá pra tirar uma defesa depois pelo **✏️ Editar partida**. A defesa não muda a ordem do ranking (que continua gols, assistências, vitórias).

## Passar a partida pra outro celular

Se quem está marcando precisa ir embora, toque no **📲** no topo:

1. **📤 Enviar link** abre o compartilhar do celular (WhatsApp, por exemplo). **📋 Copiar link** copia pra colar onde quiser.
2. No outro celular, é só abrir o link. O app mostra o que chegou (jogadores, partidas, se tem partida rolando) e pede confirmação. Se já tinha uma sessão lá, avisa que vai substituir.
3. O link leva tudo: fila, partida em andamento com placar, gols e defesas, histórico, estatísticas e o nome e a cor dos times. Se a partida estava rolando, o cronômetro desconta o tempo que passou desde que o link foi gerado.
4. Se o link abrir em outro navegador (ou o app estiver instalado na tela inicial), copie o link, abra o app, toque no 📲 e cole em **Receber de outro celular**.

**iPhone com o app instalado:** no iPhone, o app da tela inicial guarda os dados separado do Safari, e link aberto pelo WhatsApp sempre cai no Safari, nunca no app. Por isso, quando o link abre no Safari do iPhone, a tela de confirmação mostra o botão **📋 Copiar link pro app**: copie, abra o app pela tela inicial, toque no 📲 e cole em **Receber**. Se você confirmar no Safari mesmo, a partida fica no Safari, não no app. No Android isso não acontece: o app instalado e o Chrome compartilham os dados.

Os dados vão dentro do próprio link (depois do `#`), comprimidos. Não passam por servidor nenhum (a parte depois do `#` nem chega na Vercel). Por isso **não é sincronização**: depois de passar, continue só no celular novo. O que for marcado no celular antigo depois disso não aparece no novo.

## Fim de partida

O resultado **não precisa mais ser escolhido** — o app decide sozinho pelo placar (quem fez mais gols venceu). Isso muda dependendo de como a partida termina:

- **Tempo esgota sozinho** (ou o **limite de gols** é atingido): o relógio para, o celular vibra + toca um beep (veja abaixo) e aparece o painel de confirmação com **✅ Encerrar partida**. Nada é encerrado sozinho, então dá pra corrigir gols e defesas antes. Ao confirmar, se o placar tiver um vencedor, ele vira "Time da vez".
- **Você aperta "🏁 Encerrar partida"** (botão vermelho ao lado de "Defesa difícil", antes do tempo acabar): aparece um popup de confirmação — "Tem certeza que quer encerrar a partida agora?" — com o placar atual mostrado. Só depois de confirmar é que o resultado é processado. Cancelar não muda nada, a partida continua normalmente.
- **Empate** (placar igual, nos dois casos acima): como não dá pra saber sozinho quem fica, aparece a pergunta **"Empatou! Quem vai subir?"** com Time Preto, Time Verde, ou nenhum dos dois (os dois voltam pro fim da fila). Se escolher **nenhum**, o app pergunta ainda **quem vai na frente da fila** (pra decidir no par ou ímpar): o time escolhido fica antes do outro. Dá pra tocar em **← Voltar** pra corrigir lances antes de decidir. Isso não conta como vitória nas estatísticas (só quem vence de verdade ganha ponto de "V"), mas o time escolhido continua como "Time da vez" — igual teria ficado se tivesse vencido.

## Editar a fila — toque no nome (sandbox)

Qualquer nome que aparece no app — na fila, no time da vez, em quadra jogando, ou nos goleiros fixos — é **tocável**. Ao tocar, abre um menu com as opções:

- **🔀 Trocar de lugar**: mostra todo mundo que dá pra trocar (fila inteira + time da vez + quem tá em quadra) e troca as posições dos dois, não importa em que time ou posição cada um esteja. É o jeito mais direto de reorganizar tudo do seu jeito — por exemplo, se alguém precisa sair no meio da partida, você pode trocar essa pessoa com quem quiser da fila pra ela entrar em quadra, sem precisar de nenhuma lógica especial: só troca e depois remove quem saiu.
- **🧤 Virar goleiro fixo**: pra quando alguém para de jogar na linha e passa a ficar só no gol. Tira a pessoa da fila de times (do mesmo jeito que o "Remover" abaixo — cascata ou substituição automática, conforme o caso) e a transforma em goleiro fixo: ela some da rotação de times, mas continua aparecendo nas opções de gol/assistência e nas estatísticas, exatamente como os goleiros cadastrados direto na seção deles. Só aparece pra quem ainda não é goleiro fixo.
- **🏃 Voltar pra linha**: o caminho contrário. Aparece no menu de quem é goleiro fixo (toque no nome na seção **Goleiros fixos**) e devolve a pessoa pra rotação: ela entra no **fim da fila**, como quem acabou de chegar (antes da 1ª partida, entra conforme o método de montagem dos times). As estatísticas, inclusive as defesas, ficam como estão. Não existe nos Times fechados.
- **✏️ Renomear**: abre um campo de texto já preenchido com o nome atual, pra corrigir erro de digitação.
- **✕ Remover**: tira a pessoa de onde ela estiver. O app decide sozinho o que fazer dependendo de onde ela está:
  - Se for **goleiro fixo**, só sai da lista de goleiros.
  - Se estiver **jogando a partida atual**, aciona a substituição automática (veja a seção abaixo — sobe o primeiro da fila no lugar dela, e pergunta se o substituto fica ou mantém a posição).
  - Se estiver **na fila normal ou no time da vez** (sem partida rolando), só sai — e a fila se recompacta sozinha (veja "efeito cascata" abaixo).

Em todos os casos — remover ou virar goleiro fixo — quem saiu da fila **continua nas estatísticas** com tudo que já tinha feito (gols, assistências, jogos).

## Remover jogador em quadra (ex.: machucou) e substituição

Ao remover (pelo menu acima) alguém que está **jogando a partida atual**:

1. O **primeiro jogador do próximo time da fila** sobe automaticamente pra completar a vaga (se não tiver ninguém na fila, o time simplesmente segue jogando com um a menos, sem travar nada).
2. Aparece um popup perguntando sobre esse substituto: **"Fica nesse time"** ou **"Mantém a posição na fila"**:
   - **Fica nesse time**: ele vira jogador normal desse time dali pra frente — se o time vencer (ou ficar no empate), ele continua como campeão junto com o resto; se perder, ele vai pro fim da fila junto com os outros, normalmente.
   - **Mantém a posição na fila**: ele só está ajudando por essa partida. No fim dela — **ganhe, perca ou empate o time** — ele não segue o destino do time: volta pra **frente da fila**, na posição em que estava antes de ser puxado como substituto (geralmente reformando o mesmo time de onde saiu).

Se preferir controlar isso manualmente em vez de deixar o app puxar sozinho, dá pra usar o **🔀 Trocar de lugar** pra colocar quem você quiser em quadra antes de remover a pessoa que vai sair — funciona igual, sem passar pelo popup de substituição.

### A fila sempre "sobe" pra cobrir vagas (efeito cascata)

Sempre que um time fica incompleto — seja porque alguém saiu da fila de espera, do time da vez, ou porque um substituto escolheu "manter a posição na fila" depois da partida — o app **puxa da frente da fila automaticamente** pra completar a vaga. E se puxar o primeiro de um time deixar ELE incompleto, o primeiro do próximo time sobe pra cobrir essa vaga, e assim por diante — em cascata, até o fim da fila (só o último time pode ficar incompleto, esperando gente nova chegar). Isso vale tanto na hora da substituição em quadra quanto depois que a partida termina.

## Goleiro fixo

Na aba Fila tem uma seção separada **"Goleiros fixos"**, com cadastro próprio. Quem entra ali:
- **Não entra na fila de times** (não ocupa vaga em nenhum Time Preto/Verde/genérico).
- Aparece com 🧤 do lado do nome, tanto na lista de goleiros quanto na tabela de Estatísticas.
- Pode ser selecionado normalmente pra marcar gol ou assistência, mesmo sem estar em nenhum dos dois times da partida.
- Editável pelo mesmo menu de tocar no nome (renomear/remover — trocar de lugar não se aplica, já que ele não faz parte da fila de times).

Dá pra cadastrar um goleiro fixo direto nessa seção, **ou converter alguém que já está jogando** a qualquer momento — mesmo no meio de uma partida — usando o **🧤 Virar goleiro fixo** no menu de tocar no nome (veja a seção acima).

## Gol de qualquer pessoa (inclui gol contra)

No modal de gol, depois dos botões rápidos com os jogadores do time escolhido, tem um **select "Foi outra pessoa? (gol contra, goleiro fixo...)"** com todo mundo cadastrado na sessão (fila + goleiros fixos). Isso cobre:
- **Gol contra**: você escolhe o time que marca o ponto e seleciona, no select, um jogador do time adversário como autor. O app detecta sozinho que é gol contra — soma o ponto pro time certo, mas **não conta como gol pessoal** do jogador nas estatísticas (aparece só como "(contra)" no log da partida e no histórico).
- **Goleiro fixo ou qualquer outro cadastrado** fazendo gol ou dando assistência, mesmo estando fora dos dois times daquela partida.

O mesmo select aparece no passo de assistência, pelo mesmo motivo.

## Histórico de partidas (nas duas abas)

O **Histórico de partidas** aparece em dois lugares, com o mesmo conteúdo: na aba **Estatísticas** (por causa da foto) e na aba **Partida**.

- **Sem partida rolando**: na aba Partida o histórico fica logo abaixo do botão de iniciar, com o **✏️ Editar partida** de cada jogo.
- **Com partida rolando**: o placar aparece e logo abaixo dos botões tem **📋 Ver histórico de partidas**. Ele abre uma tela só de consulta, sem configuração, sem iniciar partida e sem botões de editar, com o botão **← Voltar pra partida** no topo. Se o tempo acabar enquanto você olha o histórico, o app volta sozinho pro placar com o botão de encerrar.

## Editar qualquer partida (errou o gol, a assistência ou o time)

Na aba **Estatísticas** (ou na aba **Partida**, quando não tem partida rolando), **todas** as partidas do histórico têm um botão **✏️ Editar partida** (não só a última, e nos dois modos). Abre uma tela com cada gol da partida, onde você pode:

- Trocar **pra qual equipe é o gol**, **quem marcou** e **quem deu a assistência** (os selects separam o time que recebe o gol, o adversário — escolher alguém dele vira **gol contra** automaticamente — e os outros jogadores, como goleiros fixos).
- **Remover** um gol, ou **＋ Adicionar gol** que faltou.
- No modo Times fechados, também **ajustar quem jogou** (toque nos nomes; quem tem gol/assistência na partida não sai da lista até você tirar o gol).

O placar da partida acompanha os gols. Ao tocar em **Salvar correção**, o app **desfaz as estatísticas daquela partida e refaz com os dados novos** — gols, assistências, gols contra, jogos e vitórias de todo mundo continuam batendo, sem duplicar nem acumular o que estava errado. O nome dos jogadores no histórico acompanha as renomeações.

**Se o resultado mudar** (ex.: era 2×1 e virou empate, ou o contrário), o histórico e as estatísticas já são corrigidos. Já a **fila** (só no modo Fila por chegada) depende do que aconteceu depois:
- Se for a **última partida** e nenhuma partida nova começou, o app pergunta **"Refazer a fila?"** — se sim, a partida é reaberta e concluída de novo com o resultado novo (vitória: a fila se refaz sozinha; empate: você escolhe quem fica).
- Se já teve partida depois, a **fila não muda** (ela já andou), e o app avisa isso.
- No modo Times fechados não existe fila, então nada mais precisa ser refeito.

### Reabrir e refazer a fila da última partida

Só na **última** partida do modo Fila por chegada, existe ainda o botão **↩️ Reabrir e refazer a fila** (com confirmação): volta a partida pro estado de antes de terminar, na aba Partida, com ⚽ Gol, o botão Tirar de cada gol e **Salvar correção e concluir**. É útil quando o erro foi na **decisão** (ex.: empate, você escolheu quem ficava e descobriu depois que devia ter sido o outro time — pênaltis). Só aparece enquanto nenhuma partida nova começou. Se você já tinha editado partidas antigas, essas correções são mantidas. Quem chegou depois que a partida terminou continua na sessão e volta pro fim da fila quando você concluir a correção. Quem saiu ou virou goleiro fixo nesse meio tempo também continua assim.

> Partidas gravadas por versões bem antigas do app (só com nomes) são convertidas sozinhas quando dá pra identificar cada jogador pelo nome; se não der, ficam só pra leitura.

## Limite de gols

Na tela da partida, antes de iniciar, tem o seletor **Limite de gols** (– / +). O padrão é **Sem limite**. Com um limite, por exemplo 2, a partida acaba quando um dos times faz 2 gols: o relógio para, o celular avisa (vibração e beep) e aparece o painel **Limite de 2 gols atingido**. A partida **não encerra sozinha**. Dá pra adicionar ou tirar gols e defesas e, quando estiver tudo certo, tocar em **✅ Encerrar partida**.

- Se você tirar um gol e o placar ficar abaixo do limite, a partida volta ao normal, com o relógio pausado e o botão **▶ Continuar**.
- A fila só anda depois que você confirmar, então nenhuma partida nova começa antes disso.
- O limite escolhido fica salvo e continua o mesmo depois de **Encerrar sessão**. Vale também no modo Times fechados.

## Aviso de fim de partida (vibração + som)

Quando o cronômetro chega a zero **sozinho** ou o **limite de gols** é atingido (não quando você aperta "🏁 Encerrar partida"), o celular vibra num padrão de chamar atenção e toca um beep curto. O áudio é destravado no toque de "Iniciar partida" (gesto do usuário), então funciona mesmo com a tela apagada ou em segundo plano na maioria dos Android.

> **Limitação:** vibração não funciona no iPhone/Safari — é bloqueio da própria Apple na Web, não tem contorno via navegador. Nesse caso só o beep sonoro dispara.

## Instalar como app

Dá pra instalar o app na tela inicial e abrir em tela cheia, sem a barra do navegador:

- **iPhone (Safari):** botão de compartilhar → **Adicionar à Tela de Início**.
- **Android (Chrome):** menu ⋮ → **Instalar app** (ou **Adicionar à tela inicial**).
- **Computador (Chrome/Edge):** ícone de instalar na barra de endereço.

Depois de aberto uma vez com internet, o app **funciona offline**: a quadra sem sinal não atrapalha. Quando tem internet, ele sempre busca a versão mais nova primeiro (se a rede demorar mais de 3 segundos, abre a versão guardada). O service worker fica em `sw.js`; ao mudar a lista de arquivos do app, aumente o `VERSION` dele.

> No iPhone, os dados do app instalado ficam separados dos do Safari. Se você já tem uma sessão rolando no Safari, passe ela pro app com o **📲** (veja acima).

## Persistência (sem banco de dados)

Tudo fica salvo só no **localStorage do navegador** — ou seja, na sessão daquele aparelho. Não tem servidor, não tem banco, ninguém mais acessa esses dados. Dá pra fechar o navegador e reabrir que os times e o placar continuam do jeito que estavam.

No fim do fut, é só tirar o print da aba **Estatísticas** e apertar o 🗑 no topo (**Encerrar sessão**) pra limpar tudo e deixar pronto pra terça que vem.

> Importante: como é local ao navegador, os dois celulares não sincronizam. Pra trocar de celular no meio do fut, use o **📲 Passar pra outro celular** (veja acima).

## Testar local

Só abrir o `index.html` direto no navegador (duplo clique) — funciona sem servidor nenhum (só o modo offline e a instalação precisam de um servidor). Pra testar a instalação e o offline:

```bash
python3 -m http.server 8000
```

e abra http://localhost:8000.

## Código e testes

- `index.html`: telas e o resto do app.
- `js/fila.js`: a lógica da fila (quem chega, métodos de montagem dos primeiros times e sorteio, remover, substituir, quem fica e quem volta pra fila no fim da partida).
- `js/cronometro.js`: o cronômetro (tempo calculado pelo início da partida menos as pausas).
- `test/`: testes da fila e do cronômetro, com o test runner do próprio Node (sem instalar nada):

```bash
node --test
```

Os testes também rodam no GitHub a cada push e PR.

## Deploy no Vercel

Duas formas, escolha a que preferir:

**Opção A — pelo site do Vercel (mais simples):**
1. Suba a pasta toda pra um repositório no GitHub (`index.html`, `js/`, `icons/`, `manifest.webmanifest` e `sw.js`).
2. Entre em [vercel.com](https://vercel.com), "Add New… → Project", importe o repositório.
3. Vercel detecta que é estático (sem framework) — não precisa configurar build command nem output directory. Deploy.

**Opção B — pela linha de comando (mais rápido, sem GitHub):**
```bash
npm i -g vercel
cd pasta-do-projeto
vercel --prod
```
Ele pergunta umas coisas (nome do projeto, etc.) e te devolve a URL pública.

## Pequenas escolhas que fiz (me avisa se quiser diferente)

- **Duração da partida**: ajustável em botões de − / + (padrão 10 min, de 3 a 90).
- Tocar em qualquer nome abre o menu de editar (trocar de lugar / renomear / remover) — não tem mais o ✕ separado.
- Cada gol no log da partida tem o botão **Tirar** — dá pra apagar qualquer um deles (não só o último), sem precisar desfazer em cascata, com confirmação.
- O total de **Gols** nas Estatísticas é a soma dos placares das partidas (inclui gols contra, que não entram no "G" de ninguém).
