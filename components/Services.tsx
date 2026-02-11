import React from 'react';
import { ServiceItem } from '../types';
import { Stethoscope, Syringe, Scissors, HeartPulse, Microscope, Ambulance } from 'lucide-react';
import { motion } from 'framer-motion';

const services: ServiceItem[] = [
  {
    id: '1',
    title: 'Consultas Clínicas',
    description: 'Check-ups completos, diagnósticos precisos e tratamento personalizado para cães e gatos.',
    icon: Stethoscope,
  },
  {
    id: '2',
    title: 'Vacinação',
    description: 'Protocolos de imunização atualizados para garantir a proteção do seu pet contra doenças.',
    icon: Syringe,
  },
  {
    id: '3',
    title: 'Cirurgias',
    description: 'Centro cirúrgico moderno e seguro para procedimentos eletivos e emergenciais.',
    icon: HeartPulse,
  },
  {
    id: '4',
    title: 'Exames Laboratoriais',
    description: 'Resultados rápidos e precisos com nosso laboratório próprio de análises clínicas.',
    icon: Microscope,
  },
  {
    id: '5',
    title: 'Banho e Tosa',
    description: 'Estética animal com produtos hipoalergênicos e profissionais carinhosos.',
    icon: Scissors,
  },
  {
    id: '6',
    title: 'Emergência 24h',
    description: 'Prontidão total para atender seu pet quando ele mais precisar, a qualquer hora.',
    icon: Ambulance,
  },
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Nossos Serviços</h2>
          <p className="text-slate-600 text-lg">
            Oferecemos uma estrutura completa para cuidar da saúde e bem-estar do seu animal, do preventivo ao tratamento complexo.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-8 rounded-2xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-primary-100 hover:shadow-xl hover:shadow-primary-900/5 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors">
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};