import React from 'react';
import { Stethoscope, Activity, Syringe, ClipboardList, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Consultas',
    description: 'Check-ups gerais e consultas especializadas para garantir a saúde preventiva do seu pet.',
    icon: Stethoscope,
    color: 'bg-blue-50 text-blue-600',
  },
  {
    title: 'Cirurgias',
    description: 'Centro cirúrgico moderno e equipado para procedimentos de baixa e alta complexidade.',
    icon: Activity,
    color: 'bg-red-50 text-red-600',
  },
  {
    title: 'Vacinas',
    description: 'Protocolos vacinais atualizados e seguros para proteger seu amigo contra diversas doenças.',
    icon: Syringe,
    color: 'bg-green-50 text-green-600',
  },
  {
    title: 'Exames',
    description: 'Laboratório próprio e diagnóstico por imagem com resultados rápidos e precisos.',
    icon: ClipboardList,
    color: 'bg-orange-50 text-orange-600',
  },
];

const Services = () => {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">Serviços Completos para seu Pet</h2>
          <p className="text-gray-600">Oferecemos uma ampla gama de cuidados veterinários, desde o básico até o mais avançado.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 group">
              <div className={`${service.color} w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <service.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-3">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>
              <Link to="/servicos" className="text-primary font-bold flex items-center gap-2 hover:underline">
                Saiba mais <ArrowRight size={16} />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link to="/servicos">
            <button className="text-secondary font-bold hover:text-primary transition-colors underline underline-offset-4">
              Ver todos os serviços e especialidades
            </button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;
