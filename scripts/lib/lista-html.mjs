// A lista de vagas e uma pagina HTML gerada pelo programa e aberta no navegador.
// Assim o link de cada vaga aparece sempre, sem depender de a IA repetir o texto.
import { spawn } from "node:child_process";
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { CASA } from "./casa.mjs";
import { escHtml } from "./texto.mjs";

export const DIAS_AVISO = 60;

export function idadeDias(iso) {
  if (!iso) return null;
  const d = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  return Number.isFinite(d) && d >= 0 ? d : null;
}

export const textoIdade = (dias) => (dias === null ? "data não informada" : dias === 0 ? "hoje" : dias === 1 ? "há 1 dia" : `há ${dias} dias`);

// So links http(s). Texto de vaga vem de terceiros: nunca vira "javascript:" nem HTML solto.
export function linkSeguro(url) {
  try {
    const u = new URL(String(url ?? ""));
    return u.protocol === "http:" || u.protocol === "https:" ? u.href : null;
  } catch {
    return null;
  }
}

const CSS = `
:root{--paper:#fffdf8;--sand:#f5f0e7;--ink:#1f2b2c;--soft:#5d686b;--teal:#0d5e67;--deep:#073f46;--wash:#e5f1ef;--amber:#8a5a00;--amberw:#f6ecd2;--line:#ded8ca}
@media (prefers-color-scheme:dark){:root{--paper:#172224;--sand:#101a1c;--ink:#ece8dd;--soft:#a3aeb0;--teal:#5fb3bc;--deep:#8ed0d7;--wash:#1c3a3e;--amber:#e3b45a;--amberw:#3a301a;--line:#2c3b3e;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;background:var(--sand);color:var(--ink);font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,Arial,sans-serif;padding:32px 16px 56px}
main{max-width:760px;margin:0 auto}
h1{font:600 28px/1.2 Georgia,"Times New Roman",serif;margin:0}
.meta{color:var(--soft);font-size:14px;margin:6px 0 20px}
.jobs{display:grid;gap:12px;list-style:none;margin:0;padding:0}
.job{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:16px 18px;display:grid;grid-template-columns:1fr auto;gap:6px 16px;align-items:center}
.job h2{font-size:17px;line-height:1.3;margin:0}
.sub{color:var(--soft);font-size:14px;grid-column:1}
.chips{grid-column:1;display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}
.chip{font:700 12px/1 system-ui,sans-serif;border-radius:4px;padding:4px 7px;background:var(--wash);color:var(--deep)}
.chip.nota{background:var(--teal);color:var(--paper)}
.chip.warn{background:var(--amberw);color:var(--amber)}
.go{grid-column:2;grid-row:1/span 4;background:var(--teal);color:var(--paper);text-decoration:none;font:700 14px/1.2 system-ui,sans-serif;padding:14px 16px;min-height:44px;display:inline-flex;align-items:center;border-radius:8px;white-space:nowrap}
.go:hover{background:var(--deep)}
.go:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.rec{font-size:14px;margin:0;grid-column:1}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.card{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:16px 18px;margin-top:16px}
.card h2{font:600 18px/1.3 Georgia,"Times New Roman",serif;margin:0 0 6px}
.card p{margin:6px 0 0;font-size:15px}
.produto{background:var(--wash);border-color:transparent}
.go2{display:inline-flex;align-items:center;min-height:44px;margin-top:12px;padding:0 16px;border:2px solid var(--teal);border-radius:8px;color:var(--deep);font:700 14px/1.2 system-ui,sans-serif;text-decoration:none}
.go2:hover{background:var(--paper)}
.go2:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
details.mais{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:0 18px;margin-top:16px}
details.mais summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font:700 15px/1.3 system-ui,sans-serif}
details.mais summary:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.mini{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:8px}
.mini li{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-between;align-items:center;border-top:1px solid var(--line);padding-top:8px}
.mini li>div{min-width:0;flex:1 1 260px}.mini b{font-size:15px}
.mini a{color:var(--deep);min-height:44px;display:inline-flex;align-items:center;font-weight:700;font-size:14px}
.dica{font-size:14px;color:var(--soft);margin:0 0 12px}
.chip.feita{background:var(--amberw);color:var(--amber)}
.chip.motivo{white-space:nowrap}
details.termos{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:0 18px;margin-top:16px}
details.termos summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font:700 15px/1.3 system-ui,sans-serif}
details.termos summary:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
details.termos ul{margin:0 0 12px;padding-left:20px;font-size:14px}
details.termos li{margin:6px 0}
details.termos a,.card a:not(.go2),footer a{color:var(--deep)}
details.termos li a{display:inline-flex;align-items:center;min-height:24px}
@media (max-width:560px){details.termos li a{min-height:44px}}
footer{color:var(--soft);font-size:13px;margin-top:20px}
@media (max-width:560px){.job{grid-template-columns:1fr}.go{grid-column:1;grid-row:auto;text-align:center}}
.acts{grid-column:1/-1;display:flex;flex-wrap:wrap;gap:8px;margin-top:4px}
.mk{font:700 14px/1.2 system-ui,sans-serif;min-height:44px;padding:0 16px;border:2px solid var(--line);border-radius:8px;background:var(--paper);color:var(--ink);cursor:pointer}
.mk:hover{border-color:var(--teal)}
.mk[aria-pressed="true"]{background:var(--wash);border-color:var(--teal);color:var(--deep)}
.mk:focus-visible,.copiar:focus-visible{outline:3px solid var(--teal);outline-offset:2px}
.estado{grid-column:1/-1;margin:0;font-size:14px;font-weight:700;color:var(--deep)}
.estado:empty{display:none}
.job.feita{border-color:var(--teal)}
.mini li .acts,.mini li .estado{flex-basis:100%}
.note{background:var(--amberw);border-radius:8px;padding:12px 16px;font-size:14px;margin:0 0 16px}
.copybox{background:var(--paper);border:1px solid var(--line);border-radius:8px;padding:12px 16px;font:600 14px/1.5 ui-monospace,Menlo,Consolas,monospace;white-space:pre-wrap;overflow-wrap:anywhere;margin:8px 0}
.copiar{font:700 14px/1.2 system-ui,sans-serif;min-height:44px;padding:0 16px;border:2px solid var(--teal);border-radius:8px;background:var(--paper);color:var(--deep);cursor:pointer}
.copiar:hover{background:var(--wash)}
.ajuda li{margin:0}
.ajuda li a{display:inline-flex;align-items:center;min-height:44px}
[hidden]{display:none!important}
@media (max-width:560px){.acts .mk{flex:1 1 auto}}
`;

