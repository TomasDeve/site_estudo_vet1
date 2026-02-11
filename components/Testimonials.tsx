import React from 'react';
import { Testimonial } from '../types';
import { Star, Quote } from 'lucide-react';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Mariana Costa',
    petName: 'Thor',
    petType: 'Golden Retriever',
    content: 'A melhor clínica que já levei o Thor. O atendimento é impecável desde a recepção até os veterinários. Salvaram a vida dele quando teve uma emergência.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=20'
  },
  {
    id: '2',
    name: 'Pedro Alencar',
    petName: 'Luna',
    petType: 'Gata Persa',
    content: 'Profissionais muito atenciosos e ambiente super limpo. A Dra. Júlia é especialista em gatos e tratou a Luna com muito carinho e competência.',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=21'
  },
  {
    id: '3',
    name: 'Carla Dias',
    petName: 'Pipoca',
    petType: 'Poodle',
    content: 'Faço o banho e tosa da Pipoca aqui toda semana e ela volta sempre cheirosa e feliz. Recomendo muito o serviço de estética!',
    rating: 5,
    image: 'https://picsum.photos/100/100?random=22'
  }
];

export const Testimonials: React.FC = () => {
  return (
    <section id="testimonials" className="py-20 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-50 rounded-full blur-3xl opacity-60 -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-50 rounded-full blur-3xl opacity-60 translate-x-1/3 translate-y-1/3" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">O que dizem nossos clientes</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            A satisfação dos tutores e a felicidade dos pets são nossa maior recompensa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <div key={t.id} className="bg-white p-8 rounded-2xl shadow-lg shadow-slate-200/50 border border-slate-100 flex flex-col h-full relative">
              <Quote className="absolute top-6 right-6 text-primary-100 w-10 h-10" />
              
              <div className="flex items-center gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} className={`${i < t.rating ? 'text-yellow-400 fill-yellow-400' : 'text-slate-300'}`} />
                ))}
              </div>

              <p className="text-slate-600 mb-8 italic flex-grow">"{t.content}"</p>

              <div className="flex items-center gap-4 mt-auto">
                <img src={t.image} alt={t.name} className="w-12 h-12 rounded-full object-cover ring-2 ring-primary-100" />
                <div>
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500">Tutor(a) de {t.petName} ({t.petType})</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};