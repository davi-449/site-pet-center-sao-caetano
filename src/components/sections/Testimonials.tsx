import React from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    name: 'Ana Silva',
    pet: 'Luna (Golden Retriever)',
    comment: 'Atendimento impecável! Levei a Luna em uma emergência de madrugada e fui muito bem acolhida. Profissionais competentes e carinhosos.',
    rating: 5,
  },
  {
    name: 'Ricardo Oliveira',
    pet: 'Thor (Gato SRD)',
    comment: 'A melhor clínica de São Caetano. Faço o acompanhamento do Thor aqui há anos. Sempre muito claros nas explicações e cuidadosos.',
    rating: 5,
  },
  {
    name: 'Beatriz Santos',
    pet: 'Pipoca (Poodle)',
    comment: 'Preço justo e qualidade superior. Os exames saem rápido e a equipe é nota 10. Recomendo de olhos fechados!',
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-primary text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">O que dizem os tutores</h2>
            <p className="text-white/80 text-lg italic leading-relaxed">
              "Nossa maior alegria é ver seu pet saudável e feliz novamente."
            </p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/20">
            <div className="flex items-center gap-1 mb-2">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} size={20} fill={s <= 4 ? "#f97316" : "white"} className={s <= 4 ? "text-accent" : "text-white"} />
              ))}
              <span className="ml-2 font-bold text-xl">4.5/5</span>
            </div>
            <p className="text-sm font-medium">Baseado em +900 avaliações no Google</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, i) => (
            <div key={i} className="bg-white text-secondary p-8 rounded-2xl relative">
              <Quote className="absolute top-6 right-6 text-primary/10" size={48} />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} fill="#f97316" className="text-accent" />
                ))}
              </div>
              <p className="text-gray-600 mb-6 italic">"{review.comment}"</p>
              <div>
                <p className="font-bold">{review.name}</p>
                <p className="text-sm text-gray-500">Tutor(a) de {review.pet}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
