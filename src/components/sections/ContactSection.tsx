import React from 'react';
import { MapPin, Phone, MessageCircle, Clock } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="py-24 bg-white" id="contato">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6">Fale Conosco</h2>
            <p className="text-gray-600 mb-10 text-lg leading-relaxed">
              Estamos aqui para tirar suas dúvidas e cuidar do seu melhor amigo. Entre em contato por qualquer um dos nossos canais.
            </p>

            <div className="space-y-8">
              <div className="flex gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary shrink-0">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary text-lg">Endereço</h4>
                  <p className="text-gray-600">R. Santa Rosa, 123 - Centro<br />São Caetano do Sul - SP, 09521-160</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary shrink-0">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary text-lg">Horário de Funcionamento</h4>
                  <p className="text-gray-600">Aberto 24 horas por dia<br />7 dias por semana</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="bg-primary/10 p-4 rounded-xl text-primary shrink-0">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-secondary text-lg">Telefone e WhatsApp</h4>
                  <p className="text-gray-600">(11) 94756-2764</p>
                  <a href="https://wa.me/5511947562764" target="_blank" rel="noopener noreferrer" className="text-primary font-bold flex items-center gap-1 mt-2 hover:underline">
                    Conversar agora <MessageCircle size={18} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[450px] rounded-3xl overflow-hidden shadow-inner bg-gray-100 relative">
            {/* Em um projeto real, aqui estaria o componente do Google Maps */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3655.886369062391!2d-46.57721862466795!3d-23.644265478743167!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce43306869472f%3A0xc6c7694903348888!2sS%C3%A3o%20Caetano%20do%20Sul%20-%20Centro%2C%20S%C3%A3o%20Caetano%20do%20Sul%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1714567890123!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Localização do Pet Center São Caetano"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
