'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] py-16 md:py-24 min-h-[85vh] flex items-center"
    >
      {/* GRID DECORATIVO */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#FBFBFA_1px,transparent_1px),linear-gradient(to_bottom,#FBFBFA_1px,transparent_1px)] bg-size[4rem_4rem]" />
      </div>

      {/* GLOW */}
      <div className="absolute top-1/2 right-0 h-125 w-125 -translate-y-1/2 rounded-full bg-[#C5A059]/10 blur-[120px]" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-start">

          {/* ESQUERDA */}
          <motion.div
            className="space-y-6 md:space-y-8 lg:col-span-8"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-block border-l-2 border-[#C5A059] pl-3 text-[10px] font-black tracking-[0.3em] text-[#C5A059] uppercase">
              ESTRUTURAÇÃO • BLINDAGEM • LITÍGIO
            </div>

            <h1 className="font-serif text-4xl font-bold leading-none tracking-tight text-[#FBFBFA] sm:text-6xl md:text-7xl">
              Rigidez analítica.
              <br />

              <span className="relative mt-2 block text-[#C5A059]">
                Resultados sólidos.

                <span className="absolute -bottom-3 left-0 hidden h-px w-24 bg-[#C5A059]/40 md:block" />
              </span>
            </h1>

            <p className="max-w-2xl pt-2 text-base leading-relaxed text-[#FBFBFA]/70 sm:text-xl">
              Não gerenciamos apenas crises; prevenimos colapsos
              institucionais. Uma abordagem matemática aplicada ao direito
              empresarial, societário e à gestão de riscos patrimoniais
              complexos.
            </p>

            <div className="flex max-w-md flex-col gap-4 pt-4 sm:max-w-none sm:flex-row">
              <Link
                href="#cta"
                className="border border-[#C5A059] bg-[#C5A059] px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#1E2522] transition-all duration-300 hover:bg-[#A38243] hover:text-[#FBFBFA]"
              >
                Iniciar Análise de Caso
              </Link>

              <Link
                href="#expertise"
                className="border border-[#FBFBFA]/20 px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#FBFBFA] transition-all duration-300 hover:bg-[#FBFBFA]/5"
              >
                Conhecer Áreas Jurídicas
              </Link>
            </div>
          </motion.div>

          {/* DIREITA */}
          <motion.div
            className="w-full space-y-4 pt-4 lg:col-span-4 lg:pt-12"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <motion.div
              whileHover={{ x: 8 }}
              className="rounded-r-lg border-l-2 border-[#C5A059] bg-[#1A201D] p-6 shadow-xl"
            >
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#C5A059]">
                01 / PREVENÇÃO
              </div>

              <p className="text-xs font-medium text-[#FBFBFA]/80 sm:text-sm">
                Auditoria contratual profunda e blindagem societária para evitar
                passivos futuros.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ x: 8 }}
              className="rounded-r-lg border-l-2 border-[#FBFBFA]/20 bg-[#1A201D] p-6 shadow-xl transition-colors duration-300 hover:border-[#C5A059]"
            >
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FBFBFA]/50">
                02 / INTERVENÇÃO
              </div>

              <p className="text-xs font-medium text-[#FBFBFA]/80 sm:text-sm">
                Defesa contenciosa agressiva e cirúrgica nos principais
                tribunais do país.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ x: 8 }}
              className="rounded-r-lg border-l-2 border-[#FBFBFA]/20 bg-[#1A201D] p-6 shadow-xl transition-colors duration-300 hover:border-[#C5A059]"
            >
              <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#FBFBFA]/50">
                03 / CONCILIAÇÃO
              </div>

              <p className="text-xs font-medium text-[#FBFBFA]/80 sm:text-sm">
                Canais estratégicos de negociação para resolução eficiente de
                conflitos fora do ambiente judicial.
              </p>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}