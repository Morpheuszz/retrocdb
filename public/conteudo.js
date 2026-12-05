// conteudo.js — TUDO que aparece na apresentação fica aqui.
// Edite os textos à vontade; não precisa mexer em mais nada.

export const TURMA = "Turma do internato 2026";

// Nomes que aparecem como opção nas votações com opcoes: "turma"
export const NOMES = ["Ana", "Bruno", "Carla", "Davi", "Elisa", "Felipe"]; // EDITAR

// Cada estágio vira uma "internação" na lista lateral da TV.
// evolucao: linhas da evolução que aparecem na abertura do estágio.
// atividades: o que o pessoal responde pelo celular, na ordem.
//   tipo "votacao":   pergunta + opcoes ("turma" ou uma lista própria)
//   tipo "quem-disse": frase + opcoes + resposta (só aparece quando você revela)
export const ESTAGIOS = [
  {
    id: "dermato-pq",
    nome: "Dermato / PQ",
    periodo: "jan – fev",
    evolucao: [
      "D1: grupo corado, hidratado, otimista.",
      "D10: refere ter visto mais lesão elementar do que gente.",
      "D30: sem queixas novas. Segue em observação.",
    ],
    atividades: [
      { tipo: "votacao", id: "dermato-1", pergunta: "Quem mais confundiu pápula com nódulo?", opcoes: "turma" },
    ],
  },
  {
    id: "aps",
    nome: "APS",
    periodo: "mar – abr",
    evolucao: [
      "D1: animados com a ideia de longitudinalidade.",
      "D20: conhecem o território melhor que o Google Maps.",
      "D40: alta da UBS com genograma completo.",
    ],
    atividades: [
      { tipo: "votacao", id: "aps-1", pergunta: "Quem mais se perdeu indo pra visita domiciliar?", opcoes: "turma" },
    ],
  },
  {
    id: "mi-especialidades",
    nome: "MI e Especialidades",
    periodo: "mai – jun",
    evolucao: [
      "D1: grupo em bom estado geral.",
      "D15: refere cansaço, nega vontade de viver o ambulatório.",
      "D40: sem condições de alta. Pedido de sorologia ainda pendente.",
    ],
    atividades: [
      { tipo: "quem-disse", id: "mi-1", frase: "Isso é infecção até que se prove o contrário.", opcoes: "turma", resposta: "Bruno" },
      { tipo: "votacao", id: "mi-2", pergunta: "Prêmio N95 de ouro: quem ficou mais tempo paramentado?", opcoes: "turma" },
    ],
  },
  {
    id: "clinica",
    nome: "Clínica médica",
    periodo: "jul – ago",
    evolucao: [
      "D1: lista de problemas com 3 itens.",
      "D20: lista de problemas com 27 itens.",
      "D45: alta a pedido.",
    ],
    atividades: [
      { tipo: "votacao", id: "clinica-1", pergunta: "Quem escreveu a evolução mais longa do estágio?", opcoes: "turma" },
    ],
  },
  {
    id: "go",
    nome: "GO",
    periodo: "set – out",
    evolucao: [
      "D1: dilatação de 2 cm, colo grosso.",
      "D15: fase ativa, contrações a cada plantão.",
      "D30: parto da turma sem intercorrências.",
    ],
    atividades: [
      { tipo: "votacao", id: "go-1", pergunta: "Quem dormiu mais no conforto médico?", opcoes: "turma" },
    ],
  },
  {
    id: "pediatria",
    nome: "Pediatria",
    periodo: "out – nov",
    evolucao: [
      "D1: Apgar 8/9.",
      "D20: atingiu o marco de ganhar o paciente com figurinha.",
      "D35: desenvolvimento adequado para a idade.",
    ],
    atividades: [
      { tipo: "votacao", id: "pedi-1", pergunta: "Quem mais apanhou de paciente?", opcoes: "turma" },
    ],
  },
  {
    id: "cirurgia",
    nome: "Cirurgia",
    periodo: "nov – dez",
    evolucao: [
      "D1: em jejum desde as 5h.",
      "D15: ainda em jejum.",
      "D30: pós-operatório tardio, sem complicações graves.",
    ],
    atividades: [
      { tipo: "votacao", id: "cirurgia-1", pergunta: "Quem quase desmaiou no centro cirúrgico?", opcoes: "turma" },
    ],
  },
];

// Última tela: a alta.
export const ALTA = {
  titulo: "Alta hospitalar",
  orientacoes: [
    "Dieta livre, de preferência fora do bandejão.",
    "Repouso relativo até a residência.",
    "Retorno em dezembro de 2027, na formatura.",
  ],
};
