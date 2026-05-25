import React from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const AboutUs = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow pt-32 pb-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-secondary mb-8">Nossa História e Valores</h1>
            
            <div className="aspect-video rounded-3xl overflow-hidden mb-12 shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=2000&auto=format&fit=crop" 
                alt="Equipe Pet Center SCS" 
                className="w-full h-full object-cover"
              />
            </div>

            <div className="prose prose-lg max-w-none text-gray-700 space-y-6">
              <p>
                Fundado em 2008, o <strong>Pet Center São Caetano</strong> nasceu do sonho de oferecer um atendimento veterinário que unisse excelência técnica e compaixão. Ao longo de quase duas décadas, nos tornamos referência na região do ABC, cuidando de gerações de pets com a mesma dedicação de quando abrimos nossas portas.
              </p>
              
              <h2 className="text-3xl font-bold text-secondary pt-8">Nossa Missão</h2>
              <p>
                Proporcionar saúde e bem-estar aos animais de estimação através de medicina veterinária preventiva e curativa de alta qualidade, fortalecendo o vínculo entre as famílias e seus pets.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12">
                <div className="bg-blue-50 p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-primary mb-3">Amor</h3>
                  <p className="text-sm">Tratamos cada pet como se fosse nosso, com carinho e respeito.</p>
                </div>
                <div className="bg-orange-50 p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-accent mb-3">Excelência</h3>
                  <p className="text-sm">Busca constante por atualização e tecnologia de ponta.</p>
                </div>
                <div className="bg-gray-100 p-8 rounded-2xl">
                  <h3 className="text-xl font-bold text-secondary mb-3">Ética</h3>
                  <p className="text-sm">Transparência e honestidade em todos os nossos procedimentos.</p>
                </div>
              </div>
              
              <h2 className="text-3xl font-bold text-secondary pt-12 text-center">Nossa Estrutura</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                {[
                  'https://images.unsplash.com/photo-1599443015574-be5fe8a05783',
                  'https://images.unsplash.com/photo-1576091160550-2173dba999ef',
                  'https://images.unsplash.com/photo-1584132967334-10e028bd69f7',
                  'https://images.unsplash.com/photo-1516733725897-1aa73b87c8e8'
                ].map((url, i) => (
                  <div key={i} className="aspect-square rounded-2xl overflow-hidden shadow-sm">
                    <img src={`${url}?q=80&w=400&auto=format&fit=crop`} alt="Estrutura da clínica" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutUs;
