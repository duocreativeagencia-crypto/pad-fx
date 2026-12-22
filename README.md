# Pad FX — sampling pad no navegador

Pad de bateria e efeitos que roda no celular, no tablet e no computador. São 9 pads com divisórias vermelhas, display azul, knobs e botões, no visual de um sampling pad de palco. Todos os sons internos são sintetizados em tempo real pelo próprio app (Web Audio API). Não tem nenhum arquivo de áudio de terceiros, então pode publicar sem problema de direitos autorais.

Não precisa instalar nada nem saber programar: é só subir os arquivos no GitHub (passo a passo abaixo) e abrir o link no celular.

---

## Kits

O Pad FX tem 11 kits de 9 pads. Todos os sons são sintetizados no próprio navegador. Os pads 1–3 são a fileira de cima (FX/pratos) e os pads 7–9 são a de baixo. Sons tonais seguem o **TOM** e subidas, reversos e rolls seguem o **BPM**.

| # | Kit | Pad 1 | Pad 2 | Pad 3 | Pad 4 | Pad 5 | Pad 6 | Pad 7 | Pad 8 | Pad 9 |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | WORSHIP | STARS | CRASH REVERSO | BOOM | KICK | KICK REVERB | KICK EXTEND | CAIXA REVERB | PALMAS | TOM CINEMA |
| 2 | DARK CINEMA | REVERSO | IMPACTO | CHOKE DARK | TOM DARK | BRAAM | SUB DROP | KICK REVERB | CAIXA IGREJA | KICK EXTEND |
| 3 | LUZ ATMOS | STARS | SHIMMER UP | CRASH AIR | SNAP VERB | RIM LUZ | SUB SUAVE | KICK SOFT | CLAP ETERNO | TAMB VERB |
| 4 | LIVE ROOM | CRASH L | RIDE BELL | ROLO PRATO | TOM RACK | TOM SURDO | TAMB ROOM | KICK ROOM | CAIXA ROOM | RIMSHOT |
| 5 | ELETRO WORSHIP | RISER 1 COMP | CX REVERSA | IMPACTO | HAT GLITCH | CLAP STACK | SUB DROP | KICK ELETRO | CAIXA ELETRO | KICK DIST |
| 6 | MINISTRAÇÃO | CHIMES | SWELL SUAVE | STARS SINO | SHAKER | SNAP DUPLO | CORAL OOH | KICK CORAÇÃO | PANDEIROLA | SURDO VERB |
| 7 | CINEMATIC | RISER | DESCIDA | WHOOSH | TOM ALTO | TOM MÉDIO | TOM GRAVE | HIT ORQUESTRA | SUB DROP | SWELL |
| 8 | LIVE KIT | CRASH | RIDE | CHIMBAL AB. | TOM 1 | TOM 2 | TOM CHÃO | BUMBO | CAIXA | CHIMBAL |
| 9 | ELETRO 808 | CLAP | COWBELL | HAT ABERTO | RIM | TOM 808 | HAT | BUMBO 808 | CAIXA 808 | LASER |
| 10 | TRAP 808 | ROLL 1/32 | ROLL TERCINA | HAT ABERTO | CLAP TRAP | HAT FECHADO | 808 DIST | KICK TRAP | CAIXA TRAP | 808 LONGO |
| 11 | TRAP GOSPEL | ROLL 16→32 | HEY | CORAL HIT | RIM PERC | ÓRGÃO STAB | CLAP IGREJA | KICK TRAP | CAIXA GOSPEL | 808 GLIDE |

- **Kits worship** (WORSHIP, DARK CINEMA, LUZ ATMOS, LIVE ROOM, ELETRO WORSHIP, MINISTRAÇÃO): sons grandes, encorpados e com muito reverb. Não há pad ambiente sustentado: swells, coros e brilhos tocam e terminam.
- **Kits trap** (TRAP 808, TRAP GOSPEL): rolls de chimbal sincronizados ao BPM (1/32, tercina, 1/16→1/32), 808 afinado no TOM (longo, distorcido, com glide), HEY, coro e órgão gospel.

## Controles

