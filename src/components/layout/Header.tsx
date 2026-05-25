import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Início', href: '/' },
    { name: 'Serviços', href: '/servicos' },
    { name: 'Emergência 24h', href: '/emergencia' },
    { name: 'Sobre Nós', href: '/sobre-nos' },
    { name: 'Contato', href: '/contato' },
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
      <div className="bg-primary text-white py-2 hidden md:block">
        <div className="container mx-auto px-4 flex justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Clock size={14} /> Aberto 24 horas</span>
            <span className="flex items-center gap-1"><Phone size={14} /> (11) 94756-2764</span>
          </div>
          <div>São Caetano do Sul - SP</div>
        </div>
      </div>
      
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-primary flex items-center gap-2">
          <span className="bg-primary text-white p-1 rounded-lg">PC</span>
          <span className="hidden sm:inline">Pet Center <span className="text-accent">SCS</span></span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className="text-secondary hover:text-primary font-medium transition-colors"
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/5511947562764" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-accent hover:bg-orange-600 text-white px-6 py-2 rounded-full font-bold transition-all shadow-md hover:shadow-lg"
          >
            Agendar Agora
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-secondary"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div className={cn(
        "fixed inset-0 top-[72px] bg-white z-40 md:hidden transition-transform duration-300 ease-in-out",
        isOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col p-6 gap-6">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.href}
              className="text-xl font-medium text-secondary"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <a 
            href="https://wa.me/5511947562764" 
            target="_blank" 
            rel="noopener noreferrer"
            className="bg-accent text-white px-6 py-4 rounded-xl font-bold text-center text-lg"
          >
            WhatsApp: (11) 94756-2764
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
