export const mockFrequenciaAluno = [
  { data: "02/06/2025", oficina: "Desenvolvimento Web", presenca: "Presente", observacao: "" },
  { data: "28/05/2025", oficina: "Inglês Aplicado", presenca: "Presente", observacao: "" },
  { data: "21/05/2025", oficina: "Desenvolvimento Web", presenca: "Falta", observacao: "Justificada" },
];

export const mockHorariosAluno = [
  { dia: "Segunda", horario: "08:00 - 09:30", oficina: "Desenvolvimento Web", sala: "Lab 01" },
  { dia: "Quarta", horario: "10:00 - 11:30", oficina: "Inglês Aplicado", sala: "Sala 04" },
];

export const mockComunicados = [
  { data: "15 Mai", titulo: "Renovação de Matrícula nas Oficinas", tipo: "Importante" },
  { data: "12 Mai", titulo: "Oficina de Robótica - Novas Vagas", tipo: "Novidade" },
  { data: "10 Mai", titulo: "Passeio Cultural - Inscrições Abertas", tipo: "Evento" },
];

export const mockTurmasProfessor = [
  { id: 1, nome: "Informática Kids", oficina: "Tecnologia", horario: "Ter/Qui - 08:00", alunos: 15 },
  { id: 2, nome: "Pintura em Tela", oficina: "Artes", horario: "Seg/Qua - 14:00", alunos: 12 },
];

export const mockChamadaAlunos = [
  { id: 1, nome: "Ana Costa", matricula: "2024001", nascimento: "15/03/2010", status: "presente" },
  { id: 2, nome: "Bruno Lima", matricula: "2024002", nascimento: "22/07/2009", status: "presente" },
  { id: 3, nome: "Carla Souza", matricula: "2024003", nascimento: "10/11/2010", status: "falta" },
];

export const mockPareceres = [
  { aluno: "Ana Costa", data: "01/06/2025", resumo: "Bom desenvolvimento nas atividades em grupo." },
  { aluno: "Bruno Lima", data: "28/05/2025", resumo: "Participação ativa; reforçar leitura." },
];

export const mockAlunosSecretaria = [
  { id: 1, nome: "Mateus Lima", responsavel: "Maria Lima", turma: "Informática Kids", status: "Ativo" },
  { id: 2, nome: "Bianca Rocha", responsavel: "Paulo Rocha", turma: "Pintura em Tela", status: "Ativo" },
];

export const mockTurmasSecretaria = [
  { nome: "Informática Kids", oficina: "Tecnologia", vagas: 20, ocupadas: 18 },
  { nome: "Violão Nível 1", oficina: "Música", vagas: 15, ocupadas: 15 },
];

export const mockProfessoresSecretaria = [
  {
    id: 1,
    nome: "Maria Oliveira",
    email: "maria.oliveira@cadi.org.br",
    telefone: "(11) 98888-1111",
    area: "Tecnologia",
    registro: "PROF-001",
    status: "Ativo",
    turmas: ["Informática Kids"],
  },
  {
    id: 2,
    nome: "João Santos",
    email: "joao.santos@cadi.org.br",
    telefone: "(11) 97777-2222",
    area: "Música",
    registro: "PROF-002",
    status: "Ativo",
    turmas: ["Violão Nível 1"],
  },
  {
    id: 3,
    nome: "Carla Souza",
    email: "carla.souza@cadi.org.br",
    telefone: "(11) 96666-3333",
    area: "Artes",
    registro: "PROF-003",
    status: "Inativo",
    turmas: [],
  },
];

export const mockListaEspera = [
  { posicao: 1, nome: "Fernanda Silva", oficinaDesejada: "Robótica", dataInscricao: "01/06/2025", status: "Aguardando contato" },
  { posicao: 2, nome: "Gustavo Mendes", oficinaDesejada: "Violão Nível 1", dataInscricao: "03/06/2025", status: "Em análise" },
  { posicao: 3, nome: "Helena Costa", oficinaDesejada: "Informática Kids", dataInscricao: "05/06/2025", status: "Documentos pendentes" },
];

