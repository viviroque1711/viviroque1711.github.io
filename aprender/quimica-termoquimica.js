/* Módulo: Química · Termoquímica (2ª série). Mesmo formato de quimica-solucoes.js.
   Exemplos e exercícios usam números diferentes dos da prova final (Q7), que fica sem gabarito. */
window.MODULOS = window.MODULOS || [];
window.MODULOS.push({
 id: "quimica-termoquimica",
 materia: "Química",
 titulo: "Termoquímica",
 resumo: "Calor nas reações: exotérmica e endotérmica, ΔH, energia de ativação, choques efetivos, Lei de Hess e entalpia de formação.",
 licoes: [

/* ===================== DIAGNÓSTICO ===================== */
{ id:"t-diagnostico", degrau:"diag", titulo:"Teste de base: por onde começar",
  palavras:"diagnóstico teste base começar termoquímica",
  cartoes:[
  {tipo:"texto", html:"<p>São 6 perguntas rápidas. Termoquímica tem muita conta com <b>número negativo</b> e leitura de <b>gráfico</b>, então é isso que vamos testar. Errar aqui só mostra por onde começar.</p>"},
  {tipo:"exercicio", diag:"t-negativos", enunciado:"Calcule −40 − (−10).", resposta:-30, unidade:"", dica:"Menos com menos vira mais: −40 + 10.", resolucao:"−40 − (−10) = −40 + 10 = <b>−30</b>."},
  {tipo:"exercicio", diag:"t-negativos", enunciado:"Calcule 70 − (−20).", resposta:90, unidade:"", dica:"Menos com menos vira mais: 70 + 20.", resolucao:"70 − (−20) = 70 + 20 = <b>90</b>."},
  {tipo:"exercicio", diag:"t-negativos", enunciado:"Calcule −150 − 30.", resposta:-180, unidade:"", dica:"Você já está no −150 e vai descer mais 30.", resolucao:"−150 − 30 = <b>−180</b>."},
  {tipo:"exercicio", diag:"t-grafico", enunciado:"Num gráfico de energia, os reagentes estão em 10 kJ e os produtos em 60 kJ. Quantos kJ os produtos têm <b>a mais</b> que os reagentes?", resposta:50, unidade:"kJ", dica:"Faça produtos − reagentes.", resolucao:"60 − 10 = <b>50 kJ</b> a mais."},
  {tipo:"exercicio", diag:"t-unidades", enunciado:"Quanto é 1,5 kJ em joules?", resposta:1500, unidade:"J", dica:"1 kJ = 1000 J.", resolucao:"1,5 × 1000 = <b>1500 J</b>."},
  {tipo:"exercicio", diag:"b-mol", enunciado:"Quantos mol há em 8 g de metano, CH<sub>4</sub>? (C = 12; H = 1)", resposta:0.5, unidade:"mol", dica:"Massa molar: 12 + 4 × 1 = 16 g/mol. Depois n = m ÷ M.", resolucao:"M = 16 g/mol. n = 8 ÷ 16 = <b>0,5 mol</b>."},
  {tipo:"resultado"}
 ]},

/* ===================== DEGRAU 1 · BASE ===================== */
{ id:"t-negativos", degrau:"base", titulo:"Contas com números negativos",
  palavras:"números negativos sinal subtração menos com menos regra de sinais conta",
  cartoes:[
  {tipo:"texto", html:"<p>Em termoquímica, quase toda conta tem número negativo. Pense num <b>termômetro</b> ou num <b>elevador com subsolo</b>: o zero é o térreo, os negativos são os andares de baixo.</p><ul><li><b>Somar um positivo:</b> você sobe. −30 + 50 = 20.</li><li><b>Subtrair um positivo:</b> você desce. −30 − 50 = −80.</li><li><b>Subtrair um negativo:</b> menos com menos vira <b>mais</b>. 20 − (−30) = 20 + 30 = 50.</li></ul><p>Esta última é a que mais derruba aluno em prova. Ela aparece toda vez que você faz \"final − inicial\" e o inicial é negativo.</p>"},
  {tipo:"exemplo", enunciado:"Calcule −120 − (−40) e 80 − (−30).", passos:["−120 − (−40): menos com menos vira mais → −120 + 40.","Estou no −120 e subo 40 → −80.","80 − (−30) → 80 + 30 = 110."]},
  {tipo:"exercicio", enunciado:"Calcule −50 − (−20).", resposta:-30, unidade:"", dica:"Troque o \"− (−20)\" por \"+ 20\".", resolucao:"−50 + 20 = <b>−30</b>."},
  {tipo:"exercicio", enunciado:"Calcule 60 − (−25).", resposta:85, unidade:"", dica:"Menos com menos vira mais.", resolucao:"60 + 25 = <b>85</b>."},
  {tipo:"exercicio", enunciado:"Calcule −300 − (−100).", resposta:-200, unidade:"", dica:"−300 + 100.", resolucao:"−300 + 100 = <b>−200</b>."},
  {tipo:"exercicio", enunciado:"Calcule −15 − 35.", resposta:-50, unidade:"", dica:"Aqui não tem menos com menos: você só desce mais 35.", resolucao:"−15 − 35 = <b>−50</b>."}
 ]},

{ id:"t-grafico", degrau:"base", titulo:"Como ler um gráfico de energia",
  palavras:"gráfico diagrama de energia entalpia eixo caminho da reação ler gráfico",
  cartoes:[
  {tipo:"texto", html:"<p>O gráfico de energia de uma reação é como o perfil de uma <b>trilha com um morro</b>:</p><ul><li><b>Eixo vertical:</b> energia (entalpia, H), em kJ. Quanto mais alto, mais energia.</li><li><b>Eixo horizontal:</b> o caminho da reação, do começo (reagentes) até o fim (produtos).</li><li><b>Três alturas importam:</b> onde a linha <b>começa</b> (reagentes), o <b>topo do morro</b> e onde ela <b>termina</b> (produtos).</li></ul><p>Toda pergunta de gráfico é uma subtração entre duas dessas alturas. Você só precisa saber <b>qual menos qual</b>.</p>"},
  {tipo:"exemplo", enunciado:"Um gráfico começa em 20 kJ, sobe até um topo em 150 kJ e termina em −40 kJ. Leia as três alturas.", passos:["Reagentes (começo): 20 kJ.","Topo do morro: 150 kJ.","Produtos (fim): −40 kJ.","O fim está abaixo do começo: os produtos têm menos energia que os reagentes."]},
  {tipo:"escolha", enunciado:"Um gráfico começa em 30 kJ e termina em 90 kJ. Os produtos têm:", opcoes:["menos energia que os reagentes","mais energia que os reagentes","a mesma energia"], certa:1, resolucao:"O fim (90) está <b>acima</b> do começo (30): os produtos têm <b>mais</b> energia."},
  {tipo:"exercicio", enunciado:"No gráfico do exemplo (começo 20 kJ, topo 150 kJ, fim −40 kJ), quanto o topo está acima do começo?", resposta:130, unidade:"kJ", dica:"Topo − começo.", resolucao:"150 − 20 = <b>130 kJ</b>."},
  {tipo:"exercicio", enunciado:"No mesmo gráfico, calcule fim − começo.", resposta:-60, unidade:"kJ", dica:"−40 − 20.", resolucao:"−40 − 20 = <b>−60 kJ</b>."}
 ]},

{ id:"t-unidades", degrau:"base", titulo:"Unidades de energia: J, kJ e caloria",
  palavras:"joule quilojoule kJ J caloria kcal unidade de energia conversão",
  cartoes:[
  {tipo:"texto", html:"<p><b>Joule (J)</b> é a unidade de energia do SI. Como as reações trocam muita energia, usamos o <b>quilojoule</b>: 1 kJ = 1000 J.</p><p>Nos rótulos de alimentos aparece a <b>caloria</b>: 1 cal ≈ 4,18 J, e a \"caloria\" do rótulo é, na verdade, a kcal (1000 cal).</p><p>De kJ para J, multiplique por 1000. De J para kJ, divida por 1000.</p>"},
  {tipo:"exercicio", enunciado:"Quanto é 2,5 kJ em joules?", resposta:2500, unidade:"J", dica:"Multiplique por 1000.", resolucao:"2,5 × 1000 = <b>2500 J</b>."},
  {tipo:"exercicio", enunciado:"Quanto é 3000 J em kJ?", resposta:3, unidade:"kJ", dica:"Divida por 1000.", resolucao:"3000 ÷ 1000 = <b>3 kJ</b>."},
  {tipo:"exercicio", enunciado:"Um lanche tem 100 kcal. Quantos kJ isso dá, aproximadamente? (1 kcal ≈ 4,18 kJ)", resposta:418, unidade:"kJ", dica:"100 × 4,18.", resolucao:"100 × 4,18 = <b>418 kJ</b>."}
 ]},

/* ===================== DEGRAU 2 · COLÉGIO ===================== */
{ id:"t-exo-endo", degrau:"colegio", titulo:"Exotérmica e endotérmica",
  palavras:"exotérmica endotérmica libera calor absorve calor sistema vizinhança compressa quente fria combustão fotossíntese",
  video:{id:"WKnT2xCb5E0", titulo:"Termoquímica: introdução · Prof. Paulo Valim", dur:"aula 1 de 7"},
  cartoes:[
  {tipo:"texto", html:"<p>Toda reação troca calor com o que está em volta. Chamamos de <b>sistema</b> a reação e de <b>vizinhança</b> tudo ao redor (o tubo, a mão, o ar).</p><ul><li><b>Exotérmica</b> (exo = para fora): <b>libera</b> calor. A vizinhança esquenta. Exemplos: queima de gás no fogão, respiração, compressa quente, aquecedor de comida.</li><li><b>Endotérmica</b> (endo = para dentro): <b>absorve</b> calor. A vizinhança esfria. Exemplos: fotossíntese (usa a luz), compressa fria, gelo derretendo, suor evaporando da pele.</li></ul><p><b>Truque:</b> pergunte \"o que aconteceu com quem está em volta?\". Esquentou → exo. Esfriou → endo.</p>"},
  {tipo:"escolha", enunciado:"Ao quebrar a bolsa de uma compressa instantânea, ela fica gelada na mão. O processo dentro da bolsa é:", opcoes:["exotérmico, porque libera frio","endotérmico, porque absorve calor da mão","exotérmico, porque absorve calor"], certa:1, resolucao:"Não existe \"liberar frio\". A bolsa <b>absorve calor</b> da mão, e por isso a mão sente frio: é <b>endotérmico</b>."},
  {tipo:"escolha", enunciado:"Qual destes processos é exotérmico?", opcoes:["Fotossíntese","Evaporação da água","Queima da vela","Derretimento do gelo"], certa:2, resolucao:"A <b>queima da vela</b> libera calor e luz. Os outros três absorvem energia."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2016, 2ª aplicação (questão 57, caderno branco)", enunciado:"Soldados em campo aquecem a comida sem fogo: a bolsa tem magnésio em pó e, ao colocar água, ocorre a reação Mg(s) + 2 H<sub>2</sub>O(l) → Mg(OH)<sub>2</sub>(s) + H<sub>2</sub>(g), com ΔH = −353 kJ por mol de Mg. a) A reação é exotérmica ou endotérmica? Justifique pelo sinal de ΔH. b) Calcule o calor liberado quando reagem 2,4 g de magnésio (Mg = 24). c) Explique por que a comida esquenta, usando as palavras sistema e vizinhança.",
   resolucao:"<p><b>a)</b> ΔH negativo quer dizer que os produtos têm menos energia que os reagentes: a diferença sai como calor. É <b>exotérmica</b>.</p><p><b>b)</b> n = 2,4 ÷ 24 = 0,1 mol de Mg. Calor = 0,1 × 353 = <b>35,3 kJ liberados</b>.</p><p><b>c)</b> A reação (sistema) libera calor, que passa para a comida e a embalagem (vizinhança). Por isso a comida esquenta.</p>"}
 ]},

