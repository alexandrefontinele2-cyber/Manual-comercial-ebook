import React, { useState } from 'react';
import { Logo } from './components/Logo';
import { EbookReader } from './components/EbookReader';
import { ScriptPlaybook } from './components/ScriptPlaybook';
import { CipTrainer } from './components/CipTrainer';
import { AuditPanel } from './components/AuditPanel';
import { AuthorBio } from './components/AuthorBio';
import { BookOpen, Sparkles, Brain, FileSpreadsheet, User, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type AppTab = 'ebook' | 'playbook' | 'trainer' | 'audit' | 'author';

export default function App() {
  const [activeTab, setActiveTab] = useState<AppTab>('ebook');

  const navigationItems = [
    { id: 'ebook', label: 'Manual E-Book', icon: BookOpen, desc: '17 Páginas Completas' },
    { id: 'playbook', label: '33 Cenários Práticos', icon: Sparkles, desc: 'Central do Copiar Script' },
    { id: 'trainer', label: 'Simulador CIP', icon: Brain, desc: 'Treinamento de Diálogo' },
    { id: 'audit', label: 'Auditoria & Diagnóstico', icon: FileSpreadsheet, desc: 'Indicadores Comercial' },
    { id: 'author', label: 'O Criador do Método', icon: User, desc: 'Alexandre Fontinele' }
  ] as const;

  return (
    <div className="min-h-screen bg-brand-bg text-brand-text flex flex-col justify-between selection:bg-brand-gold/20 scroll-smooth">
      
      {/* 👑 Top Luxurious Brand Header */}
      <header className="bg-brand-secondary text-white py-6 px-4 md:px-8 shadow-md border-b border-brand-gold/15 relative z-10 fontenelle-gradient">
        {/* Decorative thin gold top border */}
        <div className="absolute top-0 inset-x-0 h-1 bg-brand-gold" />
        
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <Logo variant="dark" size={75} className="shrink-0" />
            <div className="text-center sm:text-left transition-all">
              <span className="text-[10px] font-mono tracking-[4px] text-brand-gold font-bold uppercase">
                Estética Premium & Conversão de Alto Impacto
              </span>
              <h1 className="text-2xl font-serif font-bold tracking-tight text-white leading-tight">
                Fontenelle Academy
              </h1>
              <p className="text-[11px] text-brand-primary/65 font-sans mt-0.5 max-w-sm hidden md:block">
                Mentoria, Consultoria e Treinamento Comercial Estratégico de Elite para Clínicas de Estética.
              </p>
            </div>
          </div>

          {/* Quick Support Badge */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[10px] text-brand-bg font-mono uppercase tracking-wider font-semibold">
            <span className="w-2 h-2 rounded-full bg-brand-gold animate-ping shrink-0" />
            <span>Versão Comercial Interativa</span>
          </div>
        </div>
      </header>

      {/* 🧭 Elegant Navigation Tabs bar */}
      <div className="bg-white border-b border-brand-primary/10 py-1.5 px-4 md:px-8 shadow-xs sticky top-0 z-20">
        <div className="max-w-7xl mx-auto flex justify-start lg:justify-center overflow-x-auto gap-2 no-scrollbar scroll-smooth">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isSelected = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all font-sans text-left shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-secondary text-white shadow-sm scale-102 border-b border-brand-gold/25'
                    : 'text-brand-primary hover:bg-brand-bg/60 hover:text-brand-secondary'
                }`}
              >
                <div className={`p-1.5 rounded-lg transition-colors ${
                  isSelected ? 'bg-brand-gold text-brand-secondary' : 'bg-brand-bg text-brand-primary'
                }`}>
                  <Icon className="w-4 h-4" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-semibold uppercase tracking-wider">{item.label}</span>
                  <span className={`text-[9px] font-mono ${isSelected ? 'text-brand-gold' : 'text-brand-primary/60'}`}>
                    {item.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 🎭 Core Workspace Canvas Panel */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-8 my-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="w-full"
          >
            {activeTab === 'ebook' && <EbookReader />}
            {activeTab === 'playbook' && <ScriptPlaybook />}
            {activeTab === 'trainer' && <CipTrainer />}
            {activeTab === 'audit' && <AuditPanel />}
            {activeTab === 'author' && <AuthorBio />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* 🏆 Gorgeous Clean Brand Footer */}
      <footer className="bg-brand-secondary text-white border-t border-brand-gold/15 py-8 px-6 mt-12 overflow-hidden relative fontenelle-gradient">
        {/* Subtle decorative elements */}
        <div className="absolute right-0 bottom-0 translate-x-20 translate-y-20 opacity-5 blur-sm">
          <Logo variant="dark" size={300} />
        </div>

        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 relative z-10 font-sans text-center md:text-left select-none">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <Logo variant="mono" size={55} className="shrink-0" />
            <div>
              <p className="text-xs text-brand-gold font-mono tracking-widest uppercase font-bold">
                Manual de Condução WhatsApp v1.5
              </p>
              <p className="text-[11px] text-brand-bg/50 mt-1 max-w-md">
                Propriedade intelectual exclusiva da Fontenelle Academy. Aplicação compulsória para recepção, comercial e assessores médicos.
              </p>
            </div>
          </div>

          <div className="text-center md:text-right select-none">
            <p className="text-xs text-brand-bg/75">
              &copy; {new Date().getFullYear()} Fontenelle Academy. Todos os direitos reservados.
            </p>
            <p className="text-[10px] text-brand-gold/60 font-mono tracking-wider mt-1 uppercase">
              Estratégia, Zelo & Alta Conversão
            </p>
          </div>
        </div>
      </footer>

    </div>
  );
}