export const REPO_URL = "https://github.com/Decision-Brief/kit-de-vagas";
const ROTULO_MOTIVO = { recolhida: "Mais antiga", antiga: "Muito antiga", cidade: "Outra cidade", cargo: "Outro cargo", afirmativa: "Vaga afirmativa", ingles: "Em inglês", teste: "Anúncio de teste" };

export const textoEscondidas = (c, f) => [
  c.antiga ? `${c.antiga} com mais de ${f.diasMaximo} dias` : "",
  c.recolhida ? `${c.recolhida} de ${f.diasVisiveis + 1} a ${f.diasMaximo} dias` : "",
  c.cidade ? `${c.cidade} em outra cidade` : "",
  c.cargo ? `${c.cargo} de outro cargo` : "",
  c.afirmativa ? `${c.afirmativa} afirmativa${c.afirmativa > 1 ? "s" : ""}` : "",
  c.ingles ? `${c.ingles} em inglês` : "",
  c.teste ? `${c.teste} anúncio${c.teste > 1 ? "s" : ""} de teste` : "",
].filter(Boolean).join(", ");

const ROTULO_MODELO = { remoto: "Remoto", hibrido: "Híbrido", presencial: "Presencial", "presencial-ou-hibrido": "Presencial ou híbrido" };
const tagsDe = (v) => [
  v.modelo ? `<span class="chip">${ROTULO_MODELO[v.modelo]}</span>` : "",
  v.emIngles ? `<span class="chip warn">Vaga em inglês</span>` : v.pedeIngles ? `<span class="chip warn">Pede inglês fluente</span>` : "",
  v.afirmativa ? `<span class="chip warn">Vaga afirmativa</span>` : "",
];

// Botoes de marcacao: o estado fica so no navegador da pessoa e vira um resumo que ela cola no chat.
const acoes = (v) => {
  const nome = `${v.titulo}, ${v.empresa}`;
  const b = (m, rot) => `<button type="button" class="mk" data-m="${m}" aria-pressed="false" aria-label="${rot}: ${escHtml(nome)}">${rot}</button>`;
  return `<div class="acts" role="group" aria-label="Marcar ${escHtml(nome)}">${b("enviei", "Já enviei")}${b("nao", "Não é pra mim")}${b("guardei", "Guardar")}</div><p class="estado" aria-live="polite"></p>`;
};
const dadosDe = (v) => `data-curto="${escHtml(v.curto)}" data-nome="${escHtml(`${v.titulo} · ${v.empresa}`)}"`;