{ id:"t-entalpia", degrau:"colegio", titulo:"Variação de entalpia (ΔH)",
  palavras:"variação de entalpia delta H ΔH produtos menos reagentes sinal gráfico",
  cartoes:[
  {tipo:"texto", html:"<p><b>Entalpia (H)</b> é a energia guardada nas substâncias. Não se mede o valor absoluto, só a <b>variação</b>:</p><p class='form'>ΔH = H<sub>produtos</sub> − H<sub>reagentes</sub></p><p>Sempre <b>final menos inicial</b>. No gráfico: altura do fim menos altura do começo.</p><ul><li>ΔH &lt; 0 → os produtos têm menos energia → sobrou energia, que saiu como calor → <b>exotérmica</b>.</li><li>ΔH &gt; 0 → os produtos têm mais energia → a reação precisou receber calor → <b>endotérmica</b>.</li></ul>"},
  {tipo:"exemplo", enunciado:"Num gráfico, os reagentes estão em 50 kJ e os produtos em −150 kJ. Calcule ΔH e classifique.", passos:["ΔH = H produtos − H reagentes.","ΔH = −150 − 50 = −200 kJ.","Negativo → exotérmica: 200 kJ são liberados."]},
  {tipo:"exercicio", enunciado:"Reagentes em −20 kJ e produtos em 60 kJ. Qual é o ΔH?", resposta:80, unidade:"kJ", dica:"60 − (−20). Cuidado com o menos com menos.", resolucao:"60 − (−20) = 60 + 20 = <b>+80 kJ</b> (endotérmica)."},
  {tipo:"exercicio", enunciado:"Reagentes em −110 kJ e produtos em −390 kJ. Qual é o ΔH?", resposta:-280, unidade:"kJ", dica:"−390 − (−110) = −390 + 110.", resolucao:"−390 + 110 = <b>−280 kJ</b> (exotérmica)."},
  {tipo:"escolha", enunciado:"Uma reação tem ΔH = +45 kJ. É correto afirmar que:", opcoes:["ela libera 45 kJ","os produtos têm 45 kJ a mais que os reagentes","os reagentes têm 45 kJ a mais que os produtos"], certa:1, resolucao:"ΔH positivo: produtos acima dos reagentes, <b>45 kJ a mais</b>. A reação absorve esses 45 kJ (endotérmica)."}
 ]},

