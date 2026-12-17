# Lab de Publicidade — Reação Criativa

Landing page da agência Lab de Publicidade. A página apresenta serviços, modelos de contratação e trabalhos, e recebe pedidos de diagnóstico pelo formulário ou pelo WhatsApp. O agendamento é combinado pela equipe após o contato.

[Prévia desktop](previews/desktop.png) · [Prévia mobile](previews/mobile.png)

## Como rodar

Use **Node.js 22.18 ou superior na linha 22** e npm. Na pasta do projeto, execute:

```powershell
npm ci
npm run dev
```

Abra [localhost:4321](http://localhost:4321/) ou o endereço que o Astro indicar no terminal. Use `Ctrl+C` para encerrar o servidor.

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Inicia o Astro com recarga automática |
| `npm test` | Executa os cinco testes de validação e envio simulado |
| `npm run build` | Gera a saída para a Vercel em `.vercel/output` |
| `npm run format` | Formata o código e os testes com Prettier |

## Configuração e publicação

O [arquivo de exemplo](.env.example) lista as variáveis disponíveis. A página pode ser visualizada localmente sem configurar integrações.

| Variável | Uso |
| --- | --- |
| `SITE_URL` | Domínio público usado no build para canonical, Open Graph, sitemap e robots.txt. Confirme o domínio antes de publicar. |
| `LEAD_WEBHOOK_URL` | URL privada que recebe os pedidos de diagnóstico. Em desenvolvimento, exporte a variável no terminal antes de iniciar o Astro. |
| `PUBLIC_GTM_ID` | ID opcional do Google Tag Manager. Ativa o banner de consentimento. Configure as tags no GTM. |

Ao enviar, o formulário valida os campos no navegador e faz um POST para `/api/lead`. A função valida o pedido, verifica o campo antispam e encaminha JSON ao webhook, incluindo UTMs e origem da visita quando disponíveis. O webhook deve responder com status 2xx após receber o pedido. Se faltar configuração ou o envio falhar, a interface oferece uma mensagem pré-preenchida para continuar pelo WhatsApp.

Configure as variáveis no projeto da Vercel antes de rodar o build de produção. A publicação e o recebimento real de leads ainda precisam ser verificados. O [handoff](HANDOFF.md) reúne os detalhes da integração e a lista de conteúdos e configurações que aguardam confirmação.

## Estrutura do projeto

- [Página inicial](src/pages/index.astro) e [componentes de seção](src/components/sections/) organizam a landing page.
- [Estilos](src/styles/) concentram os tokens de cores, tipografia e espaçamento. O [guia visual](DESIGN.md) documenta as decisões de identidade.
- [Coleção de trabalhos](src/content/work/) guarda os cases em Markdown. Use o [projeto autoral da Lab](src/content/work/lab.md) como exemplo para incluir novos casos.
- [Endpoint de leads](src/pages/api/lead.ts) recebe o formulário. As regras em [lead.ts](src/lead.ts) são usadas pelo navegador e pelo servidor.
- [Scripts](src/scripts/) implementam formulário, analytics e movimento. O Astro gera a página em HTML estático. O Método usa GSAP e ScrollTrigger também no mobile. Animações como SplitText e a rolagem suave com Lenis são carregadas separadamente em desktops compatíveis.

## Devlog

### 17 de dezembro de 2026 — Ajustes de navegação e interação

- **Serviços.** A abertura e o fechamento dos cards têm uma transição suave em navegadores compatíveis, respeitando a preferência por movimento reduzido. Os títulos transitam do creme para o rosa ao passar o mouse. As tags ficaram maiores e se adaptam a telas estreitas.
- **Método.** Investigar, Definir, Idear, Experimentar e Observar têm cards com títulos em Anton, imagens em WebP e entregáveis. A rolagem troca os cards dentro de um painel fixo, com entrada escalonada dos itens e uma linha de progresso contínua. Em telas onde o painel não cabe ou com movimento reduzido, os cards aparecem em sequência na página.
- **Agendamento.** O link mantém o sublinhado fixo e usa o cursor existente para apresentar a ação “Agendar” em dispositivos compatíveis.
- **Página.** A seção de contratação aparece após os diferenciais, e o gradiente do rodapé foi atualizado.

### 13 de dezembro de 2026 — Primeira entrega da landing page

- **Identidade e layout.** Reaproveitamos o símbolo da Lab e fotos do site anterior, criamos a colagem da abertura com IA e aplicamos Bricolage Grotesque e Geist. Ajustamos a abertura para caber em 390 × 844 px na prévia testada.
- **Conteúdo e navegação.** Entraram manifesto, serviços expansíveis, os três modelos de contratação (Fundação, Tração e Parceria Lab), galeria de trabalhos, método, FAQ e contato. A galeria apresenta um projeto autoral enquanto os cases de clientes aguardam aprovação.
- **Captação.** Implementamos o formulário de diagnóstico, a validação no navegador e no servidor, a integração com webhook e a alternativa via WhatsApp. Os fluxos de sucesso e erro foram testados por simulação.
- **Movimento, SEO e analytics.** Adicionamos animações no desktop com suporte à preferência por movimento reduzido, metadados sociais, sitemap e integração opcional com GTM condicionada ao consentimento.
- **Verificação.** O build e os cinco testes passaram. O layout foi conferido no Chrome em 390, 768, 1024, 1440 e 1920 px. No último [Lighthouse móvel local](lighthouse.html), acessibilidade, boas práticas e SEO ficaram em 100. Desempenho ficou em 75, com LCP de 1,38 s, CLS zero e tempo total de bloqueio de 1.285 ms. As metas de desempenho ≥ 95 e bloqueio < 150 ms seguem abertas.
