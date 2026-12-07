# Website institucional — contabilidade e auditoria

Website React, TypeScript, Tailwind CSS e Supabase, em Português de Angola. Todos os dados comerciais entre parênteses rectos são marcadores para substituir antes da publicação. Os testemunhos e artigos estão identificados como exemplos.

## Desenvolvimento

1. Instale Node.js e execute `npm install`.
2. Copie `.env.example` para `.env.local` e preencha as variáveis.
3. Execute `npm run dev`. Para validar a tipagem e gerar a versão de produção, use `npm run typecheck` e `npm run build`.

Sem as variáveis do Supabase, o website permanece navegável; o formulário avisa que a recepção de pedidos ainda não está configurada. Não publique com marcadores por preencher.

## Supabase e acesso administrativo

1. Crie um projecto Supabase e execute `supabase/schema.sql` no SQL Editor.
2. Configure `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` (chave publicável/anon). Nunca coloque a `service_role` no frontend.
3. Crie a conta administrativa no Supabase Auth. Atribua `app_metadata.role = "admin"` à conta usando uma operação de confiança (por exemplo, o painel do Supabase ou backend seguro). Não atribua esta função a partir do browser.
4. Configure o URL de redireccionamento da autenticação para incluir o URL publicado do site.
5. O formulário público só pode inserir leads. A leitura e actualização estão limitadas pela RLS à sessão cujo JWT contenha `app_metadata.role = "admin"`. A área `/admin` usa autenticação por email e palavra-passe.

Antes de usar em produção, confirme a política de privacidade, os textos legais, requisitos aplicáveis em Angola e os fluxos de acesso administrativo.

## Personalização

Substitua os marcadores de empresa, cidade, morada, telefone, email, horários e qualificações em `src/lib/site.ts` e nas páginas legais. Configure `VITE_WHATSAPP_NUMBER` com indicativo do país e apenas algarismos (por exemplo, `244...`, sem `+` ou espaços). Actualize `index.html`, `public/robots.txt`, `public/sitemap.xml` e a imagem Open Graph com o domínio e os dados finais.

## Páginas

- `/` — página inicial com resumo de serviços, sobre, recursos, FAQ e formulário.
- `/servicos` — apresentação detalhada dos seis serviços e pedido de proposta.
- `/sobre` — história, missão, princípios e equipa.
- `/recursos` — índice dos artigos de exemplo; cada artigo tem uma página própria em `/recursos/:slug`.
- `/contactos` — contactos e formulário; pode receber um serviço pré-seleccionado através de `?servico=...`.
- `/privacidade` e `/termos` — textos legais base editáveis.
- `/admin` — área administrativa protegida.