{ id:"t-ativacao", degrau:"colegio", titulo:"Energia de ativação e choques efetivos",
  palavras:"energia de ativação Ea complexo ativado estado de transição choques efetivos teoria das colisões catalisador enzima",
  video:{id:"uVJ3bCszgNo", titulo:"Energia de ativação e ΔH · Prof. Gabriel Cabral", dur:"vídeo curto"},
  cartoes:[
  {tipo:"texto", html:"<p>Lembra do <b>morro</b> no gráfico? Mesmo numa reação que libera calor, os reagentes precisam primeiro <b>subir</b> o morro para depois descer. É como empurrar um carro por cima de uma lombada.</p><p><b>Energia de ativação (Ea)</b> é a energia mínima para subir o morro:</p><p class='form'>Ea = H<sub>topo</sub> − H<sub>reagentes</sub></p><p><b>Teoria das colisões:</b> para reagir, as moléculas precisam <b>se chocar</b>, e o choque só funciona (<b>choque efetivo</b>) se tiver:</p><ol><li><b>energia suficiente</b> (pelo menos a Ea);</li><li><b>orientação favorável</b> (bater do \"lado certo\").</li></ol><p>No topo do morro existe o <b>complexo ativado</b> (ou <b>estado de transição</b>): uma estrutura instável e passageira, em que as ligações dos reagentes estão se rompendo e as dos produtos estão se formando ao mesmo tempo.</p><p><b>Catalisador</b> (e a enzima, no corpo) cria um caminho com morro mais baixo: <b>diminui a Ea</b> e acelera a reação, mas <b>não muda o ΔH</b> (começo e fim continuam iguais).</p>"},
  {tipo:"exemplo", enunciado:"Um gráfico começa em 30 kJ, tem o topo em 140 kJ e termina em −60 kJ. Calcule Ea e ΔH.", passos:["Ea = topo − reagentes = 140 − 30 = 110 kJ.","ΔH = produtos − reagentes = −60 − 30 = −90 kJ.","ΔH negativo → exotérmica, mesmo precisando de 110 kJ para começar."]},
  {tipo:"exercicio", enunciado:"Reagentes em −40 kJ e topo em 90 kJ. Qual é a energia de ativação?", resposta:130, unidade:"kJ", dica:"Topo − reagentes: 90 − (−40).", resolucao:"90 − (−40) = 90 + 40 = <b>130 kJ</b>."},
  {tipo:"escolha", enunciado:"Ao adicionar um catalisador a uma reação, o que muda no gráfico?", opcoes:["O começo e o fim descem","O topo do morro fica mais baixo","O ΔH fica mais negativo","Nada muda"], certa:1, resolucao:"Só o <b>topo</b> desce (Ea menor). Começo e fim são os mesmos, então o ΔH não muda."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2021, 2ª aplicação (questão 100, caderno azul)", enunciado:"No motor de um carro, a mistura de combustível e ar só queima quando a vela solta uma centelha elétrica, embora a combustão libere muito calor. a) Descreva o gráfico de energia dessa reação (começo, topo e fim) e indique onde ficam a energia de ativação e o ΔH. b) Usando a ideia de choques efetivos, explique por que a centelha é necessária. c) Depois que a queima começa, por que ela continua sozinha?",
   resolucao:"<p><b>a)</b> A linha começa nos reagentes, sobe até o topo (complexo ativado) e termina <b>abaixo</b> do começo, porque a reação é exotérmica. A Ea é a distância do começo até o topo; o ΔH é a distância do começo até o fim, e é negativo.</p><p><b>b)</b> Na temperatura ambiente, quase nenhuma molécula tem energia igual ou maior que a Ea, então os choques não são efetivos. A centelha fornece energia e faz as moléculas atingirem a Ea: os choques passam a ser efetivos e se forma o complexo ativado.</p><p><b>c)</b> As primeiras moléculas que reagem liberam calor. Esse calor dá energia às moléculas vizinhas, que também atingem a Ea, e assim a queima se mantém.</p>"},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2025 (questão 127, caderno azul)", enunciado:"Uma enzima do nosso corpo acelera uma reação. a) O que muda no gráfico de energia da reação com a enzima, em comparação com a reação sem ela? b) O ΔH muda? Justifique. c) Explique, com a teoria das colisões, por que a reação fica mais rápida.",
   resolucao:"<p><b>a)</b> O topo do morro fica <b>mais baixo</b>: a energia de ativação diminui.</p><p><b>b)</b> <b>Não muda.</b> A enzima não altera a energia dos reagentes nem a dos produtos; o começo e o fim do gráfico são os mesmos.</p><p><b>c)</b> Com a Ea menor, uma parte maior das moléculas tem energia suficiente nos choques. Há mais choques efetivos por segundo, e a reação fica mais rápida.</p>"},
  {tipo:"prova", texto:"Caiu na sua prova final: a questão 7 da Frente I de Química pede ΔH, energia de ativação e o que é o estado de transição, a partir de um gráfico. Use o que você viu aqui e escreva cada item com as contas.", alvo:"../exames/provas-finais.html?m=Qu%C3%ADmica"}
 ]},

