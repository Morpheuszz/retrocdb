// conteudo.js — TUDO que aparece na apresentação fica aqui.
// Edite os textos à vontade; não precisa mexer em mais nada.

export const TITULO = "Retrospectiva 2026";

// Nomes que aparecem como opção nas votações com opcoes: "turma"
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
        opcoes: "turma",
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
    id: "clinica", nome: "Clínica médica", periodo: "jul – ago",
    atividades: [{ tipo: "votacao", id: "clinica-1", pergunta: "Quem escreveu a evolução mais longa?", opcoes: "turma" }],
  },
  {
    id: "go", nome: "GO", periodo: "set – out",
    atividades: [{ tipo: "votacao", id: "go-1", pergunta: "Quem dormiu mais no conforto?", opcoes: "turma" }],
  },
  {
    id: "pediatria", nome: "Pediatria", periodo: "out – nov",
    atividades: [{ tipo: "votacao", id: "pedi-1", pergunta: "Quem mais apanhou de paciente?", opcoes: "turma" }],
  },
  {
    id: "cirurgia", nome: "Cirurgia", periodo: "nov – dez",
    atividades: [{ tipo: "votacao", id: "cirurgia-1", pergunta: "Quem quase desmaiou no centro cirúrgico?", opcoes: "turma" }],
  },
];

// Última tela.
export const FIM = {
  titulo: "Até 2027",
  texto: "Obrigado por esse ano.",
};
