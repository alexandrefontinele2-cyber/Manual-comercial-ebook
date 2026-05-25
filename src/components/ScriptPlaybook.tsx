import React, { useState, useMemo } from 'react';
import { scriptScenarios } from '../data';
import { ScriptScenario } from '../types';
import { Search, Copy, Check, Filter, AlertTriangle, Sparkles, BookOpen, UserCheck, HelpCircle } from 'lucide-react';

export const ScriptPlaybook: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<number | null>(null);

  const categories = [
    { value: 'ALL', label: 'Todos os Cenários (33)' },
    { value: 'A', label: 'A: Contato Inicial' },
    { value: 'B', label: 'B: Objeções Financeiras' },
    { value: 'C', label: 'C: Agenda e Imprevistos' },
    { value: 'D', label: 'D: Follow-Up & Resgates' },
    { value: 'E', label: 'E: Postura & Limites' },
    { value: 'F', label: 'F: Fechamentos de Luxo' }
  ];

  // Filter scripts based on categories and search queries
  const filteredScenarios = useMemo(() => {
    return scriptScenarios.filter((sc) => {
      const matchCat = selectedCategory === 'ALL' || sc.category === selectedCategory;
      const matchSearch =
        sc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sc.correctApproach.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sc.wrongApproach.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (sc.tip && sc.tip.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });
  }, [selectedCategory, searchQuery]);

  const handleCopy = (text: string, id: number) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-6">
      {/* Search and Category Filtering Bar */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-brand-primary/10 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:w-1/3 relative">
          <input
            type="text"
            id="search-scenarios"
            placeholder="Pesquisar por queixa, script ou dica..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-brand-bg/40 border border-brand-primary/15 rounded-xl text-sm text-brand-text placeholder-brand-primary/55 focus:outline-none focus:ring-1 focus:ring-brand-gold focus:border-brand-gold"
          />
          <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-brand-primary/50" />
        </div>

        {/* Categories selector tags */}
        <div className="w-full md:w-2/3 flex flex-wrap gap-2 justify-start md:justify-end">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat.value
                  ? 'bg-brand-secondary text-white shadow-sm font-semibold'
                  : 'bg-brand-bg text-brand-primary hover:bg-brand-primary/10'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Playbook Layout */}
      <div className="flex flex-col gap-6">
        {filteredScenarios.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-brand-primary/10">
            <Filter className="w-10 h-10 text-brand-primary/30 mx-auto mb-3" />
            <h3 className="text-lg font-serif font-semibold text-brand-secondary">Nenhum cenário encontrado</h3>
            <p className="text-sm text-brand-primary/70 mt-1">Experimente remover alguns termos ou mudar o filtro de categoria.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {filteredScenarios.map((scenario) => (
              <div
                key={scenario.id}
                id={`scenario-card-${scenario.id}`}
                className="bg-white rounded-2xl p-5 md:p-6 shadow-xs border border-brand-primary/10 hover:shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Category Pill and Index Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3 border-b border-brand-bg pb-3">
                    <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-1 bg-brand-primary/10 text-brand-secondary rounded-md font-semibold">
                      Cat {scenario.category} • {scenario.categoryLabel}
                    </span>
                    <span className="text-[11px] font-mono text-brand-gold font-bold">
                      Cenário #{scenario.id}
                    </span>
                  </div>

                  {/* Title of the Scenario */}
                  <h3 className="text-md md:text-lg font-serif font-bold text-brand-text mb-4 flex items-start gap-2">
                    <span className="text-brand-gold font-sans shrink-0">Q.</span>
                    <span>{scenario.title}</span>
                  </h3>

                  {/* 🛑 WRONG METHOD BLOCK */}
                  <div className="bg-red-50/70 border border-red-100 rounded-xl p-4 mb-4">
                    <header className="flex items-center gap-1.5 text-red-700 text-xs font-bold uppercase tracking-wider mb-2">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                      <span>O que NÃO praticar (Abordagem Errada)</span>
                    </header>
                    <p className="text-xs text-brand-text/90 italic font-mono bg-white/40 p-2 rounded border border-red-50 mb-2 select-all">
                      {scenario.wrongApproach}
                    </p>
                    <div className="flex items-start gap-1 p-1 bg-red-100/30 rounded">
                      <HelpCircle className="w-3.5 h-3.5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-xs text-red-800 leading-relaxed font-sans">
                        <strong className="font-semibold">Por que falha:</strong> {scenario.whyWrong}
                      </p>
                    </div>
                  </div>

                  {/* ✨ APPROVED ACADEMY METHOD BLOCK */}
                  <div className="bg-brand-bg/60 border-2 border-brand-gold/20 rounded-xl p-4 md:p-5 relative overflow-hidden">
                    {/* Tiny visual sparkle corner background decorative */}
                    <div className="absolute right-2 top-2 opacity-10">
                      <Sparkles className="w-10 h-10 text-brand-gold animate-pulse" />
                    </div>

                    <header className="flex items-center gap-1.5 text-brand-secondary text-xs font-bold uppercase tracking-wider mb-2">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Script recomendado (Abordagem Fontenelle)</span>
                    </header>
                    
                    <div className="bg-white border border-brand-gold/15 p-3 rounded-lg shadow-2xs font-sans text-sm text-brand-text leading-relaxed font-medium mb-3 select-all">
                      {scenario.correctApproach}
                    </div>

                    <div className="flex items-start gap-1.5 p-2 bg-yellow-500/5 rounded border border-brand-gold/10">
                      <UserCheck className="w-3.5 h-3.5 text-brand-gold shrink-0 mt-0.5" />
                      <p className="text-xs text-brand-secondary leading-relaxed font-sans">
                        <strong className="font-semibold text-brand-gold">Neuro-Venda:</strong> {scenario.whyCorrect}
                      </p>
                    </div>
                  </div>

                  {/* Strategist tip if exists */}
                  {scenario.tip && (
                    <div className="mt-4 p-3 bg-brand-primary/5 rounded-lg border-l-2 border-brand-primary text-xs leading-relaxed text-brand-text-light font-sans flex gap-2">
                      <span className="font-mono font-bold text-[#D6B36A] uppercase shrink-0">Dica:</span>
                      <p>{scenario.tip}</p>
                    </div>
                  )}
                </div>

                {/* Copy script button area */}
                <div className="mt-5 pt-3 border-t border-brand-bg flex items-center justify-end">
                  <button
                    onClick={() => handleCopy(scenario.correctApproach.replace(/"/g, ''), scenario.id)}
                    className={`flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all ${
                      copiedId === scenario.id
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-brand-secondary text-white hover:bg-brand-secondary/95 fontenelle-gold-glow'
                    }`}
                  >
                    {copiedId === scenario.id ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copiar Script Oficial
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