{ id:"t-equacoes", degrau:"colegio", titulo:"Equações termoquímicas e calor por massa",
  palavras:"equação termoquímica coeficientes inverter dobrar ΔH proporcional calor liberado massa combustível por grama",
  cartoes:[
  {tipo:"texto", html:"<p>Uma <b>equação termoquímica</b> traz o ΔH junto: H<sub>2</sub>(g) + ½ O<sub>2</sub>(g) → H<sub>2</sub>O(l) &nbsp; ΔH = −286 kJ.</p><p>Três regras:</p><ol><li><b>Multiplicou os coeficientes, multiplica o ΔH.</b> O dobro de reagente libera o dobro de calor.</li><li><b>Inverteu a equação, troca o sinal do ΔH.</b> Se ir libera 286 kJ, voltar absorve 286 kJ.</li><li><b>O estado físico importa</b> (s, l, g): água líquida e vapor têm entalpias diferentes.</li></ol><p>O ΔH vale para os mol escritos na equação. Para outra quantidade, use regra de três.</p>"},
  {tipo:"exemplo", enunciado:"A combustão do metano é CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O, com ΔH = −890 kJ. Quanto calor sai na queima de 8 g de metano (16 g/mol)?", passos:["n = 8 ÷ 16 = 0,5 mol de CH₄.","1 mol —— 890 kJ; 0,5 mol —— x.","x = 0,5 × 890 = 445 kJ liberados."]},
  {tipo:"exercicio", enunciado:"Se CH<sub>4</sub> + 2 O<sub>2</sub> → CO<sub>2</sub> + 2 H<sub>2</sub>O tem ΔH = −890 kJ, qual é o ΔH de 2 CH<sub>4</sub> + 4 O<sub>2</sub> → 2 CO<sub>2</sub> + 4 H<sub>2</sub>O?", resposta:-1780, unidade:"kJ", dica:"Os coeficientes dobraram.", resolucao:"2 × (−890) = <b>−1780 kJ</b>."},
  {tipo:"exercicio", enunciado:"Se C + O<sub>2</sub> → CO<sub>2</sub> tem ΔH = −394 kJ, qual é o ΔH de CO<sub>2</sub> → C + O<sub>2</sub>?", resposta:394, unidade:"kJ", dica:"Inverteu a equação: troque o sinal.", resolucao:"<b>+394 kJ</b>."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2016, 2ª aplicação (questão 62, caderno branco)", enunciado:"Para comparar combustíveis, calcula-se a energia liberada por grama. Considere as entalpias de combustão (kJ por mol) e as massas molares: hidrogênio, H<sub>2</sub>: −286 kJ/mol e 2 g/mol; metano, CH<sub>4</sub>: −890 kJ/mol e 16 g/mol; etanol, C<sub>2</sub>H<sub>5</sub>OH: −1368 kJ/mol e 46 g/mol. a) Calcule a energia liberada por grama de cada combustível. b) Qual libera mais energia por grama? c) Explique por que, para um foguete ou um carro, comparar por grama é mais útil que comparar por mol.",
   resolucao:"<p><b>a)</b> H₂: 286 ÷ 2 = <b>143 kJ/g</b>. CH₄: 890 ÷ 16 ≈ <b>55,6 kJ/g</b>. Etanol: 1368 ÷ 46 ≈ <b>29,7 kJ/g</b>.</p><p><b>b)</b> O <b>hidrogênio</b>.</p><p><b>c)</b> O veículo carrega o combustível pela massa: cada quilo a mais pesa. Um mol de etanol libera mais energia que um mol de hidrogênio, mas também pesa 23 vezes mais. Por grama, a comparação mostra quanto de energia se ganha para cada quilo transportado.</p>"}
 ]},

