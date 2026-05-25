import { ScriptScenario, AuditQuestion, ConversationAuditItem } from './types';

export const alexandreProfile = {
  name: "Alexandre Fontinele",
  title: "Fundador e Estrategista Comercial",
  bio: "Especialista em vendas de alto impacto e posicionamento de marca premium para o mercado de estética. Fundador da Fontenelle Academy, já treinou e mentorou dezenas de clínicas de estética por todo o país, transformando canais de atendimento digital em verdadeiras máquinas previsíveis de conversão e faturamento.",
  signature: "Alexandre Fontinele",
  tagline: "Vender estética de alto padrão não é sobre preço; é sobre conduzir a jornada da autoestima."
};

export const auditQuestions: AuditQuestion[] = [
  // Etapa 1 - Entrada do atendimento
  {
    id: 1,
    text: "Espera por direcionamento",
    description: "Quando a conversa começa, o cliente precisa esperar muito para entender com quem está falando, qual o próximo passo e quanto tempo vai levar?",
    points: 0
  },
  {
    id: 2,
    text: "Primeira resposta genérica",
    description: "A abertura do atendimento responde sem contexto, sem qualquer acolhimento humanizado ou pré-qualificação sobre no que pode ajudar?",
    points: 0
  },
  {
    id: 3,
    text: "Conversa sem coleta básica",
    description: "Dados essenciais como nome, queixa principal e histórico básico ficam soltos ou dependem de o atendente lembrar de perguntar manualmente?",
    points: 0
  },
  {
    id: 4,
    text: "Falta de qualificação real",
    description: "A equipe começa a responder preços e procedimentos sem ao menos entender quem é o lead, seu perfil financeiro ou em que nível de decisão ele se encontra?",
    points: 0
  },
  {
    id: 5,
    text: "Excesso de explicações pelo cliente",
    description: "A entrada é tão confusa que o cliente é obrigado a escrever longos parágrafos ou repetir várias vezes o mesmo problema para ser compreendido?",
    points: 0
  },
  // Etapa 2 - Condução da conversa
  {
    id: 6,
    text: "Respostas de resolução passiva",
    description: "A equipe se limita a responder mecanicamente o que foi perguntado, agindo apenas como robô de repasse de informações de tratamentos?",
    points: 0
  },
  {
    id: 7,
    text: "Mensagens sem próximo passo definido",
    description: "O cliente recebe uma resposta relevante, mas a mensagem morre ali, deixando o lead totalmente sem saber o que fazer em seguida?",
    points: 0
  },
  {
    id: 8,
    text: "Atendimento 100% reativo",
    description: "A conversa entra em inércia e depende puramente do cliente expressar curiosidade ou incentivar a próxima etapa do contato?",
    points: 0
  },
  {
    id: 9,
    text: "Respostas excessivamente curtas ou frias",
    description: "Respostas vazias do tipo 'Sim', 'Não', 'Temos', 'Vou ver' ou 'Um momento' são usadas sem qualquer contextualização e simpatia?",
    points: 0
  },
  {
    id: 10,
    text: "Cliente sem direcionamento estratégico",
    description: "Ao longo do diálogo, não fica evidente quem está no comando, qual será o próximo agendamento nem quanto tempo cada etapa levará?",
    points: 0
  },
  // Etapa 3 - Tempo invisível
  {
    id: 11,
    text: "Vácuos inexplicados na conversa",
    description: "Quando ocorre uma pausa por parte da clínica, o cliente é deixado esperando longamente sem qualquer explicação anterior do motivo?",
    points: 0
  },
  {
    id: 12,
    text: "Transferências demoradas e sem contexto",
    description: "Ao mudar de setor (Ex: do comercial para recepção de agendamentos), o lead fica 'no limbo' e é forçado a recontar toda a história?",
    points: 0
  },
  {
    id: 13,
    text: "Falta de rotina ativa de retomada",
    description: "Quando o cliente para de responder, a recepção simplesmente esquece ou não possui gatilhos/horários definidos para reengajar?",
    points: 0
  },
  {
    id: 14,
    text: "Desperdício com tarefas puramente manuais",
    description: "Sua equipe perde tempo valioso copiando cadastros, verificando planilhas desatualizadas ou procurando históricos em cadernos?",
    points: 0
  },
  {
    id: 15,
    text: "Esfriamento natural do lead",
    description: "Apesar de a primeira resposta ser rápida, o atraso nas próximas mensagens faz com que o cliente perca totalmente o entusiasmo inicial?",
    points: 0
  }
];

export const conversationAuditItems: ConversationAuditItem[] = [
  { id: 1, text: "O cliente precisou repetir alguma dor ou informação básica?", isChecked: false },
  { id: 2, text: "Houve pausas do vendedor superiores a 30 min sem justificativa técnica?", isChecked: false },
  { id: 3, text: "Toda resposta importante da clínica terminou com uma pergunta de condução?", isChecked: false },
  { id: 4, text: "Ficou absolutamente claro para o cliente qual o próximo passo (data/hora)?", isChecked: false },
  { id: 5, text: "O motivo exato de perda do lead (ex: preço, medo, agenda) foi registrado no CRM?", isChecked: false },
  { id: 6, text: "Se outra consultora abrisse o chat agora, entenderia o histórico sem atritos?", isChecked: false },
  { id: 7, text: "Alguém retomou a conversa ativamente quando o cliente parou por mais de 2 horas?", isChecked: false },
  { id: 8, text: "A clínica evitou usar frases emocionais / defensivas de desculpa pela demora?", isChecked: false },
  { id: 9, text: "O vendedor usou técnicas de ancoragem de valor antes de soltar o preço final?", isChecked: false },
  { id: 10, text: "O fechamento de venda correu de forma fluida (dupla opção) em vez de forçado?", isChecked: false }
];

