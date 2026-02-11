import React, { useState } from 'react';
import { FaqItem } from '../types';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqs: FaqItem[] = [
  {
    question: "Vocês atendem emergências 24 horas?",
    answer: "Sim! Nossa clínica possui plantonistas 24 horas por dia, 7 dias por semana, incluindo feriados, prontos para atender qualquer emergência veterinária."
  },
  {
    question: "Quais formas de pagamento vocês aceitam?",
    answer: "Aceitamos dinheiro, PIX, cartões de débito e crédito (parcelamos em até 6x sem juros). Também trabalhamos com alguns planos de saúde pet."
  },
  {
    question: "É necessário agendar para vacinas?",
    answer: "Recomendamos o agendamento para evitar espera, mas atendemos encaixes para vacinação conforme disponibilidade da equipe no momento."
  },
  {
    question: "Vocês realizam cirurgias complexas?",
    answer: "Sim, possuímos um centro cirúrgico completo e especialistas em ortopedia, tecidos moles e oncologia preparados para procedimentos de alta complexidade."
  }
];

export const Faq: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Dúvidas Frequentes</h2>
          <p className="text-slate-600">
            Tire suas dúvidas sobre nossos serviços e atendimento.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 bg-white hover:bg-slate-50 transition-colors text-left"
              >
                <span className="font-semibold text-slate-900 text-lg">{faq.question}</span>
                {openIndex === index ? (
                  <Minus className="text-primary-600 flex-shrink-0" />
                ) : (
                  <Plus className="text-slate-400 flex-shrink-0" />
                )}
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="p-6 pt-0 text-slate-600 leading-relaxed border-t border-slate-100 bg-slate-50/50">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};