import React from 'react';
import { alexandreProfile } from '../data';
import { Award, Target, BookOpen, Quote, ShieldCheck } from 'lucide-react';

export const AuthorBio: React.FC = () => {
  // Path of the generated portrait of Alexandre Fontinele
  const imagePath = "/src/assets/images/alexandre_fontinele_1779732690640.png";

  return (
    <div className="w-full max-w-5xl mx-auto bg-white rounded-3xl shadow-sm border border-brand-primary/10 overflow-hidden font-sans">
      {/* Visual Header Grid banner row */}
      <div className="bg-brand-secondary h-32 md:h-44 w-full relative flex items-center justify-center fontenelle-gradient">
        <div className="absolute inset-x-0 bottom-4 text-center px-4">
          <span className="text-[10px] font-mono tracking-[4px] uppercase text-brand-gold font-bold">
            FACULDADE COMERCIAL PREMIUM
          </span>
          <h2 className="text-xl md:text-2xl font-serif text-white font-bold tracking-tight mt-1">
            Fontenelle Academy
          </h2>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="p-6 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
        
        {/* Left Side: Photo Frame (4 Cols) */}
        <div className="md:col-span-4 flex flex-col items-center gap-4">
          <div className="w-full max-w-[240px] aspect-3/4 rounded-2xl overflow-hidden border-4 border-brand-bg shadow-md relative group fontenelle-gold-glow">
            <img
              src={imagePath}
              alt="Alexandre Fontinele"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            {/* Elegant tiny caption */}
            <div className="absolute bottom-0 inset-x-0 bg-brand-secondary/90 px-3 py-2 text-center text-[10px] font-mono text-brand-gold tracking-wider uppercase font-semibold">
              Estrategista Comercial
            </div>
          </div>

          <div className="flex flex-col items-center text-center mt-2">
            <h3 className="font-serif font-black text-brand-secondary text-lg">
              {alexandreProfile.name}
            </h3>
            <span className="text-xs text-brand-primary font-mono lowercase">
              alexandre.fontinele2@gmail.com
            </span>
          </div>
        </div>

        {/* Right Side: Bio text and qualifications (8 Cols) */}
        <div className="md:col-span-8 flex flex-col gap-6">
          <div>
            <span className="text-xs uppercase font-mono text-brand-gold font-bold tracking-wider">
              Apresentação do Mentor
            </span>
            <h1 className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-brand-secondary mt-1 leading-tight">
              O Arquiteto por Trás da Máquina de Conversão de Clínicas
            </h1>
            <div className="h-0.5 w-12 bg-brand-gold mt-3 mb-5" />
          </div>

          {/* Inspirational block quote */}
          <div className="bg-brand-bg p-5 rounded-2xl border-l-4 border-brand-gold italic text-brand-text leading-relaxed relative">
            <Quote className="absolute right-4 top-4 w-12 h-12 text-brand-secondary/5 pointer-events-none" />
            <p className="text-sm font-medium font-serif md:text-md">
              "{alexandreProfile.tagline}"
            </p>
          </div>

          {/* Bio detailed paragraphs */}
          <p className="text-sm md:text-[15px] text-brand-text leading-relaxed text-justify">
            {alexandreProfile.bio}
          </p>

          {/* Core Values / Pillar boxes */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-2">
            <div className="p-4 bg-brand-bg/40 rounded-xl border border-brand-primary/10 flex gap-3">
              <Award className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-brand-secondary font-mono uppercase tracking-wider">Posicionamento de Luxo</h4>
                <p className="text-xs text-brand-text-light leading-relaxed mt-1">Desenhar abordagens focadas puramente na exclusividade e auto-estima da paciente.</p>
              </div>
            </div>

            <div className="p-4 bg-brand-bg/40 rounded-xl border border-brand-primary/10 flex gap-3">
              <Target className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-brand-secondary font-mono uppercase tracking-wider">Condução Ativa</h4>
                <p className="text-xs text-brand-text-light leading-relaxed mt-1">Assumir o leme de cada diálogo sob preceitos neurológicos de indução clínica.</p>
              </div>
            </div>

            <div className="p-4 bg-brand-bg/40 rounded-xl border border-brand-primary/10 flex gap-3">
              <BookOpen className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-brand-secondary font-mono uppercase tracking-wider">Educação e Método</h4>
                <p className="text-xs text-brand-text-light leading-relaxed mt-1">Fornecer apostilas completas e playbooks testados de auditoria interna continuada.</p>
              </div>
            </div>

            <div className="p-4 bg-brand-bg/40 rounded-xl border border-brand-primary/10 flex gap-3">
              <ShieldCheck className="w-5 h-5 text-brand-gold shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-brand-secondary font-mono uppercase tracking-wider">Segurança e Ética</h4>
                <p className="text-xs text-brand-text-light leading-relaxed mt-1">Ancorar o preço clínico na integridade física do rosto e biossegurança da Anvisa.</p>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
};
