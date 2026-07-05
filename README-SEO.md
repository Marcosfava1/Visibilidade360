# Visibilidade360 — Correções técnicas de SEO aplicadas (28/06/2026)

## ✅ O que já foi corrigido (técnico, sem precisar de dados seus)
- **Title da home** encurtado de 96 → 56 caracteres (não trunca mais no Google).
- **Meta descriptions** longas aparadas (home 171→119, A Agência 181→140).
- **canonical** adicionado em todas as 5 páginas.
- **Open Graph + Twitter Cards** em todas as páginas → link no WhatsApp/redes agora abre com preview.
- **JSON-LD (Schema.org)** na home: ProfessionalService + WebSite — base do GEO/AIO.
- **robots.txt** e **sitemap.xml** criados na raiz.
- **assets/og-cover.jpg** (1200×630) gerado com a identidade da marca.

## ⚠️ O que SÓ VOCÊ pode resolver (conteúdo — antes de publicar)
- Trocar depoimentos `[Nome do cliente]` por reais (index.html ~203/208).
- Preencher números reais (hoje 0/0/0/0) — index.html ~169.
- Remover selos Google/Meta Partner até a certificação oficial — index.html ~180.
- Preços `R$ [valor]` — servicos.html ~127/140/154; "até [X] páginas" ~212.
- WhatsApp `wa.me/55SEUNUMERO` → seu número — contato.html ~64.
- Conectar o Typebot (trocar `SEU-TYPEBOT-ID`) — contato.html.
- Bio/foto do fundador e links de redes (`href="#"`) — agencia.html.
- Publicar os 10 artigos (hoje todos `href="#"`) — conteudo.html.

## 🚀 Setup pós-deploy (faça nesta ordem)
1. Suba os arquivos (incluindo robots.txt e sitemap.xml na raiz).
2. Crie a propriedade no **Google Search Console** e verifique o domínio.
3. Envie `https://marcosfava.com.br/sitemap.xml` e use "Inspecionar URL" → "Solicitar indexação".
4. Crie o **Google Business Profile** (NAP real) e, então, adicione schema `LocalBusiness`.
5. Instale GA4 ou outro analítico para medir conversões orgânicas.

## Próximos schemas a adicionar quando tiver os dados
- `LocalBusiness` (endereço + telefone reais) na home.
- `FAQPage` numa seção de perguntas.
- `BlogPosting` em cada artigo publicado.
