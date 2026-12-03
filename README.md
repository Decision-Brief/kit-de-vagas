# Kit de Vagas para Tecnologia

Está perdendo tempo abrindo vaga que nem combina com você? O kit lê as vagas de tecnologia por você, mostra **as que valem o seu tempo** e monta o currículo sob medida para a que você escolher. Em português, de graça, e **nunca envia nada por você**: quem se candidata é você.

**O que você precisa:** uma conta do Claude com o **Claude Code** liberado (por exemplo, um plano pago do Claude). Um *plugin* é um complemento que você acrescenta ao Claude Code, como um aplicativo no celular. A IA que o kit usa é a do seu plano. Sem essa conta, ele não abre.

> **Atenção: use o Claude Code, não o chat.** No app do Claude, é a aba **Code**. Ou o terminal. No chat comum o kit não funciona.

## Instalar

**No app do Claude (aba Code):**

1. Abra **Configurações > Plugins**, clique em **Adicionar** e escolha **Adicionar marketplace**.

   ![Menu Adicionar, com a opção Adicionar marketplace](docs/img/1-adicionar-marketplace.png)

2. Escolha **Adicionar de um repositório** e cole `Decision-Brief/kit-de-vagas`.

   ![Janela Adicionar marketplace, com a opção Adicionar de um repositório](docs/img/2-adicionar-de-um-repositorio.png)

3. O plugin **Vagas** aparece na lista. Clique em **Adicionar a este computador**.

   ![Plugin Vagas, por Felipe Ribeiro](docs/img/3-plugin-vagas.png)

4. O app avisa que o plugin executa código no seu computador. Esse aviso aparece para qualquer plugin com scripts. Se você confia no autor, clique em **Continuar**.

   ![Aviso de que o plugin pode executar código](docs/img/4-aviso-de-seguranca.png)

5. Vá para a aba **Code**, escolha uma pasta, clique em **Confiar no espaço de trabalho** e digite `/vagas:inicio`.

**No terminal** (a janela onde você digita comandos; no VS Code, menu **Terminal > Novo Terminal**) **com o Claude Code aberto:** cole **um comando de cada vez**, esperando cada um terminar:

```
/plugin marketplace add Decision-Brief/kit-de-vagas
```

```
/plugin install vagas@kit-de-vagas
```

```
/vagas:inicio
```

**A primeira vez leva uns 10 minutos**, porque o kit monta o seu perfil. Depois, `/vagas:inicio` abre um menu com 4 opções.