export const mockRelatoriosInstitucionais = [
  { id: "RI-2025-05-FREQ", nome: "Frequência Global", periodo: "Mai/2025", tipo: "Frequência", geradoEm: "01/06/2025" },
  { id: "RI-2025-05-OFI", nome: "Cronograma de Oficinas", periodo: "Mai/2025", tipo: "Oficinas", geradoEm: "01/06/2025" },
  { id: "RI-2025-05-VOL", nome: "Participação de Voluntários", periodo: "Mai/2025", tipo: "Voluntários", geradoEm: "01/06/2025" },
];

export const mockRelatoriosFinanceiros = [
  { id: "RF-2025-05-DESP", nome: "Demonstrativo de Despesas", periodo: "Mai/2025", tipo: "Despesas", geradoEm: "02/06/2025" },
  { id: "RF-2025-05-NF", nome: "Histórico de Notas Fiscais", periodo: "Mai/2025", tipo: "Notas", geradoEm: "02/06/2025" },
  { id: "RF-2025-05-DOA", nome: "Resumo de Doações", periodo: "Mai/2025", tipo: "Doações", geradoEm: "02/06/2025" },
];

export const mockOficinasSecretaria = [
  { id: 1, nome: "Tecnologia", descricao: "Informática, web e robótica", status: "Ativa" },
  { id: 2, nome: "Música", descricao: "Violão e iniciação musical", status: "Ativa" },
  { id: 3, nome: "Artes", descricao: "Pintura, desenho e expressão", status: "Ativa" },
  { id: 4, nome: "Esportes", descricao: "Atividades físicas e socialização", status: "Ativa" },
];

export const mockColaboradoresSecretaria = [
  { id: 1, nome: "Mariana Alves", email: "mariana@cadi.org.br", telefone: "(11) 95555-1111", categoria: "Voluntário", status: "Ativo" },
  { id: 2, nome: "Dr. Paulo Nunes", email: "paulo.nunes@cadi.org.br", telefone: "(11) 95555-2222", categoria: "Psicólogo", status: "Ativo" },
  { id: 3, nome: "Rita Souza", email: "rita.souza@cadi.org.br", telefone: "(11) 95555-3333", categoria: "Limpeza", status: "Ativo" },
  { id: 4, nome: "Carlos Lima", email: "carlos.lima@cadi.org.br", telefone: "(11) 95555-4444", categoria: "Administrativo", status: "Em análise" },
];

export const mockDocumentosAluno = [
  { alunoId: 1, tipo: "Atestado", nomeArquivo: "atestado_10-06-2025.pdf", data: "10/06/2025", origem: "Aluno" },
  { alunoId: 2, tipo: "Declaração", nomeArquivo: "declaracao_matricula.pdf", data: "02/06/2025", origem: "Secretaria" },
];

export const mockRepositorioInstitucional = [
  { id: 1, categoria: "Modelos", titulo: "Modelo de Declaração de Matrícula", nomeArquivo: "modelo_declaracao_matricula.docx", data: "01/05/2025" },
  { id: 2, categoria: "Políticas", titulo: "Política de Privacidade", nomeArquivo: "politica_privacidade.pdf", data: "15/04/2025" },
  { id: 3, categoria: "Calendário", titulo: "Calendário de Oficinas 2025", nomeArquivo: "calendario_oficinas_2025.pdf", data: "20/01/2025" },
];

export const mockEmissoesDocumentos = [
  { id: 1, alunoId: 1, aluno: "Mateus Lima", tipo: "Declaração de Matrícula", data: "02/06/2025", status: "Gerado" },
  { id: 2, alunoId: 2, aluno: "Bianca Rocha", tipo: "Declaração de Frequência", data: "05/06/2025", status: "Gerado" },
  { id: 3, alunoId: 1, aluno: "Mateus Lima", tipo: "Certificado", data: "10/06/2025", status: "Gerado" },
];

export const mockUsuariosSecretaria = [
  { id: 1, nome: "Ana Secretaria", email: "ana.secretaria@cadi.org.br", status: "Ativo" },
  { id: 2, nome: "Bruno Secretaria", email: "bruno.secretaria@cadi.org.br", status: "Ativo" },
  { id: 3, nome: "Carla Secretaria", email: "carla.secretaria@cadi.org.br", status: "Em análise" },
];

