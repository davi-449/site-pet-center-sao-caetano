import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 relative">
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8?q=80&w=2070&auto=format&fit=crop" 
                alt="Clínica Veterinária Moderna" 
                className="w-full h-auto"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-white p-8 rounded-2xl shadow-xl z-20 hidden md:block">
              <p className="text-4xl font-bold italic mb-1">15+ anos</p>
              <p className="font-medium opacity-90">de experiência</p>
            </div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-primary/10 rounded-full z-0"></div>
          </div>

          <div className="flex-1 space-y-8">
            <div className="inline-block bg-primary/10 text-primary px-4 py-1 rounded-md text-sm font-bold uppercase tracking-wider">
              Quem Somos
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-secondary leading-tight">
              Dedicados ao bem-estar animal desde 2008.
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              O Pet Center São Caetano nasceu da paixão pelos animais e do compromisso em oferecer medicina veterinária de alta qualidade para a nossa comunidade.
            </p>
            
            <div className="space-y-4">
              {[
                'Equipe composta por especialistas apaixonados',
                'Instalações modernas e equipadas',
                'Atendimento humanizado e acolhedor',
                'Protocolos de segurança rigorosos',
                'Disponibilidade total 24 horas por dia'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle2 className="text-primary shrink-0" size={24} />
                  <span className="text-secondary font-medium">{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <a href="/sobre-nos" className="bg-secondary text-white px-8 py-3 rounded-xl font-bold hover:bg-gray-800 transition-all inline-block">
                Conheça nossa história
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