{ id:"t-hess", degrau:"colegio", titulo:"Lei de Hess",
  palavras:"lei de hess somar equações caminho etapas inverter multiplicar entalpia",
  video:{id:"5OiPbKJPSYQ", titulo:"Exercício de Lei de Hess · Prof. Gabriel Cabral", dur:"vídeo"},
  cartoes:[
  {tipo:"texto", html:"<p><b>Lei de Hess:</b> o ΔH depende só do começo e do fim, não do caminho. É como subir do térreo ao 5º andar: de escada ou de elevador, a altura ganha é a mesma.</p><p>Por isso dá para <b>somar equações</b>, como se fossem etapas, e somar os ΔH. Roteiro:</p><ol><li>Olhe a equação que a questão quer.</li><li>Arrume cada equação dada para a substância ficar do lado certo (<b>inverteu → troca o sinal</b>) e na quantidade certa (<b>multiplicou → multiplica o ΔH</b>).</li><li>Some tudo, cancele o que aparece dos dois lados e some os ΔH.</li></ol>"},
  {tipo:"exemplo", enunciado:"Dados: (1) C + O<sub>2</sub> → CO<sub>2</sub>, ΔH = −394 kJ; (2) CO + ½ O<sub>2</sub> → CO<sub>2</sub>, ΔH = −283 kJ. Calcule o ΔH de C + ½ O<sub>2</sub> → CO.", passos:["Queremos C nos reagentes: a (1) já está certa, −394 kJ.","Queremos CO nos produtos: inverta a (2) → CO₂ → CO + ½ O₂, ΔH = +283 kJ.","Somando: C + O₂ + CO₂ → CO₂ + CO + ½ O₂. Cancela CO₂ e sobra C + ½ O₂ → CO.","ΔH = −394 + 283 = −111 kJ."]},
  {tipo:"exercicio", enunciado:"Dados: S + O<sub>2</sub> → SO<sub>2</sub>, ΔH = −297 kJ; SO<sub>2</sub> + ½ O<sub>2</sub> → SO<sub>3</sub>, ΔH = −99 kJ. Qual é o ΔH de S + 3/2 O<sub>2</sub> → SO<sub>3</sub>?", resposta:-396, unidade:"kJ", dica:"As duas já estão no sentido certo. É só somar.", resolucao:"−297 + (−99) = <b>−396 kJ</b>. O SO₂ aparece dos dois lados e cancela."}
 ]},

