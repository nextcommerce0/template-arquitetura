'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';

export default function Team() {
  const attorneys = [
    {
      name: 'Dr. Alexandre Mendes',
      role: 'Sócio Fundador • Direito Empresarial',
      oab: 'OAB/SP 123.456',
      bio: 'Especialista em Fusões e Aquisições (M&A) e Planejamento Societário com mais de 15 anos de atuação no mercado corporativo.',
      img: '/advogado.jpg',
    },
    {
      name: 'Dra. Beatriz Cavalcanti',
      role: 'Sócia • Direito Tributário & Patrimonial',
      oab: 'OAB/SP 789.012',
      bio: 'Mestre em Direito Fiscal aplicável a holdings e gestão de fortunas familiares, com foco em blindagem de ativos e prevenção de riscos.',
      img: '/advogada.jpg',
    },
  ];

  return (
    <section
      id="team"
      className="relative overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] py-20 md:py-32 text-[#FBFBFA]"
    >
      {/* GLOW */}
      <div className="absolute right-0 top-1/2 h-112.5 w-112.5 -translate-y-1/2 rounded-full bg-[#C5A059]/5 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-16 max-w-3xl space-y-4 text-center lg:mb-24 lg:text-left"
        >
          <div className="flex items-center justify-center gap-2 lg:justify-start">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />

            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059]">
              Corpo Jurídico
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-5xl">
            Advogados Associados
          </h2>

          <p className="max-w-xl text-base text-[#FBFBFA]/70 sm:text-lg">
            Profissionais altamente qualificados para atuar em demandas
            estratégicas, empresariais e patrimoniais de elevada complexidade.
          </p>
        </motion.div>

        {/* CARDS */}
        <div className="grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2 lg:gap-12">
          {attorneys.map((lawyer, index) => (
            <motion.article
              key={lawyer.oab}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.15,
              }}
              className="group flex flex-col gap-6 rounded-lg border border-[#FBFBFA]/10 bg-[#1A201D] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A059]/40 sm:flex-row sm:items-start sm:p-8"
            >
              {/* FOTO */}
              <div className="relative h-40 w-32 shrink-0 overflow-hidden rounded-md border border-[#FBFBFA]/10 bg-[#1E2522] mx-auto sm:mx-0">
                <Image
                  src={lawyer.img}
                  alt={lawyer.name}
                  fill
                  sizes="128px"
                  className="object-cover grayscale opacity-80 transition-all duration-500 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
                />
              </div>

              {/* CONTEÚDO */}
              <div className="flex flex-1 flex-col justify-between space-y-3 text-center sm:text-left">
                <div className="space-y-2">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <h3 className="font-serif text-lg font-bold text-[#FBFBFA] transition-colors duration-300 group-hover:text-[#C5A059] sm:text-xl">
                      {lawyer.name}
                    </h3>

                    <span className="self-center rounded border border-[#C5A059]/20 bg-[#C5A059]/5 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-[#C5A059] sm:self-start">
                      {lawyer.oab}
                    </span>
                  </div>

                  <p className="text-xs font-bold tracking-wide text-[#FBFBFA]/50">
                    {lawyer.role}
                  </p>
                </div>

                <p className="text-sm leading-relaxed text-[#FBFBFA]/70">
                  {lawyer.bio}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}