import React from 'react';
import { Button } from '@/components/ui/Button';
import { MessageCircle, ShieldCheck, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1628009368231-7bb7cfcb0def?q=80&w=2070&auto=format&fit=crop" 
          alt="Veterinário cuidando de um cachorro" 
          className="w-full h-full object-cover opacity-10"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/80 to-white"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-bold mb-6">
            <Clock size={16} /> Aberto 24 Horas em São Caetano
          </div>
          <h1 className="text-4xl md:text-6xl font-extrabold text-secondary leading-tight mb-6">
            O cuidado que o seu <span className="text-primary">melhor amigo</span> merece, a qualquer hora.
          </h1>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Clínica veterinária moderna com atendimento humanizado, tecnologia de ponta e equipe especializada pronta para cuidar do seu pet.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a href="https://wa.me/5511947562764" target="_blank" rel="noopener noreferrer">
              <Button size="xl" className="w-full sm:w-auto gap-2 bg-accent hover:bg-orange-600">
                <MessageCircle size={24} /> Agendar via WhatsApp
              </Button>
            </a>
            <Button size="xl" variant="outline" className="w-full sm:w-auto">
              Nossos Serviços
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8">
            <div className="flex items-center gap-2">
              <ShieldCheck className="text-primary" size={24} />
              <span className="font-medium text-secondary">Referência na Região</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="text-primary" size={24} />
              <span className="font-medium text-secondary">Emergência 24h</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
