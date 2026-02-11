import React from 'react';
import { Doctor } from '../types';

const doctors: Doctor[] = [
  {
    id: '1',
    name: 'Dra. Ana Silva',
    specialty: 'Clínica Geral e Dermatologia',
    image: 'https://picsum.photos/300/400?random=10',
    crmv: 'CRMV-SP 12345'
  },
  {
    id: '2',
    name: 'Dr. Carlos Santos',
    specialty: 'Cirurgia e Ortopedia',
    image: 'https://picsum.photos/300/400?random=11',
    crmv: 'CRMV-SP 67890'
  },
  {
    id: '3',
    name: 'Dra. Júlia Lima',
    specialty: 'Felinos e Endocrinologia',
    image: 'https://picsum.photos/300/400?random=12',
    crmv: 'CRMV-SP 11223'
  },
  {
    id: '4',
    name: 'Dr. Roberto Mendes',
    specialty: 'Cardiologia Veterinária',
    image: 'https://picsum.photos/300/400?random=13',
    crmv: 'CRMV-SP 44556'
  }
];

export const Team: React.FC = () => {
  return (
    <section id="team" className="py-20 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary-600 font-semibold tracking-wider text-sm uppercase">Nossos Especialistas</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mt-2">Conheça quem cuida do seu pet</h2>
          </div>
          <div className="hidden md:block h-px flex-1 bg-slate-200 ml-8 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {doctors.map((doc) => (
            <div key={doc.id} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
              <div className="aspect-[3/4] overflow-hidden relative">
                <div className="absolute inset-0 bg-primary-900/0 group-hover:bg-primary-900/10 transition-colors z-10" />
                <img 
                  src={doc.image} 
                  alt={doc.name} 
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-slate-900">{doc.name}</h3>
                <p className="text-primary-600 font-medium text-sm mb-2">{doc.specialty}</p>
                <p className="text-slate-400 text-xs">{doc.crmv}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};