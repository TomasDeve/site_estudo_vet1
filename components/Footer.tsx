import React from 'react';
import { PawPrint, Instagram, Facebook, Twitter, MapPin, Phone, Mail, Clock } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-white pt-20 pb-10">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-primary-500 p-2 rounded-lg text-white">
                <PawPrint size={24} />
              </div>
              <span className="text-2xl font-bold">VetCare</span>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Dedicados a fornecer o melhor cuidado veterinário com amor, compaixão e tecnologia de ponta para seus animais de estimação.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-primary-600 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contato</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <MapPin className="text-primary-500 shrink-0 mt-1" size={18} />
                <span>Av. Principal, 1000<br />Centro, São Paulo - SP</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Phone className="text-primary-500 shrink-0" size={18} />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-3 text-slate-400">
                <Mail className="text-primary-500 shrink-0" size={18} />
                <span>contato@vetcare.com.br</span>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-lg font-bold mb-6">Horário de Atendimento</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-slate-400">
                <Clock className="text-primary-500 shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Segunda a Sexta</p>
                  <p className="text-sm">08:00 - 20:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <Clock className="text-primary-500 shrink-0 mt-1" size={18} />
                <div>
                  <p className="text-white font-medium">Sábado</p>
                  <p className="text-sm">09:00 - 18:00</p>
                </div>
              </li>
              <li className="flex items-start gap-3 text-slate-400">
                <div className="bg-red-500/10 p-1 rounded">
                  <Clock className="text-red-500 shrink-0" size={18} />
                </div>
                <div>
                  <p className="text-red-400 font-bold">Emergência 24h</p>
                  <p className="text-sm">Todos os dias</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Links Rápidos</h3>
            <ul className="space-y-3">
              <li><a href="#services" className="text-slate-400 hover:text-primary-500 transition-colors">Nossos Serviços</a></li>
              <li><a href="#team" className="text-slate-400 hover:text-primary-500 transition-colors">Equipe Médica</a></li>
              <li><a href="#testimonials" className="text-slate-400 hover:text-primary-500 transition-colors">Depoimentos</a></li>
              <li><a href="#" className="text-slate-400 hover:text-primary-500 transition-colors">Política de Privacidade</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-500 text-sm text-center md:text-left">
            © {new Date().getFullYear()} VetCare Clínica Veterinária. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2">
             <span className="text-slate-600 text-sm">Feito com 💙 para pets</span>
          </div>
        </div>
      </div>
    </footer>
  );
};