import { services } from "./services";

export const site = {
  company: "[NOME DA EMPRESA]",
  city: "[CIDADE]",
  address: "[MORADA COMPLETA], [CIDADE], Angola",
  email: "[EMAIL DE CONTACTO]",
  phone: "[TELEFONE COM +244]",
  hours: "[DIAS E HORÁRIO DE ATENDIMENTO]",
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER?.replace(/\D/g, "") ?? "",
  siteUrl: import.meta.env.VITE_SITE_URL ?? "https://[DOMINIO-DA-EMPRESA]"
};

export const serviceOptions = services.map((service) => service.title);
