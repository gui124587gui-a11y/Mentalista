import "server-only";
import type { CaseSecret } from "@/lib/types";

export const caseSecrets: Record<number, CaseSecret> = {
  1: {
    culpritId: "dario", methodId: "tea-piano", motiveId: "contract",
    explanation: "Dário convocou Augusto usando papel da produção, misturou um sedativo ao chá já entregue e o golpeou com o metrônomo quando ele perdeu coordenação. Simulou uma chamada na doca deixando o telefone conectado, fechou a porta com o cachecol — origem da fibra — e levou a partitura para sugerir disputa autoral.",
    trueTimeline: [{ time: "19:40", event: "Dário entra com a minuta e droga o chá", source: "Reconstrução" }, { time: "19:47", event: "Augusto é golpeado", source: "Perícia" }, { time: "19:49", event: "Dário sai e fecha a porta com o cachecol", source: "Fibra" }],
    hints: ["Nem todo relógio desta investigação merece confiança.", "Compare a chamada da doca com a possibilidade de presença física de quem ligou.", "O contrato, a fibra vinho e o bilhete vieram da mesma esfera profissional."],
    keyConnections: ["A ligação prova apenas que um telefone estava conectado.", "A fibra vinho coincide com o cachecol do produtor.", "O contrato eliminava a comissão de Dário."],
  },
  2: {
    culpritId: "heitor", methodId: "transfer", motiveId: "fraud",
    explanation: "Heitor saiu discretamente do jantar, afogou Marina no tanque experimental, transferiu o corpo pela linha hidráulica e usou cartões para fabricar sua saída. A pegada institucional, a edição da câmera e a denúncia convergem nele.",
    trueTimeline: [{ time: "21:25", event: "Heitor deixa o jantar", source: "Garçom" }, { time: "21:38", event: "Confronto no tanque experimental", source: "Salinidade" }, { time: "21:46", event: "Corpo transferido", source: "Bomba" }, { time: "22:06", event: "Heitor sai pela doca", source: "Cartão mestre" }],
    hints: ["A água também tem uma assinatura.", "O cartão registra um objeto, não necessariamente seu dono.", "Procure quem podia editar câmeras e perderia tudo com a denúncia."], keyConnections: ["A salinidade exclui o tanque final.", "A bomba foi operada localmente.", "A credencial mestre e o motivo pertencem à direção."],
  },
  3: {
    culpritId: "mila", methodId: "panel", motiveId: "liability",
    explanation: "Mila abriu o painel pelo quarto 807 antes da cerimônia, esperou no vão técnico e atingiu Caio com o microfone do protótipo. Saiu pelo mesmo caminho. Sua apresentação começou oito minutos atrasada, e o laudo a exporia criminalmente.",
    trueTimeline: [{ time: "21:53", event: "Mila prepara acesso pela 807", source: "Gesso" }, { time: "21:58", event: "Caio entra na 808", source: "Fechadura" }, { time: "22:02", event: "Ataque pelo painel", source: "Luva e microfone" }, { time: "22:08", event: "Mila inicia fala no salão", source: "Programa" }],
    hints: ["Uma porta fechada não significa um quarto selado.", "Observe o atraso entre o roteiro da cerimônia e o início real da fala.", "Gesso, luva e responsabilidade técnica formam um caminho completo."], keyConnections: ["A porta jamais reabriu.", "O painel liga as suítes.", "O laudo ameaçava a engenheira responsável."],
  },
  4: {
    culpritId: "aline", methodId: "magnet-blackout", motiveId: "authentication",
    explanation: "Aline manteve o sensor enganado pelo broche magnético, saiu do enquadramento durante o aplauso gravado, confrontou Olívia e provocou a queda no apagão que ela mesma acionou. Os relógios desalinhados criaram álibis aparentes.",
    trueTimeline: [{ time: "21:23", event: "Aline deixa o palco durante aplauso", source: "Vídeo" }, { time: "21:24", event: "Abre mezanino com sensor preso", source: "Sensor corrigido" }, { time: "21:25", event: "Aciona apagão e provoca queda", source: "Perícia" }],
    hints: ["Converta todos os horários para uma única referência.", "Um sensor pode informar estado, não necessariamente movimento.", "O objeto que manipula o sensor também carrega vestígios do disjuntor."], keyConnections: ["O sensor estava quatro minutos atrasado.", "O broche explica porta e disjuntor.", "A curadoria seria responsabilizada pela falsificação."],
  },
  5: {
    culpritId: "samir", methodId: "air", motiveId: "compound",
    explanation: "Samir preparou microcápsulas de cianeto com amido no laboratório, protegeu-se com o inalador adaptado e acionou a ventilação usando sua credencial. Espalhou folhas de acônito para incriminar Flora e obter exclusividade do composto.",
    trueTimeline: [{ time: "20:26", event: "Samir prepara microcápsulas", source: "Biometria e amido" }, { time: "20:31", event: "Liga ventilação e usa filtro", source: "Log" }, { time: "20:39", event: "Renato sucumbe à toxina", source: "Perícia" }],
    hints: ["A planta mais visível pode ser a pista menos verdadeira.", "Compare velocidade dos sintomas com cada via de exposição.", "Pergunte quem entrou protegido num ambiente que todos respiravam."], keyConnections: ["Folhas não tocaram a vítima.", "Inalador continha filtro.", "Credencial farmacológica acionou ventilação."],
  },
  6: {
    culpritId: "aldo", methodId: "prerecord", motiveId: "dual-exposure",
    explanation: "Aldo montou e programou a transmissão com arquivos antigos, entrou no estúdio após o contador sair e matou Mauro às 23:52. A falsa denúncia ao vivo empurrou o horário da morte e apontou para o deputado, enquanto escondia o desvio fiscal da própria rádio.",
    trueTimeline: [{ time: "23:46", event: "Aldo agenda a montagem", source: "Token" }, { time: "23:52", event: "Mata Mauro no estúdio", source: "Relógio" }, { time: "00:00", event: "Áudio editado é transmitido", source: "Forma de onda" }],
    hints: ["Uma voz no ar não prova vida no estúdio.", "O mesmo trovão não acontece três vezes de modo idêntico.", "A denúncia secreta atingia alguém além do alvo público."], keyConnections: ["Áudio foi montado.", "Token físico da mesa agendou a fila.", "Caderno liga o proprietário aos desvios."],
  },
  7: {
    culpritId: "levi", methodId: "trophy-cold", motiveId: "funds",
    explanation: "Levi deixou a transmissão durante um vídeo pré-gravado, golpeou Estela com o prêmio óptico, acionou o alarme e atravessou o túnel. Depois ativou refrigeração para simular hipotermia. Bengala, marcha térmica e auditoria fecham a sequência.",
    trueTimeline: [{ time: "02:09", event: "Levi golpeia Estela", source: "Relógio" }, { time: "02:10", event: "Aciona distração", source: "Conta diretor" }, { time: "02:11", event: "Retorna pelo túnel", source: "Drone" }, { time: "02:12", event: "Liga refrigeração", source: "Curva térmica" }],
    hints: ["A temperatura caiu depois do trauma.", "Pegadas sem retorno sugerem uma segunda rota.", "Cruze a forma de andar no drone com um objeto pessoal."], keyConnections: ["Frio foi encenação.", "Graxa do túnel está na bengala.", "Artigo exporia verbas do diretor."],
  },
  8: {
    culpritId: "lena", methodId: "archive-fire", motiveId: "estate-scheme",
    explanation: "Lena encerrou a reunião virtual, confrontou Álvaro no subsolo e o golpeou antes de incendiar a maquete. Fugiu pela passagem do microfilme. Como curadora de Cora, mantinha espólios vazios que recebiam indenizações e financiavam a holding.",
    trueTimeline: [{ time: "18:31", event: "Lena encerra chamada", source: "Plataforma" }, { time: "18:34", event: "Confronta Álvaro", source: "Gravador" }, { time: "18:36", event: "Incendeia maquete", source: "Sensor" }, { time: "18:38", event: "Foge pela passagem", source: "Fibra e chave" }],
    hints: ["Siga o dinheiro antes de seguir o mapa.", "Uma reunião virtual termina antes do crime, não durante.", "A pessoa morta é menos importante que quem representa seu espólio."], keyConnections: ["Conta jurídica imprimiu mapa.", "Lena administra o espólio.", "Chave, fibra e áudio provam presença."],
  },
  9: {
    culpritId: "cael", methodId: "rf-needle", motiveId: "backdoor-sale",
    explanation: "Cael usou quatro minutos pré-renderizados no palco para plantar a microagulha e voltar. Seu implante enviou o comando que injetou templates falsos na porta e acionou a toxina. A chave-mestra intencional ameaçava a aquisição e sua liberdade.",
    trueTimeline: [{ time: "16:17", event: "Vídeo volumétrico assume o palco", source: "Análise" }, { time: "16:18", event: "Cael posiciona microagulha", source: "Protótipo" }, { time: "16:19", event: "Implante transmite comando", source: "Pacote" }, { time: "16:20", event: "Toxina é injetada", source: "Telemetria" }],
    hints: ["Biometria identifica padrões, não corpos.", "Procure uma janela sem interação real no palco.", "O mesmo sinal explica as identidades falsas e o mecanismo da morte."], keyConnections: ["Vídeo esconde ausência.", "Pacote saiu do implante de Cael.", "Venda puniria chave-mestra intencional."],
  },
  10: {
    culpritId: "corvo", methodId: "loop-seal", motiveId: "network",
    explanation: "Dante preparou o loop da própria sala, entrou no cofre com credencial de diretor antes da totalidade e confrontou Amália. Matou-a com o carimbo azul, voltou pelo corredor oculto e usou um repetidor para duplicar a telemetria do marcapasso. Plantou grafite da caneta de Mauro e explorou a técnica criogênica que conhecia. Nilo transportava caixas já adulteradas; Ivo abriu a porta depois, tentando socorrer. Dante eliminou Amália para preservar a rede de laudos falsos que comandava desde o primeiro processo.",
    trueTimeline: [{ time: "22:41", event: "Dante agenda loop", source: "Rede" }, { time: "22:58", event: "Entra no cofre com credencial", source: "Buffer" }, { time: "23:01", event: "Amália o confronta", source: "Gravador" }, { time: "23:02", event: "Dante usa o carimbo como arma", source: "Cerâmica" }, { time: "23:03", event: "Retorna à cobertura; repetidor mantém ID", source: "Telemetria" }, { time: "23:04", event: "Ivo abre cofre para resgate", source: "Manutenção" }],
    hints: ["Reconstrua separadamente a pane desta noite e a adulteração antiga das caixas.", "O pulso duplicado prova uma fraude de identidade, não uma presença impossível.", "Primeiro laudo, origem do loop, credencial inicial e carimbo reparado apontam à mesma autoridade."], keyConnections: ["Loop veio da sala do diretor.", "Primeira abertura usou credencial diretor.", "Fragmento do carimbo está na lesão.", "Dante assinou o primeiro laudo e conhecia todas as vulnerabilidades."],
  },
};

export function getCaseSecret(id: number) { return caseSecrets[id]; }