export const scriptScenarios: ScriptScenario[] = [
  // CATEGORIA A
  {
    id: 1,
    category: 'A',
    categoryLabel: "Atração, Boas-Vindas e Primeiro Contato",
    title: "Mensagem de texto direta: 'VALOR?'",
    wrongApproach: "\"O preenchimento labial está R$ 1.200 à vista.\"",
    whyWrong: "Responde o preço diretamente sem gerar qualquer valor ou curiosidade. Acaba commoditizando o tratamento e inicia uma guerra de orçamentos sobre preço rasteiro, jogando fora a chance de qualificar se o cliente busca volume ou correção.",
    correctApproach: "\"Olá, Maria, tudo bem? Com certeza te passo todos os valores! Mas antes, para eu te indicar o protocolo exato para o que você precisa, me conta: você busca esse procedimento para dar volume ou para correção de alguma assimetria?\"",
    whyCorrect: "Acolhe o lead, garante o repasse do valor futuro mas inverte o controle da conversa puxando uma qualificação diagnóstica baseada na queixa técnica (volume vs assimetria).",
    tip: "A regra de ouro na estética: Quem pergunta, domina. Quem responde sem perguntar de volta, vira balcão de orçamento barato."
  },
  {
    id: 2,
    category: 'A',
    categoryLabel: "Atração, Boas-Vindas e Primeiro Contato",
    title: "Cliente com pressa pede preço imediatamente",
    wrongApproach: "\"Mando sim, segue a tabela em anexo.\"",
    whyWrong: "Se rende à impaciência do lead. O anexo de tabela é o atalho perfeito para o vácuo eterno, pois o cliente avalia apenas o aspecto financeiro sem entender a complexidade.",
    correctApproach: "\"Maria, antes de te passar o valor, me conta rapidinho: você quer algo que realmente resolva essa queixa que te incomoda, ou no momento está apenas coletando ideias de valores?\"",
    whyCorrect: "Desarma o cliente com extrema cordialidade e faz uma quebra de padrão que o força a admitir se quer valor de consulta de verdade ou se é apenas um curioso de panfletos.",
    tip: "Muitos dizem 'estou com pressa' como barreira protetora. Ao qualificar o interesse de resolução real, você recupera o tom da consulta premium."
  },
  {
    id: 3,
    category: 'A',
    categoryLabel: "Atração, Boas-Vindas e Primeiro Contato",
    title: "Lead de anúncio (Facebook/Insta) que fica em silêncio",
    wrongApproach: "Enviar um texto gigante copiando todos os tratamentos e promoções disponíveis na clínica.",
    whyWrong: "Gera poluição visual e spam na caixa. O cliente que veio de anúncio costuma assustar por sofrer pressão comercial precoce se deparando com bíblias de texto.",
    correctApproach: "\"Olá Maria, tudo bem? Vi que você demonstrou interesse no nosso protocolo de rejuvenescimento através do nosso anúncio. Para eu te direcionar certinho, você já conhece como funciona o nosso método ou gostaria de uma breve explicação?\"",
    whyCorrect: "Mensagem objetiva, direcionada a um interesse específico. Pede permissão e oferece uma explicação confortável no lugar de empurrar vendas invasivas.",
    tip: "O lead de redes sociais costuma ser 'frio'. Trate ele com carinho educacional antes de colocá-lo no fluxo direto de agendamentos."
  },
  {
    id: 4,
    category: 'A',
    categoryLabel: "Atração, Boas-Vindas e Primeiro Contato",
    title: "Clicou no link da bio do Instagram e não enviou o texto automático",
    wrongApproach: "Ignorar o contato indefinidamente ou enviar só um 'Oi' seco.",
    whyWrong: "Desperdiça o momento de maior intenção de compra do cliente. Às vezes o sistema da API falha e a pessoa não envia a frase pronta.",
    correctApproach: "\"Olá, tudo bem? Vi que você tentou falar conosco através do link da nossa página mais cedo. Como o sistema às vezes oscila, estou passando para saber se você conseguiu tirar sua dúvida ou se precisa de ajuda com alguma queixa estética hoje?\"",
    whyCorrect: "Aborda a falha técnica com elegância, demonstra zelo excepcional e proatividade da marca em resolver um problema estético do cliente.",
    tip: "Essa postura acolhedora gera altíssima conversão porque surpreende a paciente que achava que o contato havia sido esquecido."
  },

  // CATEGORIA B
  {
    id: 5,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "\"Você parcela em 2x?\" (Quando está abaixo do mínimo exigido)",
    wrongApproach: "\"Só parcelamos compras acima de R$ 300!\"",
    whyWrong: "Postura ríspida e burocrática, foca apenas na barreira e no regulamento engessado da clínica, ignorando a empatia e o contorno comercial.",
    correctApproach: "\"Maria, esse valor a gente consegue fazer à vista com uma condição melhor, posso te passar? No parcelado só conseguimos à vista, mas para você fechar hoje vou incluir uma sessão de hidratação cortesia. Quer que eu reserve sua vaga?\"",
    whyCorrect: "Oferece alternativas de valor agregado (bônus de hidratação cortesia) para compensar a negativa de parcelamento, incentivando o pagamento à vista de forma elegante.",
    tip: "Em vez de dizer apenas um 'não', crie um contrapeso de recompensa imediata para influenciar a psicologia do investimento."
  },
  {
    id: 6,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "\"Posso pagar parcelado no cartão de crédito?\"",
    wrongApproach: "\"Pode, mas tem TAXA da maquininha.\"",
    whyWrong: "Destrói a percepção premium da clínica ao repassar custos operacionais de forma agressiva. Ninguém quer se sentir penalizado por optar por crédito.",
    correctApproach: "\"Maria, aceitamos parcelado no cartão de crédito sim! Ficaria em 10 vezes de R$ XX sem surpresas no seu orçamento. Posso já separar esse horário na agenda para você?\"",
    whyCorrect: "Apresenta o parcelamento como parcelas suaves e transparentes ('sem surpresas'), focando no conforto financeiro do cliente e no agendamento.",
    tip: "Incorpore as taxas operacionais no preço global anunciado, de forma que o parcelado aparente ser sem juros extras. Isso aumenta as vendas em 35%."
  },
  {
    id: 7,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "\"Se eu pagar no PIX, tem algum desconto?\"",
    wrongApproach: "\"Não, o preço de tabela já está no mínimo.\"",
    whyWrong: "Se fecha a qualquer negociação, passando imagem de rigidez corporativa em canais que deveriam ser humanizados e dinâmicos.",
    correctApproach: "\"Maria, no PIX eu consigo te dar X% de desconto para fecharmos agora, ou manter o valor e te dar um bônus exclusivo de aplicação de máscara em LED na sua primeira visita. Qual das duas opções fica melhor para você?\"",
    whyCorrect: "Apresenta dupla opção de benefício (desconto real OU bônus de alto valor percebido de baixo custo físico para a clínica). Mantém o controle sobre a escolha.",
    tip: "Oferecer um upgrade físico (Led, máscara, peeling rápido) costuma ser muito mais vantajoso financeiramente para a clínica do que corroer margem no pix."
  },
  {
    id: 8,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "Objeção clássica: \"Está muito CARO!\"",
    wrongApproach: "\"Mas o nosso produto é o melhor e mais qualificado do mercado.\"",
    whyWrong: "Postura arrogante que gera debate de ego com a paciente. Defende-se mostrando desvalorização da queixa monetária da cliente.",
    correctApproach: "\"Maria, entendo perfeitamente seu ponto. Mas me diz uma coisa: caro em relação a que exatamente? Pergunto porque nosso foco aqui é garantir que você resolva essa flacidez em definitivo, sem que você precise gastar duas vezes com procedimentos paliativos.\"",
    whyCorrect: "Usa empatia ('entendo perfeitamente') e qualifica o parâmetro da paciente (caro comparado a quê?), ancorando o preço na solução definitiva e saúde facial.",
    tip: "Caro é diferente de custoso. O caro é aquilo que não resolve e exige retrabalho. Mostre que o seu valor protege a carteira dela a longo prazo."
  },
  {
    id: 9,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "\"O concorrente cobra METADE do preço\"",
    wrongApproach: "\"Então faz lá com ele, a qualidade de lá deve ser bem diferente.\"",
    whyWrong: "Arrogante, grosseiro e reativo. Ataca o colega de profissão, o que empobrece o valor ético e posicionamento comercial da própria clínica.",
    correctApproach: "\"Maria, eu compreendo perfeitamente seu ponto. No mercado existem profissionais e produtos para todos os bolsos. O meu valor aqui reflete o nosso compromisso absoluto com biossegurança rígida, produtos de marcas originais reguladas pela Anvisa e suporte médico pós-procedimento 24h. Você prefere arriscar um valor menor com materiais paralelos ou prefere a segurança intocável do seu rosto?\"",
    whyCorrect: "Aceita a realidade do mercado, eleva o patamar técnico da clínica para segurança biológica extrema e faz uma pergunta decisiva sobre integridade física.",
    tip: "Na estética, o rosto e corpo da paciente são bens insubstituíveis. Ao focar no risco de sequelas, o preço do concorrente vira sinônimo de perigo."
  },
  {
    id: 10,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "Pedido de parcelamento direto / boleto bancário",
    wrongApproach: "\"Não fazemos parcelamento por boleto para ninguém.\"",
    whyWrong: "Resposta estritamente negativa que fecha as portas comerciais em vez de desenhar soluções ou viabilizar fluxos alternativos seguros.",
    correctApproach: "\"Maria, hoje o nosso setor financeiro não trabalha com o formato de boleto parcelado. Mas para viabilizar isso para você com total cuidado, conseguimos fazer um cronograma de pagamentos no PIX, onde as sessões acontecem de forma combinada conforme as parcelas são quitadas. O que acha?\"",
    whyCorrect: "Nega o boleto de forma amigável e propõe um planejamento de poupança recorrente (Consórcio Estético) onde a clínica não assume risco de inadimplência.",
    tip: "Essa estratégia é ideal para procedimentos de múltiplas sessões (Ex: depilação a laser, protocolos corporais)."
  },
  {
    id: 11,
    category: 'B',
    categoryLabel: "Quebra de Objeções Financeiras",
    title: "\"Vou pensar mais um pouco\" no fechamento",
    wrongApproach: "\"Combinado, fico no seu aguardo.\"",
    whyWrong: "Se rende à postergação do lead, permitindo que a energia do contato esfrie totalmente e a venda seja perdida na rotina diária.",
    correctApproach: "\"Perfeito, Maria. É excelente pensar com calma antes de tomar qualquer decisão. Mas apenas para eu te ajudar: existe algum ponto que conversamos que não ficou totalmente claro, ou na verdade é uma questão de alinhar o valor do investimento com seu orçamento mensal?\"",
    whyCorrect: "Valida a ponderação, mas investiga se a objeção verdadeira é dúvida do tratamento ou puramente indisponibilidade financeira no limite para fechar.",
    tip: "Investigar a dúvida oculta evita que o lead use a frase 'vou pensar' apenas como fuga educada para não dizer não."
  },

  // CATEGORIA C
  {
    id: 12,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "Cliente avisa em cima da hora que vai atrasar 20 minutos",
    wrongApproach: "\"Ok, sem problemas! Estamos te esperando.\"",
    whyWrong: "Perde totalmente a autoridade profissional e esculpe uma cultura de indisciplina. Atrasos de 20 min sem controle bagunçam os horários de todos.",
    correctApproach: "\"Entendi, Maria. Como combinamos em nosso protocolo no ato do agendamento, consigo te esperar por com segurança por até 10 minutos para não atrasar a próxima paciente. Passando disso, vamos precisar remarcar para não comprometer o zelo e qualidade do seu protocolo, tudo bem?\"",
    whyCorrect: "Polido, firme, foca na qualidade do resultado da própria paciente e no respeito com as demais clientes da clínica.",
    tip: "Ao ancorar a pontualidade na segurança técnica do procedimento, o cliente compreende o limite imposto sem se ofender."
  },
  {
    id: 13,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "Regra preventiva explicada no ato do agendamento",
    wrongApproach: "Não falar nada sobre atrasos ou ausências, torcendo para o cliente vir.",
    whyWrong: "Prepara o terreno para no-shows e prejuízos operacionais na agenda das especialistas.",
    correctApproach: "\"Maria, agendamos seu procedimento para terça-feira às 15h. Caso ocorra algum imprevisto, pedimos com carinho que nos avise com antecedência. Nós conseguimos aguardar uma tolerância máxima de até 10 minutos para preservar as salas, combinado?\"",
    whyCorrect: "Alinha as expectativas de forma proativa. O 'combinado?' final transfere um compromisso de responsabilidade recíproca para o cliente.",
    tip: "A prevenção na marcação reduz em até 80% as quebras de agenda de última hora."
  },
  {
    id: 14,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "Cancelamento de serviço e pedido de devolução do sinal",
    wrongApproach: "\"Não devolvemos o sinal de agendamento e pronto, isso está na nossa regra escrita.\"",
    whyWrong: "Arrogante e juridicamente arriscado. Pode gerar reclamações em órgãos públicos ou feedbacks destrutivos no Google Meu Negócio.",
    correctApproach: "\"Maria, entendo perfeitamente seu imprevisto. Conforme nosso acordo, o sinal garante a dedicação da sala exclusiva, esterilização prévia de materiais e a agenda fechada da especialista. Não há devolução deste valor em dinheiro, mas podemos reverter 100% dele como crédito para uso em qualquer outro procedimento. Quer que eu te apresente nossas opções?\"",
    whyCorrect: "Explica a razão operacional dos custos de setup da sala de estética e converte um potencial conflito financeiro em crédito de consumo interno.",
    tip: "Insumos esterilizados de alta precisão custam caro. O cliente aceita a regra ao perceber o prejuízo material que a clínica sofreria."
  },
  {
    id: 15,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "Imprevisto de última hora da paciente e pedido de estorno",
    wrongApproach: "\"Claro, sem problemas! Faço o estorno agora para você no Pix.\"",
    whyWrong: "Assume prejuízo operacional de materiais que foram biossegurizados exclusivamente para ela. Enfraquece a relevância comercial e logística da clínica.",
    correctApproach: "\"Maria, compreendo que imprevistos acontecem! Como a sala já estava bloqueada e insumos preparados especificamente para você, o valor de entrada cobre estes custos operacionais de montagem. Conforme nossa política comercial de apoio mútuo, esse valor fica integralmente como crédito para uso em uma nova data dentro de até 3 meses. Assim você não perde o seu investimento, combinado?\"",
    whyCorrect: "Defende a governança econômica, trata o ocorrido de forma justa e incentiva um reagendamento para os próximos meses.",
    tip: "Garante a retenção do caixa na clínica e mantém o vínculo com o lead ativo para datas futuras."
  },
  {
    id: 16,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "\"Dá só uma olhadinha avaliativa de graça?\"",
    wrongApproach: "\"Pode passar sim na clínica que a doutora dá uma olhada rápida na sua pele de graça.\"",
    whyWrong: "Se desvaloriza por completo. Consultas gratuitas atraem em massa leads curiosos e sem verba que ocupam o tempo do especialista, destruindo a reputação médica.",
    correctApproach: "\"Maria, para fazermos uma análise 100% precisa e segura da sua pele, realizamos uma consulta estética diagnóstica com scanner facial de última geração. O valor da consulta avançada é de R$ XX, e caso você decida fechar seu plano de tratamento hoje conosco, este valor é totalmente abatido do total do seu pacote.\"",
    whyCorrect: "Posiciona a avaliação como diagnóstico de alta tecnologia (scanner, planejamento) e neutraliza a barreira monetária reincorporando o valor no tratamento final.",
    tip: "Cobrar consulta estética atrai clientes qualificados altamente decididos a converter serviços premium."
  },
  {
    id: 17,
    category: 'C',
    categoryLabel: "Gestão de Agenda, Regras e Imprevistos",
    title: "Produto / preenchedor específico de renome esgotado no estoque",
    wrongApproach: "\"Não temos esse preenchedor em estoque e não temos previsão nenhuma de chegada.\"",
    whyWrong: "Resseca o lead e mata o interesse de forma estéril, fazendo com que busquem ativamente a clínica vizinha sem rodeios.",
    correctApproach: "\"Maria, devido à altíssima busca por essa marca de preenchedor premium essa semana, nosso lote esgotou rapidamente. Mas já temos nosso próximo lote exclusivo programado para chegar no dia X. Posso incluir seu nome na lista de reserva prioritária e te garantir a aplicação estética com uma cortesia exclusiva pela espera?\"",
    whyCorrect: "Usa gatilhos mentais fortes de escassez e alta demanda social. Reverte o esgotamento em um senso de exclusividade de fila de espera com benefício.",
    tip: "Um material bem vendido e esgotado reforça de forma natural o valor social da marca."
  },

  // CATEGORIA D
  {
    id: 18,
    category: 'D',
    categoryLabel: "Follow-up e Resgate Estratégico",
    title: "Cliente some após consultora passar o valor da proposta",
    wrongApproach: "\"E aí, pensou?\" ou \"E aí, gostou do preço?\"",
    whyWrong: "Cobrança rasa e chata que força resposta mecânica, gerando desconforto ou induzindo o lead a responder apenas 'Ficou caro, obrigado'.",
    correctApproach: "\"Oi Maria, tudo bem? Desculpa incomodar, mas aconteceu alguma coisa? Como estávamos conversando ontem sobre o seu tratamento personalizado para manchas, confesso que fiquei preocupada se restou alguma dúvida no nosso protocolo.\"",
    whyCorrect: "Modula o tom comercial para preocupação com a saúde estética e bem-estar (manchas), soando empático, amoroso e zero invasivo.",
    tip: "Substitua a cobrança financeira por zelo técnico com a queixa real da paciente."
  },
  {
    id: 19,
    category: 'D',
    categoryLabel: "Follow-up e Resgate Estratégico",
    title: "Reengajamento de cliente antigo sumido da clínica",
    wrongApproach: "\"Oi, sumida! Temos ótimas novidades e descontos novos na clínica hoje!\"",
    whyWrong: "Panfletagem barata no Whatsapp. Soa meramente interessado em extrair dinheiro ou bater meta de tratamento.",
    correctApproach: "\"Oi Maria, tudo bem? Estava hoje mesmo revisando meus históricos estéticos e lembrei com carinho de você. Como ficou o resultado final daquele protocolo de toxina botulínica que você realizou conosco? Deu tudo certo com o seu pós-procedimento e duração?\"",
    whyCorrect: "Excelente pretexto de relacionamento honesto. Baseado no arquivamento e histórico real da paciente, demonstrando cuidado e personalização.",
    tip: "Resgatar clientes existentes que já conhecem sua marca custa 5 vezes menos que conquistar novos leads frios."
  },
  {
    id: 20,
    category: 'D',
    categoryLabel: "Follow-up e Resgate Estratégico",
    title: "Envio de proposta personalizada ou planejamento estético detalhado",
    wrongApproach: "Mandar um arquivo PDF solto no chat e ficar esperando a iniciativa de resposta pelo lead.",
    whyWrong: "Deixa o fechamento da consultoria solto no ar, sem guiar as próximas ações do processo decisor de compra.",
    correctApproach: "\"Maria, segue a sua proposta personalizada de tratamento estético em formato PDF. Como ela foi desenhada sob medida para seu biotipo, vou te dar o dia de hoje para analisar com calma. Amanhã às 14h eu te chamo aqui para tirarmos as dúvidas e alinharmos nosso início de sessões, combinado?\"",
    whyCorrect: "Envia o material definindo uma rotina de acompanhamento pré-agendada com data e hora. Isenta o cliente da obrigação de iniciar o próximo contato.",
    tip: "A frase 'amanhã em tal horário te chamo' já cria o gatilho da expectativa e bloqueia o sumiço surpresa."
  },
  {
    id: 21,
    category: 'D',
    categoryLabel: "Follow-up e Resgate Estratégico",
    title: "Demora no fecho do pagamento de link enviado (expiração)",
    wrongApproach: "Mandar apenas o link bruto sem quaisquer instruções de validade.",
    whyWrong: "O cliente pode ignorar o link ou salvar para pagar em dias futuros, diminuindo a urgência comercial no fechamento da transação.",
    correctApproach: "\"Maria, segue aqui o link exclusivo de faturamento para garantir o bônus do seu pacote estético. Como a nossa plataforma bancária atualiza os lotes e valores automaticamente, este link fica ativo apenas até as 18h de hoje, combinado? Caso precise que eu estenda o prazo por algum motivo técnico, me avise.\"",
    whyCorrect: "Cria senso de tempo limite atrelado às regras automáticas do sistema, oferecendo um porto seguro e amigável para amparar dificuldades de crédito.",
    tip: "Utilize o argumento 'a plataforma expira automático' para manter postura íntegra sem parecer pressionador direto."
  },

  // CATEGORIA E
  {
    id: 22,
    category: 'E',
    categoryLabel: "Postura Profissional, Limites e Erros",
    title: "A clínica demorou muito para dar resposta ao lead",
    wrongApproach: "\"Desculpa a demora, muitas mensagens por aqui no nosso atendimento hoje!\"",
    whyWrong: "Cria percepção de desorganização, gargalo, equipe pequena ou falta de atenção para o novo caso. Passa uma imagem desleixada.",
    correctApproach: "\"Maria, tivemos um volume expressivamente alto de novos agendamentos hoje, pois muitas pessoas estão garantindo os melhores horários da semana. Consegui parar perfeitamente agora para olhar seu caso com total atenção. Me conta o que você precisa para eu te ajudar de forma profunda?\"",
    whyCorrect: "Gira a demora sob o viés do gatilho de prova social (muita procura, clínica agitada e concorrida) e reitera foco total na atenção individualizada a partir de agora.",
    tip: "Nunca peça desculpas de joelhos. Reassuma o controle posicionando sua clínica como a mais desejada da região."
  },
  {
    id: 23,
    category: 'E',
    categoryLabel: "Postura Profissional, Limites e Erros",
    title: "Vendedor esqueceu de responder um cliente e sumiu por dias",
    wrongApproach: "\"Mil desculpas pelo sumiço total, acabei esquecendo de responder você.\"",
    whyWrong: "Incompetência e descaso. Mostra para a paciente que ela está no final de relevância da clínica, quebrando a confiança de acolhimento premium.",
    correctApproach: "\"Maria, consegui liberar sua ficha de acompanhamento diagnóstico agora para analisar seu caso com a devida calma. Ainda faz total sentido para você iniciarmos o tratamento planejado para gordura localizada este mês?\"",
    whyCorrect: "Traz foco imediato de volta no ponto clínico, agindo com sobriedade analítica de reativação prática.",
    tip: "Não perca tempo remoendo a culpa. Reabra a conversa de forma pragmática direcionada para o resultado corporal que ela almeja."
  },
  {
    id: 24,
    category: 'E',
    categoryLabel: "Postura Profissional, Limites e Erros",
    title: "Cliente extremamente ríspido, impaciente ou grosseiro",
    wrongApproach: "Ignorar por completo o contato no WhatsApp ou dar uma resposta com reatividade agressiva equivalente.",
    whyWrong: "Se igualar ao destempero e queimar o branding premium da clínica, arranhando o profissionalismo.",
    correctApproach: "\"Maria, entendo perfeitamente sua frustração e meu objetivo maior aqui é justamente resolver essa adversidade para você da melhor forma técnica. Vamos fazer o seguinte: vou priorizar o seu encaixe médico prioritário com a nossa responsável técnica amanhã mesmo para dirimirmos isso.\"",
    whyCorrect: "Desarma o ódio com clareza objetiva, valida a frustração mas reencaminha com solidez técnica para soluções práticas com liderança profissional.",
    tip: "Neutralizar impasses com respostas sóbrias blinda a clínica e converte detratores em clientes leais."
  },
  {
    id: 25,
    category: 'E',
    categoryLabel: "Postura Profissional, Limites e Erros",
    title: "Mensagens enviadas de madrugada ou fins de semana",
    wrongApproach: "Responder de pijama no meio da noite abrindo mão de limites, ou ignorar completamente sem deixar nenhuma barreira de recepção.",
    whyWrong: "Acostuma mal o cliente que passa a exigir atendimento 24h instantâneo, ou gera vácuo frio de negligência.",
    correctApproach: "\"Olá! Que ótimo receber seu contato. Nosso horário comercial de acolhimento é de segunda a sexta, das 9h às 19h. Sua mensagem foi registrada em nossa fila e será nossa prioridade número um na segunda-feira pela manhã. Enquanto isso, conheça nosso catálogo de resultados reais no link...\"",
    whyCorrect: "Usa automação humanizada para proteger as noites da equipe, acolher e alimentar o desejo do lead através de catálogos visuais confiáveis.",
    tip: "A automação com links de resultados (antes/depois) aproveita o momento noturno de ansiedade do cliente para educar."
  },
  {
    id: 26,
    category: 'E',
    categoryLabel: "Postura Profissional, Limites e Erros",
    title: "Áudios gigantescos de minutos enviados pelo consultor",
    wrongApproach: "Mandar áudios explicativos técnicos de 3 minutos discorrendo detalhes exaustivos sobre o procedimento na recepção.",
    whyWrong: "Desperdiça o tempo do usuário. Ninguém gosta de ouvir áudios enormes de propaganda estéril no corre-corre diário.",
    correctApproach: "Manter áudios de conversão em no máximo 45 segundos e pedir permissão antes de enviar: \"Maria, eu vou te explicar em um áudio curto de 30 segundos o principal cuidado prático pós-procedimento para conciliar com sua rotina, tudo bem? Posso enviar?\"",
    whyCorrect: "Valoriza o tempo alheio, cria suspense, obtém concordância prévia do lead garantindo que o áudio seja integralmente escutado com foco.",
    tip: "Áudios devem ser raros, curtos e sempre finalizados com carisma para esquentar a conexão."
  },

  // CATEGORIA F
  {
    id: 27,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Momento decisivo do fechamento da venda",
    wrongApproach: "\"E aí, vamos fechar o pacote de estética facial?\"",
    whyWrong: "Força o cliente a tomar uma decisão direta de 'Sim ou Não' (comprar vs não comprar), que ativa os alarmes cerebrais de desperdício financeiro.",
    correctApproach: "\"Perfeito, Maria. Diante de tudo o que acabamos de alinhar em conjunto para o seu protocolo de rejuvenescimento corporal, você prefere iniciar sua primeira sessão prática na terça-feira pela manhã ou na quinta-feira à tarde?\"",
    whyCorrect: "Usa a técnica consolidada da 'Dupla Opção' baseada em agendamento, onde ambas as escolhas possíveis guiam obrigatoriamente para a concretização da venda.",
    tip: "Não pergunte se o cliente quer comprar. Pergunte quando e como ele deseja iniciar o seu tratamento de autoestima."
  },
  {
    id: 28,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Definição do formato definitivo de pagamento",
    wrongApproach: "\"Como você vai querer pagar isso agora?\"",
    whyWrong: "Pergunta informal, desalinhada e grosseira que commoditiza o desfecho financeiro da tratativa estético-clínica.",
    correctApproach: "\"Maria, para darmos o devido andamento ao seu contrato clínico e reserva física dos insumos importados, o formato de investimento fica melhor para você através do PIX com desconto aplicado ou parcelado sem burocracia no seu cartão de crédito?\"",
    whyCorrect: "Estrutura as condições em bimodalidade de facilidades, ancora na garantia contratual de segurança e na urgência de matéria-prima das salas.",
    tip: "Destaque sempre o PIX com sua vantagem matemática imediata ou o crédito com seu conforto estruturado."
  },
  {
    id: 29,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Questionamento impaciente sobre prazo exato de resultados",
    wrongApproach: "\"O resultado aparece totalmente na hora, é 100% garantido!\"",
    whyWrong: "Venda charlatã, antiética e legalmente perigosa. O organismo humano tem individualidades e não existe promessa determinista na biomedicina estética.",
    correctApproach: "\"Maria, os primeiros estímulos biológicos de renovação e colágeno acontecem em X dias, que é o tempo estrito necessário para cicatrização celular saudável. Prefiro te passar um prazo seguro e realista com base na biologia científica, do que te prometer milagres instantâneos e trair sua confiança no futuro, entende?\"",
    whyCorrect: "Se apoia na ciência e fundamentação biológica do colágeno, ganha autoridade científica inabalável e estabelece honestidade intocável com a paciente.",
    tip: "Clientes premium respeitam profissionais francos que valorizam o rigor da verdade médica mais do que fechar pacotes rápidos."
  },
  {
    id: 30,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Abordagem comercial de engajamento ativo em curtidas/comentários",
    wrongApproach: "\"Vi que você curtiu meu post no Insta, quer comprar o procedimento estético hoje com desconto?\"",
    whyWrong: "Abordagem desastrosa que assusta o seguidor que estava apenas consumindo entretenimento estético comum.",
    correctApproach: "\"Oi Maria, tudo bem? Vi que você interagiu com o nosso vídeo explicativo sobre harmonização facial. Você já realiza algum cuidado na região facial ou apenas achou o resultado estético do vídeo bonito?\"",
    whyCorrect: "Puxa assunto com leveza, sem interesse mercantil precoce, gerando conexão orgânica na área de vaidade da paciente.",
    tip: "Uma mera curtida pode ser uma dor oculta na pele. Comece como amigo clínico antes de avançar para vendedor."
  },
  {
    id: 31,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Cliente indeciso paralisado entre dois procedimentos diferentes",
    wrongApproach: "\"Ah, os dois tratamentos são ótimos, você quem escolhe o que achar melhor.\"",
    whyWrong: "Abandona o papel de consultor de autoridade. Transferir a decisão complexa para o leigo gera angústia mental e bloqueio decisório.",
    correctApproach: "\"Maria, avaliando detalhadamente seu biotipo facial atual, o Protocolo A trará sustentação estrutural e imediata, enquanto o Protocolo B foca na textura superficial. Recomendo iniciarmos pela sustentação do Protocolo A para criar um alicerce sólido. Vamos seguir juntos por esse caminho inicial?\"",
    whyCorrect: "Prescreve uma solução hierárquica baseada em prioridade biológica de suporte facial. Simplifica a indecisão dando um caminho óbvio e correto.",
    tip: "O cliente paga pelo seu julgamento especialista. Conduza ele com firmeza na indicação."
  },
  {
    id: 32,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Lidando com acompanhante opinativo bloqueador (Ex: Marido)",
    wrongApproach: "\"Tá bom, conversa com ele em casa e depois me avisa o que decidir.\"",
    whyWrong: "Se desliga da conversa e reza para o marido aprovar. Um terceiro sem contexto técnico sempre julgará apenas pelo preço mais abstrato de saída.",
    correctApproach: "\"Excelente, Maria! É super importante decidir o bem-estar familiar em conjunto. Para te apoiar a apresentar nossa proposta em casa, quer que eu te envie um belo resumo visual em PDF consolidando os benefícios práticos do rejuvenescimento, o antes/depois e o laudo médico? Assim fica confortável para ele entender os ganhos de saúde também.\"",
    whyCorrect: "Instrumentaliza e empodera a esposa com materiais visuais sofisticados e apelo de saúde para 'vender' o protocolo com robustez para o marido.",
    tip: "O marido costuma vetar o luxo, mas apoia o investimento focado em resgate de autoestima, saúde e integridade física."
  },
  {
    id: 33,
    category: 'F',
    categoryLabel: "Táticas de Conversão e Fechamento Embutido",
    title: "Script pós-venda (24 horas após conclusão de procedimento)",
    wrongApproach: "Não entrar em contato ativo para pós-venda, aguardando que ela reclame se tiver dores fortes.",
    whyWrong: "Mata a oportunidade de ouro de fidelização. Faz a paciente se sentir abandonada logo após deixar o dinheiro na recepção.",
    correctApproach: "\"Olá Maria, bom dia! Aqui é da equipe Fontenelle Academy. Estou passando para acompanhar com carinho como foi sua primeira noite pós-procedimento estético. Teve algum ponto de sensibilidade ou alguma dúvida na aplicação do seu protocolo home care hoje?\"",
    whyCorrect: "Zelo humanitário do mais alto padrão que eleva absurdamente o valor intangível da grife estética. Bloqueia atalhos de crises de insatisfação.",
    tip: "Um pós-venda preventivo e dedicado é o maior catalisador invisível para indicações recorrentes na região de atuação."
  }
];