{ id:"t-formacao", degrau:"colegio", titulo:"Entalpia de formação",
  palavras:"entalpia de formação ΔHf substância simples zero estado padrão produtos menos reagentes",
  cartoes:[
  {tipo:"texto", html:"<p><b>Entalpia de formação (ΔH<sub>f</sub>)</b> é o ΔH para formar 1 mol de uma substância a partir das substâncias simples. Elas são tabeladas.</p><p><b>Regra-chave:</b> substância simples no estado padrão (O<sub>2</sub>, H<sub>2</sub>, C grafite, N<sub>2</sub>…) tem entalpia de formação <b>igual a zero</b>.</p><p class='form'>ΔH = Σ H<sub>f</sub>(produtos) − Σ H<sub>f</sub>(reagentes)</p><p>Não esqueça de <b>multiplicar cada valor pelo coeficiente</b> da equação.</p>"},
  {tipo:"exemplo", enunciado:"Calcule o ΔH da combustão do etanol: C<sub>2</sub>H<sub>5</sub>OH(l) + 3 O<sub>2</sub> → 2 CO<sub>2</sub> + 3 H<sub>2</sub>O(l). Dados de H<sub>f</sub> (kJ/mol): etanol −278; CO<sub>2</sub> −394; H<sub>2</sub>O(l) −286; O<sub>2</sub> 0.", passos:["Produtos: 2 × (−394) + 3 × (−286) = −788 − 858 = −1646 kJ.","Reagentes: 1 × (−278) + 3 × 0 = −278 kJ.","ΔH = −1646 − (−278) = −1646 + 278 = −1368 kJ."]},
  {tipo:"exercicio", enunciado:"Calcule o ΔH da combustão do propano: C<sub>3</sub>H<sub>8</sub> + 5 O<sub>2</sub> → 3 CO<sub>2</sub> + 4 H<sub>2</sub>O(l). H<sub>f</sub> (kJ/mol): C<sub>3</sub>H<sub>8</sub> −104; CO<sub>2</sub> −394; H<sub>2</sub>O(l) −286.", resposta:-2222, unidade:"kJ", dica:"Produtos: 3 × (−394) + 4 × (−286). Reagentes: −104 (o O₂ vale zero). Depois produtos − reagentes.", resolucao:"Produtos = −1182 − 1144 = −2326. Reagentes = −104. ΔH = −2326 − (−104) = <b>−2222 kJ</b>."}
 ]},

