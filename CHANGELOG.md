# O que mudou em cada versão

A versão mais nova fica no topo. Para atualizar, veja [Como atualizar](README.md#como-atualizar).

## 0.6.1 (30/11/2026)

- **Quando você já viu todas as vagas do dia**, o kit diz isso com clareza: "Você já viu todas as vagas de hoje", conta quantas combinavam com você, informa a hora em que leu as páginas e avisa que as empresas publicam vagas novas ao longo dos dias, então vale voltar amanhã. A opção recomendada passa a ser "Por hoje é só, volto amanhã" (buscar de novo deixa de ser a sugestão quando você acabou de buscar).
- **A página também avisa**, no topo: antes aparecia só "0 combinam com você" e blocos recolhidos.

## 0.6.0 (30/11/2026)

- **Etiqueta de modelo de trabalho** em cada vaga: Remoto, Híbrido ou Presencial. Quando a vaga tem cidade mas o texto não diz o modelo, aparece "Presencial ou híbrido".
- **Vagas em inglês:** etiqueta "Vaga em inglês" (texto todo em inglês) ou "Pede inglês fluente". O kit pergunta uma vez se você quer vê-las ou escondê-las, e só pergunta quando a lista tem vagas assim.
- **Vagas afirmativas** (para mulheres, pessoas negras, PcD, LGBTQIA+ e outros grupos): etiqueta "Vaga afirmativa" e a mesma pergunta única. "Vaga também para PcD" não conta como afirmativa, porque é inclusiva.
- O que você esconde vai para "Escondidas", no fim da página, com o motivo. Para mudar depois: `config-set ingles mostrar|esconder` e `config-set afirmativas mostrar|esconder`, ou "Ver ou ajustar meu perfil".

## 0.5.0

- **Vagas antigas ficam de fora:** visível até 30 dias, escondida de 31 a 60 e depois de 60. A página diz quantas foram escondidas e por quê.
- **Presencial e híbrido só perto de você:** o kit pergunta uma vez se você aceita só remoto, a sua cidade, o seu estado ou o Brasil todo.
- **Cargos vizinhos escondidos** (no design: UX Writer, Content Designer, UX Research), ajustável.
- **Anúncios de teste das empresas** ficam escondidos.
- **Marcações na página:** botões "Já enviei", "Não é pra mim" e "Guardar", com um resumo para colar no Claude Code.

## 0.4.1

- Vagas já enviadas ficam guardadas, com a data, numa área recolhida e nunca voltam à lista.
- Aviso quando você já enviou outra vaga na mesma empresa.
- "Ver mais": até 15 vagas a mais, recolhidas.

## 0.4.0

- Acompanhamento das candidaturas depois do envio.
- Orientação para o perfil da Gupy, um bloco por vez.
- Revisão a cada 30 dias do currículo e do portfólio.

## 0.3.x e anteriores

Primeiras versões: busca de vagas, avaliação contra o currículo, currículo e carta sob medida em PDF, página das candidaturas, Termos de uso e testes automáticos.
