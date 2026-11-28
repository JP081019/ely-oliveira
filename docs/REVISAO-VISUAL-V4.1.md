# Ely Oliveira · Entrega V4.1

28 de novembro de 2026 · JP Creative · Revisão local de João Pedro

A V4.1 esclarece a oferta de atendimento, traz os cinco protocolos da TRG e aproxima o visitante da Ely por meio do vídeo. O trabalho partiu de `main`, no commit `0f9deb4`. A aprovação e a publicação ficam com João Pedro. Nenhum push ou deploy foi executado.

[Abrir o build de produção local](http://127.0.0.1:3101) · [Captura desktop](../.private/review/v4-desktop.png) · [Captura mobile](../.private/review/v4-mobile.png)

## Headline e botões

| Antes | Depois | Por quê |
| --- | --- | --- |
| “Um olhar cuidadoso para a sua história.” | “Encontre um caminho para cuidar das suas emoções e lidar com experiências difíceis.” | Direciona a primeira dobra à necessidade do visitante, sem prometer resultados. |
| “Conheça uma trajetória marcada pelo acolhimento, pela perseverança e pelo desejo de ajudar outras pessoas.” | “Conheça o atendimento emocional online de Ely Oliveira, com a abordagem TRG, acolhimento e respeito à sua história.” | Identifica a profissional, a modalidade e a abordagem logo na abertura. |
| Hero · “Conversar com Ely” | “Quero dar o primeiro passo” | Dá ao botão principal uma ação clara. |
| TRG · “Conheça o atendimento”, levando à seção Atendimento | “Quero conhecer o atendimento”, depois da lista dos protocolos | Abre o WhatsApp oficial no ponto solicitado. A seção Atendimento segue acessível pelo menu. |
| Atendimento · “Tirar minhas dúvidas pelo WhatsApp” | “Quero falar com a Ely” | Identifica o canal principal de contato com a profissional. |
| Atendimento · sem botão no novo bloco | “Quero tirar minhas dúvidas” | Oferece um caminho secundário para quem quer perguntar sobre condições antes de decidir. |
| FAQ · “Conversar com Ely” | “Quero esclarecer minhas dúvidas” | Dá continuidade às respostas do FAQ. |
| Sem chamada própria antes do rodapé | “Seu próximo passo pode começar com uma conversa.” e “Quero dar o primeiro passo” | Reforça o contato antes da paisagem do rodapé. |
| Rodapé · “Conversar com Ely” | “Começar uma conversa pelo WhatsApp” | Nomeia o canal diretamente. |

Os sete botões da tabela apontam para o mesmo WhatsApp oficial e mantêm identificação própria para medição com consentimento. As ações principais usam dourado com texto escuro. As secundárias usam fundo escuro, borda e texto dourados. O Hero mantém um único H1, a foto no mesmo lugar, contorno dourado no trecho final em desktop e dourado sólido em telas menores.

## Vídeo e depoimentos

O Reel está em **Sobre Ely**, após a apresentação e o controle de expansão da história, sob “Conheça mais sobre minha trajetória”. O texto de introdução corresponde ao assunto do Reel conforme a legenda da própria Ely. [Publicação original no Instagram](https://www.instagram.com/reel/DgGYMHJvpAM/)

O player usa a página oficial de incorporação do Instagram em um quadro vertical de tamanho reservado. A primeira visita não carrega o iframe. O controle avisa sobre cookies do Instagram, carrega o vídeo somente após a escolha do visitante e permite fechar o player. A escolha é específica do vídeo e independente de analytics. O link externo está sempre disponível. Em demora superior a 12 segundos antes de o iframe terminar de carregar, a interface informa a falha e permite tentar novamente. Uma página de erro entregue dentro do iframe pode carregar como qualquer outra página de outra origem. Nessa situação, o link continua disponível.

Foi possível confirmar avanço do tempo de reprodução após ação do visitante em Chrome desktop, Pixel 7 emulado e iPhone 13 emulado com WebKit. Em tentativas anteriores, o player demorou no WebKit. A tentativa final reproduziu por aproximadamente 1,8 s antes da medição. O link externo abriu o Reel correto em desktop e nos dois perfis móveis, e o teste simulado de conexão lenta confirmou que a área mantém as dimensões e oferece a saída para o Instagram. A política de privacidade recebeu uma atualização pontual para descrever a nova incorporação.

`TestimonialsSection` está ligada à página entre Qualificações e FAQ e trabalha com uma lista vazia. Aceita três ou mais relatos e só renderiza entradas com atribuição e texto preenchidos, autorização para publicação e estado aprovado. Nesta entrega, o HTML público não contém título, âncora, cards, espaço reservado ou animação de depoimentos. Os registros de autorização ficam privados. Ativar apenas após receber os relatos e aprovar a redação e a identificação para publicação.

## TRG, atendimento e qualificações

- Os protocolos aparecem abaixo da ilustração, como lista numerada com divisórias douradas e descrições curtas. São Cronológico, Somático, Temático, Futuro e Potencialização. A redação descreve o foco de cada protocolo sem atribuir efeitos garantidos. A animação continua vinculada à altura da ilustração e termina antes de a lista assumir o foco. [Referência de nomenclatura do IBFT](https://ibft.com.br/institucional/sobre/)
- “Como funciona o atendimento com Ely?” apresenta modalidade 100% online, atendimento individual e para casais, acompanhamento individualizado e orientação para consultar valores e condições no WhatsApp. A duração do acompanhamento continua sendo avaliada individualmente. O bloco “Dê o primeiro passo com tranquilidade.” explica que é possível fazer perguntas antes da decisão.
- As cinco perguntas anteriores permanecem. O FAQ inclui agora “Como posso saber os valores?”, “Posso esclarecer minhas dúvidas antes de começar?” e “O atendimento é online?”.
- Os cursos de Aperfeiçoamento em Psicologia Clínica e em Psicologia Forense ganharam prioridade visual. A identificação do Instituto de Ensino e Mentorias do Brasil, as 180 horas de cada curso e as datas de 21/10/2026 e 24/10/2026 permanecem visíveis. A nota sobre a natureza dos cursos segue publicada. Os certificados originais continuam fora da pasta pública.
- Permanecem pendentes valor por sessão, formas de pagamento, pacotes, duração, condições de agendamento e orientações de cancelamento. Há campos para essas informações, visíveis apenas quando preenchidos e aprovados. A opção “Primeira conversa de 15 minutos sem custo.” está configurada como pendente e depende de confirmação expressa da Ely.

## Arquivos

| Arquivos | Alteração |
| --- | --- |
| `src/content/ely.ts` | Textos da oferta, vídeo, protocolos, FAQ, contatos e campos comerciais. |
| `src/content/privacy.ts` | Informação sobre o carregamento voluntário do Instagram. |
| `src/app/page.tsx`, `src/app/layout.tsx`, `src/app/offer-v4.css` | Montagem da página e estilos dos elementos da V4.1, sobre a identidade V3. |
| `src/components/site/Hero.tsx`, `AboutEly.tsx`, `TRGExperience.tsx`, `AttendanceSection.tsx`, `QualificationsSection.tsx`, `FAQSection.tsx`, `ElyFooter.tsx` | Atualização do conteúdo das áreas existentes. |
| `src/components/site/MotionOrchestrator.tsx` | Mantém a progressão do desenho da TRG na área original da ilustração. |
| Novos `src/components/site/InstagramReel.tsx`, `ClosingCall.tsx`, `TestimonialsSection.tsx` | Player sob demanda, chamada anterior ao rodapé e estrutura para depoimentos. |
| `tests/browser/offer-v4.spec.ts`, `tests/browser/site.spec.ts`, `tests/browser/visual-v3.spec.ts` | Cobertura da oferta e do Reel, verificação de SEO em produção e ajuste da expectativa do H1 ao novo texto. |
| `docs/REVISAO-VISUAL-V4.1.md` | Relatório de entrega. |

## Validação

| Verificação | Resultado |
| --- | --- |
| Lint, typecheck e testes unitários | Lint e tipagem concluídos. Dois testes unitários passaram. |
| Build e inicialização local | `next build` e `next start` concluídos com `CONTENT_REVIEW=false`. Home respondeu HTTP 200, com Hero, Sobre, TRG, Atendimento, Qualificações, FAQ e Contato, mais a chamada anterior ao rodapé. |
| Playwright contra o build final | 14 testes passaram em 52,3 s. Incluem Chrome, Pixel 7 com toque, iPhone 13 com WebKit, nove larguras de 320 a 1920 px, reflow a 200% e teclado. Os perfis móveis são emulados. |
| Primeira dobra e acessibilidade | O CTA principal ficou integralmente visível em 1440 × 1000 e 390 × 844. O axe não registrou violações nos estados verificados. Os testes cobriram navegação por teclado, preferências de cookies e movimento reduzido. |
| TRG e rodapé | A rolagem levou o SVG da fase 0 à fase 2, com traçado completo e sem erros de execução observados. O rodapé Meadow Rise carregou nos testes móveis; sua cena e a assinatura da JP Creative permanecem. |
| SEO e conteúdo público | H1 único, URL canônica, `robots.txt`, indexação em modo de produção, Open Graph, âncoras e acesso negado a certificados foram verificados. Depoimentos e oferta gratuita não aparecem no HTML. |
| Contato e analytics | Os sete CTAs têm URL e rótulo corretos. Um clique real no Hero abriu o destino e registrou um único evento `whatsapp_click` com a posição. Os testes de aceitação, rejeição, revogação e Vercel Analytics passaram com serviços externos de medição interceptados. A coleta nos painéis remotos não foi medida. |

As capturas desktop e mobile e o resultado JSON da validação ficam na pasta local de revisão, fora do versionamento. [Relatório dos testes](../.private/review/v4-production-results.json)
