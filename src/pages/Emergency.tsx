import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { Phone, AlertCircle, Clock, HeartPulse } from 'lucide-react';

const Emergency = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="bg-red-50 border-2 border-red-100 rounded-3xl p-8 md:p-16 mb-16">
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1">
                <div className="inline-flex items-center gap-2 bg-red-600 text-white px-4 py-1 rounded-full text-sm font-bold mb-6 animate-pulse">
                  <AlertCircle size={16} /> EMERGÊNCIA 24 HORAS
                </div>
                <h1 className="text-4xl md:text-5xl font-extrabold text-secondary mb-6 leading-tight">
                  Seu Pet não pode esperar. <br /><span className="text-red-600">Estamos aqui!</span>
                </h1>
                <p className="text-xl text-gray-700 mb-10 leading-relaxed">
                  Contamos com equipe de plantão presencial 24 horas, todos os dias da semana, prontos para atender qualquer intercorrência.
                </p>
                <a href="tel:5511947562764" className="block w-full sm:w-auto">
                  <Button size="xl" className="w-full sm:w-auto bg-red-600 hover:bg-red-700 gap-3">
                    <Phone size={24} /> Ligar Agora: (11) 94756-2764
                  </Button>
                </a>
              </div>
              <div className="flex-1 flex justify-center">
                <div className="relative">
                  <HeartPulse size={240} className="text-red-100" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Clock size={80} className="text-red-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-secondary mb-8 text-center">Quando procurar a emergência?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                'Dificuldade para respirar ou engasgos',
                'Traumas graves (atropelamentos, quedas)',
                'Convulsões ou desmaios',
                'Ingestão de objetos estranhos ou toxinas',
                'Vômitos ou diarreias persistentes',
                'Dificuldade para urinar ou defecar',
                'Sangramentos ativos',
                'Apatia extrema ou prostração'
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
                  <div className="w-3 h-3 rounded-full bg-red-600 shrink-0" />
                  <span className="text-secondary font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Emergency;
