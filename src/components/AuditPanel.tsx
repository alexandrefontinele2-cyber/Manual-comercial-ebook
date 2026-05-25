import React, { useState, useMemo } from 'react';
import { auditQuestions, conversationAuditItems } from '../data';
import { ChevronDown, CheckSquare, Sparkles, ShieldAlert, BadgeInfo, FileSpreadsheet, Loader2, RefreshCw } from 'lucide-react';
import { motion } from 'motion/react';

export const AuditPanel: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'diagnostico' | 'auditoria'>('diagnostico');

  // --- States for the 15-ques Diagnostic Friction Test ---
  const [diagnosticScores, setDiagnosticScores] = useState<Record<number, number>>(() => {
    // Initialise all answers as 0 (controlled)
    const initial: Record<number, number> = {};
    auditQuestions.forEach((q) => {
      initial[q.id] = 0;
    });
    return initial;
  });

  const handleDiagnosticSelect = (id: number, value: number) => {
    setDiagnosticScores((prev) => ({
      ...prev,
      [id]: value
    }));
  };

  const totalDiagnosticScore = useMemo(() => {
    return (Object.values(diagnosticScores) as number[]).reduce((sum: number, item: number) => sum + item, 0);
  }, [diagnosticScores]);

  const scoreVerdict = useMemo(() => {
    const score = totalDiagnosticScore;
    if (score <= 8) {
      return {
        level: 'SAUDÁVEL',
        color: 'text-emerald-700 bg-emerald-50 border-emerald-100',
        barColor: 'bg-emerald-600',
        text: 'Sua operação parece ter uma base razoável de organização. Ainda assim, vale revisar os pontos marcados para evitar perdas silenciosas e melhorar consistência.'
      };
    } else if (score <= 18) {
      return {
        level: 'MODERADO (ATRITO OPERACIONAL)',
        color: 'text-yellow-800 bg-yellow-50 border-yellow-105',
        barColor: 'bg-yellow-500',
        text: 'Há sinais claros de atrito operacional. Sua equipe provavelmente trabalha bastante, mas boa parte do esforço está sendo consumidamente perdida por falhas de processo e condução.'
      };
    } else {
      return {
        level: 'CRÍTICO (GARGALOS SEVEROS)',
        color: 'text-red-800 bg-red-50 border-red-100',
        barColor: 'bg-red-600',
        text: 'Sua operação apresenta gargalos relevantes. Nesse cenário, parte massiva das vendas está se perdendo dentro da conversa diária, sem que isso fique evidente para os sócios.'
      };
    }
  }, [totalDiagnosticScore]);

  // --- States for the 10-conversations manager audit checklist ---
  const [auditChecks, setAuditChecks] = useState<Record<number, boolean>>(() => {
    const initial: Record<number, boolean> = {};
    conversationAuditItems.forEach((c) => {
      initial[c.id] = false;
    });
    return initial;
  });

  const handleAuditToggle = (id: number) => {
    setAuditChecks((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const totalAuditCompliance = useMemo(() => {
    const checkedCount = Object.values(auditChecks).filter(Boolean).length;
    return checkedCount * 10; // returns percentual (e.g. 7 * 10 = 70%)
  }, [auditChecks]);

  const resetDiagnostic = () => {
    setDiagnosticScores(() => {
      const initial: Record<number, number> = {};
      auditQuestions.forEach((q) => {
        initial[q.id] = 0;
      });
      return initial;
    });
  };

  const resetAudit = () => {
    setAuditChecks(() => {
      const initial: Record<number, boolean> = {};
      conversationAuditItems.forEach((c) => {
        initial[c.id] = false;
      });
      return initial;
    });
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-6 font-sans">
      
      {/* Tab Switcher */}
      <div className="flex bg-brand-bg p-1.5 rounded-2xl border border-brand-primary/10 self-center">
        <button
          onClick={() => setActiveTab('diagnostico')}
          className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
            activeTab === 'diagnostico'
              ? 'bg-brand-secondary text-white shadow-xs'
              : 'text-brand-primary/80 hover:bg-white/40'
          }`}
        >
          Diagnóstico de Atrito (Friction Test)
        </button>
        <button
          onClick={() => setActiveTab('auditoria')}
          className={`px-6 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all cursor-pointer ${
            activeTab === 'auditoria'
              ? 'bg-brand-secondary text-white shadow-xs'
              : 'text-brand-primary/80 hover:bg-white/40'
          }`}
        >
          Auditor de 10 Conversas
        </button>
      </div>

      {/* --- Tab 1: DIAGNÓSTICO COMERCIAL (Huggy Scorecard) --- */}
      {activeTab === 'diagnostico' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-3">
          
          {/* Left Side: Score Board Gauge */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white p-5 rounded-2.5xl p-6 shadow-sm border border-brand-primary/10 text-center flex flex-col justify-between min-h-[400px]">
              <div>
                <BadgeInfo className="w-6 h-6 text-brand-gold mx-auto mb-3" />
                <h3 className="text-sm font-mono uppercase tracking-widest text-brand-secondary font-bold">
                  Sua Pontuação de Atrito
                </h3>
  
                {/* Score Counter */}
                <div className="text-5xl font-mono text-brand-secondary font-black my-5">
                  {totalDiagnosticScore} <span className="text-xl text-brand-primary/50">/ 30</span>
                </div>

                {/* Score Graphic meter */}
                <div className="w-full bg-brand-bg h-3 rounded-full overflow-hidden mb-6">
                  <div
                    className={`h-full transition-all duration-500 ${scoreVerdict.barColor}`}
                    style={{ width: `${(totalDiagnosticScore / 30) * 100}%` }}
                  />
                </div>

                {/* Structured verdict */}
                <div className={`p-4 rounded-xl border text-xs leading-relaxed text-justify mb-4 transition-all ${scoreVerdict.color}`}>
                  <strong className="block text-center text-xs tracking-wider uppercase font-mono mb-2">
                    Diagnóstico: {scoreVerdict.level}
                  </strong>
                  {scoreVerdict.text}
                </div>
              </div>

              <button
                onClick={resetDiagnostic}
                className="w-full py-2.5 bg-brand-bg text-brand-secondary hover:bg-brand-primary/15 border border-brand-primary/15 rounded-xl text-xs font-mono uppercase font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Zerar Respostas
              </button>
            </div>

            {/* Strategic Roadmap */}
            <div className="bg-brand-secondary text-white p-5 rounded-2.5xl shadow-sm border border-white/5">
              <header className="flex items-center gap-1.5 text-brand-gold text-xs font-mono uppercase font-bold tracking-wider mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Estratégia Fontenelle</span>
              </header>
              <h4 className="text-md font-serif font-bold text-white mb-2 leading-snug">
                Plano de Ação de Implantação
              </h4>
              <p className="text-xs text-brand-bg/85 leading-relaxed text-justify mb-4">
                Sua prioridade deve ser corrigir primeiro a <strong>Entrada e Triagem (Passo 1 ao 5)</strong>, depois estruturar o <strong>Próximo Passo Comercial (Passo 6 ao 10)</strong> e por fim disciplinar o <strong>Tempo Invisível (Passo 11 ao 15)</strong>.
              </p>
              <div className="flex flex-col gap-2 font-mono text-[10px] text-brand-bg">
                <div className="flex gap-2 items-center"><span className="w-5 h-5 bg-brand-gold/15 text-brand-gold font-bold flex items-center justify-center rounded">1</span> Corrigir a Entrada comercial</div>
                <div className="flex gap-2 items-center"><span className="w-5 h-5 bg-brand-gold/15 text-brand-gold font-bold flex items-center justify-center rounded">2</span> Fixar próximo passo em cada chat</div>
                <div className="flex gap-2 items-center"><span className="w-5 h-5 bg-brand-gold/15 text-brand-gold font-bold flex items-center justify-center rounded">3</span> Manter fita de contexto na transação</div>
              </div>
            </div>
          </div>

          {/* Right Side: Questions Matrix (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            
            {/* Header brief */}
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-brand-primary/10">
              <h3 className="text-lg font-serif font-black text-brand-secondary">
                Diagnóstico de Atrito do Atendimento
              </h3>
              <p className="text-xs text-brand-text-light leading-relaxed mt-1">
                Avalie de acordo com a rotina e realidade diária do seu atendimento no WhatsApp de forma sincera. Para cada quesito, selecione o nível de controle da recepção.
              </p>
            </div>

            {/* Questions categorized List */}
            <div className="flex flex-col gap-4 max-h-[700px] overflow-y-auto pr-1">
              
              {/* CATEGORY 1: Entrada do Atendimento */}
              <div className="bg-white rounded-2xl p-4 md:p-5 border border-brand-primary/10">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-3 border-b border-brand-bg pb-2">
                  Etapa 1: Entrada do Atendimento (Início e Acolhimento)
                </h4>
                <div className="flex flex-col gap-4">
                  {auditQuestions.slice(0, 5).map((q) => (
                    <div key={q.id} className="border-b border-brand-bg last:border-0 pb-3 last:pb-0">
                      <p className="text-xs font-mono text-brand-primary mb-1">Quesito #{q.id}</p>
                      <h5 className="text-xs md:text-sm font-bold text-brand-secondary font-sans leading-snug">{q.text}</h5>
                      <p className="text-xs text-brand-text-light leading-normal my-1 text-justify">{q.description}</p>
                      
                      {/* Interactive Radio selectors */}
                      <div className="flex flex-col sm:flex-row gap-2 mt-2">
                        {[
                          { text: 'Sim, acontece com frequência (2 pts)', value: 2 },
                          { text: 'Acontece às vezes (1 pt)', value: 1 },
                          { text: 'Não, sob controle (0 pts)', value: 0 }
                        ].map((choice) => (
                          <button
                            key={choice.value}
                            onClick={() => handleDiagnosticSelect(q.id, choice.value)}
                            className={`flex-1 text-left p-2.5 rounded-lg text-xs leading-none border transition-all ${
                              diagnosticScores[q.id] === choice.value
                                ? 'bg-brand-secondary text-white border-brand-secondary font-medium shadow-2xs'
                                : 'border-brand-primary/10 hover:border-brand-primary/20 hover:bg-brand-bg bg-white text-brand-text'
                            }`}
                          >
                            {choice.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CATEGORY 2: Condução da Conversa */}
              <div className="bg-white rounded-2xl p-4 md:p-5 border border-brand-primary/10">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-3 border-b border-brand-bg pb-2">
                  Etapa 2: Condução da Conversa (Fluxo do Diálogo)
                </h4>
                <div className="flex flex-col gap-4">
                  {auditQuestions.slice(5, 10).map((q) => (
                    <div key={q.id} className="border-b border-brand-bg last:border-0 pb-3 last:pb-0">
                      <p className="text-xs font-mono text-brand-primary mb-1">Quesito #{q.id}</p>
                      <h5 className="text-xs md:text-sm font-bold text-brand-secondary font-sans leading-snug">{q.text}</h5>
                      <p className="text-xs text-brand-text-light leading-normal my-1 text-justify">{q.description}</p>
                      
                      <div className="flex flex-col sm:flex-row gap-2 mt-2">
                        {[
                          { text: 'Sim, frequente (2 pts)', value: 2 },
                          { text: 'Às vezes (1 pt)', value: 1 },
                          { text: 'Não, sob controle (0 pts)', value: 0 }
                        ].map((choice) => (
                          <button
                            key={choice.value}
                            onClick={() => handleDiagnosticSelect(q.id, choice.value)}
                            className={`flex-1 text-left p-2.5 rounded-lg text-xs leading-none border transition-all ${
                              diagnosticScores[q.id] === choice.value
                                ? 'bg-brand-secondary text-white border-brand-secondary font-medium shadow-2xs'
                                : 'border-brand-primary/10 hover:border-brand-primary/20 hover:bg-brand-bg bg-white text-brand-text'
                            }`}
                          >
                            {choice.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* CATEGORY 3: Tempo Invisível */}
              <div className="bg-white rounded-2xl p-4 md:p-5 border border-brand-primary/10">
                <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-brand-gold mb-3 border-b border-brand-bg pb-2">
                  Etapa 3: Tempo Invisível (Vácuo e Demoras)
                </h4>
                <div className="flex flex-col gap-4">
                  {auditQuestions.slice(10, 15).map((q) => (
                    <div key={q.id} className="border-b border-brand-bg last:border-0 pb-3 last:pb-0">
                      <p className="text-xs font-mono text-brand-primary mb-1">Quesito #{q.id}</p>
                      <h5 className="text-xs md:text-sm font-bold text-brand-secondary font-sans leading-snug">{q.text}</h5>
                      <p className="text-xs text-brand-text-light leading-normal my-1 text-justify">{q.description}</p>
                      
                      <div className="flex flex-col sm:flex-row gap-2 mt-2">
                        {[
                          { text: 'Sim, frequente (2 pts)', value: 2 },
                          { text: 'Às vezes (1 pt)', value: 1 },
                          { text: 'Não, sob controle (0 pts)', value: 0 }
                        ].map((choice) => (
                          <button
                            key={choice.value}
                            onClick={() => handleDiagnosticSelect(q.id, choice.value)}
                            className={`flex-1 text-left p-2.5 rounded-lg text-xs leading-none border transition-all ${
                              diagnosticScores[q.id] === choice.value
                                ? 'bg-brand-secondary text-white border-brand-secondary font-medium shadow-2xs'
                                : 'border-brand-primary/10 hover:border-brand-primary/20 hover:bg-brand-bg bg-white text-brand-text'
                            }`}
                          >
                            {choice.text}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* --- Tab 2: AUDITOR DE 10 CONVERSAS --- */}
      {activeTab === 'auditoria' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-1 md:p-3">
          
          {/* Left Side Score Indicator */}
          <div className="lg:col-span-4 flex flex-col gap-4">
            <div className="bg-white p-5 rounded-2.5xl p-6 shadow-sm border border-brand-primary/10 text-center flex flex-col justify-between min-h-[380px]">
              <div>
                <FileSpreadsheet className="w-6 h-6 text-brand-gold mx-auto mb-3" />
                <h3 className="text-sm font-mono uppercase tracking-widest text-brand-secondary font-bold">
                  Conformidade da Amostra
                </h3>

                {/* Score gauge text representation */}
                <div className="text-5xl font-mono text-brand-secondary font-black my-6">
                  {totalAuditCompliance}%
                </div>

                <div className="w-full bg-brand-bg h-3 rounded-full overflow-hidden mb-6">
                  <div
                    className={`h-full transition-all duration-500 ${
                      totalAuditCompliance >= 80 ? 'bg-emerald-600' : totalAuditCompliance >= 50 ? 'bg-yellow-500' : 'bg-red-500'
                    }`}
                    style={{ width: `${totalAuditCompliance}%` }}
                  />
                </div>

                <div className={`p-4 rounded-xl border text-xs leading-relaxed text-justify mb-2`}>
                  <strong className="block text-center text-xs tracking-wider uppercase font-mono mb-2">
                    {totalAuditCompliance >= 80 ? '✓ Alinhamento Premium' : totalAuditCompliance >= 50 ? '⚠ Zona de Risco Estético' : '🛑 Perdas Crônicas'}
                  </strong>
                  Selecione 10 conversas de WhatsApp aleatórias da sua recepcionista esta semana e marque os critérios cumpridos ao lado. O índice mínimo recomendado para clínicas de alta conversão é de <strong>80% de conformidade</strong>.
                </div>
              </div>

              <button
                onClick={resetAudit}
                className="w-full py-2.5 bg-brand-bg text-brand-secondary hover:bg-brand-primary/15 border border-brand-primary/15 rounded-xl text-xs font-mono uppercase font-bold tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-98"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Limpar Auditoria
              </button>
            </div>
          </div>

          {/* Right Side Audit Form (8 Cols) */}
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="bg-white p-5 rounded-2xl shadow-sm border border-brand-primary/10">
              <h3 className="text-lg font-serif font-black text-brand-secondary">
                Planilha Virtual de Auditoria de Conversas
              </h3>
              <p className="text-xs text-brand-text-light leading-relaxed mt-1">
                A aplicação regular deste checklist semanal blinda a governança do seu time comercial e garante que nenhum lead seja abandonado no meio da negociação.
              </p>
            </div>

            {/* Checklist Matrix */}
            <div className="bg-white p-5 rounded-2xl shadow-xs border border-brand-primary/10 flex flex-col gap-3">
              {conversationAuditItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleAuditToggle(item.id)}
                  className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between transition-all cursor-pointer ${
                    auditChecks[item.id]
                      ? 'border-emerald-500 bg-emerald-500/5 text-brand-secondary'
                      : 'border-brand-primary/10 hover:border-brand-primary/30 hover:bg-brand-bg bg-white text-brand-text'
                  }`}
                >
                  <div className="flex items-center gap-3 pr-2">
                    <div className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all ${
                      auditChecks[item.id] ? 'bg-emerald-600 border-emerald-600' : 'border-brand-primary/30'
                    }`}>
                      {auditChecks[item.id] && <span className="text-white text-xs">✓</span>}
                    </div>
                    <span className="text-xs md:text-sm font-medium leading-relaxed font-sans select-none">{item.text}</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-gold uppercase shrink-0">
                    Cenário #{item.id}
                  </span>
                </button>
              ))}
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
