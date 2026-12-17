# Lab de Publicidade • Entrega

A página usa Astro 5 e gera HTML estático. Apenas o POST em /api/lead depende do servidor da Vercel. O projeto não foi publicado.

## Ambiente

Use Node 22.18+ da linha 22 para coincidir com a função da Vercel. O ambiente local de desenvolvimento usou Node 24.15. A versão 8 do adaptador emite um aviso e seleciona Node 22.

- Instale com `npm ci` e inicie com `npm run dev`.
- Rode `npm test` para validar o formulário e o endpoint. Os testes não usam dados reais.
- Use `npm run format` para formatar e `npm run build` para gerar a entrega em .vercel/output.
- Defina SITE_URL no ambiente do build para gerar canonical, Open Graph, robots e sitemap. A URL atual é provisória.
- Defina LEAD_WEBHOOK_URL no servidor, sem prefixo PUBLIC. Em desenvolvimento, exporte a variável no terminal antes de iniciar o Astro. O destino recebe POST JSON com nome, email, telefone, empresa, necessidade (lista), investimento, desafio, parceria, parâmetros UTM e referrer. Retorne 2xx apenas ao receber o pedido. O limite é de oito segundos. Sem essa variável, a API retorna 503 e o visitante pode continuar pelo WhatsApp. O agendamento é combinado pelo time.
- PUBLIC_GTM_ID é opcional. O banner aparece quando há um ID configurado. Configure no GTM as tags de GA4 e Meta Pixel e os eventos cta_click, whatsapp_click, form_start, lead_submit e faq_open. O visitante pode rever a escolha no rodapé. Verifique as tags e o consentimento antes de publicar.

## TODO:CLIENTE

| Item | O que entregar ou confirmar |
| --- | --- |
| Marca | Aprovar Bricolage Grotesque, a colagem gerada com IA e o uso do símbolo e das fotos do site anterior. Confirmar direitos, créditos, ano de 2027 e uso de ®. |
| Agenda | Mês e vagas reais. A página omite disponibilidade enquanto faltam dados. |
| Clientes | Pelo menos seis logos autorizados. Confirmar mídia gerenciada, projetos, anos e retenção, com período e fonte. Hoje a página usa três informações sobre a operação. |
| Preços | Valores iniciais de Fundação e Tração, verba separada, prazos, mínimo de seis meses e eventual selo de plano mais escolhido. Atualizar também o FAQ. |
| Trabalhos | Quatro cases autorizados com imagens 16:10, setor, desafio, entregas e duas métricas com fonte. Criar um Markdown por case em src/content/work conforme lab.md. O campo resultado aceita dois objetos com valor e rotulo em texto. A amostra atual é a colagem da própria página. |
| Compromissos | Confirmar prazo e escopo por escrito, relatório comentado, direitos das entregas, senioridade e acesso aos sócios. Revisar estimativas de resultado e retorno em um dia útil. |
| Depoimentos | Substituir os três exemplos em `src/components/sections/Testimonials.astro` por falas aprovadas com nome, cargo, empresa e foto autorizada. Os retratos ilustrativos estão em `src/assets/testimonials/`. Depois de substituir falas e fotos, definir `provisorios` como `false` para retirar o aviso. |
| Contato | Confirmar e-mail, telefone, Instagram, duração de 45 minutos, faixas de orçamento, destino dos leads e responsável pelo atendimento. |
| Publicação | Confirmar domínio, projeto Vercel, política de privacidade, retenção e fornecedores de dados, GTM, GA4 e Meta Pixel. |

## Escopo e verificação

A arte quadrada mantém as pontas do recorte. O título usa três linhas. O desktop usa GSAP, SplitText e Lenis. Telas menores ou de toque usam rolagem nativa e entradas CSS onde suportadas. A preferência de movimento reduzido desativa os efeitos. A seção de serviços usa uma única foto de processo, com detalhes expansíveis por clique e teclado.

A esteira mostra os sete logos fornecidos. Os contadores de métricas aguardam conteúdo aprovado. A galeria tem um projeto, abre detalhes no próprio cartão e prevê rolagem para múltiplos itens. A barra de progresso e a navegação para todos os trabalhos ainda dependem da galeria completa.

Testes locais em Chrome headless para 390, 768, 1024, 1440 e 1920 px. Os testes com webhook simulado cobrem sucesso e erro. Antes do lançamento, testar o destino real com dados autorizados, revisar em iOS, Safari, Firefox e Edge e repetir a auditoria no domínio definitivo. O relatório lighthouse.html usa a saída estática local com compressão gzip, sem GTM configurado.

## Resultado da auditoria móvel

Duas medições do build final no Chrome local deram 78 e 75 em desempenho. A segunda está em lighthouse.html. Acessibilidade, boas práticas e SEO ficaram em 100 nas duas. O LCP foi de 1,38 s na última medição, com CLS zero e tempo total de bloqueio de 1.285 ms. As metas de desempenho de 95 e de bloqueio abaixo de 150 ms seguem abertas. O Lighthouse aponta custo de processamento na thread principal. No desktop, o módulo de movimento é carregado separadamente e mede 56 kB com gzip.
