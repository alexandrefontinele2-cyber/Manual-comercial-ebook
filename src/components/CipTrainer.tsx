import React, { useState } from 'react';
import { Logo } from './Logo';
import { Sparkles, MessageCircle, ArrowRight, CheckCircle2, AlertCircle, RotateCcw, Trophy, Brain } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SimulatorScenario {
  id: number;
  title: string;
  clientMessage: string;
  concordarOptions: { text: string; score: number; why: string }[];
  identificarOptions: { text: string; score: number; why: string }[];
  pontoVistaOptions: { text: string; score: number; why: string }[];
}

const trainerScenarios: SimulatorScenario[] = [
  {
    id: 1,
    title: "Impasse: Objeção de Preço ('O Concorrente cobra metade')",
    clientMessage: "Achei o protocolo de fios de sustentação muito caro. Na outra clínica da esquina me cobraram a metade do preço.",
    concordarOptions: [
      {
        text: "Maria, eu concordo plenamente com o seu ponto de vista. Eu também valorizo muito cada centavo que invisto no meu próprio bem-estar, saúde e beleza.",
        score: 10,
        why: "Perfeito! Acolhe de forma empática a importância que ela dá ao dinheiro sem polemizar ou criar resistência mecânica inicial."
      },
      {
        text: "Mas o nosso serviço é muito melhor que o deles! Eles usam material vencido de segunda linha e por isso cobram barato.",
        score: 2,
        why: "Ruim. Postura atacante que destrói a ética, cria debate imediato e faz o cliente rechaçar sua justificativa como arrogância."
      },
      {
        text: "Não fazemos comparação de preços. O atendimento de luxo tem o seu valor e não podemos diminuir por causa de pechincha.",
        score: 4,
        why: "Rígido demais. Afasta a cliente e soa arrogante, matando o acolhimento primordial do ambiente de estética premium."
      }
    ],
    identificarOptions: [
      {
        text: "Mas me permita te propor um questionamento técnico honesto: você concorda que o investimento real que fazemos na nossa saúde não depende apenas do valor impresso na nota fiscal, mas sim do resultado previsível e da segurança biológica total que o especialista entrega?",
        score: 10,
        why: "Espetacular! Conecta o preço ao conceito técnico-biológico da integridade física e do respaldo do especialista clínico."
      },
      {
        text: "Pense comigo: de que adianta pagar barato se depois o seu rosto vai ficar inflamado ou dar necrose e você terá que refazer aqui gastando o dobro?",
        score: 5,
        why: "Apelação para o medo de forma ríspida e terrorista demais, o que pode assustar a paciente e associar sua clínica a estresses de necrose."
      },
      {
        text: "Considere que nós parcelamos em até 10 vezes no cartão de crédito, o que deixa a parcela suave no seu bolso todo mês.",
        score: 3,
        why: "Desvio precipitado focado no parcelamento sem fazer o cliente entender primeiro o valor implícito do seu produto premium."
      }
    ],
    pontoVistaOptions: [
      {
        text: "Se você faz o procedimento em um local de baixa qualidade que utiliza fios de segunda linha sem regulação de Anvisa, o barato sai absurdamente caro. Aqui na Fontenelle, nós garantimos médicos especialistas e acompanhamento diário ativo pós-procedimento até sua total recuperação de autoestima. Faz sentido para você priorizar hoje a segurança intocável do seu próprio rosto?",
        score: 10,
        why: "Conclusão majestosa! Defende a autoridade médica e encerra com pergunta decisiva comparando a proteção física facial ao amadorismo do mercado."
      },
      {
        text: "Por isso, o valor do concorrente é só enganação. Venha fazer conosco que nós te daremos uma hidratação de Led cortesia para você fechar o preenchimento agora. Que tal?",
        score: 4,
        why: "Rebaixa o tom clínico da conversa a uma feira popular de brindes, dissipando toda a autoridade científica conquistada anteriormente."
      },
      {
        text: "A nossa recepção é equipada com café gourmet, e fazermos o contorno de rugas com as melhores agulhas importadas. Podemos fechar?",
        score: 5,
        why: "Superficial. Focar no café em vez do suporte médico ou biossegurança clínica enfraquece o verdadeiro fator premium de saúde."
      }
    ]
  },
  {
    id: 2,
    title: "Impasse: Pedido de Consulta Avaliativa de Graça",
    clientMessage: "Queria passar aí na clínica só para a doutora dar uma olhadinha na minha pele rápida de graça, pode ser?",
    concordarOptions: [
      {
        text: "Entendo perfeitamente, Maria! Realmente seria muito prático dar apenas uma passada rápida para receber um conselho inicial sem burocracias de agenda.",
        score: 10,
        why: "Excelente. Concorda com o sentimento de conveniência e facilidade da paciente sem dar a resposta afirmativa de consulta grátis."
      },
      {
        text: "Infelizmente não fazemos consulta de graça, pois o tempo da médica custa muito caro e o código de ética proíbe.",
        score: 4,
        why: "Frio e institucional demais. Coloca uma barreira robótica agressiva que desencoraja o avanço clínico."
      },
      {
        text: "Pode passar aqui sim de graça que a doutora olha em 5 minutinhos no corredor da recepção.",
        score: 1,
        why: "Desastroso! Destrói a seriedade científica da clínica, faz o profissional parecer desvalorizado e atrai leads oportunistas."
      }
    ],
    identificarOptions: [
      {
        text: "Agora, me diga uma coisa: para nós fazermos uma análise responsável, científica e segura de uma estrutura tão sensível quanto a do seu rosto, você concorda que é indispensável fazer um exame diagnóstico robusto com scanner facial óptico e laudo individualizado?",
        score: 10,
        why: "Sensacional! Eleva a mera 'olhadinha' a um exame de alta tecnologia diagnóstica com scanner e planejamento."
      },
      {
        text: "Uma consulta rápida de corredor não tem eficácia nenhuma para mapear melasma ou rugas profundas no seu rosto.",
        score: 6,
        why: "Verdadeiro, mas o tom soa um tanto repressivo e professoral direto para o lead."
      },
      {
        text: "Nós cobramos a taxa de R$ 150 porque as salas de biossegurança exigem higienização e descartáveis estéreis a cada visita.",
        score: 5,
        why: "Justificativa puramente de custos internos que não transpõe valor palpável para a melhoria da autoestima da paciente."
      }
    ],
    pontoVistaOptions: [
      {
        text: "Por conta disso, nossa consulta diagnóstica de alta precisão tem um investimento simbólico de R$ XX. Mas para viabilizar seu início imediato, caso você decida fechar seu plano de rejuvenescimento no mesmo dia, nós deduzimos 100% deste valor da consulta no seu tratamento. Vamos separar seu horário na terça-feira às 14h ou na quinta às 10h?",
        score: 10,
        why: "Gênio! Protege a consulta, reverte o custo como abatimento futuro no plano final e finaliza com agendamento de dupla opção."
      },
      {
        text: "Então, para dar essa olhada nós precisamos que você pague a taxa de consulta antes de entrar de modo algum para a sala da doutora, ok?",
        score: 3,
        why: "Postura antipática focado em cobrar dinheiro no guichê de forma seca, quebrando todas as percepções estéticas de luxo."
      },
      {
        text: "Infelizmente não há nada que eu possa fazer se você não pagar. Fico no seu aguardo caso mude de ideia e resolva fazer de modo profissional.",
        score: 2,
        why: "Desprezo comercial impaciente que queima uma potencial paciente premium de forma precoce."
      }
    ]
  }
];

