import React from 'react';
import { Button } from './Button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface HeroProps {
  onOpenBooking: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenBooking }) => {
  return (
    <section id="home" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-primary-50/50 rounded-l-[100px] hidden lg:block" />
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-block px-4 py-1.5 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
                🐾 Eleita a clínica nº 1 da região
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
                Cuidado com amor para o seu <span className="text-primary-600">melhor amigo</span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Oferecemos atendimento veterinário de excelência, com tecnologia de ponta e uma equipe apaixonada por animais. Sua tranquilidade e a saúde do seu pet são nossa prioridade.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
                <Button onClick={onOpenBooking} size="lg" className="w-full sm:w-auto">
                  Agendar Consulta Agora
                </Button>
                <Button variant="outline" size="lg" className="w-full sm:w-auto group">
                  Conhecer Serviços <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-6 text-sm text-slate-500 font-medium">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary-600 w-5 h-5" />
                  <span>Aberto 24h</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary-600 w-5 h-5" />
                  <span>Equipe Especializada</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-primary-600 w-5 h-5" />
                  <span>Tecnologia Avançada</span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative"
            >
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl shadow-primary-900/10 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://picsum.photos/600/600?random=1" 
                  alt="Veterinário examinando um cachorro feliz" 
                  className="w-full h-auto object-cover"
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-6 -left-6 z-20 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-4 animate-bounce-slow">
                <div className="bg-green-100 p-3 rounded-full text-green-600">
                  <CheckCircle2 size={24} />
                </div>
                <div>
                  <p className="font-bold text-slate-900 text-lg">+15.000</p>
                  <p className="text-sm text-slate-500">Pets atendidos</p>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};