const SCRIPT = `(function(){
var KEY="kit-de-vagas:marcacoes:v1",S={},hoje=new Date().toLocaleDateString("pt-BR"),guarda=true;
try{S=JSON.parse(localStorage.getItem(KEY)||"{}")||{};localStorage.setItem(KEY+":teste","1");localStorage.removeItem(KEY+":teste")}catch(e){guarda=false;S={}}
function gravar(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){guarda=false}}
var itens=[].slice.call(document.querySelectorAll("[data-curto]"));
var ROT={enviei:"Você marcou: já enviei",nao:"Você marcou: não é pra mim",guardei:"Você guardou esta vaga"};
function pintar(el){var m=S[el.getAttribute("data-curto")]||{};
[].forEach.call(el.querySelectorAll(".mk"),function(b){b.setAttribute("aria-pressed",String(m.estado===b.getAttribute("data-m")))});
var st=el.querySelector(".estado");if(st){var t=[];if(m.estado)t.push(ROT[m.estado]);if(m.abriu)t.push("Você abriu em "+m.abriu);st.textContent=t.join(" · ")}
el.classList.toggle("feita",m.estado==="enviei"||m.estado==="nao")}
function linhas(){var g={enviei:[],nao:[],guardei:[],abri:[]};
itens.forEach(function(el){var c=el.getAttribute("data-curto"),m=S[c];if(!m)return;var x="[#"+c+"] "+el.getAttribute("data-nome");
if(m.estado&&g[m.estado].indexOf(x)<0)g[m.estado].push(x);else if(!m.estado&&m.abriu&&g.abri.indexOf(x)<0)g.abri.push(x)});return g}
function resumo(){var g=linhas(),n=g.enviei.length+g.nao.length+g.guardei.length+g.abri.length,box=document.getElementById("resumo");
if(!box)return;box.hidden=n===0;if(!n)return;
var t=["Kit de Vagas · marcações da página"];
if(g.enviei.length)t.push("Enviei: "+g.enviei.join(" | "));
if(g.nao.length)t.push("Não é pra mim: "+g.nao.join(" | "));
if(g.guardei.length)t.push("Guardei: "+g.guardei.join(" | "));
if(g.abri.length)t.push("Abri e ainda não decidi: "+g.abri.join(" | "));
document.getElementById("resumo-txt").textContent=t.join("\\n")}
itens.forEach(pintar);resumo();
var av=document.getElementById("sem-memoria");if(av)av.hidden=guarda;
document.addEventListener("click",function(ev){var alvo=ev.target.closest?ev.target.closest(".mk,a[href]"):null;if(!alvo)return;
var el=alvo.closest("[data-curto]");if(!el)return;var c=el.getAttribute("data-curto");S[c]=S[c]||{};
if(alvo.classList.contains("mk")){var m=alvo.getAttribute("data-m");S[c].estado=S[c].estado===m?null:m}
else if(!S[c].abriu){S[c].abriu=hoje}else return;
gravar();itens.forEach(function(x){if(x.getAttribute("data-curto")===c)pintar(x)});resumo()});
var bt=document.getElementById("copiar"),ok=document.getElementById("copiado");
if(bt)bt.addEventListener("click",function(){var box=document.getElementById("resumo-txt"),txt=box.textContent;
function feito(){ok.textContent="Copiado. Agora cole no Claude Code."}
function falhou(){var r=document.createRange();r.selectNodeContents(box);var s=window.getSelection();s.removeAllRanges();s.addRange(r);ok.textContent="Selecionei o texto: copie e cole no Claude Code."}
try{navigator.clipboard.writeText(txt).then(feito,falhou)}catch(e){falhou()}})
})();`;