export const ebookChapters = [
  {
    id: 1,
    pageNum: 1,
    section: "Capa",
    title: "MANUAL COMERCIAL DE ALTO IMPACTO",
    subtitle: "O SCRIPT DE VENDAS DEFINITIVO PARA WHATSAPP EM CLÍNICAS DE ESTÉTICA",
    content: "FONTENELLE ACADEMY — CLÍNICA DE ESTÉTICA PREMIUM. Um sistema testado de controle de fluxo de atendimento para converter leads curiosos em pacientes premium recorrentes com alta taxa de agendamento presencial."
  },
  {
    id: 2,
    pageNum: 2,
    section: "Apresentação",
    title: "O CRIADOR POR TRÁS DO MÉTODO",
    subtitle: "CONHEÇA ALEXANDRE FONTINELE, SEU ESTRATEGISTA COMERCIAL",
    content: "Como fundador e estrategista por trás do grupo Fontenelle, Alexandre Fontinele tem dedicado sua carreira a desvendar os gargalos operacionais que fazem as clínicas de luxo perderem fortunas silenciosas nas conversas de Whatsapp. Este manual é o resultado de anos auditando interações reais, redesenhando scripts e transformando recepcionistas comuns em estrategistas altamente persuasivas de fechamento estético. Seu lema de trabalho prega que a venda de estética premium não decorre de ofertas relâmpago, mas do zelo intelectual em guiar a conversa para a consulta médica diagnóstica."
  },
  {
    id: 3,
    pageNum: 3,
    section: "Sumário",
    title: "SUMÁRIO DO SUCESSO COMERCIAL",
    subtitle: "SUA JORNADA DE CONTROLE DE ATENDIMENTO",
    content: "A estrutura deste manual foi milimetricamente dividida em: Módulo 1: A Filosofia do Atendimento Conduzido (pág 4) | Diagnóstico: Os Sintomas do Vácuo Comercial (pág 5) | Módulo 2: O Fluxo das 3 Etapas (Entrada, Condução, Tempo Invisível - pág 6-8) | Módulo 3: Scripts de Atração (pág 9) | Módulo 4: Scripts de Objeções (pág 10) | Módulo 5: Scripts de Agenda (pág 11) | Módulo 6: Scripts de Follow-Up e Resgate (pág 12) | Módulo 7: Scripts de Fechamento (pág 13) | Módulo 8: O Método CIP (Concordar-Identificar-Ponto de Vista - pág 14-15) | Ferramentas: Auditoria Prática Semanais (págs 16-17)"
  },
  {
    id: 4,
    pageNum: 4,
    section: "Filosofia",
    title: "A FILOSOFIA DO ATENDIMENTO CONDUZIDO",
    subtitle: "POR QUE RESPONDER RÁPIDO NÃO GARANTE VENDAS?",
    content: "No bilionário mercado de estética de alto padrão, o atendimento via WhatsApp não deve apenas repassar dados; ele deve espelhar com perfeição a experiência de uma consulta presencial de luxo. A grande mentira do mercado digital é que é preciso apenas responder com velocidade imediata. A verdade? Velocidade sem direção gera commoditização extrema de preços rápidos. Se um lead entra em contato, ele está buscando a cura para uma dor profunda de autoestima. Responder apenas a tabela de preços de forma puramente mecanizada rebaixa sua grife à feira popular."
  },
  {
    id: 5,
    pageNum: 5,
    section: "Diagnóstico",
    title: "SINTOMAS DE UMA CONVERSA SEM DIREÇÃO",
    subtitle: "ONDE SEU CAIXA ESTÁ ESCAPANDO SILENCIOSAMENTE?",
    content: "Como saber se sua recepção está perdendo o leme do contato? Os sintomas são crônicos: 1) O cliente precisa repetir os mesmos sintomas ou queixas várias vezes porque a conversa mudou de consultora sem briefing. 2) O diálogo termina abruptamente em 'vácuo' absoluto logo após o envio do preço seco da tabela. 3) O vendedor tenta justificativas emocionais fracas para tentar se defender ('Desculpe meu sumiço, dia corrido por aqui'). 4) Forçar de maneira deselegante o fechamento estéril com frases engessadas: 'E aí, vamos fechar o preenchimento?'"
  },
  {
    id: 6,
    pageNum: 6,
    section: "Entrada",
    title: "A CHAVE DA ENTRADA E QUALIFICAÇÃO",
    subtitle: "CONDUÇÃO E ATRAÇÃO DE ACORDO COM A BIOLOGIA DE CONVERSA",
    content: "A entrada do atendimento determina se o lead respeitará sua clínica como autoridade científica ou se te usará como balcão de pechincha rápida. A abertura perfeita deve cumprir três funções capitais: Acolher com extrema empatia, Orientar sobre o fluxo futuro de diagnósticos e Conduzir impondo perguntas técnicas. Substitua frases automáticas robotizadas e secas por um acolhimento investigativo sobre a queixa facial ou corporal, separando compradores qualificados de mero tráfego curioso."
  },
  {
    id: 7,
    pageNum: 7,
    section: "Condução",
    title: "O DOMÍNIO DO RITMO OPERACIONAL",
    subtitle: "NUNCA COLOQUE A BOLA NO CAMPO DO PACIENTE",
    content: "Quem pergunta conduz, quem apenas responde passivamente é dominado. Em cada mensagem emitida pela sua recepção, o ponto final deve obrigatoriamente ser uma pergunta de engajamento clínico ou de dupla opção para data de consulta. Se o seu time apenas manda o preço e diz 'Estamos à disposição', ele entregou a iniciativa de bandeja para o lead que sumirá em segundos. Conduzir é guiar a ansiedade da paciente em direção à cadeira da especialista com total autoridade e elegância."
  },
  {
    id: 8,
    pageNum: 8,
    section: "Tempo Invisível",
    title: "A GESTÃO DO TEMPO INVISÍVEL",
    subtitle: "RITMOS DE SELEÇÃO E CADÊNCIA DE REENGAJAMENTO",
    content: "O 'tempo invisível' é a perda paulatina de calor e interesse que ocorre quando o WhatsApp fica gelado entre as respostas da clínica. Mesmo com um primeiro contato instantâneo, atrasar 40 minutos em perguntas subsequentes rompe o fluxo biológico de entusiasmo do cliente. É imperativo desenhar mensagens polidas de transição para transferência de recepção ('Estou te encaminhando para a especialista de agenda... em até 2 minutos ela assume') e fixar alarmes preventivos de reengajamento diário de leads."
  },
  {
    id: 9,
    pageNum: 9,
    section: "Scripts Atração",
    title: "OS SCRIPTS DE PRIMEIRO CONTATO",
    subtitle: "A ARTE DE DESARMAR CURIOSOS DE PREÇO",
    content: "Quando um lead manda apenas 'Valor?' do preenchimento ou da toxina botulínica, ele apenas repete o único padrão que conhece. O papel da consultora Fontenelle Academy é mudar a natureza da discussão. Em vez de despejar os números da tabela que induzem a assustar, responda com acolhimento técnico: investigue se ela quer preenchimento para volumização labial ou pura correção de assimetria labial hereditária. Isso demonstra que a sua clínica vende ciência e resultados, não ampolas avulsas."
  },
  {
    id: 10,
    pageNum: 10,
    section: "Scripts Objeções",
    title: "CONTRAPESOS E NEGOCIAÇÃO PREMIUM",
    subtitle: "COMO CONTORNAR O 'TÁ CARO' SEM DAR DESCONTO RASTEIRO",
    content: "Objeções não são muralhas; são apenas pedidos de socorro por mais clareza de valor biológico. Quando o lead clama 'Está muito caro', ele está traduzindo que o valor percebido de solução ainda é menor do que a dor de desembolsar o montante financeiro. Não dê descontos agressivos que achatam sua margem; em vez disso, ancore o investimento na economia de segurança clínica (evitar sequelas de biossegurança de segunda linha) e agregue bônus funcionais de baixo custo operacional, como uma hidratação em Led facial."
  },
  {
    id: 11,
    pageNum: 11,
    section: "Scripts Agenda",
    title: "AGENDA BLINDADA CONTRA NO-SHOWS",
    subtitle: "NÃO SEJA ESCRAVO DA IMPONTUALIDADE DOS OUTROS",
    content: "O consultório de estética vive da otimização de minutos e setup de salas. Agenda vazia ou furos de última hora drenam o faturamento mensal com esterilização estéril de materiais. O segredo contra furos é a preempção moral: acordar regras estritas de tolerância de 10 minutos ancoradas no respeito com a saúde biológica da paciente. Nunca aceite atrasos grandes alegando 'sem problemas', repita pedagógica e elegantemente que as salas necessitam de cuidados de biossegurança rígidos entre aplicações."
  },
  {
    id: 12,
    pageNum: 12,
    section: "Scripts Follow-up",
    title: "A MINERAÇÃO DE LEADS PERDIDOS",
    subtitle: "O RIQUEZA QUE SOBRA NOS SEUS HISTÓRICOS DE CHAT",
    content: "Mais de 70% do faturamento estagnado das clínicas repousa em leads que simplesmente sumiram no passado por falta de follow-up técnico organizado. Um cliente que orçou mancha facial há 15 dias não deixou de odiar as manchas; ele apenas foi tragado pela rotina pesada. Retome o contato mudando a abordagem fria comercial por carinho diagnóstico: indague como está a evolução do controle de melasma dela e traga um ponto científico. Esse follow-up converte o contato em fechamento ativo."
  },
  {
    id: 13,
    pageNum: 13,
    section: "Scripts Fechamento",
    title: "O FECHAMENTO SUAVE DE DUPLA OPÇÃO",
    subtitle: "MÉTODO DE EMBUTIMENTO DECISÓRIO DE LUXO",
    content: "O maior erro das recepcionistas iniciantes é forçar a barrinha de fechamento no desfecho da conversa perguntando se o cliente de fato deseja fechar a compra hoje. Isso convida ao travamento psicológico de autopreservação econômica. Domine a técnica consolidada da 'Dupla Opção': apresente duas alternativas positivas pré-configuradas pela sua clínica ('Você prefere seu encaixe na terça de manhã ou na quinta à tarde?'). O cliente foca em selecionar a data, decidindo a compra de forma natural."
  },
  {
    id: 14,
    pageNum: 14,
    section: "Método CIP",
    title: "O SAGRADO MÉTODO C.I.P.",
    subtitle: "COMO NEUTRALIZAR QUALQUER IMPASSE FINANCEIRO EM CLÍNICAS",
    content: "Criado especialmente para defender o posicionamento premium de clínicas de alto luxo, o Método CIP consiste em três etapas sequenciais inabaláveis: 1) CONCORDAR com o ponto de vista financeiro da paciente para abaixar sua guarda mental ('Entendo perfeitamente o valor do seu dinheiro e valorizo cada centavo'). 2) IDENTIFICAR o elo técnico entre investimento seguro e biossegurança física original. 3) PONTO DE VISTA decisório técnico comparando a segurança da sua grife contra o risco de sequelas de tratamentos piratas. É o contorno mais elegante do mundo corporativo."
  },
  {
    id: 15,
    pageNum: 15,
    section: "Diagnóstico Huggy",
    title: "AVALIAÇÃO DE ATRITO COMERCIAL",
    subtitle: "DESCUBRA AGORA SE SEU CHAT VIVE PERDENDO CONVERSÕES",
    content: "Execute o nosso teste interativo de atrito e descubra se o seu atendimento sofre de infecções operacionais graves. Uma equipe ocupada não significa necessariamente uma recepção produtiva e lucrativa. Use os 15 critérios objetivos de análise de atritos no início da conversa, durante o desenvolvimento e no tempo invisível. Se a sua pontuação superar 18 pontos, sua clínica está queimando rios de dinheiro diariamente no tráfego pago sem reverter em contratos."
  },
  {
    id: 16,
    pageNum: 16,
    section: "Auditoria Semanal",
    title: "SISTEMA DE AUDITORIA DE 10 CONVERSAS",
    subtitle: "O ROTEIRO DOS EXECUTIVOS PARA CONTROLAR A RECEPÇÃO",
    content: "Para gerenciar com lucidez, é indispensável medir com rigor. Todo gerente de estética premium deve separar 1 hora no final da semana para auditar amostragem aleatória de exatamente 10 logs de conversas completas no WhatsApp. Preencha os 10 quesitos de governança comercial de condução estrita. Meça seu índice de conformidade técnica ideal da clínica. Qualquer número abaixo de 80% indica graves lacunas de treinamento técnico que exigem reciclagem urgente da recepção."
  },
  {
    id: 17,
    pageNum: 17,
    section: "Implantação",
    title: "PLANO DE AÇÃO IMEDIATA: PROGRAMA DE JORNADA",
    subtitle: "OS 5 PASSOS DEFINITIVOS PARA EXECUTAR A PARTIR DE HOJE",
    content: "A teoria só constrói impérios quando acasalada com a implantação feroz. Siga a governança de cinco etapas da Fontenelle Academy para remodelar sua recepção estética hoje: Passo 1: Corrija com precisão a entrada e triagem de queixas. Passo 2: Defina por escrito o próximo passo obrigatório de cada chat. Passo 3: Organize a fita de passagem de contexto do lead. Passo 4: Instaure a rotina de alertas de reengajamento diário. Passo 5: Padronize o manual de treinamento de conformidade comercial mínima da recepção."
  }
];
