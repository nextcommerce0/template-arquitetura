'use client';

import { motion } from 'framer-motion';

export default function Expertise() {
  const practices = [
    {
      num: '01',
      title: 'Direito Empresarial & Societário',
      description:
        'Consultoria estratégica para fusões, aquisições, governança corporativa, blindagem patrimonial e contratos mercantis complexos.',
    },
    {
      num: '02',
      title: 'Direito Civil & Contratos',
      description:
        'Resolução de disputas de alta complexidade, responsabilidade civil, auditoria contratual e assessoria em negócios imobiliários.',
    },
    {
      num: '03',
      title: 'Direito de Família & Sucessões',
      description:
        'Planejamento sucessório familiar, inventários, testamentos e mediação de conflitos patrimoniais com absoluta discrição.',
    },
    {
      num: '04',
      title: 'Direito Tributário & Fiscal',
      description:
        'Defesa em contencioso administrativo ou judicial, recuperação de créditos e estruturação de planejamento fiscal preventivo.',
    },
    {
      num: '05',
      title: 'Propriedade Intelectual',
      description:
        'Proteção jurídica e registro de marcas, patentes, direitos autorais e assessoria em segredos de negócio ou concorrência desleal.',
    },
    {
      num: '06',
      title: 'Solução de Conflitos & Arbitragem',
      description:
        'Atuação em tribunais arbitrais nacionais e mediação de litígios como alternativa ágil e sigilosa ao poder judiciário tradicional.',
    },
  ];

  return (
    <section
      id="expertise"
      className="relative border-b border-[#FBFBFA]/10 bg-[#1E2522] py-20 md:py-32 text-[#FBFBFA]"
    >
      {/* LINHA CENTRAL */}
      <div className="pointer-events-none absolute bottom-0 top-0 left-1/2 hidden w-px bg-[#FBFBFA]/5 lg:block" />

      {/* GLOW */}
      <div className="absolute left-1/2 top-1/2 h-125 w-125 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A059]/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl space-y-4 md:mb-24"
        >
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />

            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059]">
              Áreas de Prática
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl">
            Nossa Competência Jurídica
          </h2>

          <p className="max-w-xl text-base text-[#FBFBFA]/70 sm:text-lg">
            Soluções corporativas estruturadas sob os mais rigorosos critérios
            de excelência técnica, estratégia e segurança jurídica.
          </p>
        </motion.div>

        {/* GRID */}
        <div className="overflow-hidden rounded-lg border border-[#FBFBFA]/10 bg-[#FBFBFA]/10">
          <div className="grid grid-cols-1 gap-px md:grid-cols-2">
            {practices.map((item, index) => (
              <motion.article
                key={item.num}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group relative flex flex-col justify-between bg-[#1E2522] p-8 transition-all duration-300 hover:bg-[#1A201D] sm:p-12"
              >
                {/* BARRA LATERAL */}
                <div className="absolute left-0 top-0 h-0 w-0.5 bg-[#C5A059] transition-all duration-500 group-hover:h-full" />

                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#FBFBFA]/5 pb-4">
                    <span className="text-xs font-bold tracking-widest text-[#FBFBFA]/40 transition-colors duration-300 group-hover:text-[#C5A059]">
                      SÉRIE // {item.num}
                    </span>

                    <span className="text-xs text-[#FBFBFA]/20 transition-colors duration-300 group-hover:text-[#C5A059]">
                      ➜
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold tracking-tight transition-colors duration-300 group-hover:text-[#C5A059] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-[#FBFBFA]/70 sm:text-base">
                    {item.description}
                  </p>
                </div>

                <div className="pt-8">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#C5A059] opacity-0 transition-all duration-300 group-hover:opacity-100">
                    Requisitar análise de escopo
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}