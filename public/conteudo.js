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
    id: "aps", nome: "APS", periodo: "mar – abr",
    atividades: [{ tipo: "votacao", id: "aps-1", pergunta: "Quem mais se perdeu indo pra visita domiciliar?", opcoes: "turma" }],
  },
  {
    id: "mi-especialidades", nome: "MI e Especialidades", periodo: "mai – jun",
    atividades: [{ tipo: "votacao", id: "mi-1", pergunta: "Quem ficou mais tempo paramentado?", opcoes: "turma" }],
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
