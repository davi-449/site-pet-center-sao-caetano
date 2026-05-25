import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white pt-16 pb-8">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-4">
          <h3 className="text-2xl font-bold flex items-center gap-2">
            <span className="bg-primary p-1 rounded">PC</span> Pet Center SCS
          </h3>
          <p className="text-gray-400">
            Cuidando da saúde e bem-estar do seu pet com amor, tecnologia e profissionais altamente qualificados em São Caetano do Sul.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors"><Instagram /></a>
            <a href="#" className="hover:text-primary transition-colors"><Facebook /></a>
          </div>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Links Rápidos</h4>
          <ul className="space-y-3 text-gray-400">
            <li><Link to="/" className="hover:text-white transition-colors">Início</Link></li>
            <li><Link to="/servicos" className="hover:text-white transition-colors">Serviços</Link></li>
            <li><Link to="/emergencia" className="hover:text-white transition-colors">Emergência 24h</Link></li>
            <li><Link to="/sobre-nos" className="hover:text-white transition-colors">Sobre Nós</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Nossos Serviços</h4>
          <ul className="space-y-3 text-gray-400">
            <li>Consultas Veterinárias</li>
            <li>Cirurgias Especializadas</li>
            <li>Vacinação Completa</li>
            <li>Exames Laboratoriais</li>
            <li>Internação 24h</li>
          </ul>
        </div>

        <div>
          <h4 className="text-lg font-bold mb-6">Contato</h4>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <MapPin className="text-primary shrink-0" size={20} />
              <span>R. Santa Rosa, 123 - Centro, São Caetano do Sul - SP</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-primary shrink-0" size={20} />
              <span>(11) 94756-2764</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail className="text-primary shrink-0" size={20} />
              <span>contato@petcenterscs.com.br</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="container mx-auto px-4 mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} Pet Center São Caetano. Todos os direitos reservados.</p>
        <p className="mt-2">Desenvolvido por DaviCode</p>
      </div>
    </footer>
  );
};

export default Footer;
