# O que mudou em cada versão

A versão mais nova fica no topo. Para atualizar, veja [Como atualizar](README.md#como-atualizar).

## 0.9.0 (03/12/2026)

- **Convite opcional para ajudar a testar outro produto, o Decision Brief.** Aparece na página de vagas **só depois que você marca a primeira candidatura como enviada**, e em destaque no README. É um link com identificação de origem; o kit não envia nada seu. O teste é sem conta, com uns 8 minutos, e tem a política de privacidade do Decision Brief.
- A busca, o currículo e o menu **não mudaram**.

## 0.8.0 (03/12/2026)

- **Convite opcional para contar como foi, no GitHub.** Depois de uma resposta positiva a "O currículo ficou fiel?" ou "Você indicaria?", o kit mostra um link para contar em um minuto. Quando você conta que **foi chamada para uma etapa**, mostra o mesmo convite. Quando conta que **foi contratada**, mostra um convite de depoimento e o pedido de uma estrela. Cada convite aparece **uma vez** e só se você quiser clicar. O kit não envia nada sozinho; as suas respostas às perguntas continuam só no seu computador.
- **Novo formulário no GitHub, "Consegui uma entrevista ou uma vaga"**, sem nome, e-mail nem empresa.
- **README mais curto:** a instalação vem logo depois da apresentação e diz claramente que é preciso uma conta do Claude com o Claude Code. O resto ficou em seções que se abrem com um clique, com linguagem mais simples.
- A busca, a lista de vagas e o currículo **não mudaram**.

## 0.7.0 (01/12/2026)

- **Página de candidaturas redesenhada.** Grupos por situação (Em andamento, Aguardando, Sem retorno, Recusadas, Preparadas, ainda não enviadas), dias de espera em cada candidatura, vagas da mesma empresa juntas numa linha que abre e "Ver mais" de 10 em 10. Quem espera há mais tempo aparece primeiro. Nada é deduzido: o grupo vem só do status que você marcou e dos dias desde o envio.
- **Resumo calmo no topo**, sem apontar causa. Depois de **31 dias** sem resposta, a candidatura vai para "Sem retorno" com a nota "pode estar parada". O prazo é ajustável (de 15 a 120 dias) com `config-set semretorno <dias>`. Não há estudo brasileiro que fixe esse número: ele é uma escolha de uso.
- **Nova pergunta opcional, "Quer ajuda com a próxima etapa?"**, depois de registrar um avanço ("me chamaram", teste, entrevista). Tem a saída "Agora não". O avanço continua sendo registrado como "respondeu", com uma nota curta, sem status novo.
- **Ajuda em formulários e entrevistas** dentro do kit (antes o kit respondia "isso está fora do kit"). Só com fatos confirmados no perfil. Não responde prova de conhecimento ou de proficiência, porque a nota fica no nome da pessoa e vale para outras empresas.
- **Gupy:** a tela diz que a vaga lê o perfil da Gupy e que o PDF serve para outras plataformas.
- A busca, a lista de vagas e o menu **não mudaram**.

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
