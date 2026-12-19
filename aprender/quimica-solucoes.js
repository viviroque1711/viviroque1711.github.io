/* Módulo: Química · Soluções e concentração (2ª série).
   Tipos de cartão: texto, exemplo, exercicio (resposta numérica), escolha, escreva (dissertativa), prova (link para a prova final).
   Números conferidos por script antes de publicar. */
window.MODULOS = window.MODULOS || [];
window.MODULOS.push({
 id: "quimica-solucoes",
 materia: "Química",
 titulo: "Soluções e concentração",
 resumo: "Do básico de unidades até misturas com reação, no nível das provas do colégio.",
 licoes: [

/* ===================== DIAGNÓSTICO ===================== */
{ id:"diagnostico", degrau:"diag", titulo:"Teste de base: por onde começar",
  palavras:"diagnóstico teste base começar nivelamento",
  cartoes:[
  {tipo:"texto", html:"<p>São 6 perguntas rápidas de conta. Elas mostram se falta alguma base antes de entrar em soluções. <b>Errar aqui não é problema:</b> é assim que a gente descobre por onde você deve começar.</p><p>Use papel e lápis. Pode usar calculadora.</p>"},
  {tipo:"exercicio", diag:"b-unidades", enunciado:"Quanto é 250 mL em litros?", resposta:0.25, unidade:"L", dica:"1 L tem 1000 mL. Para passar de mL para L, divida por 1000.", resolucao:"250 ÷ 1000 = <b>0,25 L</b>."},
  {tipo:"exercicio", diag:"b-unidades", enunciado:"Quanto é 3,5 g em miligramas?", resposta:3500, unidade:"mg", dica:"1 g tem 1000 mg. Para passar de g para mg, multiplique por 1000.", resolucao:"3,5 × 1000 = <b>3500 mg</b>."},
  {tipo:"exercicio", diag:"b-proporcao", enunciado:"Há 8 g de açúcar em 200 mL de suco. Mantendo a mesma receita, quantos gramas haveria em 1 L (1000 mL)?", resposta:40, unidade:"g", dica:"1000 mL é 5 vezes 200 mL. Então a massa também fica 5 vezes maior.", resolucao:"1000 ÷ 200 = 5. Então 8 g × 5 = <b>40 g</b>."},
  {tipo:"exercicio", diag:"b-mol", enunciado:"Qual é a massa molar da água, H<sub>2</sub>O? (H = 1; O = 16)", resposta:18, unidade:"g/mol", dica:"Some as massas de todos os átomos: são 2 H e 1 O.", resolucao:"2 × 1 + 16 = <b>18 g/mol</b>."},
  {tipo:"exercicio", diag:"b-mol", enunciado:"Quantos mol há em 36 g de água? (massa molar = 18 g/mol)", resposta:2, unidade:"mol", dica:"Número de mol = massa ÷ massa molar.", resolucao:"n = 36 ÷ 18 = <b>2 mol</b>."},
  {tipo:"exercicio", diag:"b-proporcao", enunciado:"Calcule 0,5 × 0,4.", resposta:0.2, unidade:"", dica:"Faça 5 × 4 = 20 e conte as casas decimais: são duas.", resolucao:"5 × 4 = 20; com duas casas decimais: <b>0,2</b>."},
  {tipo:"resultado"}
 ]},

/* ===================== DEGRAU 1 · BASE ===================== */
{ id:"b-unidades", degrau:"base", titulo:"Unidades: mL, L, mg e g",
  palavras:"unidades conversão mililitro litro miligrama grama ml l mg g transformar",
  cartoes:[
  {tipo:"texto", html:"<p>Quase todo erro em soluções começa numa unidade trocada. Então vamos acertar isso primeiro.</p><p><b>Volume:</b> 1 L = 1000 mL. Uma garrafa de refrigerante de 2 L tem 2000 mL; uma latinha tem 350 mL, que é 0,35 L.</p><p><b>Massa:</b> 1 g = 1000 mg. Um comprimido de 500 mg tem 0,5 g.</p><p><b>Regra de ouro:</b> de mL para L e de mg para g, <b>divida por 1000</b>. No caminho contrário, <b>multiplique por 1000</b>.</p>"},
  {tipo:"exemplo", enunciado:"Passe 750 mL para litros e 0,2 g para miligramas.", passos:["750 mL → L: divide por 1000 → 750 ÷ 1000 = 0,75 L.","0,2 g → mg: multiplica por 1000 → 0,2 × 1000 = 200 mg.","Confira se faz sentido: 750 mL é menos que 1 L, então o número em litros tem de ser menor que 1. ✓"]},
  {tipo:"exercicio", enunciado:"Quanto é 500 mL em litros?", resposta:0.5, unidade:"L", dica:"Divida por 1000.", resolucao:"500 ÷ 1000 = <b>0,5 L</b>."},
  {tipo:"exercicio", enunciado:"Quanto é 0,25 L em mililitros?", resposta:250, unidade:"mL", dica:"De L para mL, multiplique por 1000.", resolucao:"0,25 × 1000 = <b>250 mL</b>."},
  {tipo:"exercicio", enunciado:"Quanto é 2800 mg em gramas?", resposta:2.8, unidade:"g", dica:"De mg para g, divida por 1000.", resolucao:"2800 ÷ 1000 = <b>2,8 g</b>."},
  {tipo:"exercicio", enunciado:"Um soro tem 1,4 mg de sódio em cada mL. Quantos mg de sódio há em 2 L desse soro?", resposta:2800, unidade:"mg", dica:"Primeiro passe 2 L para mL. Depois multiplique por 1,4.", resolucao:"2 L = 2000 mL. 1,4 × 2000 = <b>2800 mg</b> (que é 2,8 g)."}
 ]},

{ id:"b-proporcao", degrau:"base", titulo:"Proporção e regra de três",
  palavras:"proporção regra de três razão multiplicar dividir decimal",
  cartoes:[
  {tipo:"texto", html:"<p>Concentração é uma <b>proporção</b>: tanto de soluto para tanto de solução. Se a receita é a mesma, dobrar o volume dobra a massa.</p><p>Pense num suco em pó: 1 pacote para 1 L. Para 2 L, você usa 2 pacotes. Para meio litro, meio pacote. A concentração (o \"gosto\") não muda.</p><p><b>Regra de três:</b> monte duas linhas com as mesmas unidades uma embaixo da outra e multiplique cruzado.</p>"},
  {tipo:"exemplo", enunciado:"Há 40 g de açúcar em 1 L de suco. Quantos gramas há em 250 mL desse suco?", passos:["Mesma unidade de volume: 1 L = 1000 mL.","40 g —— 1000 mL<br>x —— 250 mL","Multiplica cruzado: 1000 · x = 40 · 250 → x = 10 000 ÷ 1000 = 10 g.","Faz sentido? 250 mL é 1/4 de litro, e 10 g é 1/4 de 40 g. ✓"]},
  {tipo:"exercicio", enunciado:"Há 30 g de sal em 1 L de solução. Quantos gramas há em 2,5 L?", resposta:75, unidade:"g", dica:"2,5 L é 2,5 vezes 1 L.", resolucao:"30 × 2,5 = <b>75 g</b>."},
  {tipo:"exercicio", enunciado:"Há 5 g de soluto em 250 mL. Quantos gramas haveria em 1 L, com a mesma concentração?", resposta:20, unidade:"g", dica:"1 L = 1000 mL, que é 4 vezes 250 mL.", resolucao:"1000 ÷ 250 = 4 → 5 × 4 = <b>20 g</b>."},
  {tipo:"exercicio", enunciado:"Calcule 0,1 × 0,25.", resposta:0.025, unidade:"", dica:"1 × 25 = 25. Agora conte as casas decimais: 1 + 2 = 3 casas.", resolucao:"25 com três casas decimais: <b>0,025</b>."}
 ]},

{ id:"b-mol", degrau:"base", titulo:"Mol e massa molar",
  palavras:"mol massa molar número de mol quantidade de matéria n=m/M avogadro",
  cartoes:[
  {tipo:"texto", html:"<p><b>Mol é um pacote de partículas</b>, como a dúzia é um pacote de 12. Só que o mol tem 6,0 × 10<sup>23</sup> partículas, porque átomos são minúsculos.</p><p><b>Massa molar (M)</b> é quanto pesa 1 mol daquela substância, em g/mol. Você calcula somando as massas dos átomos da fórmula.</p><p>Exemplo: NaCl → Na (23) + Cl (35,5) = <b>58,5 g/mol</b>.</p><p><b>Fórmula que você vai usar o tempo todo:</b> n = m ÷ M (número de mol = massa ÷ massa molar).</p>"},
  {tipo:"exemplo", enunciado:"Quantos mol há em 4,9 g de H<sub>2</sub>SO<sub>4</sub>? (H = 1; S = 32; O = 16)", passos:["Massa molar: 2 × 1 + 32 + 4 × 16 = 2 + 32 + 64 = 98 g/mol.","n = m ÷ M = 4,9 ÷ 98 = 0,05 mol."]},
  {tipo:"exercicio", enunciado:"Qual é a massa molar do NaOH? (Na = 23; O = 16; H = 1)", resposta:40, unidade:"g/mol", dica:"Some: 23 + 16 + 1.", resolucao:"23 + 16 + 1 = <b>40 g/mol</b>."},
  {tipo:"exercicio", enunciado:"Quantos mol há em 20 g de NaOH? (M = 40 g/mol)", resposta:0.5, unidade:"mol", dica:"n = m ÷ M.", resolucao:"20 ÷ 40 = <b>0,5 mol</b>."},
  {tipo:"exercicio", enunciado:"Qual é a massa de 2 mol de HCl? (H = 1; Cl = 35,5)", resposta:73, unidade:"g", dica:"Massa molar do HCl = 1 + 35,5. Depois, massa = n × M.", resolucao:"M = 36,5 g/mol. m = 2 × 36,5 = <b>73 g</b>."}
 ]},

/* ===================== DEGRAU 2 · COLÉGIO ===================== */
{ id:"c-solucao", degrau:"colegio", titulo:"O que é uma solução",
  palavras:"solução soluto solvente mistura homogênea dissolver",
  video:{id:"KtiEiMBpso8", titulo:"Introdução ao estudo das soluções · Prof. Paulo Valim", dur:"20 min"},
  cartoes:[
  {tipo:"texto", html:"<p><b>Solução</b> é uma mistura homogênea: você não consegue ver as partes separadas.</p><ul><li><b>Soluto:</b> o que é dissolvido (o sal, o açúcar, o pó do suco).</li><li><b>Solvente:</b> o que dissolve, normalmente em maior quantidade (quase sempre a água).</li><li><b>Solução:</b> soluto + solvente juntos.</li></ul><p><b>Atenção, que cai em prova:</b> nas fórmulas de concentração, o V é o <b>volume da solução</b>, não só o da água.</p>"},
  {tipo:"escolha", enunciado:"No soro caseiro (água, sal e açúcar), qual é o solvente?", opcoes:["O sal","O açúcar","A água","O soro"], certa:2, resolucao:"A <b>água</b> é o solvente: ela dissolve o sal e o açúcar, que são os solutos. O soro é a solução."},
  {tipo:"escolha", enunciado:"Dissolvo 10 g de sal em água até completar 200 mL. Qual volume entra na fórmula de concentração?", opcoes:["O volume só da água que eu coloquei","200 mL, o volume da solução","10 mL","Não precisa de volume"], certa:1, resolucao:"Sempre o <b>volume da solução</b>: 200 mL."}
 ]},

{ id:"c-comum", degrau:"colegio", titulo:"Concentração comum (g/L)",
  palavras:"concentração comum g/L c=m/v massa por volume soro caseiro",
  video:{id:"yliBypW94j8", titulo:"Concentração das soluções · Prof. Paulo Valim", dur:"25 min"},
  cartoes:[
  {tipo:"texto", html:"<p><b>Concentração comum (C)</b> diz quantos gramas de soluto há em cada litro de solução.</p><p class='form'>C = m ÷ V &nbsp;&nbsp; (m em g, V em L, C em g/L)</p><p>Se um rótulo diz 40 g/L, existem 40 g de soluto em cada 1 L.</p><p><b>Não confunda com densidade</b> (d = massa da <i>solução</i> ÷ volume). Na concentração, a massa é só a do <i>soluto</i>.</p>"},
  {tipo:"exemplo", enunciado:"Dissolvem-se 20 g de açúcar em água até completar 500 mL. Qual é a concentração comum?", passos:["Dados: m = 20 g; V = 500 mL = 0,5 L.","Fórmula: C = m ÷ V.","Conta: C = 20 ÷ 0,5 = 40.","Resposta: a concentração é 40 g/L."]},
  {tipo:"exercicio", enunciado:"Qual é a concentração de uma solução com 12 g de soluto em 250 mL de solução?", resposta:48, unidade:"g/L", dica:"Passe 250 mL para litros antes de dividir.", resolucao:"V = 0,25 L. C = 12 ÷ 0,25 = <b>48 g/L</b>."},
  {tipo:"exercicio", enunciado:"Quantos gramas de soluto há em 2,5 L de uma solução de 12 g/L?", resposta:30, unidade:"g", dica:"Isole a massa: m = C × V.", resolucao:"m = 12 × 2,5 = <b>30 g</b>."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2024 (questão 97, caderno azul)", enunciado:"O soro caseiro combate a desidratação repondo água e sais. Uma receita para 2 L de soro usa duas colheres pequenas de sal de cozinha (NaCl). O soro deve ter 1,4 mg de sódio (Na) em cada mL. Calcule, mostrando o raciocínio, a massa de NaCl, em gramas, que deve haver em cada colher. Dados: Na = 23; Cl = 35,5.",
   resolucao:"<ol><li><b>Sódio no soro todo:</b> 2 L = 2000 mL. 1,4 mg/mL × 2000 mL = 2800 mg = 2,8 g de Na.</li><li><b>Quanto do NaCl é sódio:</b> M(NaCl) = 23 + 35,5 = 58,5 g/mol. Em 58,5 g de NaCl há 23 g de Na.</li><li><b>Regra de três:</b> 58,5 g NaCl —— 23 g Na; x —— 2,8 g Na → x = 2,8 × 58,5 ÷ 23 ≈ 7,1 g de NaCl.</li><li><b>Por colher:</b> 7,1 ÷ 2 ≈ <b>3,6 g de NaCl em cada colher</b>.</li></ol>"}
 ]},

{ id:"c-molar", degrau:"colegio", titulo:"Concentração molar (mol/L)",
  palavras:"concentração molar molaridade mol/L quantidade de matéria M=n/V",
  cartoes:[
  {tipo:"texto", html:"<p><b>Concentração molar</b> (ou molaridade) diz quantos <b>mol</b> de soluto há em cada litro de solução.</p><p class='form'>[ ] = n ÷ V &nbsp;&nbsp; (n em mol, V em L)</p><p>Como n = m ÷ M, dá para juntar tudo: [ ] = m ÷ (M × V).</p><p><b>Ponte entre as duas concentrações:</b> C (g/L) = [ ] (mol/L) × M (g/mol).</p>"},
  {tipo:"exemplo", enunciado:"Dissolvem-se 4,9 g de H<sub>2</sub>SO<sub>4</sub> (M = 98 g/mol) em água até 0,5 L. Qual é a concentração molar?", passos:["n = m ÷ M = 4,9 ÷ 98 = 0,05 mol.","[ ] = n ÷ V = 0,05 ÷ 0,5 = 0,1 mol/L.","Bônus: em g/L, C = 0,1 × 98 = 9,8 g/L."]},
  {tipo:"exercicio", enunciado:"Há 0,5 mol de soluto em 250 mL de solução. Qual é a concentração molar?", resposta:2, unidade:"mol/L", dica:"250 mL = 0,25 L.", resolucao:"0,5 ÷ 0,25 = <b>2 mol/L</b>."},
  {tipo:"exercicio", enunciado:"O soro fisiológico tem 0,9 g de NaCl em 100 mL. Qual é a concentração em mol/L? (NaCl = 58,5 g/mol). Responda com 3 casas decimais.", resposta:0.154, unidade:"mol/L", tol:0.02, dica:"Primeiro n = 0,9 ÷ 58,5. Depois divida por 0,1 L.", resolucao:"n = 0,9 ÷ 58,5 ≈ 0,0154 mol. [ ] = 0,0154 ÷ 0,1 ≈ <b>0,154 mol/L</b>."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2026 (questão 100, caderno azul)", enunciado:"Numa aula, o professor diz que a concentração em mol/L da água pura a 20 °C é a mesma em 25,0 mL e em 500,0 mL. Considere a densidade da água = 1,0 g/mL e M(H<sub>2</sub>O) = 18 g/mol. a) Calcule a concentração da água pura em mol/L, mostrando as contas para 1 L. b) Explique por que o valor é o mesmo para 25,0 mL e para 500,0 mL.",
   resolucao:"<p><b>a)</b> 1 L = 1000 mL → massa = 1,0 g/mL × 1000 mL = 1000 g. n = 1000 ÷ 18 ≈ 55,6 mol. Então [ ] ≈ <b>56 mol/L</b>.</p><p><b>b)</b> Em 25 mL há 25 g e 25 ÷ 18 ≈ 1,39 mol; 1,39 mol ÷ 0,025 L ≈ 56 mol/L, o mesmo valor. Massa e volume mudam juntos, na mesma proporção, e a divisão dá sempre o mesmo resultado. Por isso concentração é uma <b>propriedade intensiva</b>: não depende da quantidade de amostra.</p>"}
 ]},

{ id:"c-titulo", degrau:"colegio", titulo:"Título, porcentagem e ppm",
  palavras:"título porcentagem em massa % ppm partes por milhão soro fisiológico",
  cartoes:[
  {tipo:"texto", html:"<p><b>Título (τ)</b> é a fração da massa da solução que é soluto: τ = m<sub>soluto</sub> ÷ m<sub>solução</sub>. Em porcentagem: % = τ × 100.</p><p>Soro fisiológico 0,9% quer dizer 0,9 g de NaCl em cada 100 g de solução.</p><p><b>ppm</b> (partes por milhão) serve para quantidades muito pequenas: 1 ppm = 1 mg de soluto em 1 kg de solução. Na água, 1 kg ≈ 1 L, então 1 ppm ≈ 1 mg/L.</p>"},
  {tipo:"exemplo", enunciado:"Uma amostra de 500 g de água contém 2 mg de um poluente. Qual é a concentração em ppm?", passos:["ppm = mg de soluto por kg de solução.","500 g = 0,5 kg.","2 mg ÷ 0,5 kg = 4 mg/kg = 4 ppm."]},
  {tipo:"exercicio", enunciado:"Uma solução tem 15 g de açúcar em 300 g de solução. Qual é a porcentagem em massa de açúcar?", resposta:5, unidade:"%", dica:"τ = 15 ÷ 300; depois multiplique por 100.", resolucao:"15 ÷ 300 = 0,05 → <b>5%</b>."},
  {tipo:"exercicio", enunciado:"Uma água tem 0,9 ppm de flúor. Quantos mg de flúor há em 2 L dessa água? (considere 1 L de água = 1 kg)", resposta:1.8, unidade:"mg", dica:"0,9 ppm = 0,9 mg por kg (≈ por L).", resolucao:"0,9 × 2 = <b>1,8 mg</b>."},
  {tipo:"escreva", fonte:"Adaptada do ENEM 2016, 2ª aplicação (questão 56, caderno azul)", enunciado:"O soro fisiológico é uma solução aquosa de NaCl a 0,9% em massa, com densidade 1,0 g/mL. a) Calcule a massa de NaCl em uma bolsa de 500 mL. b) Calcule a concentração dessa solução em mol/L (NaCl = 58,5 g/mol). Mostre todas as etapas.",
   resolucao:"<p><b>a)</b> Massa da solução: 1,0 g/mL × 500 mL = 500 g. NaCl: 0,9% de 500 g = 0,009 × 500 = <b>4,5 g</b>.</p><p><b>b)</b> n = 4,5 ÷ 58,5 ≈ 0,077 mol. [ ] = 0,077 ÷ 0,5 L ≈ <b>0,154 mol/L</b>.</p>"}
 ]},

{ id:"c-diluicao", degrau:"colegio", titulo:"Diluição",
  palavras:"diluição diluir adicionar água solvente C1V1 M1V1 concentração final",
  video:{id:"d-b3W5ELkzw", titulo:"Diluição e mistura de soluções · Prof. Paulo Valim", dur:"38 min"},
  cartoes:[
  {tipo:"texto", html:"<p><b>Diluir é adicionar solvente.</b> A quantidade de soluto <b>não muda</b>; só o volume aumenta, e a concentração cai.</p><p>Pense num copo de suco forte: colocar água deixa o suco mais fraco, mas o pó que estava ali continua o mesmo.</p><p class='form'>C<sub>1</sub> × V<sub>1</sub> = C<sub>2</sub> × V<sub>2</sub></p><p>Vale para g/L e para mol/L. Os volumes só precisam estar na mesma unidade dos dois lados.</p>"},
  {tipo:"exemplo", enunciado:"20 mL de uma solução 0,5 mol/L são diluídos com água até 100 mL. Qual é a nova concentração?", passos:["Dados: [ ]₁ = 0,5 mol/L; V₁ = 20 mL; V₂ = 100 mL.","0,5 × 20 = [ ]₂ × 100","[ ]₂ = 10 ÷ 100 = 0,1 mol/L.","Confere: o volume ficou 5 vezes maior, e a concentração ficou 5 vezes menor. ✓"]},
  {tipo:"exercicio", enunciado:"50 mL de uma solução 2 mol/L são diluídos até 250 mL. Qual é a concentração final?", resposta:0.4, unidade:"mol/L", dica:"2 × 50 = [ ]₂ × 250.", resolucao:"100 ÷ 250 = <b>0,4 mol/L</b>."},
  {tipo:"exercicio", enunciado:"Tenho 100 mL de solução a 10 g/L e quero que ela fique com 2 g/L. Quantos mL de água devo <b>acrescentar</b>?", resposta:400, unidade:"mL", dica:"Ache primeiro o volume final V₂. A água acrescentada é V₂ − V₁.", resolucao:"10 × 100 = 2 × V₂ → V₂ = 500 mL. Água acrescentada = 500 − 100 = <b>400 mL</b>."},
  {tipo:"escreva", fonte:"No estilo das provas do colégio", enunciado:"O rótulo de um desinfetante concentrado diz: \"dilua 1 parte do produto em 9 partes de água\". O produto concentrado tem 50 g/L de princípio ativo. a) Qual é a concentração depois da diluição recomendada? b) Explique, com suas palavras, por que a massa de princípio ativo não muda na diluição.",
   resolucao:"<p><b>a)</b> 1 parte de produto + 9 partes de água = 10 partes no total. O volume fica 10 vezes maior. C₂ = 50 × 1 ÷ 10 = <b>5 g/L</b>.</p><p><b>b)</b> Diluir é só acrescentar solvente (água). Nenhum princípio ativo entra nem sai: a mesma massa fica espalhada em um volume maior, por isso a concentração diminui.</p>"}
 ]},

{ id:"c-mistura", degrau:"colegio", titulo:"Mistura de soluções do mesmo soluto",
  palavras:"mistura de soluções mesmo soluto somar mol volume final média",
  cartoes:[
  {tipo:"texto", html:"<p>Ao misturar duas soluções <b>do mesmo soluto</b>, sem reação, você <b>soma os mol</b> de soluto e <b>soma os volumes</b>.</p><p class='form'>[ ]<sub>final</sub> = (n<sub>1</sub> + n<sub>2</sub>) ÷ (V<sub>1</sub> + V<sub>2</sub>)</p><p>A concentração final fica sempre <b>entre</b> as duas concentrações iniciais. Se der fora desse intervalo, tem erro na conta.</p>"},
  {tipo:"exemplo", enunciado:"Misturam-se 200 mL de NaCl 1 mol/L com 300 mL de NaCl 2 mol/L. Qual é a concentração final?", passos:["n₁ = 1 × 0,2 = 0,2 mol. n₂ = 2 × 0,3 = 0,6 mol.","n total = 0,8 mol. V total = 0,5 L.","[ ] = 0,8 ÷ 0,5 = 1,6 mol/L.","Confere: 1,6 está entre 1 e 2. ✓"]},
  {tipo:"exercicio", enunciado:"Misturam-se 100 mL de solução 0,5 mol/L com 400 mL de solução 0,25 mol/L do mesmo soluto. Qual é a concentração final?", resposta:0.3, unidade:"mol/L", dica:"n₁ = 0,5 × 0,1 e n₂ = 0,25 × 0,4. Some e divida por 0,5 L.", resolucao:"n = 0,05 + 0,1 = 0,15 mol. [ ] = 0,15 ÷ 0,5 = <b>0,3 mol/L</b>."}
 ]},

{ id:"c-ions", degrau:"colegio", titulo:"Mistura de solutos diferentes: concentração dos íons",
  palavras:"mistura solutos diferentes sem reação íons Na+ K+ Cl- cátion ânion dissociação",
  video:{id:"3UuKCRB0VTQ", titulo:"Mistura de soluções diferentes sem reação · Prof. Gabriel Cabral", dur:"9 min"},
  cartoes:[
  {tipo:"texto", html:"<p>Sais se separam em íons na água. NaCl → Na<sup>+</sup> + Cl<sup>−</sup>. CaCl<sub>2</sub> → Ca<sup>2+</sup> + <b>2</b> Cl<sup>−</sup>.</p><p>Quando você mistura dois sais que não reagem:</p><ol><li>Calcule os mol de <b>cada íon</b> em cada solução (atenção ao índice: CaCl<sub>2</sub> dá 2 Cl<sup>−</sup>).</li><li>Some os mol do íon que aparece nas duas (o íon comum).</li><li>Divida cada um pelo <b>volume total</b>.</li></ol>"},
  {tipo:"exemplo", enunciado:"Misturam-se 200 mL de NaCl 1 mol/L com 300 mL de CaCl<sub>2</sub> 0,5 mol/L. Quais são as concentrações de Na<sup>+</sup>, Ca<sup>2+</sup> e Cl<sup>−</sup>?", passos:["V total = 0,2 + 0,3 = 0,5 L.","NaCl: 1 × 0,2 = 0,2 mol → 0,2 mol de Na⁺ e 0,2 mol de Cl⁻.","CaCl₂: 0,5 × 0,3 = 0,15 mol → 0,15 mol de Ca²⁺ e 2 × 0,15 = 0,3 mol de Cl⁻.","[Na⁺] = 0,2 ÷ 0,5 = 0,4 mol/L.<br>[Ca²⁺] = 0,15 ÷ 0,5 = 0,3 mol/L.<br>[Cl⁻] = (0,2 + 0,3) ÷ 0,5 = 1,0 mol/L."]},
  {tipo:"exercicio", enunciado:"Misturam-se 100 mL de KCl 1 mol/L com 100 mL de KNO<sub>3</sub> 1 mol/L. Qual é a concentração de K<sup>+</sup> na mistura?", resposta:1, unidade:"mol/L", dica:"Os dois sais têm K⁺. Some os mol de K⁺ e divida por 0,2 L.", resolucao:"K⁺: 0,1 + 0,1 = 0,2 mol. [K⁺] = 0,2 ÷ 0,2 = <b>1,0 mol/L</b>."},
  {tipo:"exercicio", enunciado:"Na mesma mistura (100 mL de KCl 1 mol/L + 100 mL de KNO<sub>3</sub> 1 mol/L), qual é a concentração de Cl<sup>−</sup>?", resposta:0.5, unidade:"mol/L", dica:"Só o KCl tem Cl⁻. Mas o volume é o total.", resolucao:"Cl⁻: 0,1 mol. [Cl⁻] = 0,1 ÷ 0,2 = <b>0,5 mol/L</b>."},
  {tipo:"prova", texto:"Caiu na sua prova final: a questão 5 da Frente I de Química é exatamente esse tipo de conta. Tente resolver agora, escrevendo todas as etapas.", alvo:"../exames/provas-finais.html?m=Qu%C3%ADmica"}
 ]},

{ id:"c-reacao", degrau:"colegio", titulo:"Mistura com reação: ácido + base",
  palavras:"mistura com reação neutralização ácido base excesso limitante HCl NaOH sal ácida básica neutra",
  video:{id:"UCE_gYcyQrQ", titulo:"Mistura de soluções diferentes com reação · Prof. Gabriel Cabral", dur:"7 min"},
  cartoes:[
  {tipo:"texto", html:"<p>Quando misturo um ácido com uma base, eles <b>reagem</b>: HCl + NaOH → NaCl + H<sub>2</sub>O.</p><p>Roteiro que sempre funciona:</p><ol><li>Calcule os <b>mol</b> de ácido e de base.</li><li>Use a <b>proporção da equação</b> (aqui é 1 para 1).</li><li>Veja quem <b>sobra</b> (excesso). Sobrou ácido → solução ácida; sobrou base → básica; ninguém sobrou → neutra.</li><li>Concentrações finais = mol que sobraram (ou do sal formado) ÷ <b>volume total</b>.</li></ol>"},
  {tipo:"exemplo", enunciado:"Misturam-se 100 mL de HCl 1 mol/L com 100 mL de NaOH 0,5 mol/L. A solução final é ácida, básica ou neutra? Qual é a concentração do sal?", passos:["n HCl = 1 × 0,1 = 0,1 mol. n NaOH = 0,5 × 0,1 = 0,05 mol.","Proporção 1:1 → 0,05 mol de NaOH reagem com 0,05 mol de HCl.","Sobra 0,1 − 0,05 = 0,05 mol de HCl → solução ácida.","Sal formado: 0,05 mol de NaCl. V total = 0,2 L → [NaCl] = 0,05 ÷ 0,2 = 0,25 mol/L."]},
  {tipo:"escolha", enunciado:"Misturam-se 300 mL de NaOH 0,2 mol/L com 200 mL de HCl 0,3 mol/L. A solução final é:", opcoes:["ácida","básica","neutra"], certa:2, resolucao:"n NaOH = 0,2 × 0,3 = 0,06 mol; n HCl = 0,3 × 0,2 = 0,06 mol. Proporção 1:1 e ninguém sobra: <b>neutra</b>."},
  {tipo:"exercicio", enunciado:"Na mistura acima (300 mL de NaOH 0,2 mol/L + 200 mL de HCl 0,3 mol/L), qual é a concentração de NaCl formado?", resposta:0.12, unidade:"mol/L", dica:"Formam-se 0,06 mol de NaCl. O volume total é 0,5 L.", resolucao:"0,06 ÷ 0,5 = <b>0,12 mol/L</b>."},
  {tipo:"prova", texto:"Caiu na sua prova final: a questão 4 da Frente I de Química é uma mistura de HCl com NaOH. Use o roteiro acima e resolva escrevendo cada etapa.", alvo:"../exames/provas-finais.html?m=Qu%C3%ADmica"}
 ]},

/* ===================== DEGRAU 3 · DESAFIO ===================== */
{ id:"d-desafios", degrau:"desafio", titulo:"Desafios no nível vestibular forte",
  palavras:"desafio fuvest ita vestibular titulação vinagre ácido sulfúrico estequiometria 1:2",
  cartoes:[
  {tipo:"texto", html:"<p>Aqui as questões juntam várias ideias numa só. Não tenha pressa: escreva cada etapa como se fosse explicar para alguém. Use o roteiro: <b>dados → o que pede → equação → contas com unidade → resposta em frase</b>.</p>"},
  {tipo:"escreva", fonte:"No estilo da Fuvest", enunciado:"Misturam-se 100 mL de H<sub>2</sub>SO<sub>4</sub> 0,1 mol/L com 100 mL de NaOH 0,1 mol/L. A reação é H<sub>2</sub>SO<sub>4</sub> + 2 NaOH → Na<sub>2</sub>SO<sub>4</sub> + 2 H<sub>2</sub>O. a) A solução final é ácida, básica ou neutra? Justifique com cálculos. b) Calcule a concentração, em mol/L, do sal formado. c) Calcule as concentrações de Na<sup>+</sup> e de SO<sub>4</sub><sup>2−</sup> na solução final.",
   resolucao:"<p><b>a)</b> n H₂SO₄ = 0,1 × 0,1 = 0,01 mol; n NaOH = 0,1 × 0,1 = 0,01 mol. A proporção é 1 : 2, então 0,01 mol de NaOH reage com só 0,005 mol de H₂SO₄. Sobram 0,005 mol de H₂SO₄: a solução é <b>ácida</b>. (Cuidado: com quantidades iguais em mol, não é neutra, porque a proporção não é 1 : 1.)</p><p><b>b)</b> Forma-se 0,005 mol de Na₂SO₄. V total = 0,2 L → [Na₂SO₄] = 0,005 ÷ 0,2 = <b>0,025 mol/L</b>.</p><p><b>c)</b> Na⁺: todo o sódio veio do NaOH, 0,01 mol → [Na⁺] = 0,01 ÷ 0,2 = <b>0,05 mol/L</b>. SO₄²⁻: todo o sulfato veio do H₂SO₄, 0,01 mol (uma parte está no sal e outra no ácido que sobrou) → [SO₄²⁻] = 0,01 ÷ 0,2 = <b>0,05 mol/L</b>.</p>"},
  {tipo:"escreva", fonte:"No estilo da Unicamp", enunciado:"Para conferir um vinagre, 25 mL dele foram neutralizados por 20 mL de NaOH 1,0 mol/L. A reação é CH<sub>3</sub>COOH + NaOH → CH<sub>3</sub>COONa + H<sub>2</sub>O. A lei exige pelo menos 4 g de ácido acético a cada 100 mL de vinagre. a) Calcule a concentração do ácido acético em mol/L e em g/L (M = 60 g/mol). b) Esse vinagre atende à lei? Justifique.",
   resolucao:"<p><b>a)</b> n NaOH = 1,0 × 0,020 = 0,02 mol. Proporção 1:1 → 0,02 mol de ácido em 25 mL. [ácido] = 0,02 ÷ 0,025 = <b>0,8 mol/L</b>. Em g/L: 0,8 × 60 = <b>48 g/L</b>.</p><p><b>b)</b> 48 g/L = 4,8 g a cada 100 mL. Como 4,8 g é mais que 4 g, <b>atende à lei</b>.</p>"},
  {tipo:"escreva", fonte:"No estilo do ITA", enunciado:"Misturam-se 50 mL de NaCl 2,0 mol/L com 150 mL de NaCl 0,40 mol/L. Em seguida, acrescenta-se água até 500 mL. Calcule a concentração final de NaCl em mol/L e em g/L (NaCl = 58,5 g/mol), explicando cada etapa.",
   resolucao:"<p><b>Mistura:</b> n₁ = 2,0 × 0,05 = 0,10 mol; n₂ = 0,40 × 0,15 = 0,06 mol; total = 0,16 mol.</p><p><b>Diluição:</b> a água não muda os mol; o volume final é 0,5 L. [NaCl] = 0,16 ÷ 0,5 = <b>0,32 mol/L</b>.</p><p><b>Em g/L:</b> 0,32 × 58,5 ≈ <b>18,7 g/L</b>.</p>"}
 ]}
 ]
});
