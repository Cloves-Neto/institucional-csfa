import type { RoboticsBenefit, RoboticsFaqItem, RoboticsStep, RoboticsTrack } from "../types/robotics.types";

export const ROBOTICS_BENEFITS: RoboticsBenefit[] = [
  {
    icon: "lucide:brain-circuit",
    title: "Raciocínio lógico",
    description:
      "Sequências, algoritmos e depuração de erros transformam o pensamento computacional em um hábito natural.",
  },
  {
    icon: "lucide:lightbulb",
    title: "Criatividade aplicada",
    description:
      "Cada desafio tem mais de uma solução: o aluno experimenta, testa hipóteses e cria protótipos reais.",
  },
  {
    icon: "lucide:users",
    title: "Trabalho em equipe",
    description:
      "Engenharia, programação e estratégia divididas em papéis fortalecem comunicação e liderança compartilhada.",
  },
  {
    icon: "lucide:shield-check",
    title: "Resiliência",
    description:
      "Errar faz parte do processo: ajustar o projeto e tentar novamente desenvolve autonomia e confiança.",
  },
];

export const ROBOTICS_STEPS: RoboticsStep[] = [
  {
    icon: "lucide:target",
    title: "Desafio do dia",
    description: "A turma recebe um problema do mundo real para resolver em equipe.",
  },
  {
    icon: "lucide:blocks",
    title: "Montagem",
    description: "Com kits LEGO® Education, os alunos constroem mecanismos e estruturas motorizadas.",
  },
  {
    icon: "lucide:code-2",
    title: "Programação",
    description: "Blocos visuais ou algoritmos dão vida ao robô e exercitam a lógica de programação.",
  },
  {
    icon: "lucide:presentation",
    title: "Testes e apresentação",
    description: "O protótipo é testado, ajustado e apresentado à turma com justificativa das soluções.",
  },
];

export const ROBOTICS_TRACKS: RoboticsTrack[] = [
  {
    label: "Educação Infantil",
    ageRange: "4 a 5 anos",
    description:
      "Primeiros contatos com causas e efeitos, formas, encaixes e comandos simples — sempre por meio de brincadeira dirigida.",
    skills: ["Coordenação motora", "Noções de sequência", "Curiosidade científica"],
    image: "/educacao-infantil/informatica.jpg",
  },
  {
    label: "Ensino Fundamental I",
    ageRange: "6 a 10 anos",
    description:
      "Montagem de robôs com blocos, programação visual e desafios de percurso que unem matemática e ciências.",
    skills: ["Lógica de blocos", "Medidas e grandezas", "Colaboração"],
    image: "/segmentos/informatica.jpg",
  },
  {
    label: "Ensino Fundamental II",
    ageRange: "11 a 14 anos",
    description:
      "Sensores, variáveis e automação: os alunos criam soluções próprias e participam de torneios internos.",
    skills: ["Algoritmos", "Sensores e automação", "Protagonismo"],
    image: "/ensino-fundamental/lab-ciencias.jpg",
  },
  {
    label: "Ensino Médio",
    ageRange: "15 a 17 anos",
    description:
      "Projetos de engenharia, programação estruturada e automação aplicada, conectando robótica a carreiras do futuro.",
    skills: ["Programação", "Engenharia de projeto", "Resolução de problemas"],
    image: "/ensino-medio/laboratorio.jpg",
  },
];

export const ROBOTICS_FAQ: RoboticsFaqItem[] = [
  {
    question: "As aulas de robótica são no contraturno?",
    answer:
      "Sim. As turmas de robótica funcionam no contraturno, em horários organizados por segmento. Ao preencher o formulário, a secretaria confirma a turma e o horário disponível para a idade do aluno.",
  },
  {
    question: "É necessário já saber programar?",
    answer:
      "Não. A trilha começa do zero e evolui conforme a faixa etária. Na Educação Infantil e no Fundamental I o contato é visual e concreto; do Fundamental II em diante os alunos avançam para algoritmos e automação.",
  },
  {
    question: "O material e os kits estão incluídos?",
    answer:
      "Os kits LEGO® Education e os recursos de montagem são utilizados no laboratório durante as aulas. A secretaria informa sobre materiais de uso individual, se houver, no ato da matrícula.",
  },
  {
    question: "Alunos de outras escolas podem participar?",
    answer:
      "As turmas são organizadas pelo colégio e priorizam alunos matriculados. Interessados de outras escolas podem manifestar interesse pelo formulário para verificar disponibilidade de vagas.",
  },
  {
    question: "Existe aula experimental?",
    answer:
      "Sim, a escola agenda aulas experimentais conforme disponibilidade das turmas. Basta solicitar pelo formulário ou pelo WhatsApp informando a idade do aluno.",
  },
];

export const ROBOTICS_GRADE_OPTIONS = [
  "Educação Infantil - Pré I",
  "Educação Infantil - Pré II",
  "Ensino Fundamental I - 1º Ano",
  "Ensino Fundamental I - 2º Ano",
  "Ensino Fundamental I - 3º Ano",
  "Ensino Fundamental I - 4º Ano",
  "Ensino Fundamental I - 5º Ano",
  "Ensino Fundamental II - 6º Ano",
  "Ensino Fundamental II - 7º Ano",
  "Ensino Fundamental II - 8º Ano",
  "Ensino Fundamental II - 9º Ano",
  "Ensino Médio - 1ª Série",
  "Ensino Médio - 2ª Série",
  "Ensino Médio - 3ª Série",
];

export const ROBOTICS_SHIFT_OPTIONS = [
  "Manhã",
  "Tarde",
  "Indiferente",
];

export const ROBOTICS_WHATSAPP_NUMBER = "5511986187723";

export const ROBOTICS_WHATSAPP_URL = `https://wa.me/${ROBOTICS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Olá! Gostaria de saber mais sobre as aulas de robótica do Colégio São Francisco de Assis."
)}`;