- **Escolher o kit:** toque no **visor azul** (ou no nome do kit, ao lado de PAD·FX) para ver a lista dos 11 kits e escolher direto. **KIT −/+** também passam de um em um.
- **CONTROL 1 (REVERB):** quantidade de reverb. O primeiro botão abaixo do display troca entre SALA, HALL e IGREJA.
- **CONTROL 2 (FILTRO):** no centro não filtra nada. Girando pra esquerda abafa (low-pass), pra direita afina (high-pass).
- **MASTER / DELAY / CLICK:** volume geral, quantidade de delay e volume do metrônomo.
- **REVERB / DELAY / FILTRO:** liga e desliga cada efeito. O **REVERB** desligado fecha também a cauda grande dos kits worship (o que já está soando termina natural). O **DELAY** é um eco pingue-pongue (esquerda/direita) em colcheia pontuada, sempre no BPM.
- **START/STOP:** metrônomo. **TAP** marca o tempo e **BPM −/+** ajusta (segurar acelera).
- O segundo botão abaixo do display escolhe o **TOM** da música (os sons afinados seguem o tom) e o terceiro muda o compasso (4/4, 3/4, 6/8).
- **PARAR:** silêncio total: corta todos os pads, os loops e também o fim do reverb e as repetições do delay.
- **PALCO** (ao lado do nome do kit): abre o painel do **MODO PALCO** (deixa o app mais leve pra tocar ao vivo) e mostra a latência. Veja [Latência](#latência-atraso-do-toque).
- Os knobs giram arrastando pra cima ou pra baixo. Dois toques voltam ao padrão.
- A batida no centro do pad sai mais forte que na borda.

## EQ de cada som (grave, médio, agudo, volume, reverb)

1. Aperte **EDITAR** e toque no pad. O pad toca e fica escolhido, e aparece o painel **EQ** daquele pad.
2. Ajuste **GRAVE**, **MÉDIO** e **AGUDO** (−12 a +12 dB), o **VOLUME** (0 a 150%) e o **REVERB** (0 a 200%, quanto desse pad vai pro reverb). Dá pra mexer com o som tocando.
3. **ZERAR** volta o pad ao som original.

Cada pad de cada kit guarda o próprio ajuste (aparece o selo **EQ** no pad, ao lado da luzinha). O EQ vale também pros samples que tu carregar. Com o celular deitado, o painel EQ ocupa o lugar dos botões: o botão **OK** do painel sai do EDITAR.

## Usar teus próprios samples

1. Aperte **EDITAR** (o botão fica piscando) e toque no pad que vai receber o som.
2. Aperte o primeiro botão abaixo do display, **SAMPLE**, e escolha o arquivo de áudio no celular (pasta Downloads, Arquivos, Drive…).
3. O display mostra **CARREGADO ✓**, o pad e a duração. O nome do arquivo aparece no pad, em vermelho (já aparece assim que o app abre, antes mesmo de ligar).
4. **LOOP** faz o sample repetir até tu tocar o pad de novo (bom pra pad/fundo contínuo). **LIMPAR** volta o pad ao som interno.
5. Aperte **EDITAR** de novo pra sair e tocar normalmente.

No computador dá pra arrastar o arquivo direto em cima do pad.

**Formatos:** WAV (16, 24 ou 32 bits), MP3, M4A/AAC, FLAC e OGG funcionam no Android e no computador. No iPhone, prefira **WAV, MP3 ou M4A** (OGG só abre em iPhones mais novos).

**Limites:** até **60 MB** e **6 minutos** por arquivo. Acima de 1 min e meio o app avisa "PESA NO CELULAR": funciona, mas usa bastante memória. Para pads e fundos longos, prefira MP3 (fica bem menor que WAV).

**Ajuste automático (AUTO):** por padrão, todo sample novo passa por dois ajustes:

- **VOL AUTO:** deixa o volume no máximo sem distorcer (pico em −1 dB). Assim um sample baixinho não some perto dos sons internos.
- **CORTA SILÊNCIO:** tira o silêncio do começo do arquivo, pra o som sair na hora que tu bate no pad.

Pra mudar: **EDITAR** sem escolher nenhum pad → terceiro botão **AUTO**. Cada toque passa por: os dois ligados → só VOL AUTO → só CORTA SILÊNCIO → nenhum. Vale para os próximos samples que tu carregar (o arquivo original fica guardado intacto).

**Onde ficam guardados:** os samples ficam salvos **só no navegador do aparelho** onde foram carregados (não sobem pro GitHub, ninguém mais vê). Se aparecer **SÓ NESTA SESSÃO**, o navegador não deixou salvar (aba anônima, por exemplo): o sample funciona até fechar o app, mas some depois.

## Backup (levar teus samples e ajustes pra outro aparelho)

1. Aperte **EDITAR** **sem tocar em nenhum pad**. As abas do display viram **BACKUP · RESTAURAR · AUTO**.
2. **BACKUP** baixa um arquivo `padfx-backup-AAAA-MM-DD.padfx` com todos os samples (de todos os kits), o EQ de cada pad, BPM, tom, knobs e efeitos. Aberto dentro do Claude, o próprio Claude pede pra confirmar o download (o display mostra **CONFIRME O DOWNLOAD NA TELA** e depois **BACKUP ✓**).
3. Guarde esse arquivo no Drive, no WhatsApp ("mensagem pra mim mesmo") ou no computador.
4. No outro aparelho (ou depois de limpar o navegador): **EDITAR** → **RESTAURAR** → escolha o arquivo `.padfx`. O app mostra **RESTAURADO ✓** e reinicia sozinho; é só ligar de novo.

No computador também dá pra arrastar o `.padfx` em cima do app. O restaurar **junta** com o que já existe: pads que estão no backup são substituídos, os outros ficam como estão.

> Faça um backup sempre que montar o repertório do culto. Limpar os dados do navegador apaga os samples.

---

## Publicar no GitHub Pages (passo a passo)

Tu só precisa de uma conta grátis no GitHub. Dá pra fazer tudo pelo navegador, até pelo celular (no computador é mais fácil).

1. **Criar o repositório.** Entre em github.com. No canto de cima à direita tem um botão **+**; toque nele e escolha **New repository**. No campo **Repository name** escreva `pad-fx`. Deixe marcado **Public** e aperte o botão verde **Create repository** no fim da página.
2. **Enviar os arquivos.** Na página do repositório novo aparece o link **uploading an existing file** (ou o botão **Add file → Upload files**). Arraste para a área pontilhada **todos** os arquivos desta pasta:
   `index.html`, `manifest.webmanifest`, `sw.js`, `icon.svg`, `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`, `apple-touch-icon.png`, `.nojekyll` e `README.md`.
   Desça a página e aperte o botão verde **Commit changes**.
   *Dica:* o `.nojekyll` começa com ponto e pode ficar escondido no computador. Se não conseguir enviar, tudo bem: o app funciona sem ele.
3. **Ligar o site.** No repositório, abra a aba **Settings** (ícone de engrenagem, no topo). No menu da esquerda, clique em **Pages**. Em **Build and deployment → Source**, deixe **Deploy from a branch**. Em **Branch**, escolha **main** e a pasta **/ (root)** e aperte **Save**.
4. **Esperar 1 ou 2 minutos.** Atualize a página de **Settings → Pages**: aparece no topo uma faixa dizendo **Your site is live at** com o link, no formato `https://SEU-USUARIO.github.io/pad-fx/`. Esse é o link do app.

### Atualizar o app depois

Envie os arquivos novos do mesmo jeito (**Add file → Upload files**, eles substituem os antigos) e aperte **Commit changes**. Em 1 ou 2 minutos o site atualiza. Quem já instalou recebe a versão nova na próxima vez que abrir o app com internet (às vezes precisa fechar e abrir de novo). Teus samples e ajustes **não** se perdem na atualização.

Quem mexe no código: ao mudar os arquivos, troque o número em `const CACHE = 'padfx-v4'` dentro do `sw.js` (v5, v6…) pra garantir que o cache antigo seja apagado.

---

## Instalar no celular (vira um app na tela inicial)

### Android (Chrome)

1. Abra o link do app no **Chrome**.
2. Toque no menu **⋮** (três pontinhos, canto de cima) → **Instalar app** (ou **Adicionar à tela inicial**) → **Instalar**.
3. O ícone vermelho do Pad FX aparece na tela inicial. Ele abre em tela cheia, sem barra do navegador, e **funciona sem internet** depois da primeira vez.

### iPhone / iPad (Safari)

1. Abra o link no **Safari** (precisa ser o Safari).
2. Toque no botão **Compartilhar** (quadrado com a seta pra cima, embaixo da tela).
3. Role e toque em **Adicionar à Tela de Início** → **Adicionar**.
4. Abra sempre pelo ícone. No iPhone, o app instalado guarda os samples por muito mais tempo do que o site aberto no Safari (o Safari pode apagar dados de sites que tu não abre há uns dias). Mesmo assim, **faça backup**.

---

## Latência (atraso do toque)

Latência é o tempo entre bater no pad e o som sair. Pra tocar no tempo:

- **Use fone ou cabo, nunca Bluetooth.** Fone com fio, cabo P2/P10 até a mesa de som ou uma **interface de áudio USB** (com adaptador USB-C/Lightning). Bluetooth sempre atrasa 0,1 a 0,3 s.
- **Instale o app** na tela inicial (passo a passo acima) e abra pelo ícone: roda em tela cheia e mais leve que dentro do navegador.
- **Feche os outros apps** antes do culto (principalmente os que tocam áudio ou vídeo).
- **Tire o celular da economia de bateria** e deixe o brilho/tela ligados: no modo economia o celular segura o processador e o som pode atrasar ou picotar.
- **Ligue o pad 1 minuto antes** e passe pelos kits que vai usar no culto.

### MODO PALCO (botão **PALCO**, ao lado do nome do kit)

Toque em **PALCO** pra abrir o painel e ligue **MODO PALCO**. O LED do botão acende e o botão fica escuro: assim dá pra ver de longe que está ligado. Ele fica salvo, então na próxima vez já abre ligado.

Com o MODO PALCO ligado, o app para de gastar o celular com enfeite e cuida só do som:

- o medidor de volume do visor para;
- os brilhos, o "respirar" dos pads em loop e o pisca-pisca dos botões param (o pad ainda acende quando você bate);
- o visor não troca o texto a cada batida (o nome do kit fica parado).

Em teste com o processador do celular simulado 4× mais lento, a batida passou a esperar bem menos pra ser atendida: de ~40–90 ms para ~11–15 ms (mediana). Use sempre no culto.

### O que o app já faz sozinho

- **Saída de som sempre acordada.** Muitos Androids "desligam" a saída de som depois de alguns segundos de silêncio, e aí a primeira batida depois de uma pausa sai atrasada ou some. Com o pad ligado, o app manda um sinal tão baixinho que ninguém ouve (−84 dB), só pra saída não dormir. Quando você sai do app, ele para esse sinal, pra não gastar bateria.
- **Tela sempre ligada.** Enquanto o pad está ligado, a tela não apaga sozinha. Quando isso está valendo, aparece **TELA** no canto do visor. Em navegador sem suporte (ou com o app aberto dentro de outro site) não aparece: aí aumente o tempo de tela nas configurações do celular.
- **Som que pausou volta sozinho.** Se o celular pausar o áudio (ligação, tela bloqueada, troca de app), o app tenta retomar ao voltar e a cada 3 segundos. Se mesmo assim ficar mudo, toque num pad.
- **Dois dedos ao mesmo tempo** (bumbo + prato) tocam os dois pads na hora, inclusive se um dedo cair no vão entre os pads. Segurar o dedo no pad não abre menu nem seleciona texto.

### Painel de latência (botão **PALCO**)

O mesmo painel mostra, ao vivo:

| Linha | O que é |
|---|---|
| Áudio | Se o som está rodando ou pausado |
| Taxa | Qualidade do áudio do aparelho (ex.: 48000 Hz) e o tamanho de cada pedacinho de som que o navegador manda |
| Buffer do navegador / Saída do aparelho | Atraso que o próprio navegador e o celular colocam até o som sair. Alguns celulares não informam o segundo |
| Tela sempre ligada | Se a trava de tela está valendo |
| Toque esperando o app / processando | Quanto cada batida esperou e quanto o app levou pra disparar o som (média das últimas batidas e a pior) |
| Do app até o som | Soma aproximada de tudo acima. A própria tela de toque do celular ainda soma uns 10–30 ms, que nenhum app consegue medir |

Se aparecer **SAÍDA LENTA: FONE BLUETOOTH?**, o som está indo por um caminho muito lento (quase sempre Bluetooth). Troque por cabo.

---

**Motor de áudio (WORKLET ou NÓS).** No painel do **PALCO** tem o botão **MOTOR**. O padrão é **WORKLET**: os sons tocam direto no processador de áudio do navegador e o toque fica mais leve. Se em algum celular ele falhar ou engasgar em rulos e flams, troque pra **NÓS** e compare. A escolha fica salva.

**Tela cheia só com os pads (tablet e celular).** Toque no ícone de tela cheia ao lado do nome do kit. Ficam só os 9 pads ocupando a tela toda, com uma barra fina embaixo pra trocar de kit (◀ ▶, ou toque no nome) e **✕ SAIR**. A tela cheia já liga o MODO PALCO. Se o app for fechado assim, ele volta direto na tela cheia ao ligar.

**Travou ou engasgou?** O motor padrão agora é o **NÓS**, o mais estável em tablet e Android. O pré-carregamento dos sons só roda depois de 1,2 s sem toque, pra não disputar o processador com quem está tocando.

## Teclado (computador)

`Q W E / A S D / Z X C` (ou o teclado numérico 7-9 / 4-6 / 1-3) tocam os pads. **Espaço** liga o metrônomo, **K** abre a lista de kits, **← →** trocam de kit e **Esc** para tudo. Com o cursor num controle do EQ, as setas mexem só nele.

---

## Problemas comuns

| Problema | O que fazer |
|---|---|
| **iPhone sem som** | Tire o iPhone do **modo silencioso** (chavinha/botão na lateral). Confira o volume de mídia. Depois toque no botão vermelho **LIGAR O PAD**. |
| **Nenhum som em nenhum aparelho** | O navegador só libera o áudio depois de um toque: aperte **LIGAR O PAD**. Se voltou de outro app e ficou mudo, toque num pad de novo; se não voltar, feche e abra o app. |
| **Atraso (latência) no fone ou caixa Bluetooth** | Bluetooth sempre atrasa (0,1 a 0,3 s), não dá pra tocar no tempo. No culto, ligue o celular **no cabo** (P2/P10 ou adaptador USB-C/Lightning para P2) na mesa de som ou num fone com fio. |
| **Som falhando, picotando** | Feche outros apps, desligue a economia de bateria e deixe a tela ligada. Samples muito longos pesam: prefira MP3 e menos de 1 min e meio por pad. |
| **"NÃO ABRIU · FORMATO INVÁLIDO"** | O arquivo não é áudio ou está corrompido. Converta pra **WAV** ou **MP3** e tente de novo. No iPhone, OGG/FLAC podem não abrir. |
| **"GRANDE DEMAIS" / "LONGO DEMAIS"** | Arquivo acima de 60 MB ou 6 minutos. Corte o áudio ou salve em MP3. |
| **"SEM SOM · O ARQUIVO ESTÁ MUDO"** | O arquivo só tem silêncio. Confira se escolheu o arquivo certo. |
| **"SÓ NESTA SESSÃO"** | O navegador não deixou salvar (aba anônima, memória cheia ou app aberto dentro de outro site). Abra o app pelo link do GitHub, fora da aba anônima. Faça **BACKUP**. |
| **Samples sumiram** | Alguém limpou os dados do navegador, ou o Safari apagou depois de muitos dias sem abrir. Use **RESTAURAR** com teu arquivo `.padfx`. |
| **Botão BACKUP não baixa nada** | Dentro do Claude, confirme o download quando ele perguntar. Se aparecer **NÃO BAIXOU? ABRA PELO LINK DO APP** ou **BACKUP NÃO SALVO**, abra o app pelo link do GitHub Pages e faça o backup lá. |
| **App não atualizou depois de publicar** | Espere uns 2 minutos, feche o app totalmente e abra de novo com internet. |
| **Tela gira** | Deitado, o app usa um layout próprio (pads à esquerda, controles à direita). Em pé os pads ficam maiores. Se preferir um jeito só, trave a rotação do celular. |
| **No EDITAR o pad fica com borda branca** | No modo EDITAR o pad toca e também fica escolhido pra edição (borda branca e painel EQ). Aperte **EDITAR** (ou **OK**, deitado) pra sair. |

---

## Estrutura

```
index.html              app completo (HTML + CSS + JS, sem dependências)
manifest.webmanifest    dados pra instalar como app (nome, cores, ícones)
sw.js                   cache offline (só ativa no GitHub Pages e no localhost)
icon.svg / icon-*.png   ícones (icon-maskable-512.png = ícone com margem pro Android)
apple-touch-icon.png    ícone do iPhone
.nojekyll               avisa o GitHub Pages pra publicar os arquivos como estão
```
