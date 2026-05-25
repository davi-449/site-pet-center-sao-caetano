import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { Button } from '@/components/ui/Button';
import { MessageCircle } from 'lucide-react';

const ServicesPage = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-6">Nossos Serviços</h1>
            <p className="text-xl text-gray-600">Oferecemos medicina veterinária de excelência com tecnologia de ponta e uma equipe de especialistas apaixonados pelo que fazem.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {[
              {
                title: 'Consultas Gerais e Especializadas',
                desc: 'Atendimento clínico para cães e gatos, além de especialidades como dermatologia, cardiologia, oncologia e endocrinologia.',
                img: 'https://images.unsplash.com/photo-1599443015574-be5fe8a05783?q=80&w=1000&auto=format&fit=crop'
              },
              {
                title: 'Centro Cirúrgico Avançado',
                desc: 'Procedimentos cirúrgicos de tecidos moles, ortopedia e castrações com anestesia inalatória e monitoramento multiparamétrico.',
                img: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=1000&auto=format&fit=crop'
              },
              {
                title: 'Diagnóstico por Imagem e Laboratório',
                desc: 'Ultrassonografia, radiologia digital e exames laboratoriais realizados com rapidez para diagnósticos precisos.',
                img: 'https://images.unsplash.com/photo-1579152276506-8d0034f77041?q=80&w=1000&auto=format&fit=crop'
              },
              {
                title: 'Internação e Monitoramento 24h',
                desc: 'Ambiente climatizado e profissionais presentes 24 horas para garantir a recuperação segura do seu pet.',
                img: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?q=80&w=1000&auto=format&fit=crop'
              }
            ].map((s, i) => (
              <div key={i} className="flex flex-col md:flex-row gap-6 bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
                <div className="w-full md:w-48 h-48 rounded-2xl overflow-hidden shrink-0">
                  <img src={s.img} alt={s.title} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-secondary mb-3">{s.title}</h3>
                  <p className="text-gray-600 mb-6">{s.desc}</p>
                  <a href="https://wa.me/5511947562764" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="gap-2">
                      <MessageCircle size={18} /> Consultar Valores
                    </Button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default ServicesPage;