export const CipTrainer: React.FC = () => {
  const [currentScenarioIdx, setCurrentScenarioIdx] = useState<number>(0);
  const [stage, setStage] = useState<'intro' | 'concordar' | 'identificar' | 'ponto_de_vista' | 'results'>('intro');
  const [chatMessages, setChatMessages] = useState<{ sender: 'client' | 'advisor' | 'system'; text: string }[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ step: string; text: string; score: number; why: string }[]>([]);
  const [accumulatedScore, setAccumulatedScore] = useState<number>(0);

  const scenario = trainerScenarios[currentScenarioIdx];

  const handleStart = () => {
    setChatMessages([
      { sender: 'client', text: scenario.clientMessage }
    ]);
    setSelectedAnswers([]);
    setAccumulatedScore(0);
    setStage('concordar');
  };

  const handleSelectOption = (option: { text: string; score: number; why: string }) => {
    // 1. Add agent message to the mock WhatsApp stream
    setChatMessages((prev) => [
      ...prev,
      { sender: 'advisor', text: option.text }
    ]);

    // 2. Log selection and update points
    setSelectedAnswers((prev) => [
      ...prev,
      { step: stage.toUpperCase(), text: option.text, score: option.score, why: option.why }
    ]);
    setAccumulatedScore((prev) => prev + option.score);

    // 3. Drive pipeline forward
    if (stage === 'concordar') {
      setStage('identificar');
    } else if (stage === 'identificar') {
      setStage('ponto_de_vista');
    } else if (stage === 'ponto_de_vista') {
      // Complete!
      setTimeout(() => {
        setChatMessages((prev) => [
          ...prev,
          { sender: 'system', text: `Treino concluído! Método CIP finalizado com sucesso.` }
        ]);
        setStage('results');
      }, 800);
    }
  };

  const handleReset = () => {
    setStage('intro');
    setChatMessages([]);
    setSelectedAnswers([]);
    setAccumulatedScore(0);
  };

  const handleSwitchScenario = (idx: number) => {
    setCurrentScenarioIdx(idx);
    setStage('intro');
    setChatMessages([]);
    setSelectedAnswers([]);
    setAccumulatedScore(0);
  };

  return (
    <div className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-4 font-sans">
      
      {/* 🧭 Left Column Coach Controls (6 Cols) */}
      <div className="lg:col-span-6 flex flex-col gap-4">
        
        {/* Scenario Selection Cards list */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-brand-primary/10">
          <header className="flex items-center gap-2 mb-3 pb-3 border-b border-brand-bg">
            <Brain className="w-4 h-4 text-brand-gold" />
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-secondary font-bold">
              Escolher Desafio do Lead
            </h3>
          </header>
          <div className="flex flex-col gap-2">
            {trainerScenarios.map((sc, index) => (
              <button
                key={sc.id}
                onClick={() => handleSwitchScenario(index)}
                disabled={stage !== 'intro'}
                className={`w-full text-left p-2.5 rounded-lg text-xs transition-all border ${
                  currentScenarioIdx === index
                    ? 'border-brand-gold bg-brand-bg text-brand-secondary font-semibold'
                    : 'border-brand-primary/10 hover:border-brand-primary/30 text-brand-text'
                } disabled:opacity-60`}
              >
                {sc.title}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Coach Content Container */}
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-brand-primary/10 flex-1 flex flex-col justify-between">
          <AnimatePresence mode="wait">
            {stage === 'intro' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex-1 flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4">
                    <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 bg-brand-gold/15 text-brand-gold rounded font-bold">
                      Treinamento Interativo
                    </span>
                    <h2 className="text-xl font-serif font-black text-brand-secondary mt-2">
                      Domine o Método CIP do Estrategista Alexandre Fontinele
                    </h2>
                  </div>
                  <p className="text-sm text-brand-text-light leading-relaxed mb-4">
                    O <strong>Método CIP (Concordar, Identificar e Ponto de Vista)</strong> é a ferramenta mais elegante criada para dissolver impasses sobre preço alto sem ferir a autoridade da sua clínica estética.
                  </p>
                  <p className="text-xs text-brand-primary/75 leading-relaxed bg-brand-bg p-3.5 rounded-xl border-l-2 border-brand-gold mb-4">
                    Neste simulador, você enfrentará queixas espinhosas e deve escolher blocos que neutralizem gradativamente as defesas da paciente até selar o interesse definitivo.
                  </p>
                </div>

                <button
                  onClick={handleStart}
                  className="w-full py-3 bg-brand-secondary text-white hover:bg-brand-secondary/95 text-sm uppercase tracking-wider font-bold rounded-xl flex items-center justify-center gap-2 fontenelle-gold-glow cursor-pointer transition-all active:scale-98"
                >
                  Iniciar Simulação Ativa
                  <ArrowRight className="w-4 h-4 text-brand-gold" />
                </button>
              </motion.div>
            )}

            {/* CONCORDAR STAGE */}
            {stage === 'concordar' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 bg-yellow-500/15 text-yellow-600 rounded font-bold">
                    Passo 1 de 3: Concordar (C)
                  </span>
                  <h3 className="text-md font-serif font-bold text-brand-secondary mt-2">
                    Abaixe a Guarda Emocional do Cliente
                  </h3>
                  <p className="text-xs text-brand-text-light my-2 leading-relaxed">
                    Sua primeira prioridade é <strong className="text-brand-gold">Concordar com o sentimento de zelo financeiro</strong> do lead. Validando a cautela dela, você elimina qualquer atrito defensivo e cria um canal de escuta receptiva.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {scenario.concordarOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(opt)}
                      className="text-left p-3 rounded-xl border border-brand-primary/10 hover:border-brand-gold hover:bg-brand-bg/40 text-xs text-brand-text leading-relaxed transition-all cursor-pointer font-sans"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* IDENTIFICAR STAGE */}
            {stage === 'identificar' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 bg-brand-gold/15 text-brand-gold rounded font-bold">
                    Passo 2 de 3: Identificar (I)
                  </span>
                  <h3 className="text-md font-serif font-bold text-brand-secondary mt-2">
                    Identifique a Relação de Valor Biológico
                  </h3>
                  <p className="text-xs text-brand-text-light my-2 leading-relaxed">
                    Agora, desloque o foco do montante financeiro para a <strong className="text-brand-gold">relação de integridade do resultado</strong>. Faça uma pergunta que confronte se o preço em papel vale mais do que a segurança biológica do rosto.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {scenario.identificarOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(opt)}
                      className="text-left p-3 rounded-xl border border-brand-primary/10 hover:border-brand-gold hover:bg-brand-bg/40 text-xs text-brand-text leading-relaxed transition-all cursor-pointer font-sans"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* PONTO DE VISTA STAGE */}
            {stage === 'ponto_de_vista' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-4"
              >
                <div>
                  <span className="text-[10px] uppercase font-mono tracking-widest px-2 py-0.5 bg-blue-100 text-brand-secondary rounded font-bold">
                    Passo 3 de 3: Ponto de Vista (P)
                  </span>
                  <h3 className="text-md font-serif font-bold text-brand-secondary mt-2">
                    Impugne o Risco e Apresente a Conclusão Técnica
                  </h3>
                  <p className="text-xs text-brand-text-light my-2 leading-relaxed">
                    Finalize prescrevendo sua <strong className="text-brand-gold">autoridade inegociável</strong> em biossegurança e suporte pós-procedimento. Reencaminhe para agendamento presencial usando fechamento bimodal de datas.
                  </p>
                </div>

                <div className="flex flex-col gap-3">
                  {scenario.pontoVistaOptions.map((opt, i) => (
                    <button
                      key={i}
                      onClick={() => handleSelectOption(opt)}
                      className="text-left p-3 rounded-xl border border-brand-primary/10 hover:border-brand-gold hover:bg-brand-bg/40 text-xs text-brand-text leading-relaxed transition-all cursor-pointer font-sans"
                    >
                      {opt.text}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* RESULTS SCREEN */}
            {stage === 'results' && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-4 justify-between"
              >
                <div>
                  <div className="text-center py-4 bg-emerald-50 rounded-2xl border border-emerald-100 mb-4">
                    <Trophy className="w-12 h-12 text-brand-gold mx-auto mb-2 animate-bounce" />
                    <h3 className="text-md font-serif font-bold text-emerald-800">Cenário Concluído com Sucesso!</h3>
                    <div className="text-3xl font-mono text-emerald-700 font-extrabold mt-1">
                      {accumulatedScore} / 30 Pontos
                    </div>
                    <span className="text-[10px] font-mono tracking-widest text-emerald-600 font-bold uppercase mt-1 block">
                      {accumulatedScore >= 25 ? '💥 Desempenho Consultor Prime' : accumulatedScore >= 15 ? '📈 Desempenho Comercial' : '⚠️ Necessita Revisão'}
                    </span>
                  </div>

                  <h4 className="text-xs font-mono uppercase tracking-wider text-brand-secondary font-bold mb-2">
                    Análise Fina de Escolhas:
                  </h4>
                  <div className="flex flex-col gap-2 max-h-48 overflow-y-auto pr-1">
                    {selectedAnswers.map((ans, i) => (
                      <div key={i} className="p-2.5 rounded bg-brand-bg text-xs border border-brand-primary/5">
                        <span className="font-mono text-[9px] px-1.5 py-0.5 bg-brand-secondary text-white rounded font-bold mr-2">
                          {ans.step}
                        </span>
                        <strong className="text-brand-gold">+{ans.score} Pontos:</strong>
                        <p className="mt-1 text-xs text-brand-text font-sans leading-relaxed selection:bg-brand-gold/20">
                          {ans.why}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleReset}
                  className="w-full mt-4 py-3 bg-brand-bg text-brand-secondary hover:bg-brand-primary/10 border border-brand-primary/20 text-xs font-mono uppercase tracking-wider font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Testar Outro Argumento / Cenário
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* 📱 Right Column Mock WhatsApp Stream Display (6 Cols) */}
      <div className="lg:col-span-6 flex flex-col">
        <div className="w-full bg-[#E5DDD5] rounded-3xl border shadow-lg overflow-hidden border-brand-primary/10 flex flex-col justify-between" style={{ height: 600 }}>
          
          {/* Header of simulated WhatsApp */}
          <header className="bg-brand-secondary px-4 py-2.5 flex items-center justify-between shadow-sm shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-brand-bg flex items-center justify-center text-brand-secondary font-mono text-sm font-extrabold shadow-inner border border-brand-gold/15 select-none">
                MC
              </div>
              <div>
                <p className="text-xs font-bold text-white leading-tight">Maria - Lead Estética</p>
                <span className="text-[9px] text-brand-gold font-mono uppercase tracking-wider block">Estética Facial Premium</span>
              </div>
            </div>
            
            <div className="bg-[#128C7E] px-2 py-0.5 rounded text-[9px] font-mono font-bold text-white tracking-wide">
              MÉTODO CIP
            </div>
          </header>

          {/* Interactive message body area */}
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5" style={{ backgroundImage: "radial-gradient(#dfdcd6 10%, transparent 10%)", backgroundSize: "12px 12px" }}>
            {chatMessages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-brand-primary/50">
                <MessageCircle className="w-10 h-10 mb-2 text-brand-gold opacity-50" />
                <p className="text-xs font-sans italic max-w-xs">
                  Inicie a simulação comercial ao lado para povoar as mensagens do atendimento de alto padrão.
                </p>
              </div>
            ) : (
              chatMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`max-w-[85%] rounded-2xl p-3 text-xs shadow-xs transition-all animate-fade-in ${
                    msg.sender === 'client'
                      ? 'bg-white text-brand-text self-start rounded-tl-none border border-brand-primary/5'
                      : msg.sender === 'advisor'
                      ? 'bg-[#DCF8C6] text-brand-text self-end rounded-tr-none border border-[#c1e6a3]'
                      : 'bg-brand-secondary/90 text-white self-center text-[10px] font-mono py-1 px-3.5 tracking-wider uppercase opacity-85 rounded-full'
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line font-sans select-all font-medium">
                    {msg.text}
                  </p>
                  {msg.sender === 'advisor' && (
                    <div className="flex items-center justify-end gap-1 mt-1 font-mono text-[9px] text-emerald-800">
                      <span>✓✓ Entregue</span>
                    </div>
                  )}
                  {msg.sender === 'client' && (
                    <div className="flex items-center justify-end gap-1 mt-1 font-mono text-[9px] text-brand-primary/50">
                      <span>✓✓ Lido</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>

          {/* WhatsApp Text Entry Simulation box */}
          <footer className="bg-[#F0F0F0] px-4 py-3 border-t border-brand-primary/5 flex items-center gap-2 shrink-0 select-none">
            <div className="flex-1 bg-white px-3.5 py-2.5 rounded-2xl border border-brand-primary/10 text-[11px] text-brand-primary/45 italic font-sans">
              {stage === 'results' ? 'Atendimento Concluído' : stage === 'intro' ? 'Aguardando início...' : 'Selecione a resposta ideal ao lado no painel do treinador...'}
            </div>
            <div className="w-9 h-9 rounded-full bg-brand-secondary flex items-center justify-center text-white cursor-pointer select-none">
              <MessageCircle className="w-4 h-4 text-brand-gold" />
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};
