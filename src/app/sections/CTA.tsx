'use client';

import { motion } from 'framer-motion';

export default function Cta() {
  return (
    <section
      id="cta"
      className="relative overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] py-20 md:py-32 text-[#FBFBFA]"
    >
      {/* GLOW */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute right-0 top-1/2 h-100 w-100 -translate-y-1/2 rounded-full bg-[#C5A059]/5 blur-[120px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="overflow-hidden rounded-xl border border-[#FBFBFA]/10 bg-[#1A201D] p-8 shadow-2xl md:p-16"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* TEXTO */}
            <div className="space-y-5 text-center lg:col-span-7 lg:text-left">
              <span className="inline-block rounded border border-[#C5A059]/30 bg-[#C5A059]/5 px-3 py-1 text-[10px] font-black uppercase tracking-[0.25em] text-[#C5A059]">
                Consulta Inicial
              </span>

              <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-4xl md:text-5xl">
                Inicie a avaliação estratégica
                <br />

                <span className="font-normal italic text-[#C5A059]">
                  da sua demanda jurídica.
                </span>
              </h2>

              <p className="mx-auto max-w-xl text-sm font-medium leading-relaxed text-[#FBFBFA]/70 sm:text-base md:text-lg lg:mx-0">
                Agende uma conversa inicial para compreender os riscos,
                oportunidades e caminhos jurídicos aplicáveis ao seu caso com
                total confidencialidade.
              </p>
            </div>

            {/* AÇÕES */}
            <div className="flex w-full max-w-md flex-col gap-4 mx-auto lg:col-span-5 lg:max-w-none lg:items-end">
              <a
                href="https://wa.me/5511999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center rounded bg-[#C5A059] px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#1E2522] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#A38243] hover:text-[#FBFBFA]"
              >
                Falar via WhatsApp
              </a>

              <a
                href="mailto:consultas@seudominio.com.br"
                className="inline-flex w-full items-center justify-center rounded border border-[#FBFBFA]/20 px-8 py-4 text-center text-xs font-bold uppercase tracking-widest text-[#FBFBFA] transition-all duration-300 hover:bg-[#FBFBFA]/5"
              >
                Enviar E-mail
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}