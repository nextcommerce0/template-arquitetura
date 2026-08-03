'use client';

import { motion } from 'framer-motion';

export default function Faq() {
  const faqs = [
    {
      q: 'Como funciona a primeira consulta técnica no escritório?',
      a: 'A primeira reunião é destinada à análise preliminar da demanda. Avaliamos documentos, identificamos riscos jurídicos relevantes e definimos possíveis estratégias antes da formalização da contratação.',
    },
    {
      q: 'O escritório atende demandas fora do estado de São Paulo?',
      a: 'Sim. Atuamos em demandas consultivas e contenciosas em diferentes regiões do país, utilizando plataformas digitais, videoconferências e os sistemas processuais eletrônicos disponíveis.',
    },
    {
      q: 'Como é garantida a confidencialidade das informações?',
      a: 'O sigilo profissional é protegido pela legislação aplicável à advocacia e pelos deveres éticos da profissão. Todos os documentos e comunicações recebem tratamento confidencial compatível com a natureza da demanda.',
    },
  ];

  return (
    <section
      id="faq"
      className="relative overflow-hidden border-b border-[#FBFBFA]/10 bg-[#1E2522] py-20 md:py-32 text-[#FBFBFA]"
    >
      {/* GLOW */}
      <div className="absolute left-1/2 top-1/2 h-100 w-100 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C5A059]/5 blur-[140px]" />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-16 max-w-3xl space-y-4 text-center"
        >
          <div className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#C5A059]" />

            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[#C5A059]">
              Esclarecimentos
            </span>
          </div>

          <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">
            Perguntas Frequentes
          </h2>

          <p className="text-sm text-[#FBFBFA]/70 sm:text-base">
            Respostas objetivas sobre metodologia de trabalho, atendimento e
            procedimentos institucionais.
          </p>
        </motion.div>

        {/* FAQ */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.details
              key={faq.q}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                delay: index * 0.08,
              }}
              className="group rounded-lg border border-[#FBFBFA]/10 bg-[#1A201D] transition-all duration-300 open:border-[#C5A059]/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between p-6 font-serif text-base font-bold text-[#FBFBFA] transition-colors hover:text-[#C5A059] sm:text-lg">
                <span>{faq.q}</span>

                <span className="ml-4 text-xs text-[#FBFBFA]/30 transition-transform duration-300 group-open:rotate-180 group-open:text-[#C5A059]">
                  ▼
                </span>
              </summary>

              <div className="border-t border-[#FBFBFA]/5 px-6 pb-6 pt-4 text-sm leading-relaxed text-[#FBFBFA]/70 sm:text-base">
                {faq.a}
              </div>
            </motion.details>
          ))}
        </div>
      </div>
    </section>
  );
}