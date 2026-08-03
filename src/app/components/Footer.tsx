'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-[#FBFBFA]/10 bg-[#1A201D] pt-16 pb-8 text-[#FBFBFA]">
      {/* GLOW */}
      <div className="absolute bottom-0 left-1/2 h-75 w-75 -translate-x-1/2 rounded-full bg-[#C5A059]/5 blur-[120px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="space-y-12"
        >
          {/* GRID */}
          <div className="grid grid-cols-1 gap-8 text-center sm:grid-cols-2 sm:text-left lg:grid-cols-4">
            {/* IDENTIDADE */}
            <div className="space-y-4">
              <Link
                href="/"
                className="inline-flex flex-col items-center sm:items-start"
              >
                <span className="font-serif text-lg font-bold tracking-wider">
                  ADVOGADOS
                </span>

                <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.2em] text-[#C5A059]">
                  & ASSOCIADOS
                </span>
              </Link>

              <p className="mx-auto max-w-xs text-xs leading-relaxed text-[#FBFBFA]/60 sm:mx-0">
                Sociedade de advogados regularmente constituída e orientada pelos
                princípios éticos e normativos da advocacia brasileira.
              </p>
            </div>

            {/* ENDEREÇO */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                Escritório
              </h4>

              <p className="text-xs font-medium leading-relaxed text-[#FBFBFA]/70">
                Endereço institucional
                <br />
                Cidade • Estado
                <br />
                CEP
              </p>
            </div>

            {/* CONTATOS */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                Contato
              </h4>

              <p className="text-xs font-medium leading-relaxed text-[#FBFBFA]/70">
                +55 (00) 0000-0000
                <br />
                contato@seudominio.com.br
              </p>
            </div>

            {/* REGULAMENTAÇÃO */}
            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#C5A059]">
                Conformidade
              </h4>

              <p className="text-xs leading-relaxed text-[#FBFBFA]/60">
                Atuação em conformidade com o Estatuto da Advocacia e com o
                Código de Ética e Disciplina da OAB.
              </p>
            </div>
          </div>

          {/* BARRA INFERIOR */}
          <div className="flex flex-col items-center justify-between gap-4 border-t border-[#FBFBFA]/5 pt-8 text-center text-[10px] text-[#FBFBFA]/40 sm:flex-row sm:text-left">
            <p>
              © {currentYear} Advogados & Associados. Todos os direitos
              reservados. Desenvolvido por{' '}
              <a
                href="https://nextcommerce.com.br/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline transition-colors hover:text-[#C5A059]"
              >
                Next Commerce
              </a>
              .
            </p>

            <div className="flex items-center gap-4">
              <a
                href="/termos-de-uso"
                className="transition-colors hover:text-[#C5A059]"
              >
                Termos de Uso
              </a>

              <span>•</span>

              <a
                href="/privacidade"
                className="transition-colors hover:text-[#C5A059]"
              >
                Política de Privacidade
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}