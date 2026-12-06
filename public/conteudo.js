// conteudo.js — TUDO que aparece na apresentação fica aqui.
// Edite os textos à vontade; não precisa mexer em mais nada.

export const TITULO = "Retrô CDB Vol. 2";

// Lista de referência: vira as opções das votações com opcoes: "turma".
// Qualquer pessoa pode entrar na festa e votar, mesmo fora dessa lista.
export const NOMES = ["KC", "Trindas", "PP", "Pinto", "Pedo", "Dani", "Milas", "Dante", "Amanda", "Big"];

// Cada estágio aparece na lista lateral da TV.
// texto: frase opcional embaixo do nome do estágio, na abertura.
// atividades: o que o pessoal responde pelo celular, na ordem.
//   tipo "relacionar": cada pessoa liga cada item a um nome; a TV revela item por item
//   tipo "votacao":    pergunta + opcoes ("turma" ou uma lista própria)
//   tipo "quem-disse": frase + opcoes + resposta (só aparece quando você revela)
export const ESTAGIOS = [
  {
    id: "dermato-pq",
    nome: "Dermato / PQ",
    periodo: "jan – fev",
    atividades: [
      {
        tipo: "relacionar",
        id: "pq-personalidade",
        titulo: "Qual transtorno de personalidade é a cara de cada um?",
        // Aqui o Zazaco (Isaque) entra no lugar da Amanda
        opcoes: ["KC", "Trindas", "PP", "Pinto", "Pedo", "Dani", "Milas", "Dante", "Zazaco", "Big"],
        itens: [
          { nome: "Paranoide", grupo: "Cluster A" },
          { nome: "Esquizoide", grupo: "Cluster A" },
          { nome: "Esquizotípico", grupo: "Cluster A" },
          { nome: "Antissocial", grupo: "Cluster B" },
          { nome: "Borderline", grupo: "Cluster B" },
          { nome: "Histriônico", grupo: "Cluster B" },
          { nome: "Narcisista", grupo: "Cluster B" },
          { nome: "Evitativo", grupo: "Cluster C" },
          { nome: "Dependente", grupo: "Cluster C" },
          { nome: "Obsessivo-compulsivo", grupo: "Cluster C" },
        ],
      },
    ],
  },
  // Os estágios abaixo ainda estão com conteúdo de exemplo.
  {
    id: "aps",
    nome: "APS",
    periodo: "mar – abr",
    atividades: [
      {
        // tipo "multipla": cada um marca quantas quiser; a TV revela uma por uma.
        // corretas: números das opções certas, contando a partir de 1.
        tipo: "multipla",
        id: "aps-ana",
        titulo: "Quais dessas condutas/falas foram feitas pela Ana Careca?",
        opcoes: [
          "Alho vaginal",
          "Um interno é melhor que um psicólogo para falar de sexo",
          "Clozapina para dispneia",
          "Sexo não reprodutivo deveria ser limitado",
          "Risco cardiovascular é coisa de especialista",
          "Subir e descer escada é um exame adequado para ver gonalgia",
          "Tudo bem uma preceptora beijar um interno",
          "TODAS",
        ],
        todas: 8,          // opção que marca tudo (desmarca as outras no celular)
        corretas: [1, 2, 5, 6],
      },
    ],
  },
  {
    id: "mi-especialidades",
    nome: "MI e Especialidades",
    periodo: "mai – jun",
    // tipo "dilema": duas escolhas (a e b); a TV mostra quanto cada lado levou e quem escolheu o quê.
    atividades: [
      { tipo: "dilema", id: "mi-1", pergunta: "Você prefere ter clamídia ou gonorreia?",
        a: "Clamídia", b: "Gonorreia" },
      { tipo: "dilema", id: "mi-2", pergunta: "Você prefere ser um mendigo imunossuprimido ou Hitler com HIV?",
        a: "Mendigo imunossuprimido", b: "Hitler com HIV" },
      { tipo: "dilema", id: "mi-3",
        pergunta: "Você aceitaria ter 1 bilhão de reais, mas com uma miíase recorrente e praticamente incurável? Todo mês nasce uma larva num lugar aleatório do seu corpo e ela precisa ser tirada na mão.",
        a: "Aceito o bilhão", b: "Não aceito" },
      // tipo "numero": cada um digita um número; a TV mostra o ranking (valor: quanto vale cada unidade, em R$)
      { tipo: "numero", id: "mi-4", pergunta: "Quantas vezes você aceitaria receber 10.000 reais por cada IST que pegar e curar?",
        unidade: "vezes", valor: 10000, maximo: 999 },
      { tipo: "dilema", id: "mi-5", pergunta: "Você prefere perder os dois olhos por tuberculose ou a genitália por gangrena de Fournier?",
        a: "Os olhos, por tuberculose", b: "A genitália, por Fournier" },
      { tipo: "dilema", id: "mi-6", pergunta: "Você prefere receber um transplante fecal com o Bolsonaro de doador ou um órgão do Faustão?",
        a: "Transplante fecal do Bolsonaro", b: "Órgão do Faustão" },
    ],
  },
  {
    id: "clinica",
    nome: "Clínica médica",
    periodo: "jul – ago",
    // tipo "destino": a TV mostra a história e cada um DIGITA o nome de quem merece aquele fim
    // (vale qualquer pessoa, não só os NOMES). Na revelação, nomes iguais são somados.
    atividades: [
      { tipo: "destino", id: "clinica-1", titulo: "O pesquisador",
        historia: "Ele nunca confiou em médico, mas confiava em qualquer coisa que chegasse num grupo de WhatsApp com três emojis de alerta. Foi assim que descobriu que estatina causava demência e parou a dele no mesmo dia, sem avisar ninguém. Quando o colesterol bateu 310, explicou ao cardiologista, com toda a paciência, que LDL alto era uma invenção da indústria. Morreu de infarto aos 44 anos, ao vivo, no meio de uma live sobre os perigos da medicina tradicional. Foi o maior pico de audiência do canal." },
      { tipo: "destino", id: "clinica-2", titulo: "O econômico",
        historia: "Pra ele, todo gasto era desperdício, e remédio não era exceção. Começou partindo a losartana ao meio pra caixa durar o dobro. Depois passou a tomar um quarto. Depois, só nos dias em que \"sentia a pressão alta\", o que, segundo ele, quase nunca acontecia. Morreu de AVC na volta da farmácia, com a caixa nova ainda fechada e o cupom de desconto no bolso." },
      { tipo: "destino", id: "clinica-3", titulo: "O maromba",
        historia: "Vivia pro shape e dizia que exame de sangue era coisa de quem não treina. A rotina era whey, creatina, chá termogênico, quatro latas de energético por dia e treino de perna em jejum. Quando a urina ficou cor de Coca-Cola, ele comemorou: era o corpo eliminando toxinas. Era rabdomiólise. Os rins não voltaram e ele entrou em diálise, três vezes por semana, no horário do treino. Faltou a uma sessão pra não perder o treino de perna e morreu de hipercalemia no leg press, na terceira série." },
      { tipo: "destino", id: "clinica-4", titulo: "O \"já melhorei\"",
        historia: "Nunca terminou nada que começou: série, curso de inglês, faculdade de direito. Depois de seis meses tossindo, aceitou fazer o exame e saiu com o diagnóstico de tuberculose. No segundo mês de tratamento já se sentia ótimo e parou o remédio, porque ninguém precisa de seis meses de antibiótico. A tuberculose voltou multirresistente. Abandonou o segundo tratamento também e morreu na noite de réveillon, num quarto de isolamento, acenando pra família pelo vidro." },
      { tipo: "destino", id: "clinica-5", titulo: "O \"só cerveja não conta\"",
        historia: "Ele era a alma de qualquer festa e o último a ir embora de todas. Quando recebeu o diagnóstico de cirrose, fez a promessa solene de parar de beber. Parou com o destilado. A cerveja ficou, porque cerveja é basicamente água com cevada. Morreu de hemorragia por varizes de esôfago no open bar da própria formatura, bem na hora da valsa." },
      { tipo: "destino", id: "clinica-6", titulo: "O hipocondríaco",
        historia: "Tinha um app pra cada sinal vital e fazia check-up a cada três meses. Numa dessas, exigiu uma tomografia de corpo inteiro \"só pra garantir\", e apareceu um nódulo pulmonar de 3 milímetros. Nenhum médico indicou biópsia, então ele procurou até achar um cirurgião que topasse. Saiu do procedimento com pneumotórax e um dreno no peito. No terceiro dia, leu que dreno dá infecção e tirou o dele sozinho no banheiro. Morreu de pneumotórax hipertensivo antes de a enfermagem chegar. O laudo da biópsia saiu na semana seguinte: benigno." },
      { tipo: "destino", id: "clinica-7", titulo: "O distraído",
        historia: "Esquecia a chave, o aniversário dos amigos e, principalmente, se já tinha tomado o remédio. Numa manhã, não lembrava se tinha aplicado a insulina. Na dúvida, aplicou de novo, tomou um café preto sem comer nada e saiu de carro pra resolver umas coisas. A hipoglicemia veio no meio da avenida, e o carro bateu na única árvore do quarteirão. Morreu na hora. No banco do passageiro, a caneta de insulina ainda marcava a dose dobrada." },
      { tipo: "destino", id: "clinica-8", titulo: "O autossuficiente",
        historia: "Nunca pediu ajuda a ninguém e nunca leu uma orientação de alta até o fim. Anticoagulado com varfarina, resolveu carregar sozinho a própria mudança e acordou no dia seguinte com dor nas costas. Tomou ibuprofeno de oito em oito horas por uma semana, porque era só um anti-inflamatório. Chegou ao pronto-socorro com um hematoma retroperitoneal e um INR de 9, e precisou de quatro bolsas de sangue. Na alta, recusou a cadeira de rodas, recusou o elevador e foi descer a escada carregando a própria mala. Tropeçou no terceiro degrau. O Pedro, que estava no patamar, observou em silêncio enquanto ele rolava os dois lances inteiros até embaixo. Com o INR ainda nas alturas, o hematoma subdural fez o resto." },
      { tipo: "destino", id: "clinica-9", titulo: "O natureba",
        historia: "Era contra tudo o que vinha da indústria farmacêutica e a favor de tudo o que vinha num pote de vidro. Trocou os três anti-hipertensivos por chá de hibisco, alho em jejum e banho de lua. Mediu a pressão uma única vez, deu 220 por 130, e concluiu que o aparelho estava energeticamente desregulado. A aorta dissecou no meio da aula de yoga, durante a postura da montanha, e ele morreu na postura do cadáver." },
      { tipo: "destino", id: "clinica-10", titulo: "O workaholic",
        historia: "Há seis anos, a resposta dele pra qualquer coisa era \"depois do plantão eu vejo\". Ardência pra urinar: depois do plantão. Febre e dor lombar: depois do plantão. Calafrios no meio de uma evolução: uma dipirona, e o plantão seguiu. Terminou em urossepse, admitido na UTI do próprio hospital, no meio do próprio plantão, pelo colega (PP) que ele estava cobrindo. Morreu às 6h59, um minuto antes de o plantão acabar." },
    ],
  },
  {
    id: "go",
    nome: "GO",
    periodo: "set – out",
    atividades: [
      // tipo "cha": cada um digita um nome; a revelação é estilo chá revelação
      { tipo: "cha", id: "go-cha-1", pergunta: "Quem vai ter o primeiro filho?" },
      { tipo: "cha", id: "go-cha-2", pergunta: "Quem vai casar primeiro?" },
      { tipo: "cha", id: "go-cha-3", pergunta: "Quem vai ter um filho sem planejar?" },
      { tipo: "cha", id: "go-cha-4", pergunta: "Quem vai ser o primeiro a se divorciar?" },
      // tipo "mural": cada um manda quantos nomes quiser; a TV revela um por um, sem dizer quem mandou
      { tipo: "mural", id: "go-nomes", pergunta: "Os piores nomes pra dar pro seu filho",
        instrucao: "Escreva quantos nomes quiser. Ninguém vai saber quem mandou." },
    ],
  },
  {
    id: "pediatria",
    nome: "Pediatria",
    periodo: "out – nov",
    // tipo "foto": foto de criança de alguém da turma; cada um digita quem acha que é.
    // A TV mostra os palpites mais votados, sem revelar a resposta.
    atividades: [
      { tipo: "foto", id: "pedi-foto-01", foto: "fotos/foto-01.jpg" },
      { tipo: "foto", id: "pedi-foto-02", foto: "fotos/foto-02.jpg" },
      { tipo: "foto", id: "pedi-foto-03", foto: "fotos/foto-03.jpg" },
      { tipo: "foto", id: "pedi-foto-04", foto: "fotos/foto-04.jpg" },
      { tipo: "foto", id: "pedi-foto-05", foto: "fotos/foto-05.jpg" },
      { tipo: "foto", id: "pedi-foto-06", foto: "fotos/foto-06.jpg" },
      { tipo: "foto", id: "pedi-foto-07", foto: "fotos/foto-07.jpg" },
      { tipo: "foto", id: "pedi-foto-08", foto: "fotos/foto-08.jpg" },
      { tipo: "foto", id: "pedi-foto-09", foto: "fotos/foto-09.jpg" },
      { tipo: "foto", id: "pedi-foto-10", foto: "fotos/foto-10.jpg" },
      { tipo: "foto", id: "pedi-foto-11", foto: "fotos/foto-11.jpg" },
      { tipo: "foto", id: "pedi-foto-12", foto: "fotos/foto-12.jpg" },
      { tipo: "foto", id: "pedi-foto-13", foto: "fotos/foto-13.jpg" },
    ],
  },
  {
    id: "cirurgia",
    nome: "Cirurgia",
    periodo: "nov – dez",
    // Pergunta de chefe, em três telas:
    // 1. cada um escreve a pior pergunta que um chefe faria;
    // 2. as perguntas são sorteadas e cada um responde a de outra pessoa;
    // 3. a TV revela, uma por uma, quem perguntou e quem respondeu.
    atividades: [
      { tipo: "chefe-pergunta", id: "cir-perguntas", titulo: "Pergunta de chefe",
        contexto: "No centro cirúrgico, o chefe pergunta e o interno, de mão lavada e sem ter pra onde fugir, responde. Hoje vocês são o chefe.",
        instrucao: "Escreva a pergunta mais terrível que um chefe faria. Ela vai ser sorteada pra outra pessoa responder." },
      { tipo: "chefe-resposta", id: "cir-respostas", de: "cir-perguntas", titulo: "Agora você é o interno",
        contexto: "Cada um recebeu, no celular, a pergunta de outra pessoa. Ninguém sabe de quem veio. Responda como se o chefe estivesse olhando." },
      { tipo: "chefe-revelacao", id: "cir-revelacao", perguntas: "cir-perguntas", respostas: "cir-respostas",
        titulo: "Quem perguntou, quem respondeu" },
    ],
  },
  {
    id: "quem-sou",
    nome: "Quem eu sou?",
    periodo: "bônus",
    // 1. cada um escreve um personagem (famoso, ficção ou alguém que a turma conhece);
    // 2. os personagens são sorteados: ninguém recebe o próprio. Cada celular mostra quem é cada um,
    //    menos o próprio. Na vez de alguém, a pessoa faz perguntas de sim ou não até adivinhar.
    atividades: [
      { tipo: "eusou-escrever", id: "eusou-personagens", titulo: "Quem eu sou?",
        contexto: "Cada um escreve um personagem no celular. Pode ser famoso, de série, de desenho ou alguém que a turma conhece. Ele vai ser sorteado pra outra pessoa." },
      { tipo: "eusou-jogo", id: "eusou-jogo", de: "eusou-personagens", titulo: "Quem eu sou?",
        contexto: "Ninguém precisa segurar papel na testa: o celular de cada um mostra quem é todo mundo, menos você. Na sua vez, faça perguntas de sim ou não até descobrir." },
    ],
  },
];

// Última tela.
export const FIM = {
  titulo: "Até 2027",
  texto: "Obrigado por esse ano.",
};
