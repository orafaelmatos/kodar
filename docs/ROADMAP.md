# Roadmap

## Fase 1: landing page (tema escuro, 3D)

- [x] Primitivos de UI: `Button` (pílula), `SectionHeader`, `Badge`, ícones `lucide-react` e WhatsApp.
- [x] Layout: header flutuante com menu mobile, rodapé, botão fixo de WhatsApp, controle global de movimento e analytics sem rastreador externo.
- [x] SEO técnico: `sitemap.ts`, `robots.ts`, JSON-LD `ProfessionalService` e `FAQPage`.
- [x] **Reposicionamento como software house** (dez/2026): estratégia em `brand/posicionamento.md`, nova jornada (necessidades, quatro pilares, projetos, diferenciais, processo em cinco etapas, parceria, sobre, dúvidas comerciais), novo SEO e modelo comercial interno.
- [ ] Medir no Lighthouse a versão nova (celular) e registrar o resultado.
- [ ] Testar em aparelhos reais (Android modesto e iPhone) a fluidez da cena 3D e das interfaces ilustrativas.
- [ ] **Deploy** e domínio kodarsoft.com apontado (só com autorização).

## Projetos reais (prioridade de conversão)

A seção `#projetos` hoje mostra só **cenários ilustrativos**. Para publicar um projeto real em `src/content/projects.ts`:

- [ ] **Sistema de gestão documental** (candidato a destaque, já cadastrado como rascunho, `published: false`):
  - [ ] autorização de quem detém o projeto para divulgar nome, textos e imagens;
  - [ ] relação com a Kodar: contrato da Kodar ou experiência de desenvolvimento da equipe (escrever exatamente como for);
  - [ ] contexto ou segmento (sem citar o cliente, se não houver autorização);
  - [ ] necessidade que originou o projeto;
  - [ ] solução desenvolvida e principais funcionalidades;
  - [ ] benefícios qualitativos (sem números que não possam ser comprovados);
  - [ ] status verificável (ex.: "Em produção desde 2024");
  - [ ] 1 a 3 capturas de tela reais em `public/projects/gestao-documental/` (WebP, 16:10, até ~300 KB), **sem dados pessoais, documentos de clientes, credenciais ou informações confidenciais** (use dados de demonstração ou desfoque);
  - [ ] link de demonstração, se existir e for autorizado.
- [ ] Outros projetos em produção, com o mesmo checklist.
- [ ] Depoimentos reais, com autorização por escrito, quando houver.

## Pendências de validação (do Rafael)

Comerciais e contratuais, detalhadas em [`MODELO-COMERCIAL.md`](MODELO-COMERCIAL.md):

- [ ] Propriedade do código, portabilidade e entrega de arquivos (a promessa "o código é seu" foi retirada da página).
- [ ] Regras de cancelamento da mensalidade.
- [ ] Escopo padrão da mensalidade e tempo de resposta do suporte.
- [ ] Forma de pagamento da implementação.
- [ ] Faixas de prazo por tipo de projeto, se quiser divulgar.

Institucionais:

- [ ] Confirmar e-mail (contato@kodarsoft.com) e @ das redes sociais; depois, incluir no rodapé e no JSON-LD (`sameAs`).
- [ ] CNPJ e razão social, se quiser exibir no rodapé.
- [ ] Atualizar a imagem de compartilhamento (`brand/assets/social/og-image-1200x630.png`) para incluir o posicionamento "Software sob medida", se desejar. A atual traz o wordmark e a assinatura e continua válida.

## Pendências de negócio

- [ ] Registrar kodarsoft.com e kodarsoft.com.br.
- [ ] Pesquisar "Kodar" no INPI, classe 42, e registrar a marca.
- [ ] Ajuste fino do logo com designer antes do registro, preservando símbolo, proporções e cores.

## Demos para clientes (`/demo`)

- [x] Etapa 1: arquitetura (dados por cliente, visual por nicho, painel `/demo`, faixa da Kodar, `npm run demo:new`).
- [x] Etapa 2: clínica odontológica.
- [x] Etapa 3: oficina mecânica.
- [ ] Etapa 4: marmoraria.
- [ ] Etapa 5: marcenaria e móveis planejados.
- [ ] Etapa 6: pequena indústria e metalúrgica.
- [ ] Imagem de compartilhamento por demo (prévia do link no WhatsApp com o nome do cliente).
- [x] Fotos reais na odontologia: abertura, galeria e suporte a vídeos locais. Demo Pro Dente com identidade própria e imagens do Instagram oficial.

## Fase 2: depois do lançamento (ideias)

- Páginas por pilar (`/solucoes/gestao`, `/solucoes/produtos-digitais`…) para SEO.
- Página de cada projeto real (`/projetos/[slug]`).
- Conteúdos sobre software sob medida para empresas (blog ou guias).
- Escolher uma ferramenta de analytics compatível com a LGPD (Plausible ou Umami) e ligá-la ao `window.dataLayer` já existente.
