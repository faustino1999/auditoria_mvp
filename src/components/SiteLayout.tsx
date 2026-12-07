import { useState } from "react";
import { Link, NavLink, Outlet } from "react-router-dom";
import {
  ArrowUpRight,
  Menu,
  MessageCircle,
  X
} from "lucide-react";
import { site } from "../lib/site";

const navItems = [
  { label: "Início", to: "/", end: true },
  { label: "Serviços", to: "/servicos" },
  { label: "Sobre nós", to: "/sobre" },
  { label: "Recursos", to: "/recursos" },
  { label: "Contactos", to: "/contactos" }
];

export function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const whatsappUrl = site.whatsappNumber
    ? `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent("Olá, gostaria de solicitar uma consulta/proposta.")}`
    : "";

  return (
    <div className="min-h-screen">
      <a className="skip-link" href="#conteudo">Saltar para o conteúdo</a>
      <header className="site-header">
        <div className="container-wide flex h-[78px] items-center justify-between">
          <Link to="/" className="brand" aria-label={`${site.company} — página inicial`}>
            <span className="brand-mark" aria-hidden="true">N</span>
            <span className="brand-copy">
              <span className="brand-name">{site.company}</span>
              <span className="brand-caption">CONTABILIDADE · AUDITORIA</span>
            </span>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.label}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "nav-link-active" : ""}`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Link to="/contactos" className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-gold px-4 text-sm font-semibold text-navy transition-colors hover:bg-[#c7a86c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2">
              Pedir proposta <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <button
            type="button"
            className="mobile-menu-button lg:hidden"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="mobile-nav lg:hidden" aria-label="Navegação móvel">
            {navItems.map((item) => (
              <Link key={item.label} to={item.to} onClick={() => setMenuOpen(false)}>
                {item.label}
              </Link>
            ))}
            <Link to="/contactos" onClick={() => setMenuOpen(false)} className="mobile-nav-cta">
              Pedir proposta
            </Link>
          </nav>
        )}
      </header>

      <main id="conteudo">
        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container-wide">
          <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link to="/" className="brand brand-footer">
                <span className="brand-mark" aria-hidden="true">N</span>
                <span className="brand-copy">
                  <span className="brand-name">{site.company}</span>
                  <span className="brand-caption">CONTABILIDADE · AUDITORIA</span>
                </span>
              </Link>
              <p className="mt-5 max-w-sm text-sm leading-7 text-slate-300">
                Rigor e proximidade para apoiar a gestão, a conformidade e o crescimento sustentável da sua empresa.
              </p>
            </div>
            <div>
              <h2 className="footer-heading">Explore</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-300">
                <Link to="/servicos">Serviços</Link>
                <Link to="/sobre">Sobre nós</Link>
                <Link to="/recursos">Recursos</Link>
                <Link to="/admin">Área reservada</Link>
              </div>
            </div>
            <div>
              <h2 className="footer-heading">Informação legal</h2>
              <div className="mt-4 grid gap-3 text-sm text-slate-300">
                <Link to="/privacidade">Política de Privacidade</Link>
                <Link to="/termos">Termos de Uso</Link>
                <Link to="/contactos">Contactos</Link>
              </div>
            </div>
          </div>
          <div className="border-t border-white/15 py-5 text-xs text-slate-400 sm:flex sm:items-center sm:justify-between">
            <span>© {new Date().getFullYear()} {site.company}. Todos os direitos reservados.</span>
            <span className="mt-2 sm:mt-0">Conteúdo demonstrativo — personalize antes de publicar.</span>
          </div>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappUrl || "/contactos"}
        target={whatsappUrl ? "_blank" : undefined}
        rel={whatsappUrl ? "noreferrer" : undefined}
        aria-label={whatsappUrl ? "Falar connosco pelo WhatsApp" : "Configure o WhatsApp ou use o formulário de contacto"}
        title={whatsappUrl ? "Falar no WhatsApp" : "Configure VITE_WHATSAPP_NUMBER para activar o WhatsApp"}
      >
        <MessageCircle size={23} aria-hidden="true" />
        <span className="hidden sm:inline">{whatsappUrl ? "WhatsApp" : "Contactar"}</span>
      </a>
    </div>
  );
}