> [!TIP]
> **Me ajuda a testar outro produto?** O Kit de Vagas é de graça e saiu do mesmo lugar que o **Decision Brief**, um produto que estou construindo para registrar decisões difíceis (como escolher entre duas ofertas) num documento claro. Preciso ver pessoas de verdade usando, porque sozinho eu não enxergo onde elas travam. É **sem conta** e leva uns 8 minutos. Crítica ajuda mais que elogio.
>
> **[Quero ajudar no teste](https://decision-brief.com/teste?utm_source=kit-de-vagas&utm_medium=github&utm_campaign=teste-de-usabilidade&origem=kit-github)**

Deu certo? Uma [estrela no GitHub](https://github.com/Decision-Brief/kit-de-vagas) ajuda outras pessoas a achar o kit. Travou? [Conte aqui](https://github.com/Decision-Brief/kit-de-vagas/issues/new?template=funcionou.yml) (é público: sem nome nem dados pessoais).

## O que ele faz, em 5 passos

1. **Pergunta se você já tem um currículo** (é opcional). Se tiver, ele lê e já busca no seu tamanho: área, nível e tecnologias.
2. **Mostra as vagas numa página no navegador.** Cada vaga tem nota, há quantos dias foi publicada e um botão **Abrir vaga** que leva direto à página da empresa. Quem procura é um programa comum, sem IA.
3. **Você decide sozinha, ou pede uma comparação.** Na comparação, a IA lê cada vaga contra o seu currículo e diz qual combina mais, o que falta e se vale aplicar.
4. **Monta o currículo e uma carta curta** para a vaga que você escolher, em PDF. Se faltar uma informação, ele pergunta.
5. **Você revisa e envia**, no site da empresa. O kit só guarda o status de cada candidatura e avisa quando uma ficar parada.

**A regra que não muda:** só entra no currículo o que **você confirmou**. Antes de montar o PDF, o kit mostra os fatos que leu do seu currículo numa tela só, e você responde "Todos certos", "Corrigir um" ou "Mais tarde" (como conferir um cadastro antes de enviar). Se você não souber medir um resultado, ele fica sem número. O kit nunca inventa.

## Novidades (versão 0.9.0)

- **Convite para testar outro produto.** Depois que você envia a primeira candidatura, a página de vagas mostra um pedido opcional para ajudar a testar o Decision Brief (sem conta, uns 8 minutos). O mesmo pedido está aqui no README. É só um link: o kit não envia nada.
- **Contar como foi ficou mais fácil** (versão 0.8.0). Quando você responde uma pergunta do kit, ou conta que foi chamada para uma etapa ou que conseguiu a vaga, ele mostra um link opcional para você contar em um minuto no GitHub. Nada é enviado sozinho.
- **Este README ficou mais curto:** a instalação vem primeiro, e o resto fica em seções que você abre se quiser.

Todas as versões: [CHANGELOG](CHANGELOG.md). **Já instalou? [Veja como atualizar](#como-atualizar).**

## Como atualizar

O Claude Code **não atualiza o kit sozinho**: abrir uma conversa nova não traz a versão nova. Quando sair uma versão, faça isto uma vez.

1. **Abra um terminal** (no VS Code: menu **Terminal > Novo Terminal**) e cole **um comando de cada vez**:

```
claude plugin marketplace update kit-de-vagas
```

```
claude plugin update vagas@kit-de-vagas
```

2. **Feche o Claude Code e abra de novo.** Sem isso a versão nova não passa a valer.
3. **Confira a versão:** rode `claude plugin list` e procure `vagas@kit-de-vagas`. A versão mais nova está no topo do [CHANGELOG](CHANGELOG.md).

Seus dados (perfil, vagas, candidaturas) ficam em `~/kit-de-vagas` e **não mudam** na atualização.

## Quer saber mais?

<details>
<summary><b>O que o kit não faz</b></summary>

- Não envia candidatura, e-mail nem mensagem.
- Não usa o LinkedIn e não entra em nenhuma conta sua.
- Não inventa experiência, número ou empresa.
- Não vê todas as vagas do mercado: só as das empresas da lista e das fontes acima. Você pode acrescentar uma empresa colando o link da página de vagas dela.

</details>

<details>
<summary><b>A lista mostra só o que vale o seu tempo</b></summary>

- **Vagas antigas ficam de fora.** Por padrão a vaga aparece até 30 dias depois de publicada; de 31 a 60 dias ela fica escondida, e depois de 60 também. Nada some em silêncio: a página diz quantas foram escondidas e por quê, e você pode abri-las.
- **Presencial e híbrido só perto de você.** O kit pergunta uma vez se você aceita só remoto, a sua cidade, o seu estado ou qualquer lugar do Brasil. Vaga remota aparece sempre.
- **Cada vaga mostra o modelo de trabalho.** Uma etiqueta diz se é Remoto, Híbrido ou Presencial, e outra avisa quando a vaga está em inglês ou pede inglês fluente.
- **Vagas em inglês e vagas afirmativas: você decide.** Quando a lista tem vagas desse tipo, o kit pergunta uma vez se você quer vê-las ou escondê-las. Escondidas, ficam no fim da página, com o motivo.
- **Cargos vizinhos ficam escondidos.** No design, por exemplo, UX Writer, Content Designer e UX Research. Você muda isso em "Ver ou ajustar meu perfil".
- **Você vê o que já abriu e o que já enviou.** "Abrir vaga" registra "você abriu em dd/mm" na própria página.

</details>

<details>
<summary><b>O kit acompanha você depois do envio</b></summary>

- **Ao voltar**, se você viu vagas e não marcou nada, o kit pergunta se enviou alguma e quais. Depois de 7 dias de uma candidatura, pergunta se teve resposta (no máximo 2 vezes por vaga).
- **Vaga da Gupy:** a Gupy usa o perfil que você preenche nela, não o PDF. O kit pergunta uma vez se o perfil está atualizado e, se não, entrega um bloco por vez para você copiar (experiências, habilidades, "Apresente-se"). Ele não entra na sua conta nem preenche nada.
- **A cada 30 dias**, pergunta se seu currículo e seu portfólio estão atualizados, até você dizer que foi contratada. O kit só pergunta quando você o abre.

</details>

<details>
<summary><b>O currículo</b></summary>

PDF de coluna única, texto de verdade, fontes comuns, sem foto, ícones, CPF nem endereço. É o formato que os guias de triagem automática e o checklist da própria Gupy recomendam. Os 3 visuais (Clássico, Moderno e Compacto) só mudam a tipografia e o espaço. O Moderno abre sozinho.

</details>

<details>
<summary><b>Requisitos e computadores que funcionam</b></summary>

- Claude Code 2.1.328 ou mais novo
- Node.js 18 ou mais novo (o kit usa só o que já vem nele, não instala nada)
- Google Chrome, Chromium ou Edge para gerar o PDF. Sem eles, o kit entrega o currículo em HTML para você salvar como PDF pelo navegador

Testado no **Mac**. Em Windows e Linux deve funcionar (o kit usa só o Node.js e abre a lista no navegador padrão), mas ainda não foi testado. A lista de vagas é uma página comum e abre em qualquer navegador.

**O jeito mais seguro de dar o currículo, em qualquer computador:** abra o seu PDF, copie todo o texto e cole na conversa. Passar o caminho de um PDF só funciona sem instalar nada no Mac. Em outros sistemas, o kit pede para você colar o texto. Se você usa Windows ou Linux e algo falhar, abra uma issue neste repositório.

</details>

<details>
<summary><b>Onde ficam os seus dados e para onde o kit faz pedidos</b></summary>

Tudo fica numa pasta no seu computador: `~/kit-de-vagas` (perfil, vagas lidas, a página `vagas-de-hoje.html`, pacotes, respostas de opinião). As marcações que você faz na página ("Já enviei" e outras) ficam só no navegador, e o resumo que você cola no Claude Code é o único jeito de elas chegarem ao kit. Para usar outra pasta, defina `KIT_VAGAS_HOME`. O kit **não guarda nada fora do seu computador** e o Decision Brief não recebe o seu currículo, as vagas nem o seu nome.

Só para ler páginas públicas de vagas: `boards-api.greenhouse.io`, `api.lever.co`, `api.eu.lever.co`, `api.ashbyhq.com`, `apply.workable.com`, `remotive.com`, `remoteok.com`, `weworkremotely.com` e `portal.gupy.io`. A lista também está declarada em `.claude-plugin/plugin.json`.

</details>

<details>
<summary><b>Sobre a Gupy</b></summary>

A Gupy vem **ligada**, porque é onde está a maior parte das vagas do Brasil. Ela não tem uma API pública documentada para candidatos: o kit lê a rota que o próprio site dela usa, que pode mudar sem aviso. Os Termos de Uso do candidato da Gupy restringem a cópia automatizada de vagas. Você decide se quer usar. Para desligar: peça no menu "Ver ou ajustar meu perfil", ou rode `node scripts/kit.mjs config-set gupy nao` na pasta do kit.

</details>

<details>
<summary><b>Como ele evita que a IA improvise</b></summary>

Cada tela sai de um programa, não da IA, e a lista de vagas é uma página gerada pelo programa, então o link de cada vaga aparece sempre. A IA só apresenta o texto e faz a pergunta com as opções que o programa deu. A leitura de cada vaga roda num subagente que não tem permissão para usar nenhuma ferramenta, porque o texto de uma vaga vem de terceiros e pode conter instruções escondidas. A resposta dele é aceita só num formato fixo, com tamanho limitado e sem links.

Isso reduz o desvio, mas não o elimina: uma instrução em texto é um pedido, não uma garantia. As garantias fortes são as do programa.

</details>

## Funcionou para você?

Se o kit funcionou (ou não), [conte em um minuto](https://github.com/Decision-Brief/kit-de-vagas/issues/new?template=funcionou.yml). Se você conseguiu uma entrevista ou uma vaga, [conte aqui](https://github.com/Decision-Brief/kit-de-vagas/issues/new?template=conseguiu.yml): seu caso pode ajudar outras pessoas. A conversa é pública, então não escreva dados pessoais. Isso também ajuda a saber se roda em Windows e Linux.

O kit também faz perguntas curtas, sempre com a opção de pular (por exemplo: "O currículo ficou fiel ao que você viveu?"). As respostas ficam **só no seu computador** (`feedback.jsonl`). Nada é enviado. O link para contar no GitHub é sempre opcional e só abre se você clicar.

## Quem fez

Feito por Felipe Ribeiro, designer de produto e fundador do [Decision Brief](https://decision-brief.com?utm_source=kit-de-vagas&utm_medium=github&utm_campaign=descoberta), um produto que registra uma decisão por documento: a posição antes da evidência, de onde vem cada dado, o que falta, quem responde e quando revisar. Dá para usar também nas decisões pessoais difíceis, como escolher entre duas ofertas. O kit é independente e gratuito, e a lista de vagas traz um bloco com essa apresentação.

## Termos de uso

Resumo: uso pessoal e não comercial, sem garantia de resultado, **você revisa e envia cada candidatura**, e os seus dados ficam no seu computador. Leia os [termos completos](TERMOS.md).

## Licença

[PolyForm Noncommercial 1.0.0](LICENSE). Uso pessoal e não comercial é livre. Revender o kit ou usá-lo como parte de um produto comercial exige licença à parte: fale com `contato@decision-brief.com`. Mantenha o aviso de autoria.