/* ===================== DEGRAU 3 · DESAFIO ===================== */
{ id:"t-desafios", degrau:"desafio", titulo:"Desafios no nível vestibular forte",
  palavras:"desafio energia de ligação lei de hess calorimetria aquecer água fuvest unicamp ita",
  cartoes:[
  {tipo:"texto", html:"<p>Questões que juntam várias ideias. Escreva cada etapa: <b>dados → o que pede → equação → contas com unidade → resposta em frase</b>.</p>"},
  {tipo:"escreva", fonte:"No estilo da Fuvest", enunciado:"Para a reação H<sub>2</sub>(g) + Cl<sub>2</sub>(g) → 2 HCl(g), use as energias de ligação (kJ/mol): H–H = 436; Cl–Cl = 243; H–Cl = 432. a) Calcule a energia para quebrar as ligações dos reagentes e a energia liberada ao formar as ligações dos produtos. b) Calcule o ΔH e classifique a reação. c) Explique por que quebrar ligação absorve energia e formar ligação libera.",
   resolucao:"<p><b>a)</b> Quebra: 436 + 243 = <b>+679 kJ</b> (absorvidos). Formação: 2 × 432 = 864 kJ <b>liberados</b> (−864 kJ).</p><p><b>b)</b> ΔH = 679 − 864 = <b>−185 kJ</b>: exotérmica.</p><p><b>c)</b> Para separar átomos ligados é preciso vencer a atração entre eles: gasta energia. Quando os átomos se unem, ficam mais estáveis e essa energia sai.</p>"},
  {tipo:"escreva", fonte:"No estilo da Unicamp", enunciado:"Use a Lei de Hess para calcular o ΔH de C<sub>2</sub>H<sub>4</sub> + H<sub>2</sub> → C<sub>2</sub>H<sub>6</sub>, com os dados (kJ): (1) C<sub>2</sub>H<sub>4</sub> + 3 O<sub>2</sub> → 2 CO<sub>2</sub> + 2 H<sub>2</sub>O, ΔH = −1411; (2) C<sub>2</sub>H<sub>6</sub> + 7/2 O<sub>2</sub> → 2 CO<sub>2</sub> + 3 H<sub>2</sub>O, ΔH = −1560; (3) H<sub>2</sub> + ½ O<sub>2</sub> → H<sub>2</sub>O, ΔH = −286. Mostre como arrumou cada equação.",
   resolucao:"<p>(1) fica como está: C₂H₄ é reagente → −1411.</p><p>(3) fica como está: H₂ é reagente → −286.</p><p>(2) é invertida, porque C₂H₆ precisa ser produto → 2 CO₂ + 3 H₂O → C₂H₆ + 7/2 O₂, ΔH = +1560.</p><p>Somando, cancelam 2 CO₂, 3 H₂O e 7/2 O₂. Sobra C₂H₄ + H₂ → C₂H₆.</p><p>ΔH = −1411 − 286 + 1560 = <b>−137 kJ</b>.</p>"},
  {tipo:"escreva", fonte:"No estilo do ITA", enunciado:"A combustão do etanol tem ΔH = −1368 kJ/mol (M = 46 g/mol). Queimam-se 23 g de etanol e todo o calor é usado para aquecer água de 20 °C a 70 °C. Calcule a massa de água aquecida. Dados: Q = m · c · ΔT, com c(água) = 4,18 J/(g·°C).",
   resolucao:"<p>n = 23 ÷ 46 = 0,5 mol. Calor liberado = 0,5 × 1368 = 684 kJ = 684 000 J.</p><p>ΔT = 70 − 20 = 50 °C.</p><p>m = Q ÷ (c · ΔT) = 684 000 ÷ (4,18 × 50) = 684 000 ÷ 209 ≈ 3273 g ≈ <b>3,3 kg de água</b>.</p>"}
 ]}
 ]
});