export const mockContasPagar = [
  { descricao: "Energia", vencimento: "15/06/2025", valor: "R$ 2.400,00", status: "Pendente" },
  { descricao: "Material de escritório", vencimento: "20/06/2025", valor: "R$ 850,00", status: "Pendente" },
];

export const mockContasReceber = [
  { descricao: "Doação - Padrinho A", previsao: "10/06/2025", valor: "R$ 1.500,00", status: "Recebido" },
  { descricao: "Convênio Municipal", previsao: "30/06/2025", valor: "R$ 8.000,00", status: "Pendente" },
];

export const mockDoacoes = [
  { padrinho: "Padrinho A", data: "10/06/2025", valor: "R$ 1.500,00", forma: "Pix", status: "Confirmada" },
  { padrinho: "Padrinho B", data: "05/06/2025", valor: "R$ 800,00", forma: "Boleto", status: "Pendente" },
];

export const mockNotasFiscais = [
  { numero: "NF-1023", data: "03/06/2025", descricao: "Compra de materiais", valor: "R$ 850,00", status: "Emitida" },
  { numero: "NF-1024", data: "11/06/2025", descricao: "Serviço de internet", valor: "R$ 320,00", status: "Emitida" },
];

export const mockFluxoCaixaMensal = [
  { mes: "Jan", entradas: 12000, saidas: 9800 },
  { mes: "Fev", entradas: 13500, saidas: 10200 },
  { mes: "Mar", entradas: 11000, saidas: 8900 },
  { mes: "Abr", entradas: 15000, saidas: 12000 },
  { mes: "Mai", entradas: 14200, saidas: 11300 },
  { mes: "Jun", entradas: 16000, saidas: 12500 },
];

export const mockVoluntarios = [
  { nome: "Mariana Alves", area: "Reforço Escolar", dias: "Ter/Qui", status: "Ativo" },
  { nome: "João Mendes", area: "Esportes", dias: "Sex", status: "Ativo" },
  { nome: "Carla Rocha", area: "Artes", dias: "Seg/Qua", status: "Em análise" },
];

export const mockCronogramaOficinas = [
  { oficina: "Robótica", dia: "Terça", horario: "10:00", sala: "Lab B", turma: "Nível 1" },
  { oficina: "Violão", dia: "Quinta", horario: "14:00", sala: "Sala 02", turma: "Nível 1" },
  { oficina: "Futebol", dia: "Sexta", horario: "09:00", sala: "Quadra", turma: "Social" },
];

export const mockAlertasGestao = [
  { tipo: "Risco", mensagem: "Frequência abaixo de 75% em 2 turmas.", severidade: "alta" },
  { tipo: "Atenção", mensagem: "Pendências documentais acima do normal.", severidade: "media" },
  { tipo: "Info", mensagem: "Novo relatório mensal disponível.", severidade: "baixa" },
];

export const mockPacientesPsicologo = [
  { id: 1, nome: "Paciente A", idade: 10, condicao: "Acompanhamento preventivo" },
  { id: 2, nome: "Paciente B", idade: 12, condicao: "Nenhuma informada" },
];

export const mockAtendimentosHoje = [
  { horario: "09:00", paciente: "Paciente A", tipo: "Avaliação", status: "Agendado" },
  { horario: "10:30", paciente: "Paciente B", tipo: "Acompanhamento", status: "Confirmado" },
  { horario: "14:00", paciente: "Paciente C", tipo: "Retorno", status: "Pendente" },
];

export const mockAnotacoesPsicologo = [
  { paciente: "Paciente A", data: "01/06/2025", resumo: "Sessão focada em rotina e sono." },
  { paciente: "Paciente B", data: "05/06/2025", resumo: "Trabalhado autocontrole e expressão." },
];

export const mockGradeHoraria = [
  { time: "08:00", monday: { label: "Info Kids" }, wednesday: { label: "Inglês" }, thursday: { label: "Info Kids" } },
  { time: "10:00", tuesday: { label: "Robótica" }, friday: { label: "Esportes" } },
];