export function htmlLista({ vagas, mais = [], enviadas = [], escondidas = [], guardadas = [], contagem = {}, filtros = { diasVisiveis: 30, diasMaximo: 60 }, lidas, combinam, comPerfil, data, atualizadaEm = null, mostrarApoio = false, todasVistas = 0, lidaHoje = false }) {
  const base = vagas.length;
  const cards = vagas.map((v, i) => {
    const dias = idadeDias(v.publicadoEm);
    const velha = dias !== null && dias >= DIAS_AVISO;
    const link = linkSeguro(v.url);
    const chips = [
      `<span class="chip nota">Nota ${v.score}</span>`,
      ...tagsDe(v),
      v.rank ? `<span class="chip nota">Combina nº ${v.rank}</span>` : "",
      ...(v.combinaCom ?? []).slice(0, 4).map((k) => `<span class="chip">${escHtml(k)}</span>`),
      v.mesmaEmpresa ? `<span class="chip warn">Você já enviou ${v.mesmaEmpresa === 1 ? "outra vaga" : `${v.mesmaEmpresa} vagas`} nesta empresa</span>` : "",
      velha ? `<span class="chip warn">publicada ${escHtml(textoIdade(dias))}: confira se ainda está aberta</span>` : "",
      ...(v.flags ?? []).slice(0, 2).map((f) => `<span class="chip warn">${escHtml(f)}</span>`),
    ].join("");
    const rec = v.avaliacao ? `<p class="rec"><b>${escHtml(v.avaliacao.recomendacao)}</b> · ${escHtml(v.avaliacao.motivo)}</p>` : "";
    return `<li class="job" ${dadosDe(v)}>
  <h2>${i + 1}. ${escHtml(v.titulo)}</h2>
  <div class="sub">${escHtml(v.empresa)} · ${escHtml(v.local || "local não informado")} · ${velha ? "" : escHtml(textoIdade(dias))}${velha ? escHtml(textoIdade(dias)) : ""}</div>
  <div class="chips">${chips}</div>${rec}
  ${link ? `<a class="go" href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga ${i + 1}: ${escHtml(v.titulo)}, ${escHtml(v.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : `<span class="sub">sem link</span>`}
  ${acoes(v)}
</li>`;
  }).join("\n");
  const nEsc = escondidas.length;
  const aviso = nEsc ? `<p class="note"><b>Escondi ${nEsc} vaga${nEsc > 1 ? "s" : ""}:</b> ${escHtml(textoEscondidas(contagem, filtros))}. Estão no fim da página, em "Escondidas".</p>` : "";
  const tudoVisto = !base && todasVistas > 0;
  const avisoVistas = tudoVisto ? `<p class="note"><b>Você já viu todas as vagas de hoje.</b> As ${todasVistas} que combinam com você já passaram por aqui.${lidaHoje ? " As empresas publicam vagas novas ao longo dos dias: volte amanhã." : ""}</p>` : "";
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Vagas de hoje · Kit de Vagas</title><style>${CSS}</style></head>
<body><main>
<h1>Vagas de hoje</h1>
<p class="meta">${lidas} vagas lidas · ${tudoVisto ? `você já viu as ${todasVistas} que combinam` : `${combinam} combinam ${comPerfil ? "com você" : "com o que você procura"}`} · ${escHtml(data)}${atualizadaEm ? ` · lidas às ${escHtml(atualizadaEm)}` : ""}</p>
${avisoVistas}${aviso}
<ol class="jobs">
${cards}
</ol>
<section class="card" id="resumo" aria-labelledby="res-t" hidden>
<h2 id="res-t">Suas marcações desta página</h2>
<p>Copie o resumo e cole no Claude Code. O kit marca tudo de uma vez.</p>
<pre class="copybox" id="resumo-txt"></pre>
<button type="button" class="copiar" id="copiar">Copiar para o chat</button> <span id="copiado" role="status"></span>
</section>
<p class="dica" id="sem-memoria" hidden>Este navegador não guardou suas marcações. Copie o resumo antes de fechar a página.</p>
${blocoMais(mais, base)}
${blocoGuardadas(guardadas)}
${blocoEscondidas(escondidas, contagem, filtros)}
${blocoEnviadas(enviadas)}
<section class="card" aria-labelledby="quem-t">
<h2 id="quem-t">Quem faz este kit</h2>
<p>Feito por Felipe Ribeiro, designer de produto e fundador do Decision Brief. O kit lê páginas públicas de vagas e organiza a sua busca, tudo no seu computador. <strong>Quem se candidata é você:</strong> o kit nunca envia nada por você nem entra nas suas contas.</p>
</section>
<section class="card" aria-labelledby="como-t">
<h2 id="como-t">Como esta lista foi feita</h2>
<p>As vagas vêm de páginas e de APIs públicas de vagas das empresas, e a lista completa está no README do projeto. O código é aberto para ler e adaptar para uso pessoal, e não pode ser revendido. Cada site tem os próprios termos, e a Gupy restringe a cópia automatizada de vagas. As suas marcações ficam só no seu navegador.</p>
</section>
${enviadas.length ? blocoTeste() : ""}
${mostrarApoio ? blocoApoio() : ""}
<section class="card produto" aria-labelledby="prod-t">
<h2 id="prod-t">Conheça o Decision Brief</h2>
<p>Decisões importantes costumam ficar espalhadas em conversas e planilhas. O Decision Brief registra uma decisão por documento: a posição antes da evidência, de onde vem cada dado, o que falta, quem responde e quando revisar. Serve para decisões de equipe e também para as pessoais difíceis, como escolher entre duas ofertas de emprego.</p>
<a class="go2" href="https://decision-brief.com?utm_source=kit-de-vagas&utm_medium=github&utm_campaign=descoberta&origem=kit" target="_blank" rel="noopener noreferrer">Conhecer o Decision Brief<span class="sr"> (abre em outra aba)</span> ↗</a>
</section>
<details class="termos">
<summary>Termos de uso do kit</summary>
<ul>
<li>Uso pessoal e não comercial, sob a licença PolyForm Noncommercial 1.0.0.</li>
<li>Fornecido como está, sem garantia de resultado, de que a vaga ainda esteja aberta ou de contratação. Confira cada vaga na página da empresa.</li>
<li>Você revisa tudo e envia por conta própria. O kit não envia nada, não entra em contas e só escreve no currículo o que você confirmou.</li>
<li>Seus dados ficam no seu computador. O Decision Brief não recebe o seu currículo, as vagas nem o seu nome.</li>
<li>As vagas vêm de páginas públicas de terceiros. Cada site tem os próprios termos e você é responsável por usá-los de acordo com eles. A Gupy restringe a cópia automatizada de vagas.</li>
<li>A IA usada é a do seu Claude e conta no seu plano. O kit não tem relação com as empresas citadas.</li>
<li>Dúvidas: contato@decision-brief.com. <a href="https://github.com/Decision-Brief/kit-de-vagas/blob/main/TERMOS.md" target="_blank" rel="noopener noreferrer">Termos completos<span class="sr"> (abre em outra aba)</span></a>.</li>
</ul>
</details>
<footer>Gerada no seu computador pelo Kit de Vagas. Volte ao Claude Code para comparar ou montar o currículo. Se mudou algo lá, recarregue esta página.</footer>
</main><script>${SCRIPT}</script></body></html>
`;
}

// Convite opcional, so depois que a pessoa ja enviou uma candidatura (o kit ja entregou valor). O kit nao envia nada: e so um link.
const LINK_TESTE = "https://decision-brief.com/teste?utm_source=kit-de-vagas&utm_medium=lista&utm_campaign=teste-de-usabilidade&origem=kit-lista";
function blocoTeste() {
  return `<section class="card produto" aria-labelledby="teste-t">
<h2 id="teste-t">Posso te pedir um favor?</h2>
<p>Você já enviou uma candidatura, então o kit fez a parte dele. Agora estou testando outro produto, o Decision Brief, e preciso ver pessoas de verdade usando, porque sozinho eu não enxergo onde elas travam. É sem conta e leva uns 8 minutos. Crítica ajuda mais que elogio.</p>
<a class="go2" href="${escHtml(LINK_TESTE)}" target="_blank" rel="noopener noreferrer">Quero ajudar no teste<span class="sr"> (abre em outra aba)</span> ↗</a>
<p class="dica">O teste é do Decision Brief e tem a política dele. O kit não envia nada seu.</p>
</section>`;
}

function blocoApoio() {
  const ext = (href, txt) => `<a href="${escHtml(href)}" target="_blank" rel="noopener noreferrer">${txt}<span class="sr"> (abre em outra aba)</span></a>`;
  return `<section class="card ajuda" aria-labelledby="ajuda-t">
<h2 id="ajuda-t">Gostou? Três jeitos de ajudar</h2>
<ul>
<li>${ext(REPO_URL, "Dar uma estrela no GitHub")}</li>
<li>${ext(`${REPO_URL}/issues/new?template=funcionou.yml`, "Contar em um minuto como foi")}</li>
<li>${ext(`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(REPO_URL)}`, "Compartilhar com quem busca vaga em tecnologia")}</li>
</ul>
</section>`;
}

function blocoMais(mais, base) {
  if (!mais.length) return "";
  const itens = mais.map((v, i) => {
    const link = linkSeguro(v.url);
    const dias = idadeDias(v.publicadoEm);
    const aviso = [...tagsDe(v), v.mesmaEmpresa ? `<span class="chip warn">Você já enviou ${v.mesmaEmpresa === 1 ? "outra vaga" : `${v.mesmaEmpresa} vagas`} nesta empresa</span>` : ""].filter(Boolean).map((t) => ` · ${t}`).join("");
    return `<li ${dadosDe(v)}><div><b>${base + i + 1}. ${escHtml(v.titulo)}</b><br><span class="sub">${escHtml(v.empresa)} · ${escHtml(v.local || "local não informado")} · ${escHtml(textoIdade(dias))} · nota ${v.score}</span>${aviso}</div>${link ? `<a href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga ${base + i + 1}: ${escHtml(v.titulo)}, ${escHtml(v.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : ""}${acoes(v)}</li>`;
  }).join("\n");
  return `<details class="mais"><summary>Ver mais ${mais.length} vaga${mais.length > 1 ? "s" : ""} que combinam</summary>
<p class="dica">Para comparar uma delas com o seu currículo, volte ao Claude Code e escolha "Avaliar uma vaga que eu colei", com o link.</p>
<ul class="mini">
${itens}
</ul></details>`;
}

function blocoGuardadas(guardadas) {
  if (!guardadas.length) return "";
  const itens = guardadas.map((v) => {
    const link = linkSeguro(v.url);
    return `<li ${dadosDe(v)}><div><b>${escHtml(v.titulo)}</b><br><span class="sub">${escHtml(v.empresa)} · ${escHtml(v.local || "local não informado")} · ${escHtml(textoIdade(idadeDias(v.publicadoEm)))}</span></div>${link ? `<a href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga: ${escHtml(v.titulo)}, ${escHtml(v.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : ""}${acoes(v)}</li>`;
  }).join("\n");
  return `<details class="mais"><summary>Guardadas (${guardadas.length})</summary>
<p class="dica">Vagas que você guardou para decidir depois. Elas ficam aqui até você marcar "Já enviei" ou "Não é pra mim".</p>
<ul class="mini">
${itens}
</ul></details>`;
}

function blocoEscondidas(escondidas, contagem, f) {
  if (!escondidas.length) return "";
  const itens = escondidas.map((v) => {
    const link = linkSeguro(v.url);
    const motivo = v.motivo === "recolhida" ? `De ${f.diasVisiveis + 1} a ${f.diasMaximo} dias` : v.motivo === "antiga" ? `Mais de ${f.diasMaximo} dias` : ROTULO_MOTIVO[v.motivo];
    return `<li><div><b>${escHtml(v.titulo)}</b><br><span class="sub">${escHtml(v.empresa)} · ${escHtml(v.local || "local não informado")} · ${escHtml(textoIdade(idadeDias(v.publicadoEm)))} · nota ${v.score}</span> <span class="chip warn motivo">${escHtml(motivo)}</span></div>${link ? `<a href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga escondida: ${escHtml(v.titulo)}, ${escHtml(v.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : ""}</li>`;
  }).join("\n");
  return `<details class="mais"><summary>Escondidas (${escondidas.length})</summary>
<p class="dica">${escHtml(textoEscondidas(contagem, f))}. Para mudar o que fica escondido, abra o kit e escolha "Ver ou ajustar meu perfil".</p>
<ul class="mini">
${itens}
</ul></details>`;
}

function blocoEnviadas(enviadas) {
  if (!enviadas.length) return "";
  const itens = enviadas.map((c) => {
    const link = linkSeguro(c.url);
    const rotulo = ROTULO_STATUS[c.status] ?? c.status;
    return `<li><div><b>${escHtml(c.titulo)}</b><br><span class="sub">${escHtml(c.empresa)}</span> <span class="chip feita">${c.enviadoEm ? `Já enviada em ${escHtml(dataBR(c.enviadoEm))}` : escHtml(rotulo)}</span></div>${link ? `<a href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga: ${escHtml(c.titulo)}, ${escHtml(c.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : ""}</li>`;
  }).join("\n");
  return `<details class="mais"><summary>Já enviadas (${enviadas.length})</summary>
<p class="dica">Estas não voltam à lista. Se enviou alguma por fora, diga ao kit e ela aparece aqui.</p>
<ul class="mini">
${itens}
</ul></details>`;
}

export async function escreverLista(dados) {
  await mkdir(CASA, { recursive: true });
  const arq = join(CASA, "vagas-de-hoje.html");
  await writeFile(arq, htmlLista(dados));
  return arq;
}

// Abre um arquivo no programa padrao. Falhar aqui nunca derruba o kit: o caminho do arquivo e dito na tela.
export function abrir(caminho) {
  if (process.env.KIT_VAGAS_NAO_ABRIR) return process.env.KIT_VAGAS_NAO_ABRIR === "simular"; // "simular": nos testes, finge que abriu
  try {
    const [cmd, args] =
      process.platform === "darwin" ? ["open", [caminho]]
      : process.platform === "win32" ? ["cmd", ["/c", "start", "", caminho]]
      : ["xdg-open", [caminho]];
    const p = spawn(cmd, args, { detached: true, stdio: "ignore" });
    p.on("error", () => {});
    p.unref();
    return true;
  } catch {
    return false;
  }
}

// ---------- pagina das candidaturas ----------
const ROTULO_STATUS = { preparado: "Preparada", enviado: "Enviada", visitaram: "Visualizada", respondeu: "Respondeu", rejeitado: "Recusada", aceito: "Aceita" };
export const dataBR = (iso) => (iso ? String(iso).split("-").reverse().join("/") : "sem data");

const POR_PAGINA = 10;
const GRUPOS_CAND = [
  { id: "andamento", titulo: "Em andamento", nota: "" },
  { id: "aguardando", titulo: "Aguardando", nota: "Dentro do prazo comum de espera." },
  { id: "semretorno", titulo: "Sem retorno", nota: "Passou do prazo. A empresa pode ter preenchido a vaga, ou só não respondeu." },
  { id: "encerrada", titulo: "Recusadas", nota: "" },
  { id: "preparada", titulo: "Preparadas, ainda não enviadas", nota: "" },
];

const CSS_CAND = `
[hidden]{display:none!important}
.job h3{font-size:17px;line-height:1.3;margin:0}
.sum{background:var(--paper);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0 0 8px}
.sum .big{font:600 20px/1.3 Georgia,"Times New Roman",serif;margin:0 0 6px}
.sum p{margin:0;color:var(--soft);font-size:15px}
.ajuda{color:var(--soft);font-size:14px;margin:0 0 16px}
.grp{margin-top:24px}
.grp>h2{display:flex;align-items:baseline;gap:8px;font:600 18px/1.2 Georgia,"Times New Roman",serif;margin:0 0 8px}
.grp>h2 .n{font:700 14px/1 system-ui,sans-serif;color:var(--soft)}
.grp>.gnota{color:var(--soft);font-size:14px;margin:0 0 8px}
.grp .jobs{gap:8px}
details.emp{background:var(--paper);border:1px solid var(--line);border-radius:10px}
details.emp summary{list-style:none;cursor:pointer;padding:12px 16px;display:grid;grid-template-columns:1fr auto;gap:4px 12px;align-items:center;min-height:44px}
details.emp summary::-webkit-details-marker{display:none}
details.emp summary h3{font-size:17px;margin:0}
details.emp .tw{font-size:14px;color:var(--teal);font-weight:700}
details.emp[open] .tw::after{content:" ▴"}
details.emp:not([open]) .tw::after{content:" ▾"}
.emp .inner{border-top:1px solid var(--line);padding:4px 16px 8px;list-style:none;margin:0}
.emp .it{display:flex;justify-content:space-between;gap:12px;align-items:center;padding:8px 0;font-size:14px;border-bottom:1px dashed var(--line)}
.emp .it:last-child{border-bottom:0}
.emp .it span{color:var(--soft);white-space:nowrap}
.emp .it a{color:var(--teal);font-weight:700;text-decoration:none;white-space:nowrap;display:inline-flex;align-items:center;min-height:32px;padding:0 8px}
@media (max-width:560px){.emp .it a{min-height:44px}.emp .it{flex-wrap:wrap}}
.more{display:block;width:100%;margin-top:10px;background:transparent;border:1px solid var(--line);border-radius:8px;color:var(--teal);font:700 14px/1 system-ui,sans-serif;padding:12px;cursor:pointer;min-height:44px}
.more:focus-visible,details.emp summary:focus-visible{outline:2px solid var(--teal);outline-offset:2px}
`;

// O grupo de cada candidatura vem de vagas.mjs (candidaturas()). Aqui so se desenha.
function resumoCalmo(lista, prazo) {
  const n = (g) => lista.filter((c) => c.grupo === g).length;
  const and = n("andamento"), ag = n("aguardando"), sem = n("semretorno"), enc = n("encerrada"), prep = n("preparada");
  const partes = [`${and} em andamento`, `${ag} esperando`];
  if (sem) partes.push(`${sem} sem retorno`);
  if (enc) partes.push(`${enc} recusada${enc > 1 ? "s" : ""}`);
  if (prep) partes.push(`${prep} preparada${prep > 1 ? "s" : ""}`);
  const esperas = lista.filter((c) => c.grupo === "aguardando" || c.grupo === "semretorno").map((c) => c.diasEspera ?? 0);
  const maior = esperas.length ? Math.max(...esperas) : 0;
  let texto;
  if (sem) texto = `${sem} passaram de ${prazo} dias sem retorno. É comum a vaga já ter sido preenchida ou a empresa não responder. Seguir enviando é razoável. Se quiser, peça no chat para a gente olhar o currículo juntos.`;
  else if (esperas.length && maior < 15) texto = "As empresas costumam levar semanas para responder. Ainda é cedo para tirar conclusões.";
  else if (esperas.length) texto = `Ainda dentro do que é comum esperar. Depois de ${prazo} dias, a candidatura vai para "Sem retorno".`;
  else texto = "Nada esperando resposta agora.";
  return { titulo: `${lista.length} candidatura${lista.length === 1 ? "" : "s"}. ${partes.join(", ")}.`, texto };
}

let seqCand = 0;
function cardCand(c) {
  const i = seqCand++;
  const link = linkSeguro(c.url);
  const chips = [];
  if (c.grupo === "andamento") {
    chips.push(`<span class="chip nota">${escHtml(ROTULO_STATUS[c.status] ?? c.status)}</span>`);
    if (c.nota) chips.push(`<span class="chip">${escHtml(String(c.nota).slice(0, 90))}</span>`);
  } else if (c.grupo === "semretorno") chips.push(`<span class="chip warn">sem retorno há ${c.diasEspera} dias · pode estar parada</span>`);
  else if (c.grupo === "aguardando") chips.push(`<span class="chip">enviada ${escHtml(textoIdade(c.diasEspera))}</span>`);
  else chips.push(`<span class="chip">${escHtml(ROTULO_STATUS[c.status] ?? c.status)}${c.enviadoEm ? ` · enviada em ${escHtml(dataBR(c.enviadoEm))}` : ""}</span>`);
  return `<li class="job">
  <h3>${escHtml(c.titulo)}</h3>
  <div class="sub">${escHtml(c.empresa)}</div>
  <div class="chips">${chips.join("")}</div>
  ${link ? `<a class="go" href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga ${i + 1}: ${escHtml(c.titulo)}, ${escHtml(c.empresa)} (abre em outra aba)">Abrir vaga ↗</a>` : ""}
</li>`;
}

// Vagas da mesma empresa, no mesmo grupo, viram uma linha que abre.
function unidadesDoGrupo(itens) {
  const porEmpresa = new Map();
  for (const c of itens) porEmpresa.set(c.empresa, [...(porEmpresa.get(c.empresa) ?? []), c]);
  return [...porEmpresa.values()].map((l) => {
    if (l.length === 1) return cardCand(l[0]);
    const dias = l.map((c) => c.diasEspera).filter((d) => d !== null);
    const [mn, mx] = dias.length ? [Math.min(...dias), Math.max(...dias)] : [null, null];
    const faixa = l[0].grupo === "andamento" || mn === null ? "" : mn === mx ? `enviadas ${textoIdade(mn)}` : mn === 0 ? `enviadas de hoje até há ${mx} dias` : `enviadas há ${mn} a ${mx} dias`;
    const linhas = l.map((c) => {
      const link = linkSeguro(c.url);
      const quando = c.grupo === "andamento" ? (ROTULO_STATUS[c.status] ?? c.status) : textoIdade(c.diasEspera);
      return `<li class="it"><div>${escHtml(c.titulo)}</div><span>${escHtml(quando)}</span>${link ? `<a href="${escHtml(link)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir vaga ${++seqCand}: ${escHtml(c.titulo)}, ${escHtml(c.empresa)} (abre em outra aba)">Abrir ↗</a>` : ""}</li>`;
    }).join("");
    return `<li><details class="emp"><summary><h3>${escHtml(l[0].empresa)} · ${l.length} vagas</h3><span class="tw">ver as vagas</span><div class="sub">${escHtml(faixa)}</div></summary><ul class="inner">${linhas}</ul></details></li>`;
  });
}

export function htmlCandidaturas({ lista, data, prazo = 31 }) {
  seqCand = 0;
  const r = resumoCalmo(lista, prazo);
  const secoes = GRUPOS_CAND.map((g) => {
    const itens = lista.filter((c) => c.grupo === g.id);
    if (!itens.length) return "";
    // quem espera ha mais tempo aparece primeiro
    if (g.id === "aguardando" || g.id === "semretorno") itens.sort((a, b) => (b.diasEspera ?? 0) - (a.diasEspera ?? 0));
    const un = unidadesDoGrupo(itens);
    const lis = un.map((u, k) => (k < POR_PAGINA ? u : u.replace(/^<li/, "<li hidden data-extra"))).join("\n");
    const resto = un.length - POR_PAGINA;
    return `<section class="grp" data-g="${g.id}">
<h2>${escHtml(g.titulo)} <span class="n">${itens.length}</span></h2>
${g.nota ? `<p class="gnota">${escHtml(g.nota)}</p>` : ""}
<ol class="jobs">
${lis}
</ol>
${resto > 0 ? `<button class="more" type="button" data-resto="${resto}">Ver mais (${resto})</button>` : ""}
</section>`;
  }).join("\n");
  return `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Minhas candidaturas · Kit de Vagas</title><style>${CSS}${CSS_CAND}</style><noscript><style>.job[hidden]{display:grid!important}li[hidden]:not(.job){display:list-item!important}</style></noscript></head>
<body><main>
<h1>Minhas candidaturas</h1>
<p class="meta">${escHtml(data)}</p>
<div class="sum"><p class="big">${escHtml(r.titulo)}</p><p>${escHtml(r.texto)}</p></div>
<p class="ajuda">Travou num formulário ou numa entrevista? Volte ao chat do Claude, cole a pergunta e peça ajuda. Eu respondo só com o que você confirmou no seu perfil.</p>
${secoes}
<footer>Gerada no seu computador pelo Kit de Vagas. As candidaturas ficam só no seu computador. Se mudou algo no Claude Code, recarregue esta página.</footer>
</main>
<script>
document.addEventListener("click",function(e){var b=e.target.closest(".more");if(!b)return;
var g=b.closest(".grp");var ocultos=[].slice.call(g.querySelectorAll("[data-extra]")).filter(function(x){return x.hidden});
ocultos.slice(0,${POR_PAGINA}).forEach(function(x){x.hidden=false});
var resto=ocultos.length-${POR_PAGINA};if(resto>0){b.textContent="Ver mais ("+resto+")"}else{b.remove()}});
</script>
</body></html>
`;
}

export async function escreverCandidaturas(dados) {
  await mkdir(CASA, { recursive: true });
  const arq = join(CASA, "candidaturas.html");
  await writeFile(arq, htmlCandidaturas(dados));
  return arq;
}
