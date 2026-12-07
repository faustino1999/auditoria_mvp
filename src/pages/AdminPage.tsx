import { useCallback, useEffect, useState, type FormEvent, type ReactNode } from "react";
import type { Session } from "@supabase/supabase-js";
import { ArrowLeft, LogOut, RefreshCw, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";
import { Meta } from "../components/Meta";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { supabase, type Lead, type LeadStatus } from "../lib/supabase";

const statusLabels: Record<LeadStatus, string> = {
  novo: "Novo",
  contactado: "Contactado",
  convertido: "Convertido"
};

export function AdminPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [loadingSession, setLoadingSession] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    if (!supabase) {
      setLoadingSession(false);
      return;
    }
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) setAuthError("Não foi possível verificar a sessão.");
      setSession(data.session);
      setLoadingSession(false);
    });
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, currentSession) => {
      setSession(currentSession);
    });
    return () => subscription.unsubscribe();
  }, []);

  async function handleLogin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setAuthError("");
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) setAuthError("Não foi possível iniciar sessão. Verifique os dados de acesso ou a configuração da conta.");
  }

  async function handleLogout() {
    if (!supabase) return;
    const { error } = await supabase.auth.signOut();
    if (error) setAuthError("Não foi possível terminar a sessão. Tente novamente.");
  }

  if (loadingSession) {
    return <AdminShell><p className="text-slate-600">A verificar sessão...</p></AdminShell>;
  }

  if (!supabase) {
    return <AdminShell><SetupMessage /></AdminShell>;
  }

  if (!session) {
    return (
      <AdminShell>
        <div className="mx-auto max-w-md">
          <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy"><ShieldCheck size={23} /></div>
          <h1 className="font-display text-3xl font-semibold text-navy">Área administrativa</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Inicie sessão com a conta autorizada para consultar os pedidos recebidos.</p>
          <form onSubmit={handleLogin} className="mt-7 grid gap-5">
            <div><label className="field-label" htmlFor="admin-email">Email</label><Input id="admin-email" type="email" autoComplete="username" required value={email} onChange={(event) => setEmail(event.target.value)} /></div>
            <div><label className="field-label" htmlFor="admin-password">Palavra-passe</label><Input id="admin-password" type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></div>
            {authError && <p role="alert" className="form-message form-error">{authError}</p>}
            <Button type="submit">Iniciar sessão</Button>
          </form>
          <p className="mt-5 text-xs leading-5 text-slate-500">O acesso aos leads é também controlado por políticas RLS no Supabase.</p>
        </div>
      </AdminShell>
    );
  }

  return <LeadsDashboard session={session} onLogout={handleLogout} />;
}

function LeadsDashboard({ session, onLogout }: { session: Session; onLogout: () => void }) {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const loadLeads = useCallback(async () => {
    if (!supabase) return;
    setLoading(true);
    setError("");
    const { data, error: queryError } = await supabase
      .from("leads")
      .select("id, created_at, name, company, email, phone, service, message, status")
      .order("created_at", { ascending: false });
    if (queryError) {
      setError("Não foi possível consultar os pedidos. Confirme se esta conta tem a função admin e se as políticas RLS estão configuradas.");
      setLeads([]);
    } else {
      setLeads((data ?? []) as Lead[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => { void loadLeads(); }, [loadLeads]);

  async function updateStatus(id: string, status: LeadStatus) {
    if (!supabase) return;
    setUpdatingId(id);
    setError("");
    const { error: updateError } = await supabase.from("leads").update({ status }).eq("id", id);
    if (updateError) {
      setError("Não foi possível actualizar o estado deste pedido. Verifique as permissões e tente novamente.");
    } else {
      setLeads((current) => current.map((lead) => lead.id === id ? { ...lead, status } : lead));
    }
    setUpdatingId("");
  }

  return (
    <AdminShell wide>
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="eyebrow">GESTÃO DE PEDIDOS</p>
          <h1 className="font-display text-3xl font-semibold text-navy">Leads recebidos</h1>
          <p className="mt-2 text-sm text-slate-600">Sessão: {session.user.email}</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="small" type="button" onClick={() => void loadLeads()} disabled={loading}><RefreshCw size={15} /> Actualizar</Button>
          <Button variant="ghost" size="small" type="button" onClick={onLogout}><LogOut size={15} /> Terminar sessão</Button>
        </div>
      </div>
      {error && <p role="alert" className="form-message form-error mt-6">{error}</p>}
      <div className="admin-table-wrap mt-8">
        {loading ? <p className="p-6 text-sm text-slate-600">A carregar pedidos...</p> : leads.length === 0 && !error ? (
          <p className="p-8 text-center text-sm text-slate-600">Ainda não existem pedidos de contacto.</p>
        ) : (
          <table className="admin-table">
            <thead><tr><th>Data</th><th>Contacto</th><th>Empresa</th><th>Serviço</th><th>Mensagem</th><th>Estado</th></tr></thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td className="whitespace-nowrap">{new Intl.DateTimeFormat("pt-AO", { dateStyle: "medium", timeStyle: "short" }).format(new Date(lead.created_at))}</td>
                  <td><strong>{lead.name}</strong><a href={`mailto:${lead.email}`}>{lead.email}</a><a href={`tel:${lead.phone}`}>{lead.phone}</a></td>
                  <td>{lead.company}</td><td>{lead.service}</td><td className="admin-message">{lead.message}</td>
                  <td><label className="sr-only" htmlFor={`status-${lead.id}`}>Estado de {lead.name}</label><select id={`status-${lead.id}`} className={`status-select status-${lead.status}`} value={lead.status} disabled={updatingId === lead.id} onChange={(event) => void updateStatus(lead.id, event.target.value as LeadStatus)}>{Object.entries(statusLabels).map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      <p className="mt-4 text-xs leading-5 text-slate-500">Os pedidos contêm dados pessoais. Aceda apenas a partir de dispositivos protegidos e siga a política interna de conservação.</p>
    </AdminShell>
  );
}

function AdminShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <>
      <Meta title="Área administrativa" description="Acesso administrativo protegido." path="/admin" />
      <section className="admin-page">
        <div className={`container-wide ${wide ? "" : "max-w-3xl"}`}>
          <Link to="/" className="back-link mb-8 inline-flex"><ArrowLeft size={16} /> Voltar ao website</Link>
          <div className="admin-panel">{children}</div>
        </div>
      </section>
    </>
  );
}

function SetupMessage() {
  return (
    <div>
      <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-navy/5 text-navy"><ShieldCheck size={23} /></div>
      <h1 className="font-display text-2xl font-semibold text-navy">Configuração necessária</h1>
      <p className="mt-3 text-sm leading-6 text-slate-600">A área administrativa está disponível depois de configurar as variáveis do Supabase. Consulte as instruções de configuração do projecto.</p>
    </div>
  );
}
