import { useEffect, useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { useSearchParams } from "react-router-dom";
import { ContactForm } from "../components/ContactForm";
import { Meta } from "../components/Meta";
import { serviceOptions, site } from "../lib/site";

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get("servico") ?? "";
  const [selectedService, setSelectedService] = useState(
    serviceOptions.includes(requestedService) ? requestedService : ""
  );
  useEffect(() => {
    setSelectedService(serviceOptions.includes(requestedService) ? requestedService : "");
  }, [requestedService]);
  const whatsappUrl = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de solicitar uma consulta/proposta.")}`
    : "";

  return (
    <>
      <Meta
        title="Contactos e Pedido de Proposta"
        description={`Peça uma proposta à ${site.company}. Contacte a equipa por formulário, telefone, email ou WhatsApp.`}
        path="/contactos"
      />
      <section className="page-intro">
        <div className="container-wide">
          <p className="eyebrow">CONTACTOS</p>
          <h1>Vamos conversar sobre a sua empresa?</h1>
          <p>Partilhe connosco o que precisa. A nossa equipa entrará em contacto para compreender melhor o seu pedido e os próximos passos.</p>
        </div>
      </section>

      <section className="section-padding contact-page-section">
        <div className="container-wide">
          <div className="grid items-start gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
            <div>
              <p className="eyebrow">FALE CONNOSCO</p>
              <h2 className="section-title">Estamos disponíveis para ouvir.</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">Escolha o canal mais conveniente ou envie o seu pedido através do formulário. Evite enviar documentos confidenciais nesta primeira mensagem.</p>

              <div className="mt-8 grid gap-5">
                <ContactDetail icon={MapPin} label="Morada" value={site.address} />
                <ContactDetail icon={Phone} label="Telefone" value={site.phone} />
                <ContactDetail icon={Mail} label="Email" value={site.email} />
                <ContactDetail icon={Clock3} label="Horário" value={site.hours} />
              </div>

              <a className="contact-page-whatsapp" href={whatsappUrl || "#contact-form"} target={whatsappUrl ? "_blank" : undefined} rel={whatsappUrl ? "noreferrer" : undefined}>
                <MessageCircle size={19} aria-hidden="true" />
                {whatsappUrl ? "Falar pelo WhatsApp" : "Configure o WhatsApp para activar"}
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>

              <div className="map-placeholder map-placeholder-light mt-8">
                <MapPin size={20} aria-hidden="true" />
                <div><strong>{site.city}, Angola</strong><span>Actualizar com a morada exacta antes da publicação.</span></div>
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${site.city}, Angola`)}`} target="_blank" rel="noreferrer" aria-label="Abrir localização no Google Maps">
                  <ArrowUpRight size={18} />
                </a>
              </div>
            </div>
            <ContactForm selectedService={selectedService} onServiceChange={setSelectedService} />
          </div>
        </div>
      </section>
    </>
  );
}

function ContactDetail({
  icon: Icon,
  label,
  value
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
}) {
  return (
    <div className="contact-page-detail">
      <span className="contact-page-detail-icon"><Icon size={18} aria-hidden="true" /></span>
      <span><small>{label}</small><strong>{value}</strong></span>
    </div>
  );
}
