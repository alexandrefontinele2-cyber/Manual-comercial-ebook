import React, { useState, useMemo } from 'react';
import { ebookChapters } from '../data';
import { Logo } from './Logo';
import { ChevronLeft, ChevronRight, BookOpen, Search, ArrowRight, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const EbookReader: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [textSize, setTextSize] = useState<'sm' | 'base' | 'lg'>('base');

  const activePage = ebookChapters[currentPage];

  const handleNext = () => {
    if (currentPage < ebookChapters.length - 1) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  // Filter book chapters based on search query
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];
    return ebookChapters.filter(
      (chapter) =>
        chapter.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chapter.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        chapter.content.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  // Handle click on search result
  const jumpToPage = (index: number) => {
    setCurrentPage(index);
    setSearchQuery('');
  };

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col lg:flex-row gap-6 p-1 md:p-4">
      {/* Search & Sidebar Chapter List */}
      <div className="w-full lg:w-1/4 flex flex-col gap-4">
        {/* Search Bar */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-brand-primary/10">
          <label className="block text-xs font-mono uppercase tracking-wider text-brand-secondary mb-2">
            Pesquisar no E-Book
          </label>
          <div className="relative">
            <input
              type="text"
              id="search-ebook"
              placeholder="Ex: Objeção, CIP, preço..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-brand-bg/40 border border-brand-primary/20 rounded-lg text-sm text-brand-text placeholder-brand-primary/40 focus:outline-none focus:border-brand-gold"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-brand-primary/40" />
          </div>

          {/* Search Results Dropdown */}
          {searchQuery.trim() !== '' && (
            <div className="mt-2 bg-white border border-brand-primary/15 rounded-lg max-h-60 overflow-y-auto shadow-md">
              {searchResults.length === 0 ? (
                <p className="p-3 text-xs text-brand-primary italic text-center">
                  Nenhum trecho encontrado.
                </p>
              ) : (
                searchResults.map((result, i) => {
                  const chIndex = ebookChapters.findIndex((c) => c.id === result.id);
                  return (
                    <button
                      key={i}
                      onClick={() => jumpToPage(chIndex)}
                      className="w-full text-left p-2 hover:bg-brand-bg border-b border-brand-primary/5 last:border-0 transition-colors"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-brand-secondary uppercase">
                          {result.section}
                        </span>
                        <span className="text-[10px] font-mono text-brand-gold">
                          Pág. {result.pageNum}
                        </span>
                      </div>
                      <p className="text-xs text-brand-text font-medium line-clamp-1 mt-0.5">
                        {result.title}
                      </p>
                    </button>
                  );
                })
              )}
            </div>
          )}
        </div>

        {/* Index of Pages Scrollable Grid */}
        <div className="bg-white p-4 rounded-xl shadow-sm border border-brand-primary/10 flex-1 flex flex-col">
          <div className="flex items-center gap-2 border-b border-brand-bg pb-3 mb-3">
            <BookOpen className="w-4 h-4 text-brand-gold" />
            <h3 className="text-xs font-mono uppercase tracking-wider text-brand-secondary font-bold">
              Sumário Interativo
            </h3>
          </div>
          <div className="flex flex-col gap-1 max-h-[350px] lg:max-h-[500px] overflow-y-auto pr-1">
            {ebookChapters.map((chapter, idx) => (
              <button
                key={chapter.id}
                onClick={() => setCurrentPage(idx)}
                className={`w-full text-left p-2 rounded-lg text-xs transition-all flex items-center justify-between ${
                  currentPage === idx
                    ? 'bg-brand-secondary text-white font-medium shadow-sm'
                    : 'text-brand-text hover:bg-brand-bg'
                }`}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className={`w-5 h-5 rounded-md flex items-center justify-center text-[10px] font-mono ${
                    currentPage === idx ? 'bg-brand-gold text-brand-secondary' : 'bg-brand-bg text-brand-primary'
                  }`}>
                    {chapter.pageNum}
                  </span>
                  <span className="truncate">{chapter.title}</span>
                </div>
                <ChevronRight className={`w-3.5 h-3.5 shrink-0 ${currentPage === idx ? 'text-brand-gold' : 'text-brand-primary/40'}`} />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Ebook Editorial Page View container */}
      <div className="flex-1 flex flex-col gap-4">
        {/* Reading Tools bar */}
        <div className="bg-white px-4 py-2.5 rounded-xl shadow-sm border border-brand-primary/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono text-brand-primary uppercase tracking-widest">
              Letramento Editorial:
            </span>
            <div className="flex gap-1">
              {(['sm', 'base', 'lg'] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setTextSize(sz)}
                  className={`px-2 py-0.5 text-xs rounded border transition-all uppercase font-mono ${
                    textSize === sz
                      ? 'border-brand-gold text-brand-gold font-bold bg-brand-gold/15'
                      : 'border-brand-primary/20 text-brand-primary/60 hover:bg-brand-bg'
                  }`}
                >
                  {sz.toUpperCase()}
                </button>
              ))}
            </div>
          </div>
          <div className="text-xs text-brand-primary/70 font-mono">
            {currentPage + 1} / {ebookChapters.length} Seções
          </div>
        </div>

        {/* Dynamic Paper Canvas */}
        <div className="min-h-[550px] bg-[#FAF8F5] border-2 border-brand-primary/10 rounded-2xl p-6 md:p-12 relative shadow-md font-serif text-brand-text flex flex-col justify-between overflow-hidden">
          {/* Subtle watermarked texture backing simulating crisp stationery */}
          <div className="absolute inset-0 opacity-[0.02] pointer-events-none fontenelle-gradient bg-blend-soft-light transition-opacity" />

          {/* Corner gold frames */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-brand-gold/30 rounded-tl-sm pointer-events-none" />
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-brand-gold/30 rounded-tr-sm pointer-events-none" />
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-brand-gold/30 rounded-bl-sm pointer-events-none" />
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-brand-gold/30 rounded-br-sm pointer-events-none" />

          {/* Page content display with graceful page fade animate */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.25 }}
              className="flex-1 flex flex-col justify-between"
            >
              <div>
                {/* Book Header block */}
                <div className="flex items-center justify-between border-b border-brand-primary/10 pb-4 mb-6 md:mb-8 text-xs font-mono uppercase tracking-wider text-brand-primary/75 font-sans">
                  <div className="flex items-center gap-1.5 font-bold text-brand-secondary">
                    <BookOpen className="w-3.5 h-3.5 text-brand-gold" />
                    <span>Fontenelle Academy</span>
                  </div>
                  <span>{activePage.section}</span>
                </div>

                {/* Cover Specific Layout */}
                {activePage.pageNum === 1 ? (
                  <div className="text-center py-8 flex flex-col items-center justify-center my-auto min-h-[350px]">
                    <Logo variant="light" size={130} className="mb-6 animate-pulse" />
                    <h1 className="text-3xl md:text-4xl text-brand-secondary font-serif font-bold tracking-tight text-brand-text mb-4 uppercase leading-tight max-w-xl">
                      {activePage.title}
                    </h1>
                    <div className="h-0.5 w-16 bg-brand-gold my-4" />
                    <h2 className="text-sm md:text-md text-brand-gold font-sans font-semibold uppercase tracking-[3px] mb-8 max-w-md">
                      {activePage.subtitle}
                    </h2>
                    <p className="text-xs md:text-sm text-brand-primary italic font-sans max-w-lg leading-relaxed pt-2">
                      {activePage.content}
                    </p>
                  </div>
                ) : (
                  // Custom chapter layouts
                  <div className="font-sans">
                    <span className="text-[11px] font-mono text-brand-gold tracking-[3px] uppercase block mb-2 font-bold select-none">
                      {activePage.subtitle}
                    </span>
                    <h2 className="text-2xl md:text-3xl text-brand-secondary font-serif tracking-tight font-black mb-6 border-l-4 border-brand-gold pl-4 leading-tight">
                      {activePage.title}
                    </h2>

                    {/* Styled Editorial Paragraphs */}
                    <div
                      className={`font-serif text-brand-text leading-relaxed tracking-normal whitespace-pre-line text-justify ${
                        textSize === 'sm' ? 'text-sm' : textSize === 'base' ? 'text-base' : 'text-lg'
                      }`}
                    >
                      {activePage.content.split('\n\n').map((paragraph, k) => {
                        // Check if paragraph represents list item or special highlight
                        if (paragraph.startsWith('Passo') || paragraph.match(/^\d\)/)) {
                          return (
                            <div key={k} className="my-4 bg-brand-bg/50 p-4 rounded-xl border-l-2 border-brand-gold font-sans text-sm">
                              {paragraph}
                            </div>
                          );
                        }
                        return (
                          <p key={k} className="mb-4 indent-4 first:indent-0 text-[15px] md:text-[16px]">
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Book footer with pagination */}
              <div className="border-t border-brand-primary/10 pt-4 mt-8 flex items-center justify-between text-xs font-mono text-brand-primary/60 font-sans select-none">
                <span>Controle de Atendimento Comportamental</span>
                <span className="text-sm font-bold text-brand-secondary">Pág. {activePage.pageNum}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Navigation Action Area */}
        <div className="flex items-center justify-between mt-2 gap-4">
          <button
            onClick={handlePrev}
            id="prev-btn"
            disabled={currentPage === 0}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-white border border-brand-primary/20 hover:border-brand-primary text-brand-secondary rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all disabled:opacity-30 disabled:pointer-events-none hover:shadow-xs active:scale-98"
          >
            <ChevronLeft className="w-4 h-4" />
            Página Anterior
          </button>
          
          <button
            onClick={handleNext}
            id="next-btn"
            disabled={currentPage === ebookChapters.length - 1}
            className="flex-1 flex items-center justify-center gap-2 px-5 py-3.5 bg-brand-secondary hover:bg-brand-secondary/90 text-white rounded-xl text-xs font-mono uppercase tracking-wider font-bold transition-all disabled:opacity-30 disabled:pointer-events-none hover:shadow-md fontenelle-gold-glow active:scale-98"
          >
            Próxima Página
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
