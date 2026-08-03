'use client';

import { motion } from 'framer-motion';

export default function About() {
  const values = [
    {
      title: 'Acreditação Legal',
      desc: 'Banca registrada sob estrito cumprimento das normativas e provimentos da OAB, assegurando atuação em conformidade com os princípios éticos e regulatórios da advocacia.',
    },
    {
      title: 'Atendimento Consultivo',
      desc: 'Comunicação direta com os responsáveis pelo caso, proporcionando clareza, agilidade e acompanhamento contínuo das demandas jurídicas.',
    },
    {
      title: 'Segurança Pragmática',
      desc: 'Cada parecer técnico e estratégia jurídica é avaliada sob critérios de risco, prevenção e proteção patrimonial de longo prazo.',
    },
  ];

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] py-20 md:py-32 text-[#FBFBFA]"
    >
      {/* GLOW */}
      <div className="absolute left-0 top-1/2 h-125 w-125 -translate-y-1/2 rounded-full bg-[#C5A059]/5 blur-[150px]" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-20">
          {/* COLUNA ESQUERDA */}
          <motion.div
            className="space-y-6 lg:col-span-5 lg:sticky lg:top-28"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />

              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059]">
                A Instituição
              </span>
            </div>

            <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
              Precisão técnica.
              <br />
              Segurança jurídica.
            </h2>

            <div className="h-px w-12 bg-[#C5A059]/40" />

            <p className="text-base font-medium leading-relaxed text-[#FBFBFA]/70 sm:text-lg">
              Nascido da necessidade de uma advocacia alinhada às exigências
              empresariais contemporâneas, o escritório atua na intersecção
              entre rigor técnico, estratégia e proteção patrimonial.
            </p>

            <p className="text-sm leading-relaxed text-[#FBFBFA]/50">
              Entendemos o direito como um instrumento de segurança,
              crescimento sustentável e tomada de decisão estratégica para
              empresas, famílias e investidores.
            </p>
          </motion.div>

          {/* COLUNA DIREITA */}
          <div className="space-y-4 pt-4 lg:col-span-7 lg:pt-0">
            {values.map((item, index) => (
              <motion.article
                key={item.title}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
                className="group rounded-lg border border-[#FBFBFA]/10 bg-[#1A201D] p-8 transition-all duration-300 hover:border-[#C5A059]/50 hover:-translate-y-1 sm:p-10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black tracking-widest text-[#C5A059]">
                    FUNDAMENTO // 0{index + 1}
                  </span>

                  <div className="h-1.5 w-1.5 rounded-full bg-[#FBFBFA]/20 transition-colors group-hover:bg-[#C5A059]" />
                </div>

                <h3 className="mt-4 font-serif text-lg font-bold tracking-tight text-[#FBFBFA] sm:text-xl">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm font-medium leading-relaxed text-[#FBFBFA]/70 sm:text-base">
                  {item.desc}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}