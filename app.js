/* ===================================================================
   Sistema AG — app.js
   Dados salvos no navegador (localStorage). Use "Backup dados" para
   exportar e migrar quando subir no Railway.
=================================================================== */

const KEY = 'sistemaAG_v1';
const BAK = KEY + '_bak';          // backup redundante (mais recente)
const BAK2 = KEY + '_bak2';        // 2º backup (mais antigo)
const $ = s => document.querySelector(s);
const brl = n => 'R$ ' + (n||0).toLocaleString('pt-BR');
const uid = () => 'id' + Math.random().toString(36).slice(2, 9);
const today = () => new Date();
const iso = d => d.toISOString().slice(0,10);
const addDays = (d,n) => { const x = new Date(d); x.setDate(x.getDate()+n); return x; };
const fmtBR = s => s ? s.split('-').reverse().join('/') : '—';

/* ---------- SEED: contatos reais de Estância Velha ----------
   ⚠ Confirme o Instagram/WhatsApp atual no Google Maps antes de chamar. */
function seedContatos(){
  const t = today();
  const p = (n)=> iso(addDays(t,n));
  return [
    {id:uid(),nome:'Estância do Sabor',seg:'Alimentação',end:'Av. Pres. Vargas 45, Centro',contato:'@estanciadosabor',prio:'Quente',status:'A contatar',prox:p(1),obs:'Restaurante/buffet, IG ativo (~5,4 mil). Bom alvo p/ Presença Ativa (posts do prato do dia).'},
    {id:uid(),nome:'La Bella Donna Pizzaria',seg:'Alimentação',end:'Estância Velha',contato:'buscar no Maps/IG',prio:'Quente',status:'A contatar',prox:p(1),obs:'Pizzaria consolidada. Verificar identidade visual e cardápio.'},
    {id:uid(),nome:'Pão de Trigo Cia',seg:'Alimentação',end:'Estância Velha',contato:'buscar no Maps/IG',prio:'Quente',status:'A contatar',prox:p(2),obs:'Padaria/café — sazonais (Páscoa, festas) rendem material pontual.'},
    {id:uid(),nome:'Buffet Dogma',seg:'Eventos',end:'Estância Velha',contato:'buscar no Maps/IG',prio:'Quente',status:'A contatar',prox:p(2),obs:'Buffet/eventos — identidade + material de divulgação de festas.'},
    {id:uid(),nome:'Bauer Restaurante e Pizzaria',seg:'Alimentação',end:'Estância Velha',contato:'Facebook /bauerrestaurante',prio:'Quente',status:'A contatar',prox:p(3),obs:'Rodízio + delivery. Cardápio e artes de delivery.'},
    {id:uid(),nome:'Domano Lancheria e Restaurante',seg:'Alimentação',end:'Estância Velha',contato:'@domanolancheriaerestaurante',prio:'Morno',status:'A contatar',prox:p(4),obs:'Lancheria. Ver nível do IG.'},
    {id:uid(),nome:'Kanto do Lanche',seg:'Alimentação',end:'Estância Velha',contato:'Facebook /KantoLanche',prio:'Morno',status:'A contatar',prox:p(5),obs:'Lanchonete — alvo p/ Kit Posts.'},
    {id:uid(),nome:'Centro de Beleza Charmosa',seg:'Beleza e estética',end:'Av. Brasil 574',contato:'@charmosacentrodebeleza · (51) 99595-0035',prio:'Quente',status:'A contatar',prox:p(1),obs:'Salão com IG ativo e telefone. Presença Ativa + identidade.'},
    {id:uid(),nome:'Unika Salão de Beleza',seg:'Beleza e estética',end:'R. Presidente Lucena 3323, Centro',contato:'buscar no Maps/IG',prio:'Morno',status:'A contatar',prox:p(4),obs:'Confirmar IG.'},
    {id:uid(),nome:'Salão Da Ni',seg:'Beleza e estética',end:'R. Portão 573, Centro',contato:'buscar no Maps/IG',prio:'Morno',status:'A contatar',prox:p(5),obs:'Salão + estética.'},
    {id:uid(),nome:"Eva's Beauty",seg:'Beleza e estética',end:'Estância Velha',contato:'@evasbeautyev',prio:'Morno',status:'A contatar',prox:p(5),obs:'Estética — ver identidade atual.'},
    {id:uid(),nome:'Fofuxos Pet Shop',seg:'Pet',end:'Centro',contato:'(51) 99166-6195',prio:'Morno',status:'A contatar',prox:p(6),obs:'Pet shop desde 2019. Banho&tosa rende post recorrente.'},
    {id:uid(),nome:'Fashion Pet Shop',seg:'Pet',end:'R. Humberto de Campos 163, Centro',contato:'buscar no Maps/IG',prio:'Morno',status:'A contatar',prox:p(6),obs:'Pet shop consolidado (desde 2014).'},
    {id:uid(),nome:'Animais Pet Shop / Clínica Vet',seg:'Saúde / clínica',end:'R. Farroupilha 351, Centro',contato:'buscar no Maps/IG',prio:'Morno',status:'A contatar',prox:p(7),obs:'Pet + veterinária. Clínicas pagam bem.'},
    {id:uid(),nome:'Primavera Pet Center',seg:'Pet',end:'Estância Velha',contato:'primaverapetcenter.com.br',prio:'Morno',status:'A contatar',prox:p(7),obs:'Já tem site — ver se a marca precisa de refresh.'},
  ];
}

/* ---------- PACOTES ---------- */
const PACOTES = [
  {titulo:'Estratégia 1 — MARCA', sub:'Projeto único, o carro-chefe. Cobrança por projeto.', tiers:[
    {cap:'Mais caro',name:'AG Signature',desc:'Pesquisa de posicionamento + análise de concorrentes + 2 direções criativas + logo completo + paleta + tipografia + manual de marca + aplicações.',price:'R$ 3.500 – 6.000'},
    {cap:'Meio · alvo',name:'AG Essencial',alvo:true,desc:'Logo em versões + paleta + tipografia + mini-guia de uso + kit de redes sociais.',price:'R$ 1.800 – 2.800'},
    {cap:'Mais barato',name:'AG Start',desc:'Logo + 2 versões + paleta básica. Ideal p/ negócio recém-aberto.',price:'R$ 600 – 900'},
  ]},
  {titulo:'Estratégia 2 — PRESENÇA', sub:'Recorrente mensal, a estabilidade. Contrato mensal.', tiers:[
    {cap:'Mais caro',name:'Presença Total',desc:'Planejamento + 16–20 posts + stories + legendas + interação/agendamento.',price:'R$ 1.500 – 2.500 /mês'},
    {cap:'Meio · alvo',name:'Presença Ativa',alvo:true,desc:'Planejamento + 12 posts + legendas.',price:'R$ 900 – 1.400 /mês'},
    {cap:'Mais barato',name:'Kit Posts',desc:'8 posts prontos no padrão da marca (cliente mesmo posta).',price:'R$ 500 – 700 /mês'},
  ]},
  {titulo:'Estratégia 3 — SOB DEMANDA', sub:'Pontual, a porta de entrada. Baixa fricção pra dizer sim.', tiers:[
    {cap:'Mais caro',name:'Assinatura de Design',desc:'Peças ilimitadas por mês, 1 por vez, entrega em 48h (flyers, posts, banners).',price:'R$ 1.200 – 2.000 /mês'},
    {cap:'Meio · alvo',name:'Combo Material',alvo:true,desc:'Um material completo: cardápio, catálogo ou campanha de datas.',price:'R$ 700 – 1.200'},
    {cap:'Mais barato',name:'Peça Avulsa',desc:'Flyer, post único, convite ou arte pontual.',price:'R$ 120 – 300'},
  ]},
];

const ALACARTE = [
  {item:'Diagnóstico + Direção de Marca (só a estratégia)',oq:'Pesquisa, concorrentes, público, tom de voz e direção criativa (moodboard). Sem execução.',preco:'R$ 1.200 – 2.000'},
  {item:'Logo avulso',oq:'Logo dentro da direção já aprovada, sem o pacote completo.',preco:'R$ 700 – 1.200'},
  {item:'Manual de marca avulso',oq:'Documento de uso da marca (cores, tipos, aplicações).',preco:'R$ 500 – 900'},
  {item:'Papelaria',oq:'Cartão de visita + papel timbrado + assinatura de e-mail.',preco:'R$ 300 – 500'},
  {item:'Kit de redes (feed inicial)',oq:'9 posts de lançamento + destaques de stories.',preco:'R$ 500 – 800'},
  {item:'Cardápio / catálogo',oq:'Diagramação completa, impresso e/ou digital.',preco:'R$ 400 – 800'},
  {item:'Post avulso',oq:'Uma arte de post no padrão da marca.',preco:'R$ 120 – 200'},
  {item:'Revisão extra',oq:'Rodada de ajuste além das incluídas no pacote.',preco:'R$ 100 – 200'},
];

/* ---------- ESTADO ---------- */
let DB = load();
// tem dados criados pelo usuário? (contatos são seed, não contam)
function hasReal(d){ return !!(d && (
  (d.orcamentos && d.orcamentos.length) ||
  (d.projetos   && d.projetos.length)   ||
  (d.briefings  && d.briefings.length)  ||
  (d.financeiro && d.financeiro.length)
)); }
function normalize(d){
  if(!d || typeof d!=='object') d = {};
  // NUNCA descarta dados existentes: só semeia contatos na primeiríssima vez
  if(!Array.isArray(d.contatos)) d.contatos = seedContatos();
  d.eventos    = d.eventos    || [];
  d.lines      = d.lines      || [{d:'',v:''}];
  d.projetos   = d.projetos   || [];
  d.briefings  = d.briefings  || [];
  d.financeiro = d.financeiro || [];
  d.orcamentos = d.orcamentos || [];
  d.orcSeq     = d.orcSeq     || 0;
  d.equipe     = d.equipe     || [{id:'eq0',nome:'Alexandre',funcao:'Designer / Fundador'}];
  return d;
}
function load(){
  let d=null, b=null, b2=null;
  try{ d  = JSON.parse(localStorage.getItem(KEY));  }catch(e){}
  try{ b  = JSON.parse(localStorage.getItem(BAK));  }catch(e){}
  try{ b2 = JSON.parse(localStorage.getItem(BAK2)); }catch(e){}
  // Recuperação: se o principal perdeu os dados mas um backup tem, restaura o backup
  if(!hasReal(d)){
    if(b && hasReal(b.data))       d = b.data;
    else if(b2 && hasReal(b2.data)) d = b2.data;
  }
  return normalize(d);
}
function save(){
  try{ localStorage.setItem(KEY, JSON.stringify(DB)); }catch(e){}
  // mantém 2 backups rotativos com carimbo de data, só quando há dados reais
  try{
    if(hasReal(DB)){
      const atual = localStorage.getItem(BAK);
      if(atual) localStorage.setItem(BAK2, atual);          // empurra o backup atual pro slot antigo
      localStorage.setItem(BAK, JSON.stringify({t:Date.now(), data:DB}));
    }
  }catch(e){}
  cloudSync();
}

/* ---------- NAV ---------- */
$('#nav').addEventListener('click', e=>{
  const b = e.target.closest('button'); if(!b) return;
  document.querySelectorAll('#nav button').forEach(x=>x.classList.remove('active'));
  b.classList.add('active');
  document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
  $('#view-'+b.dataset.v).classList.add('active');
});

/* ---------- HOME ---------- */
function renderHome(){
  const opt = {weekday:'long',day:'numeric',month:'long',year:'numeric'};
  $('#hoje').textContent = 'Hoje é ' + today().toLocaleDateString('pt-BR',opt);
  const c = DB.contatos;
  const aContatar = c.filter(x=>x.status==='A contatar').length;
  const semana = chamarSemana();
  const reunioes = c.filter(x=>x.status==='Reunião').length;
  const fechados = c.filter(x=>x.status==='Fechado').length;
  // receita potencial: quentes * ticket médio conservador do pacote alvo (R$1800 marca + R$900 recorrente)
  const potencial = c.filter(x=>['Quente','Morno'].includes(x.prio) && !['Fechado','Não'].includes(x.status)).length * 1800;
  const projAtivos = DB.projetos.filter(p=>p.status!=='Concluído').length;
  const aReceber = DB.financeiro.filter(f=>f.tipo==='Receita'&&f.status==='A receber').reduce((s,f)=>s+(+f.valor||0),0);
  $('#kpis').innerHTML = [
    ['Contatos no radar', c.length],
    ['🔥 Essa semana', semana.length],
    ['Reuniões', reunioes],
    ['Projetos ativos', projAtivos],
    ['A receber', brl(aReceber)],
    ['Potencial (marca)', brl(potencial)],
  ].map(([l,n])=>`<div class="kpi"><div class="n" style="font-size:${String(n).length>7?'22px':'30px'}">${n}</div><div class="l">${l}</div></div>`).join('');

  $('#semanaBody').innerHTML = semana.length ? semana.map(x=>`
    <tr><td><strong>${x.nome}</strong><br><small style="opacity:.6">${fmtBR(x.prox)}</small></td>
    <td>${x.seg}</td><td>${x.contato}</td>
    <td>${prioTag(x.prio)}</td>
    <td><button class="btn sm" onclick="openContato('${x.id}')">Abrir</button></td></tr>`).join('')
    : '<tr><td colspan="5" style="opacity:.6">Nada agendado pra essa semana. Vá em Contatos e defina "próximo contato".</td></tr>';

  const funil = ['A contatar','Contatado','Respondeu','Reunião','Fechado'];
  const max = Math.max(1,...funil.map(s=>c.filter(x=>x.status===s).length));
  $('#funil').innerHTML = funil.map(s=>{
    const n = c.filter(x=>x.status===s).length;
    return `<div style="display:flex;align-items:center;gap:10px;margin:6px 0">
      <div style="width:90px;font-size:12.5px;font-weight:600">${s}</div>
      <div style="flex:1;background:var(--creme);border-radius:6px;overflow:hidden;border:1px solid var(--linha)">
        <div style="width:${n/max*100}%;min-width:${n?24:0}px;background:var(--vinho);color:var(--creme);padding:3px 8px;font-size:12px;font-weight:700;border-radius:6px">${n}</div>
      </div></div>`;
  }).join('');
}
function chamarSemana(){
  const lim = iso(addDays(today(),7));
  return DB.contatos.filter(x=>['A contatar','Contatado'].includes(x.status) && (x.prio==='Quente' || (x.prox && x.prox<=lim)))
    .sort((a,b)=>(a.prox||'9').localeCompare(b.prox||'9'));
}

/* ---------- CONTATOS ---------- */
let filtro = 'Todos';
function renderFiltros(){
  const fs = ['Todos','🔥 Quentes','A contatar','Respondeu','Reunião','Fechado'];
  $('#filtros').innerHTML = fs.map(f=>`<button class="chip ${filtro===f?'on':''}" onclick="setFiltro('${f}')">${f}</button>`).join('');
}
function setFiltro(f){ filtro=f; renderFiltros(); renderContatos(); }
function prioTag(p){ const m={'Quente':'t-quente','Morno':'t-morno','Nova!!':'t-nova','Ignorar':'t-nova'}; return `<span class="tag ${m[p]||'t-morno'}">${p}</span>`; }
function stTag(s){ const m={'A contatar':'s-acontatar','Contatado':'s-contatado','Respondeu':'s-respondeu','Reunião':'s-reuniao','Fechado':'s-fechado','Não':'s-nao'}; return `<span class="st ${m[s]||'s-acontatar'}">${s}</span>`; }
function renderContatos(){
  let list = DB.contatos.slice();
  if(filtro==='🔥 Quentes') list=list.filter(x=>x.prio==='Quente');
  else if(filtro!=='Todos') list=list.filter(x=>x.status===filtro);
  $('#contatosBody').innerHTML = list.map(x=>`
    <tr style="cursor:pointer" onclick="openContato('${x.id}')">
      <td><strong>${x.nome}</strong><br><small style="opacity:.55">${x.end||''}</small></td>
      <td>${x.seg}</td><td>${x.contato}</td>
      <td>${prioTag(x.prio)}</td><td>${stTag(x.status)}</td>
      <td>${fmtBR(x.prox)}</td>
      <td class="row-actions"><button class="icon-btn" title="Ficha completa" onclick="event.stopPropagation();openFicha('${x.id}')">📋</button><button class="icon-btn" title="Editar" onclick="event.stopPropagation();openContato('${x.id}')">✎</button></td>
    </tr>`).join('') || '<tr><td colspan="7" style="opacity:.6">Nenhum contato neste filtro.</td></tr>';
}
function openContato(id){
  const x = id ? DB.contatos.find(c=>c.id===id) : null;
  $('#ctitle').textContent = x?'Editar cliente':'Novo cliente';
  $('#cId').value=x?x.id:''; $('#cNome').value=x?x.nome:''; $('#cSeg').value=x?x.seg:'';
  $('#cRazao').value=x?(x.razao||''):''; $('#cDoc').value=x?(x.doc||''):'';
  $('#cTel').value=x?(x.tel||''):''; $('#cEmail').value=x?(x.email||''):'';
  $('#cInsta').value=x?(x.insta||''):''; $('#cSite').value=x?(x.site||''):'';
  $('#cEnd').value=x?(x.end||''):''; $('#cContato').value=x?(x.contato||''):''; $('#cProx').value=x?x.prox||'':'';
  $('#cPrio').value=x?x.prio:'Quente'; $('#cStatus').value=x?x.status:'A contatar';
  $('#cPublico').value=x?(x.publico||''):''; $('#cDiferenciais').value=x?(x.diferenciais||''):'';
  $('#cEstilo').value=x?(x.estilo||''):''; $('#cConcorrentes').value=x?(x.concorrentes||''):'';
  $('#cObs').value=x?(x.obs||''):'';
  $('#cDel').style.display = x?'block':'none';
  closeModal('ovFicha');
  $('#ovContato').classList.add('on');
}
function saveContato(){
  const id=$('#cId').value;
  const obj={id:id||uid(),nome:$('#cNome').value.trim(),razao:$('#cRazao').value,doc:$('#cDoc').value,seg:$('#cSeg').value,
    tel:$('#cTel').value,email:$('#cEmail').value,insta:$('#cInsta').value,site:$('#cSite').value,
    end:$('#cEnd').value,contato:$('#cContato').value,prox:$('#cProx').value,prio:$('#cPrio').value,status:$('#cStatus').value,
    publico:$('#cPublico').value,diferenciais:$('#cDiferenciais').value,estilo:$('#cEstilo').value,concorrentes:$('#cConcorrentes').value,
    obs:$('#cObs').value};
  if(!obj.nome){ alert('Dá um nome pro negócio 🙂'); return; }
  if(id){ const i=DB.contatos.findIndex(c=>c.id===id); DB.contatos[i]=obj; }
  else DB.contatos.unshift(obj);
  save(); closeModal('ovContato'); renderAll();
}
function delContato(){
  const id=$('#cId').value; if(!id) return;
  if(confirm('Excluir este cliente?')){ DB.contatos=DB.contatos.filter(c=>c.id!==id); save(); closeModal('ovContato'); renderAll(); }
}
/* ---------- FICHA COMPLETA DO CLIENTE ---------- */
let fichaAtualId=null, fichaTextoAtual='';
function openFichaFromModal(){ const id=$('#cId').value; if(!id){ alert('Salve o cliente primeiro para ver a ficha.'); return; } openFicha(id); }
function editFromFicha(){ if(fichaAtualId) openContato(fichaAtualId); }
function buildFicha(c){
  const rel=n=>n&&n.trim()?n:'—';
  const row=(l,v)=> (v&&String(v).trim()) ? `<div class="fh-row"><b>${l}</b><span>${escHtml(v)}</span></div>` : '';
  // histórico ligado pelo nome do cliente
  const orcs=DB.orcamentos.filter(o=>o.cliente===c.nome);
  const projs=DB.projetos.filter(p=>p.cliente===c.nome);
  const fins=DB.financeiro.filter(f=>f.cliente===c.nome);
  const totContratado=projs.reduce((s,p)=>s+(+p.valor||0),0);
  const aReceber=fins.filter(f=>f.tipo==='Receita'&&f.status==='A receber').reduce((s,f)=>s+(+f.valor||0),0);
  const histOrc=orcs.length?orcs.map(o=>`<div class="fh-hist"><span>Orçamento ${escHtml(o.numero)} · ${fmtBR(o.data)} · ${escHtml(o.status||'')}</span><b>${brl(orcTotalDe(o))}</b></div>`).join(''):'<div style="opacity:.6;font-size:12.5px">Nenhum orçamento.</div>';
  const histProj=projs.length?projs.map(p=>`<div class="fh-hist"><span>${escHtml(p.servico||'Projeto')} · ${escHtml(p.status||'')}</span><b>${brl(+p.valor||0)}</b></div>`).join(''):'<div style="opacity:.6;font-size:12.5px">Nenhum projeto.</div>';
  const html=`<div class="ficha">
    <h3>${escHtml(c.nome||'—')}</h3>
    <div class="fh-sub">${escHtml(c.seg||'')}${c.razao?' · '+escHtml(c.razao):''} · ${prioTag(c.prio)} ${stTag(c.status)}</div>

    <div class="fh-sec">Contato e redes</div>
    ${row('Telefone/WhatsApp',c.tel)}${row('E-mail',c.email)}${row('Instagram',c.insta)}${row('Site/redes',c.site)}${row('Contato rápido',c.contato)}${row('Endereço',c.end)}

    <div class="fh-sec">Identificação</div>
    ${row('Razão social',c.razao)}${row('CPF/CNPJ',c.doc)}${row('Segmento',c.seg)}

    <div class="fh-sec">Perfil do negócio</div>
    ${row('Público-alvo',c.publico)}${row('Diferenciais',c.diferenciais)}${row('Cores/estilo',c.estilo)}${row('Concorrentes',c.concorrentes)}
    ${(!c.publico&&!c.diferenciais&&!c.estilo&&!c.concorrentes)?'<div style="opacity:.6;font-size:12.5px">Ainda sem informações do negócio.</div>':''}

    ${c.obs?`<div class="fh-sec">Observações importantes</div><div class="fh-note">${escHtml(c.obs)}</div>`:''}

    <div class="fh-sec">Histórico — Orçamentos</div>${histOrc}
    <div class="fh-sec">Histórico — Projetos</div>${histProj}
    <div class="fh-row" style="margin-top:8px"><b>Total contratado</b><span><strong style="color:var(--vinho)">${brl(totContratado)}</strong> · a receber ${brl(aReceber)}</span></div>
  </div>`;
  const linhaT=(l,v)=> (v&&String(v).trim())?`${l}: ${v}\n`:'';
  const text=`FICHA DO CLIENTE — ${c.nome||''}
${c.seg||''}${c.razao?' · '+c.razao:''}

CONTATO
${linhaT('Telefone/WhatsApp',c.tel)}${linhaT('E-mail',c.email)}${linhaT('Instagram',c.insta)}${linhaT('Site/redes',c.site)}${linhaT('Endereço',c.end)}
IDENTIFICAÇÃO
${linhaT('Razão social',c.razao)}${linhaT('CPF/CNPJ',c.doc)}
NEGÓCIO
${linhaT('Público-alvo',c.publico)}${linhaT('Diferenciais',c.diferenciais)}${linhaT('Cores/estilo',c.estilo)}${linhaT('Concorrentes',c.concorrentes)}${c.obs?'\nOBSERVAÇÕES\n'+c.obs+'\n':''}
Orçamentos: ${orcs.length} · Projetos: ${projs.length} · Total contratado: ${brl(totContratado)}`;
  return {html,text};
}
function openFicha(id){
  const c=DB.contatos.find(x=>x.id===id); if(!c) return;
  fichaAtualId=id;
  const {html,text}=buildFicha(c);
  fichaTextoAtual=text;
  $('#fichaOut').innerHTML=html;
  closeModal('ovContato');
  $('#ovFicha').classList.add('on');
}
function copyFicha(){ if(!fichaTextoAtual){return;} navigator.clipboard.writeText(fichaTextoAtual).then(()=>alert('Ficha copiada!')).catch(()=>alert('Selecione e copie manualmente.')); }
function printFicha(){ if(!$('#fichaOut').innerHTML){return;} document.body.classList.add('print-ficha'); window.print(); setTimeout(()=>document.body.classList.remove('print-ficha'),600); }
window.addEventListener('afterprint',()=>document.body.classList.remove('print-ficha'));

/* ---------- AGENDA ---------- */
function renderAgenda(){
  const followups = DB.contatos.filter(x=>x.prox && !['Fechado','Não'].includes(x.status))
    .map(x=>({data:x.prox,titulo:'Contatar '+x.nome,notas:x.contato,tipo:'crm',id:x.id}));
  const evts = DB.eventos.map(e=>({...e,tipo:'evt'}));
  const all = [...followups,...evts].sort((a,b)=>(a.data||'').localeCompare(b.data||''));
  if(!all.length){ $('#agendaBody').innerHTML='<p style="opacity:.6">Sem compromissos. Defina "próximo contato" nos contatos ou adicione um compromisso.</p>'; return; }
  const t = iso(today());
  $('#agendaBody').innerHTML = all.map(e=>{
    const atrasado = e.data<t;
    return `<div style="display:flex;gap:14px;padding:11px 0;border-bottom:1px solid var(--linha);align-items:center">
      <div style="width:92px;font-weight:700;color:${atrasado?'#a8331a':'var(--vinho)'};font-size:13px">${fmtBR(e.data)}${atrasado?' ⚠':''}</div>
      <div style="flex:1"><strong>${e.titulo}</strong><br><small style="opacity:.6">${e.notas||''}</small></div>
      <div>${e.tipo==='crm'?'<span class="tag t-morno">CRM</span>':`<button class="icon-btn" onclick="delEvento('${e.id}')">🗑</button>`}</div>
    </div>`;
  }).join('');
}
function openEvento(){ $('#eId').value=''; $('#eData').value=iso(today()); $('#eTitulo').value=''; $('#eNotas').value=''; $('#ovEvento').classList.add('on'); }
function saveEvento(){
  if(!$('#eTitulo').value.trim()){ alert('Dá um título'); return; }
  DB.eventos.push({id:uid(),data:$('#eData').value,titulo:$('#eTitulo').value,notas:$('#eNotas').value});
  save(); closeModal('ovEvento'); renderAgenda();
}
function delEvento(id){ DB.eventos=DB.eventos.filter(e=>e.id!==id); save(); renderAgenda(); }

/* ---------- PACOTES ---------- */
function renderPacotes(){
  $('#pacotesBody').innerHTML = PACOTES.map(p=>`
    <div class="strat">
      <div class="band">${p.titulo}<small>${p.sub}</small></div>
      <div class="tiers">${p.tiers.map(t=>`
        <div class="tier ${t.alvo?'alvo':''}">
          <div class="cap">${t.cap}</div>
          <div class="name">${t.name}</div>
          <div class="desc">${t.desc}</div>
          <div class="price">${t.price}</div>
        </div>`).join('')}</div>
    </div>`).join('');
  $('#alacarteBody').innerHTML = ALACARTE.map(a=>`<tr><td><strong>${a.item}</strong></td><td>${a.oq}</td><td>${a.preco}</td></tr>`).join('');
}

/* ---------- CONTRATO ---------- */
function renderLines(){
  $('#lineitems').innerHTML = DB.lines.map((l,i)=>`
    <div class="li">
      <input placeholder="Descrição do serviço" value="${(l.d||'').replace(/"/g,'&quot;')}" oninput="DB.lines[${i}].d=this.value">
      <input type="number" placeholder="R$" value="${l.v||''}" oninput="DB.lines[${i}].v=this.value;calcTotal()">
      <button class="icon-btn" onclick="rmLine(${i})">🗑</button>
    </div>`).join('');
  calcTotal();
}
function addLine(){ DB.lines.push({d:'',v:''}); save(); renderLines(); }
function rmLine(i){ DB.lines.splice(i,1); if(!DB.lines.length)DB.lines.push({d:'',v:''}); save(); renderLines(); }
function totalContrato(){ return DB.lines.reduce((s,l)=>s+(parseFloat(l.v)||0),0); }
function calcTotal(){ save(); $('#ctTotal').textContent='Total: '+brl(totalContrato()); }

/* Condições de pagamento (compartilhadas por orçamento e contrato) */
const COND_PAG=[
  {v:'avista_antes',t:'À vista — antes de iniciar'},
  {v:'avista_final',t:'À vista — na entrega'},
  {v:'entrada',t:'Com entrada + saldo'},
  {v:'parcelado',t:'Parcelado'},
  {v:'aberto',t:'Em aberto (sem entrada / a combinar)'},
];
const condLabel=v=>{ const c=COND_PAG.find(x=>x.v===v); return c?c.t:'Com entrada + saldo'; };
// Retorna {clausula, inicio, cancel} para o contrato conforme a condição
function pagClausulaContrato(cond,forma,total,entPct,parcelas){
  const F=forma||'PIX', brT=brl(total);
  if(cond==='avista_antes') return {
    clausula:`Valor total dos serviços: ${brT}.\nPagamento à vista: 100% (${brT}) na assinatura deste contrato, via ${F}, antes do início do trabalho.`,
    inicio:'da confirmação do pagamento integral',
    cancel:'os valores pagos não são devolvidos, por cobrir o trabalho contratado.'};
  if(cond==='avista_final') return {
    clausula:`Valor total dos serviços: ${brT}.\nPagamento à vista na entrega: 100% (${brT}) na entrega final, via ${F}, antes da liberação dos arquivos finais.`,
    inicio:'do aceite deste contrato',
    cancel:'o CONTRATANTE responde pelo trabalho já realizado até a data do cancelamento.'};
  if(cond==='parcelado'){ const p=Math.max(1,parcelas||1); return {
    clausula:`Valor total dos serviços: ${brT}.\nPagamento parcelado em ${p}x de ${brl(total/p)}, via ${F} (1ª parcela na assinatura). Os arquivos finais são liberados após a quitação integral.`,
    inicio:'da confirmação da 1ª parcela',
    cancel:'as parcelas já pagas não são devolvidas, por cobrir o trabalho já realizado.'}; }
  if(cond==='aberto') return {
    clausula:`Valor total dos serviços: ${brT}.\nForma de pagamento: em aberto, a combinar entre as partes, via ${F}. Não há entrada obrigatória.`,
    inicio:'do acordo de pagamento entre as partes',
    cancel:'o CONTRATANTE responde pelo trabalho já realizado até a data do cancelamento.'};
  const e=entPct||0, entrada=total*e/100, saldo=total-entrada; // entrada + saldo (padrão)
  return {
    clausula:`Valor total dos serviços: ${brT}.\nPagamento em duas parcelas, via ${F}:\n   a) ${e}% na assinatura (entrada): ${brl(entrada)} — libera o início do trabalho;\n   b) ${100-e}% na entrega final: ${brl(saldo)} — antes da liberação dos arquivos finais.`,
    inicio:'da confirmação da entrada',
    cancel:'a entrada não é devolvida, por cobrir o trabalho já realizado.'};
}
function gerarContrato(){
  const cliente=$('#ctCliente').value||'[CLIENTE]';
  const doc=$('#ctDoc').value||'[CPF/CNPJ]';
  const total=totalContrato();
  const cond=($('#ctCondicao')&&$('#ctCondicao').value)||'entrada';
  const forma=($('#ctForma')&&$('#ctForma').value)||'PIX / transferência';
  const ent=parseFloat($('#ctEntrada').value)||0;
  const parcelas=parseFloat($('#ctParcelas')&&$('#ctParcelas').value)||1;
  const pag=pagClausulaContrato(cond,forma,total,ent,parcelas);
  const prazo=$('#ctPrazo').value||'[__]';
  const rev=$('#ctRev').value||'2', revX=brl(parseFloat($('#ctRevExtra').value)||150);
  const itens=DB.lines.filter(l=>l.d||l.v).map(l=>`   • ${l.d||'Serviço'} .......... ${brl(parseFloat(l.v)||0)}`).join('\n');
  const hoje=today().toLocaleDateString('pt-BR');

  const txt =
`CONTRATO DE PRESTAÇÃO DE SERVIÇOS DE DESIGN

CONTRATADO: Alexandre Gomes — Estúdio AG (designer autônomo)
CONTRATANTE: ${cliente} — ${doc}
Data: ${hoje}

1. OBJETO
O CONTRATADO prestará ao CONTRATANTE os seguintes serviços de design e comunicação:
${itens||'   • [descrever os serviços]'}

2. VALOR E FORMA DE PAGAMENTO
${pag.clausula}

3. PRAZO
Entrega em até ${prazo} dias úteis a partir ${pag.inicio} E do envio completo do
briefing/materiais pelo CONTRATANTE. Atrasos no envio de informações pelo
CONTRATANTE suspendem a contagem do prazo.

4. REVISÕES
Estão incluídas ${rev} rodadas de revisão por entregável, entendidas como AJUSTES
dentro da direção criativa já aprovada. Mudança de direção, novo conceito ou novo
escopo NÃO são revisão e serão orçados à parte. Rodadas extras: ${revX} cada.

5. ENTREGA DOS ARQUIVOS
Durante a aprovação, o CONTRATANTE recebe pré-visualizações (baixa resolução / marca
d'água). Os arquivos finais em alta resolução e formatos editáveis são liberados
somente após a quitação integral do valor.

6. DIREITOS DE USO
Após o pagamento integral, o CONTRATANTE recebe o direito de uso pleno das peças
aprovadas para os fins contratados. O CONTRATADO mantém o direito de exibir o
trabalho em seu portfólio, salvo acordo de confidencialidade em contrário.

7. CANCELAMENTO
Em caso de cancelamento pelo CONTRATANTE após o início, ${pag.cancel} Trabalhos já
entregues e não pagos não podem ser utilizados.

8. DISPOSIÇÕES GERAIS
Comunicação oficial por WhatsApp/e-mail. Este instrumento reflete o acordado entre
as partes. Foro da comarca de Novo Hamburgo/RS para eventuais dúvidas.

_______________________________        _______________________________
Alexandre Gomes — Estúdio AG            ${cliente}

⚠ Modelo/minuta de referência — não substitui orientação jurídica. Para contratos
de valor alto, vale uma revisão por advogado.`;

  const out=$('#contratoOut'); out.style.display='block'; out.textContent=txt;
  out.scrollIntoView({behavior:'smooth'});
}
function copyContrato(){
  const t=$('#contratoOut').textContent; if(!t){alert('Gere o contrato primeiro.');return;}
  navigator.clipboard.writeText(t).then(()=>alert('Contrato copiado! Cole no WhatsApp, e-mail ou Word.'));
}
function printContrato(){
  if(!$('#contratoOut').textContent){ alert('Gere o contrato primeiro.'); return; }
  document.body.classList.add('print-contrato');
  window.print();
  setTimeout(()=>document.body.classList.remove('print-contrato'),600);
}
window.addEventListener('afterprint',()=>document.body.classList.remove('print-contrato'));
function salvarContratoPDF(){
  const el=$('#contratoOut');
  if(!el||!el.textContent){ alert('Gere o contrato primeiro.'); return; }
  if(!window.html2pdf){ alert('Não consegui carregar o gerador de PDF (precisa de internet). Use "🖨 Imprimir" e escolha "Salvar como PDF".'); return; }
  const cliente=($('#ctCliente').value||'cliente');
  const nome=('Contrato-'+cliente).replace(/[^\w\-]+/g,'_')+'.pdf';
  const prev=el.style.display; el.style.display='block';
  html2pdf().set({
    margin:[12,12,12,12], filename:nome,
    image:{type:'jpeg',quality:0.98},
    html2canvas:{scale:2,backgroundColor:'#ffffff'},
    jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}
  }).from(el).save().then(()=>{ el.style.display=prev; });
}
/* Gera o contrato já preenchido a partir de um orçamento */
function orcGerarContrato(id){
  id = id || propostaOrcId;
  if(!id){ alert('Gere/selecione uma proposta primeiro.'); return; }
  const o=DB.orcamentos.find(x=>x.id===id); if(!o) return;
  const sub=(o.itens||[]).reduce((s,it)=>s+qn(it.qtd)*(parseFloat(it.valor)||0),0);
  DB.lines=(o.itens||[]).map(it=>({ d: it.desc + (qn(it.qtd)>1?(' (x'+qn(it.qtd)+')'):''), v: String(qn(it.qtd)*(parseFloat(it.valor)||0)) }));
  if(o.descPct){ DB.lines.push({ d:'Desconto ('+o.descPct+'%)', v: String(-(sub*o.descPct/100)) }); }
  if(!DB.lines.length) DB.lines=[{d:'',v:''}];
  save();
  $('#ctCliente').value=o.cliente||'';
  $('#ctDoc').value=o.doc||'';
  $('#ctForma').value = o.formaPag||'PIX';
  let cond = o.condPag||'entrada';
  if(cond==='avista') cond='avista_final';   // compat versão antiga
  $('#ctCondicao').value = cond;
  $('#ctEntrada').value = o.entradaPct||50;
  $('#ctParcelas').value = o.parcelas||2;
  $('#ctPrazo').value = o.prazoDias||10;
  $('#ctRev').value = (o.rev!=null?o.rev:2);
  ctCondToggle();
  navTo('contratos');
  renderLines();
  gerarContrato();
}
function ctCondToggle(){
  const c=($('#ctCondicao')&&$('#ctCondicao').value)||'entrada';
  const we=$('#wrapCtEntrada'), wp=$('#wrapCtParcelas');
  if(we) we.style.display = c==='entrada'  ? 'block' : 'none';
  if(wp) wp.style.display = c==='parcelado'? 'block' : 'none';
}
function fillClientes(){ $('#clientesList').innerHTML = DB.contatos.map(c=>`<option value="${c.nome}">`).join(''); }

/* ==================================================================
   ORÇAMENTOS / PROPOSTA COMERCIAL
================================================================== */
let orcFiltro='Todos', orcItens=[], propostaOrcId=null, propostaTextoAtual='';
const escHtml = s => (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const escAttr = s => (s==null?'':String(s)).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
const orcNum = n => String(n).padStart(3,'0')+'/'+new Date().getFullYear();
const qn = v => { const x=parseFloat(v); return isNaN(x)?1:x; };

function orcStTag(s){
  const m={'Rascunho':'st-rascunho','Enviado':'st-enviado','Aprovado':'st-aprovado','Recusado':'st-recusado'};
  return `<span class="st ${m[s]||'st-rascunho'}">${s||'Rascunho'}</span>`;
}
function orcTotalDe(o){ const sub=(o.itens||[]).reduce((s,it)=>s+qn(it.qtd)*(parseFloat(it.valor)||0),0); return sub-sub*(o.descPct||0)/100; }

function renderOrcKpis(){
  const o=DB.orcamentos, abertos=o.filter(x=>['Rascunho','Enviado'].includes(x.status));
  const soma=arr=>arr.reduce((a,x)=>a+orcTotalDe(x),0);
  $('#orcKpis').innerHTML=[
    ['Orçamentos', o.length],
    ['Em aberto', abertos.length],
    ['Valor em aberto', brl(soma(abertos))],
    ['Aprovados', o.filter(x=>x.status==='Aprovado').length],
  ].map(([l,n])=>`<div class="kpi"><div class="n" style="font-size:${String(n).length>7?'22px':'30px'}">${n}</div><div class="l">${l}</div></div>`).join('');
}
function renderOrcFiltros(){
  const fs=['Todos','Rascunho','Enviado','Aprovado','Recusado'];
  $('#orcFiltros').innerHTML=fs.map(f=>`<button class="chip ${orcFiltro===f?'on':''}" onclick="setOrcFiltro('${f}')">${f}</button>`).join('');
}
function setOrcFiltro(f){ orcFiltro=f; renderOrcFiltros(); renderOrcamentos(); }
function renderOrcamentos(){
  let list=DB.orcamentos.slice();
  if(orcFiltro!=='Todos') list=list.filter(o=>o.status===orcFiltro);
  list.sort((a,b)=>(b.data||'').localeCompare(a.data||''));
  if(!list.length){ $('#orcamentosBody').innerHTML='<div class="panel" style="opacity:.6">Nenhum orçamento neste filtro. Clique em "+ Novo orçamento" para montar sua primeira proposta.</div>'; return; }
  $('#orcamentosBody').innerHTML=list.map(o=>`
    <div class="panel" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;align-items:flex-start">
        <div style="cursor:pointer;flex:1" onclick="openOrcamento('${o.id}')">
          <h3 style="margin-bottom:2px">${escHtml(o.cliente)}</h3>
          <small style="opacity:.7">Nº ${escHtml(o.numero)} · ${fmtBR(o.data)}${o.titulo?' · '+escHtml(o.titulo):''}</small>
        </div>
        <div style="text-align:right">${orcStTag(o.status)}<br><strong style="color:var(--vinho);font-size:17px">${brl(orcTotalDe(o))}</strong></div>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn sm" onclick="gerarProposta('${o.id}')">📄 Gerar proposta</button>
        <button class="btn ghost sm" onclick="orcGerarContrato('${o.id}')">✎ Gerar contrato</button>
        <button class="btn ghost sm" onclick="openOrcamento('${o.id}')">Editar</button>
      </div>
    </div>`).join('');
}

function openOrcamento(id){
  const o=id?DB.orcamentos.find(x=>x.id===id):null;
  $('#otitle').textContent=o?'Editar orçamento':'Novo orçamento';
  $('#oId').value=o?o.id:'';
  $('#oCliente').value=o?o.cliente:'';
  $('#oNumero').value=o?o.numero:''; $('#oNumero').placeholder=o?'':orcNum((DB.orcSeq||0)+1);
  $('#oDoc').value=o?(o.doc||''):''; $('#oContato').value=o?(o.contato||''):''; $('#oTitulo').value=o?(o.titulo||''):'';
  $('#oDesc').value=o?(o.descPct||0):0; $('#oEntrada').value=o?(o.entradaPct??50):50;
  $('#oPrazo').value=o?(o.prazoDias??10):10; $('#oValidade').value=o?(o.validadeDias??15):15;
  $('#oStatus').value=o?o.status:'Rascunho'; $('#oRev').value=o?(o.rev??2):2; $('#oObs').value=o?(o.obs||''):'';
  $('#oForma').value=o?(o.formaPag||'PIX'):'PIX';
  $('#oCondicao').value=o?(o.condPag||'entrada'):'entrada';
  $('#oParcelas').value=o?(o.parcelas??2):2;
  orcItens = (o&&o.itens&&o.itens.length) ? o.itens.map(it=>({...it})) : [{desc:'',qtd:1,valor:''}];
  $('#oDel').style.display=o?'block':'none';
  orcCondToggle();
  orcRenderItems();
  $('#ovOrcamento').classList.add('on');
}
function orcCondToggle(){
  const c=$('#oCondicao').value;
  $('#wrapEntrada').style.display  = c==='entrada'  ? 'block' : 'none';
  $('#wrapParcelas').style.display = c==='parcelado'? 'block' : 'none';
}
function orcRenderItems(){
  $('#orcItems').innerHTML=orcItens.map((it,i)=>`
    <div class="oli">
      <input placeholder="Descrição do serviço" value="${escAttr(it.desc)}" oninput="orcItens[${i}].desc=this.value">
      <input type="number" min="1" step="1" style="text-align:center" value="${it.qtd??1}" oninput="orcItens[${i}].qtd=this.value;orcCalc()">
      <input type="number" placeholder="R$" style="text-align:right" value="${it.valor||''}" oninput="orcItens[${i}].valor=this.value;orcCalc()">
      <button class="icon-btn" onclick="orcRmItem(${i})">🗑</button>
    </div>`).join('');
  orcCalc();
}
function orcAddItem(){ orcItens.push({desc:'',qtd:1,valor:''}); orcRenderItems(); }
function orcRmItem(i){ orcItens.splice(i,1); if(!orcItens.length) orcItens.push({desc:'',qtd:1,valor:''}); orcRenderItems(); }
function orcSubtotal(){ return orcItens.reduce((s,it)=>s+qn(it.qtd)*(parseFloat(it.valor)||0),0); }
function orcCalc(){
  const sub=orcSubtotal(), d=parseFloat($('#oDesc').value)||0, tot=sub-sub*d/100;
  $('#oTotalLine').textContent='Total: '+brl(tot)+(d?`  (subtotal ${brl(sub)} − ${d}%)`:'');
}
function saveOrcamento(gerar){
  const id=$('#oId').value, cliente=$('#oCliente').value.trim();
  if(!cliente){ alert('Informe o cliente 🙂'); return; }
  const itens=orcItens.filter(it=>it.desc||it.valor).map(it=>({desc:it.desc||'Serviço',qtd:qn(it.qtd),valor:parseFloat(it.valor)||0}));
  if(!itens.length){ alert('Adicione ao menos um item com valor.'); return; }
  const existing=id?DB.orcamentos.find(x=>x.id===id):null;
  let numero=$('#oNumero').value.trim();
  if(!numero){ if(existing&&existing.numero){ numero=existing.numero; } else { DB.orcSeq=(DB.orcSeq||0)+1; numero=orcNum(DB.orcSeq); } }
  const obj={
    id:id||uid(), numero, cliente,
    doc:$('#oDoc').value, contato:$('#oContato').value, titulo:$('#oTitulo').value,
    itens,
    descPct:parseFloat($('#oDesc').value)||0,
    entradaPct:parseFloat($('#oEntrada').value)||0,
    formaPag:$('#oForma').value,
    condPag:$('#oCondicao').value,
    parcelas:Math.max(1,parseFloat($('#oParcelas').value)||1),
    prazoDias:parseFloat($('#oPrazo').value)||0,
    validadeDias:parseFloat($('#oValidade').value)||0,
    rev:parseFloat($('#oRev').value)||0,
    status:$('#oStatus').value,
    obs:$('#oObs').value,
    data: existing?existing.data:iso(today())
  };
  if(id){ const i=DB.orcamentos.findIndex(x=>x.id===id); DB.orcamentos[i]=obj; }
  else DB.orcamentos.unshift(obj);
  save(); closeModal('ovOrcamento'); renderAll();
  if(gerar) gerarProposta(obj.id);
}
function delOrcamento(){
  const id=$('#oId').value;
  if(id&&confirm('Excluir este orçamento?')){ DB.orcamentos=DB.orcamentos.filter(x=>x.id!==id); save(); closeModal('ovOrcamento'); renderAll(); }
}

function buildProposta(o){
  const sub=(o.itens||[]).reduce((s,it)=>s+qn(it.qtd)*(parseFloat(it.valor)||0),0);
  const desc=sub*(o.descPct||0)/100, total=sub-desc;
  const ent=o.entradaPct||0, entrada=total*ent/100, saldo=total-entrada;
  const dataBR=fmtBR(o.data);
  const validadeAte = o.validadeDias?fmtBR(iso(addDays(new Date(o.data+'T00:00:00'),o.validadeDias))):null;
  const forma=o.formaPag||'PIX'; let cond=o.condPag||'entrada'; const parc=Math.max(1,o.parcelas||1);
  if(cond==='avista') cond='avista_final'; // compat versão antiga
  let pagHtml, pagTxt;
  if(cond==='avista_antes'){
    pagHtml=`À vista em ${escHtml(forma)}: 100% (${brl(total)}) antes de iniciar o trabalho.`;
    pagTxt=`à vista em ${forma}: 100% (${brl(total)}) antes de iniciar`;
  } else if(cond==='avista_final'){
    pagHtml=`À vista em ${escHtml(forma)}: 100% (${brl(total)}) na entrega final.`;
    pagTxt=`à vista em ${forma}: 100% (${brl(total)}) na entrega`;
  } else if(cond==='parcelado'){
    pagHtml=`Em ${escHtml(forma)}, ${parc}x de ${brl(total/parc)} (total ${brl(total)}).`;
    pagTxt=`${parc}x de ${brl(total/parc)} em ${forma} (total ${brl(total)})`;
  } else if(cond==='aberto'){
    pagHtml=`Em aberto — a combinar entre as partes, via ${escHtml(forma)} (sem entrada obrigatória).`;
    pagTxt=`em aberto / a combinar, via ${forma} (sem entrada)`;
  } else {
    pagHtml=`${ent}% de entrada (${brl(entrada)}) em ${escHtml(forma)} para iniciar e ${100-ent}% (${brl(saldo)}) na entrega final.`;
    pagTxt=`${ent}% de entrada (${brl(entrada)}) em ${forma} e ${100-ent}% na entrega (${brl(saldo)})`;
  }
  const rows=(o.itens||[]).map(it=>`<tr><td>${escHtml(it.desc)}</td><td class="num">${qn(it.qtd)}</td><td class="num">${brl(parseFloat(it.valor)||0)}</td><td class="num">${brl(qn(it.qtd)*(parseFloat(it.valor)||0))}</td></tr>`).join('');
  const html=`<div class="proposta">
    <div class="pp-top">
      <div class="pp-logo"><img src="logo-ag.png" alt="AG" onerror="this.style.display='none'"><div><b>Estúdio AG</b><small>Design &amp; Comunicação</small></div></div>
      <div class="pp-meta"><div class="doc-title">Proposta Comercial</div>Nº ${escHtml(o.numero)}<br>${dataBR}${validadeAte?`<br><span style="opacity:.7">Válida até ${validadeAte}</span>`:''}</div>
    </div>
    <h4>Preparado para</h4>
    <p class="para"><strong>${escHtml(o.cliente)}</strong>${o.doc?` · ${escHtml(o.doc)}`:''}${o.contato?`<br>${escHtml(o.contato)}`:''}</p>
    ${o.titulo?`<h4>Projeto</h4><p class="para">${escHtml(o.titulo)}</p>`:''}
    <h4>Escopo e investimento</h4>
    <table class="pp-items"><thead><tr><th>Item / serviço</th><th class="num">Qtd</th><th class="num">Valor</th><th class="num">Subtotal</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="pp-tot">
      <div><span>Subtotal</span><span>${brl(sub)}</span></div>
      ${desc?`<div><span>Desconto (${o.descPct}%)</span><span>− ${brl(desc)}</span></div>`:''}
      <div class="grande"><span>Total</span><span>${brl(total)}</span></div>
    </div>
    <h4>Condições</h4>
    <div class="pp-cond">
      <strong>Pagamento:</strong> ${pagHtml}<br>
      <strong>Prazo:</strong> até ${o.prazoDias||'—'} dias úteis após a confirmação da entrada e do briefing completo.<br>
      <strong>Revisões:</strong> ${o.rev||0} rodada(s) inclusa(s), como ajustes dentro da direção aprovada.${validadeAte?`<br><strong>Validade:</strong> proposta válida até ${validadeAte}.`:''}
    </div>
    ${o.obs?`<h4>Observações</h4><p class="para">${escHtml(o.obs).replace(/\n/g,'<br>')}</p>`:''}
    <div class="pp-sign">
      <div class="linha">Alexandre Gomes<br><small>Estúdio AG</small></div>
      <div class="linha">${escHtml(o.cliente)}<br><small>Cliente — de acordo</small></div>
    </div>
    <div class="pp-foot">Estúdio AG · Design &amp; Comunicação · Estância Velha/RS<br>"Tudo pode ser, se quiser será." · Ao aprovar, seguimos com o contrato de prestação de serviços.</div>
  </div>`;
  const text=`PROPOSTA COMERCIAL — Estúdio AG
Nº ${o.numero} · ${dataBR}${validadeAte?` · válida até ${validadeAte}`:''}

Cliente: ${o.cliente}${o.doc?' · '+o.doc:''}${o.contato?'\nContato: '+o.contato:''}
${o.titulo?'Projeto: '+o.titulo+'\n':''}
ESCOPO E INVESTIMENTO
${(o.itens||[]).map(it=>`• ${it.desc}${qn(it.qtd)>1?' (x'+qn(it.qtd)+')':''} .......... ${brl(qn(it.qtd)*(parseFloat(it.valor)||0))}`).join('\n')}

Subtotal: ${brl(sub)}${desc?`\nDesconto (${o.descPct}%): − ${brl(desc)}`:''}
TOTAL: ${brl(total)}

CONDIÇÕES
- Pagamento: ${pagTxt}
- Prazo: até ${o.prazoDias||'—'} dias úteis após entrada + briefing
- Revisões: ${o.rev||0} rodada(s) inclusa(s)${validadeAte?`\n- Validade: até ${validadeAte}`:''}${o.obs?`\n\nObs: ${o.obs}`:''}

Alexandre Gomes — Estúdio AG
"Tudo pode ser, se quiser será."`;
  return {html,text};
}
function gerarProposta(id){
  const o=DB.orcamentos.find(x=>x.id===id); if(!o){ alert('Salve o orçamento primeiro.'); return; }
  propostaOrcId=id;
  const {html,text}=buildProposta(o);
  propostaTextoAtual=text;
  $('#propostaPreview').innerHTML=html;
  $('#propostaPrint').innerHTML=html;
  $('#propostaWrap').style.display='block';
  navTo('orcamentos');
  $('#propostaWrap').scrollIntoView({behavior:'smooth'});
}
function copyProposta(){
  if(!propostaTextoAtual){ alert('Gere a proposta primeiro.'); return; }
  navigator.clipboard.writeText(propostaTextoAtual).then(()=>alert('Proposta copiada! Cole no WhatsApp, e-mail ou Word.')).catch(()=>alert('Não consegui copiar — selecione o texto manualmente.'));
}
function printProposta(){
  if(!$('#propostaPrint').innerHTML){ alert('Gere a proposta primeiro.'); return; }
  document.body.classList.add('print-proposta');
  window.print();
  setTimeout(()=>document.body.classList.remove('print-proposta'),600);
}
window.addEventListener('afterprint',()=>document.body.classList.remove('print-proposta'));
function salvarPDF(){
  const el=document.querySelector('#propostaPreview .proposta');
  if(!el){ alert('Gere a proposta primeiro.'); return; }
  if(!window.html2pdf){ alert('Não consegui carregar o gerador de PDF (precisa de internet). Use "🖨 Imprimir" e escolha "Salvar como PDF" no destino.'); return; }
  const o=DB.orcamentos.find(x=>x.id===propostaOrcId)||{};
  const nome=('Proposta-'+String(o.numero||'').replace('/','-')+'-'+(o.cliente||'cliente')).replace(/[^\w\-]+/g,'_')+'.pdf';
  html2pdf().set({
    margin:[10,10,10,10],
    filename:nome,
    image:{type:'jpeg',quality:0.98},
    html2canvas:{scale:2,useCORS:true,backgroundColor:'#ffffff'},
    jsPDF:{unit:'mm',format:'a4',orientation:'portrait'}
  }).from(el).save();
}
function orcVirarProjeto(){
  if(!propostaOrcId){ alert('Gere uma proposta primeiro.'); return; }
  const o=DB.orcamentos.find(x=>x.id===propostaOrcId); if(!o) return;
  if(!confirm('Aprovar este orçamento e criar um projeto a partir dele?')) return;
  o.status='Aprovado';
  const proj={
    id:uid(), cliente:o.cliente, servico:o.titulo||('Orçamento '+o.numero),
    valor:orcTotalDe(o), prazo:'', status:'Briefing',
    responsavel:(DB.equipe[0]?DB.equipe[0].nome:'Alexandre'),
    entregaveis:(o.itens||[]).map(it=>({nome:it.desc,feito:false})),
    condPag:o.condPag, entradaPct:o.entradaPct, parcelas:o.parcelas, formaPag:o.formaPag,
    obs:'Gerado a partir do orçamento '+o.numero
  };
  DB.projetos.unshift(proj);
  save(); renderAll();
  alert('✓ Orçamento aprovado e projeto criado! Veja em "Projetos & Entregas".');
  navTo('projetos');
}

/* Navegação programática (troca de aba por código) */
function navTo(v){
  document.querySelectorAll('#nav button').forEach(x=>x.classList.toggle('active',x.dataset.v===v));
  document.querySelectorAll('.view').forEach(el=>el.classList.remove('active'));
  const el=$('#view-'+v); if(el) el.classList.add('active');
}

/* ==================================================================
   PROJETOS & ENTREGAS
================================================================== */
const PROJ_STATUS=['Briefing','Em produção','Revisão','Aguardando aprovação','Entregue','Concluído'];
let projFiltro='Ativos';
function projStTag(s){
  const m={'Briefing':['#efe3c9','#6b5a2a'],'Em produção':['#dfe9f0','#2f5d7d'],'Revisão':['#e9def0','#6a3d8a'],
    'Aguardando aprovação':['#fdf0cf','#8a6400'],'Entregue':['#e2eede','#2f7d4f'],'Concluído':['#cdeacd','#1e6b2e']};
  const c=m[s]||['#eee','#666']; return `<span class="st" style="background:${c[0]};color:${c[1]}">${s}</span>`;
}
function renderProjKpis(){
  const p=DB.projetos, at=p.filter(x=>x.status!=='Concluído');
  const valor=at.reduce((s,x)=>s+(+x.valor||0),0);
  const atras=p.filter(x=>x.prazo&&x.prazo<iso(today())&&!['Entregue','Concluído'].includes(x.status)).length;
  $('#projKpis').innerHTML=[['Projetos ativos',at.length],['Em carteira',brl(valor)],['⚠ Atrasados',atras],['Concluídos',p.filter(x=>x.status==='Concluído').length]]
    .map(([l,n])=>`<div class="kpi"><div class="n" style="font-size:${String(n).length>7?'22px':'30px'}">${n}</div><div class="l">${l}</div></div>`).join('');
}
function renderProjFiltros(){
  const fs=['Ativos','Todos',...PROJ_STATUS];
  $('#projFiltros').innerHTML=fs.map(f=>`<button class="chip ${projFiltro===f?'on':''}" onclick="setProjFiltro('${f}')">${f}</button>`).join('');
}
function setProjFiltro(f){projFiltro=f;renderProjFiltros();renderProjetos();}
function renderProjetos(){
  let list=DB.projetos.slice();
  if(projFiltro==='Ativos') list=list.filter(x=>x.status!=='Concluído');
  else if(projFiltro!=='Todos') list=list.filter(x=>x.status===projFiltro);
  list.sort((a,b)=>(a.prazo||'9').localeCompare(b.prazo||'9'));
  if(!list.length){$('#projetosBody').innerHTML='<div class="panel" style="opacity:.6">Nenhum projeto aqui. Fechou um cliente? Clique em "+ Novo projeto".</div>';return;}
  $('#projetosBody').innerHTML=list.map(p=>{
    const ent=p.entregaveis||[], feitos=ent.filter(e=>e.feito).length, pct=ent.length?Math.round(feitos/ent.length*100):0;
    const atrasado=p.prazo&&p.prazo<iso(today())&&!['Entregue','Concluído'].includes(p.status);
    return `<div class="panel" style="margin-bottom:14px;cursor:pointer" onclick="openProjeto('${p.id}')">
      <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px">
        <div><h3 style="margin-bottom:2px">${p.cliente||'—'}</h3><small style="opacity:.7">${p.servico||''} · 👤 ${p.responsavel||'—'}</small></div>
        <div style="text-align:right">${projStTag(p.status)}<br><small style="opacity:.7;color:${atrasado?'#a8331a':'inherit'}">${p.prazo?('Prazo: '+fmtBR(p.prazo)+(atrasado?' ⚠':'')):''}</small><br><strong style="color:var(--vinho)">${brl(+p.valor||0)}</strong></div>
      </div>
      ${ent.length?`<div style="margin-top:10px"><div style="display:flex;justify-content:space-between;font-size:12px;opacity:.7"><span>Entregáveis ${feitos}/${ent.length}</span><span>${pct}%</span></div>
        <div style="background:var(--creme);border:1px solid var(--linha);border-radius:6px;overflow:hidden;height:8px;margin-top:3px"><div style="width:${pct}%;height:100%;background:var(--vinho)"></div></div></div>`:''}
    </div>`;
  }).join('');
}
function openProjeto(id){
  const p=id?DB.projetos.find(x=>x.id===id):null;
  $('#ptitle').textContent=p?'Editar projeto':'Novo projeto';
  $('#pId').value=p?p.id:''; $('#pCliente').value=p?p.cliente:''; $('#pServico').value=p?p.servico:'';
  $('#pValor').value=p?p.valor:''; $('#pPrazo').value=p?p.prazo||'':''; $('#pStatus').value=p?p.status:'Briefing';
  $('#pResp').value=p?p.responsavel:(DB.equipe[0]?DB.equipe[0].nome:'Alexandre');
  $('#pEntreg').value=p&&p.entregaveis?p.entregaveis.map(e=>e.nome).join('\n'):'';
  $('#pObs').value=p?p.obs:''; $('#pDel').style.display=p?'block':'none';
  renderProjChecklist(p?p.entregaveis:[]);
  $('#ovProjeto').classList.add('on');
}
function renderProjChecklist(list){
  list=list||[]; const id=$('#pId').value;
  if(!id||!list.length){$('#pChecklist').innerHTML='';return;}
  $('#pChecklist').innerHTML='<div class="checklist"><span class="cl-head">Marcar entregues</span>'+
    list.map((e,i)=>`<label class="cl-item ${e.feito?'done':''}"><input type="checkbox" ${e.feito?'checked':''} onchange="toggleEntreg('${id}',${i})"><span>${escHtml(e.nome)}</span></label>`).join('')+'</div>';
}
function toggleEntreg(pid,i){const p=DB.projetos.find(x=>x.id===pid);if(!p)return;p.entregaveis[i].feito=!p.entregaveis[i].feito;save();renderProjetos();renderProjKpis();}
function saveProjeto(){
  const id=$('#pId').value;
  const nomes=$('#pEntreg').value.split('\n').map(s=>s.trim()).filter(Boolean);
  const prev=id?((DB.projetos.find(x=>x.id===id)||{}).entregaveis||[]):[];
  const entregaveis=nomes.map(n=>{const o=prev.find(e=>e.nome===n);return{nome:n,feito:o?o.feito:false};});
  const obj={id:id||uid(),cliente:$('#pCliente').value.trim(),servico:$('#pServico').value,valor:$('#pValor').value,prazo:$('#pPrazo').value,status:$('#pStatus').value,responsavel:$('#pResp').value,entregaveis,obs:$('#pObs').value};
  const prevProj=id?DB.projetos.find(x=>x.id===id):null;
  if(prevProj){ ['condPag','entradaPct','parcelas','formaPag'].forEach(k=>{ if(prevProj[k]!=null) obj[k]=prevProj[k]; }); }
  if(!obj.cliente){alert('Informe o cliente');return;}
  if(id){const i=DB.projetos.findIndex(x=>x.id===id);DB.projetos[i]=obj;}else DB.projetos.unshift(obj);
  save();closeModal('ovProjeto');renderAll();
}
function delProjeto(){const id=$('#pId').value;if(id&&confirm('Excluir projeto?')){DB.projetos=DB.projetos.filter(x=>x.id!==id);save();closeModal('ovProjeto');renderAll();}}
/* ---- Lançar no financeiro conforme a condição de pagamento ---- */
const round2=n=>Math.round((n||0)*100)/100;
function addMonths(dIso,m){ const d=new Date(dIso+'T00:00:00'); d.setMonth(d.getMonth()+m); return iso(d); }
function mapCondFin(condOrc){
  return {avista_antes:'avista_ant',avista_final:'avista_ent',entrada:'entrada_saldo_parc',parcelado:'total_parc',aberto:'avista_ent'}[condOrc]||'avista_ant';
}
let lancProjCtx=null;
function openLancProj(){
  const valor=parseFloat($('#pValor').value)||0;
  if(!valor){ alert('Preencha o valor do projeto primeiro.'); return; }
  const cliente=$('#pCliente').value.trim();
  const id=$('#pId').value, p=id?DB.projetos.find(x=>x.id===id):null;
  lancProjCtx={valor,cliente,servico:$('#pServico').value||'projeto',prazo:$('#pPrazo').value||''};
  $('#lpProj').textContent=cliente||'—'; $('#lpValor').textContent=brl(valor);
  $('#lpData').value=iso(today());
  $('#lpCond').value=(p&&p.condPag)?mapCondFin(p.condPag):'avista_ant';
  $('#lpEntrada').value=(p&&p.entradaPct)||50;
  $('#lpParc').value=(p&&p.parcelas)||2;
  $('#lpTaxa').value=0; $('#lpStatus').value='A receber';
  lancProjToggle(); lancProjPreview();
  $('#ovLancProj').classList.add('on');
}
function lancProjToggle(){
  const c=$('#lpCond').value;
  const showEnt=['entrada_saldo_parc','entrada_parc_saldo'].includes(c);
  const showParc=['cred_ct','cred_st','entrada_saldo_parc','total_parc','entrada_parc_saldo'].includes(c);
  const showTaxa=c==='cred_ct';
  $('#wrapLpEntrada').style.display=showEnt?'block':'none';
  $('#wrapLpParc').style.display=showParc?'block':'none';
  $('#wrapLpTaxa').style.display=showTaxa?'block':'none';
}
function lancProjBuild(){
  if(!lancProjCtx) return [];
  const {valor:T,cliente,servico,prazo}=lancProjCtx;
  const c=$('#lpCond').value;
  const e=parseFloat($('#lpEntrada').value)||0;
  const N=Math.max(1,parseInt($('#lpParc').value)||1);
  const tx=parseFloat($('#lpTaxa').value)||0;
  const base=$('#lpData').value||iso(today());
  const status=$('#lpStatus').value||'A receber';
  const out=[];
  const add=(desc,val,dataIso)=>out.push({id:uid(),data:dataIso,tipo:'Receita',descricao:desc+' — '+servico,categoria:'Projeto',valor:round2(val),cliente,status});
  if(c==='avista_ant'){ add('À vista (antecipado)',T,base); }
  else if(c==='avista_ent'){ add('À vista (na entrega)',T,prazo||base); }
  else if(c==='cred_st'){ for(let i=1;i<=N;i++) add(`Cartão Infinity ${i}/${N}`,T/N,addMonths(base,i-1)); }
  else if(c==='cred_ct'){ const net=T*(1-tx/100); for(let i=1;i<=N;i++) add(`Cartão Infinity ${i}/${N} (líq. taxa ${tx}%)`,net/N,addMonths(base,i-1)); }
  else if(c==='total_parc'){ for(let i=1;i<=N;i++) add(`Parcela ${i}/${N}`,T/N,addMonths(base,i-1)); }
  else if(c==='entrada_saldo_parc'){ const ent=T*e/100, saldo=T-ent; add(`Entrada (${e}%)`,ent,base); for(let i=1;i<=N;i++) add(`Saldo ${i}/${N}`,saldo/N,addMonths(base,i)); }
  else if(c==='entrada_parc_saldo'){ const ent=T*e/100, saldo=T-ent; for(let i=1;i<=N;i++) add(`Entrada ${i}/${N}`,ent/N,addMonths(base,i-1)); add('Saldo à vista',saldo,prazo||addMonths(base,N)); }
  return out;
}
function lancProjPreview(){
  const list=lancProjBuild();
  if(!list.length){ $('#lpPreview').innerHTML='<span style="opacity:.6">Preencha os campos para ver os lançamentos.</span>'; return; }
  const tot=list.reduce((s,l)=>s+l.valor,0);
  const c=$('#lpCond').value, T=lancProjCtx.valor;
  const nota = c==='cred_ct' ? `<div style="opacity:.7;margin-top:6px;font-size:11.5px">Valor cheio ${brl(T)} · líquido após taxa ${brl(tot)} (você recebe isso).</div>` : '';
  $('#lpPreview').innerHTML=`<strong style="color:var(--vinho)">Lançamentos a criar (${list.length}):</strong>`+
    list.map(l=>`<div style="display:flex;justify-content:space-between;gap:10px;padding:3px 0;border-bottom:1px dashed var(--linha)"><span>${fmtBR(l.data)} · ${escHtml(l.descricao)}</span><strong>${brl(l.valor)}</strong></div>`).join('')+
    `<div style="display:flex;justify-content:space-between;margin-top:6px;font-family:'Fraunces';font-weight:700;color:var(--vinho)"><span>Total lançado</span><span>${brl(tot)}</span></div>${nota}`;
}
function lancProjConfirmar(){
  const list=lancProjBuild();
  if(!list.length){ alert('Nada para lançar. Verifique os campos.'); return; }
  list.slice().reverse().forEach(l=>DB.financeiro.unshift(l));
  save(); renderFinanceiro(); renderHome();
  closeModal('ovLancProj');
  alert(`Lancei ${list.length} lançamento(s) no Financeiro conforme a condição.`);
}

/* ==================================================================
   BRIEFINGS (modelos por tipo de serviço)
================================================================== */
const BRIEFING_MODELOS={
  'Identidade visual':[
    {k:'negocio',q:'Sobre o negócio: o que faz, como começou, diferencial'},
    {k:'publico',q:'Público-alvo (quem é o cliente ideal)'},
    {k:'concorrentes',q:'Concorrentes / referências que admira (e por quê)'},
    {k:'objetivo',q:'O que a marca precisa transmitir / resolver'},
    {k:'estilo',q:'Estilo e cores desejados'},
    {k:'evitar',q:'O que NÃO gosta / quer evitar'},
    {k:'aplicacoes',q:'Onde a marca será usada (fachada, redes, embalagem, uniforme…)'},
    {k:'entreg',q:'Entregáveis esperados (logo, manual, papelaria…)'},
    {k:'prazo',q:'Prazo desejado'},
    {k:'orcamento',q:'Orçamento previsto'},
  ],
  'Cobertura de evento':[
    {k:'evento',q:'Tipo e nome do evento'},
    {k:'dataLocal',q:'Data, horário e local'},
    {k:'duracao',q:'Duração da cobertura (horas)'},
    {k:'momentos',q:'Momentos-chave que não podem faltar'},
    {k:'estilo',q:'Estilo desejado (clima, referências, fotos e/ou vídeos)'},
    {k:'entreg',q:'Entregáveis (nº de fotos, reels, stories, vídeo…)'},
    {k:'prazoEntrega',q:'Prazo de entrega do material após o evento'},
    {k:'publicacao',q:'Onde o material será publicado'},
    {k:'orcamento',q:'Orçamento previsto'},
  ],
  'Gerenciamento de redes':[
    {k:'negocio',q:'Sobre o negócio e diferencial'},
    {k:'plataformas',q:'Plataformas (Instagram, Facebook, TikTok…)'},
    {k:'publico',q:'Público-alvo'},
    {k:'objetivo',q:'Objetivo (vendas, autoridade, engajamento…)'},
    {k:'frequencia',q:'Frequência de posts desejada (por semana/mês)'},
    {k:'tom',q:'Tom de voz da marca'},
    {k:'temas',q:'Temas e produtos/serviços a destacar'},
    {k:'concorrentes',q:'Concorrentes / referências'},
    {k:'acessos',q:'Quem posta e responde mensagens hoje? Acessos disponíveis'},
    {k:'orcamento',q:'Orçamento previsto'},
  ],
  'Material pontual / demais':[
    {k:'servico',q:'Que material você precisa? (flyer, cardápio, catálogo, convite…)'},
    {k:'objetivo',q:'Objetivo desse material'},
    {k:'conteudo',q:'Conteúdo / informações que devem constar'},
    {k:'estilo',q:'Estilo e cores desejados'},
    {k:'formato',q:'Formato e uso (impresso, digital, tamanho)'},
    {k:'prazo',q:'Prazo desejado'},
    {k:'orcamento',q:'Orçamento previsto'},
  ],
};
const briefingTipos=()=>Object.keys(BRIEFING_MODELOS);
function fillBriefingSelects(){
  const ops=briefingTipos().map(t=>`<option>${t}</option>`).join('');
  const bt=$('#bTipo'); if(bt && bt.options.length===0) bt.innerHTML=ops;
  const mt=$('#brefModeloTipo'); if(mt && mt.options.length===0) mt.innerHTML=ops;
}
// briefings antigos guardavam campos soltos; novos usam .respostas
function briefingRespostas(b){
  if(!b) return {};
  if(b.respostas) return b.respostas;
  const {id,cliente,tipo,...resto}=b; return resto;
}
function briefingRenderCampos(pre){
  pre=pre||{};
  const tipo=$('#bTipo').value||briefingTipos()[0];
  const campos=BRIEFING_MODELOS[tipo]||[];
  $('#bCampos').innerHTML=campos.map((c,i)=>`<div class="field"><label>${i+1}. ${c.q}</label><textarea id="bf_${c.k}">${escHtml(pre[c.k]||'')}</textarea></div>`).join('');
}
function renderBriefings(){
  fillBriefingSelects();
  if(!DB.briefings.length){$('#briefingsBody').innerHTML='<div class="panel" style="opacity:.6">Nenhum briefing ainda. Escolha o tipo e clique em "Ver modelo p/ enviar", ou em "+ Novo briefing".</div>';return;}
  $('#briefingsBody').innerHTML=DB.briefings.map(b=>{
    const r=briefingRespostas(b);
    const resumo=(Object.values(r).find(v=>v&&String(v).trim())||'');
    return `<div class="panel" style="margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
        <div style="cursor:pointer;flex:1" onclick="openBriefing('${b.id}')"><h3 style="margin-bottom:2px">${escHtml(b.cliente||'—')}</h3><small style="opacity:.7">${escHtml(b.tipo||'')}</small>
          <p style="font-size:12.5px;opacity:.8;margin:8px 0 0">${escHtml(String(resumo)).slice(0,140)}</p></div>
        <button class="btn sm ghost" onclick="verBriefing('${b.id}')">Ver / enviar</button>
      </div>
    </div>`;
  }).join('');
}
function openBriefing(id){
  fillBriefingSelects();
  const b=id?DB.briefings.find(x=>x.id===id):null;
  $('#bId').value=b?b.id:'';
  $('#bCliente').value=b?(b.cliente||''):'';
  $('#bTipo').value=(b&&b.tipo&&BRIEFING_MODELOS[b.tipo])?b.tipo:briefingTipos()[0];
  briefingRenderCampos(b?briefingRespostas(b):{});
  $('#bDel').style.display=b?'block':'none';
  $('#ovBriefing').classList.add('on');
}
function saveBriefing(){
  const id=$('#bId').value, cliente=$('#bCliente').value.trim();
  if(!cliente){alert('Informe o cliente');return;}
  const tipo=$('#bTipo').value||briefingTipos()[0];
  const campos=BRIEFING_MODELOS[tipo]||[];
  const respostas={}; campos.forEach(c=>{const el=$('#bf_'+c.k); respostas[c.k]=el?el.value:'';});
  const obj={id:id||uid(),cliente,tipo,respostas};
  if(id){const i=DB.briefings.findIndex(x=>x.id===id);DB.briefings[i]=obj;}else DB.briefings.unshift(obj);
  save();closeModal('ovBriefing');renderBriefings();
}
function delBriefing(){const id=$('#bId').value;if(id&&confirm('Excluir briefing?')){DB.briefings=DB.briefings.filter(x=>x.id!==id);save();closeModal('ovBriefing');renderBriefings();}}
function briefingTextoModelo(tipo,respostas){
  const campos=BRIEFING_MODELOS[tipo]||[]; respostas=respostas||{};
  return campos.map((c,i)=>`${i+1}. ${c.q}\n${respostas[c.k]?respostas[c.k]:''}`).join('\n\n');
}
function modeloBriefing(){
  const tipo=($('#brefModeloTipo')&&$('#brefModeloTipo').value)||briefingTipos()[0];
  showTexto('Modelo de briefing — '+tipo,
`BRIEFING — Estúdio AG · ${tipo}
(Preencha com calma; não precisa ter todas as respostas — a gente lapida junto.)

Cliente:

${briefingTextoModelo(tipo)}

Obrigado! Com isso eu já começo. — Alexandre · Estúdio AG`);
}
function verBriefing(id){
  const b=DB.briefings.find(x=>x.id===id);if(!b)return;
  const tipo=(b.tipo&&BRIEFING_MODELOS[b.tipo])?b.tipo:briefingTipos()[0];
  showTexto('Briefing — '+(b.cliente||''),
`BRIEFING — ${b.cliente||''}
Tipo: ${tipo}

${briefingTextoModelo(tipo,briefingRespostas(b))}`);
}

/* ==================================================================
   FINANCEIRO
================================================================== */
let finFiltro='Este mês';
const monthKey=d=>(d||'').slice(0,7);
function finCats(){
  const t=$('#fTipo').value;
  const cats=t==='Receita'?['Projeto','Recorrente/mensal','Avulso','Outro']
    :['Software/assinaturas','Equipamento','Marketing','Impostos','Salários/pró-labore','Terceiros','Outro'];
  $('#fCat').innerHTML=cats.map(c=>`<option>${c}</option>`).join('');
}
function finStTag(s){const m={'Pago':['#cdeacd','#1e6b2e'],'A receber':['#fdf0cf','#8a6400'],'A pagar':['#fbe0d6','#a8331a']};const c=m[s]||['#eee','#666'];return `<span class="st" style="background:${c[0]};color:${c[1]}">${s}</span>`;}
function renderFinFiltros(){const fs=['Este mês','A receber','Receitas','Despesas','Todos'];$('#finFiltros').innerHTML=fs.map(f=>`<button class="chip ${finFiltro===f?'on':''}" onclick="setFinFiltro('${f}')">${f}</button>`).join('');}
function setFinFiltro(f){finFiltro=f;renderFinanceiro();}
function renderFinanceiro(){
  const tm=monthKey(iso(today())), rec=DB.financeiro, recMes=rec.filter(f=>monthKey(f.data)===tm);
  const fat=recMes.filter(f=>f.tipo==='Receita'&&f.status==='Pago').reduce((s,f)=>s+(+f.valor||0),0);
  const desp=recMes.filter(f=>f.tipo==='Despesa').reduce((s,f)=>s+(+f.valor||0),0);
  const aReceber=rec.filter(f=>f.tipo==='Receita'&&f.status==='A receber').reduce((s,f)=>s+(+f.valor||0),0);
  $('#finKpis').innerHTML=[['Faturado no mês',brl(fat)],['A receber',brl(aReceber)],['Despesas no mês',brl(desp)],['Lucro no mês',brl(fat-desp)]]
    .map(([l,n])=>`<div class="kpi"><div class="n" style="font-size:24px">${n}</div><div class="l">${l}</div></div>`).join('');
  const reserva=fat*0.3;
  $('#finReserva').innerHTML=`<div style="display:flex;gap:26px;flex-wrap:wrap;margin-top:10px">
     <div><div style="opacity:.7;font-size:12px;font-weight:600">Separar (30% p/ impostos + reserva)</div><strong style="color:var(--vinho);font-size:19px">${brl(reserva)}</strong></div>
     <div><div style="opacity:.7;font-size:12px;font-weight:600">Sobra p/ pró-labore + caixa</div><strong style="color:var(--vinho);font-size:19px">${brl(Math.max(0,fat-reserva))}</strong></div></div>`;
  renderFinFiltros();
  let list=rec.slice().sort((a,b)=>(b.data||'').localeCompare(a.data||''));
  if(finFiltro==='Este mês') list=list.filter(f=>monthKey(f.data)===tm);
  else if(finFiltro==='A receber') list=list.filter(f=>f.status==='A receber');
  else if(finFiltro==='Receitas') list=list.filter(f=>f.tipo==='Receita');
  else if(finFiltro==='Despesas') list=list.filter(f=>f.tipo==='Despesa');
  $('#finBody').innerHTML=list.map(f=>`
    <tr style="cursor:pointer" onclick="openLancamento('${f.id}')">
      <td>${fmtBR(f.data)}</td><td>${f.descricao||''}</td><td>${f.categoria||''}</td><td>${f.cliente||''}</td>
      <td>${finStTag(f.status)}</td>
      <td style="text-align:right;font-weight:700;color:${f.tipo==='Despesa'?'#a8331a':'var(--vinho)'}">${f.tipo==='Despesa'?'−':'+'} ${brl(+f.valor||0)}</td>
      <td class="row-actions"><button class="icon-btn" onclick="event.stopPropagation();openLancamento('${f.id}')">✎</button></td>
    </tr>`).join('')||'<tr><td colspan="7" style="opacity:.6">Sem lançamentos neste filtro.</td></tr>';
}
function openLancamento(id){
  const f=id?DB.financeiro.find(x=>x.id===id):null;
  $('#fId').value=f?f.id:''; $('#fTipo').value=f?f.tipo:'Receita'; finCats();
  $('#fData').value=f?f.data:iso(today()); $('#fDesc').value=f?f.descricao:'';
  if(f) $('#fCat').value=f.categoria;
  $('#fValor').value=f?f.valor:''; $('#fCliente').value=f?f.cliente:''; $('#fStatus').value=f?f.status:'Pago';
  $('#fDel').style.display=f?'block':'none'; $('#ovLancamento').classList.add('on');
}
function saveLancamento(){
  const id=$('#fId').value;
  const obj={id:id||uid(),tipo:$('#fTipo').value,data:$('#fData').value,descricao:$('#fDesc').value,categoria:$('#fCat').value,valor:$('#fValor').value,cliente:$('#fCliente').value,status:$('#fStatus').value};
  if(!obj.valor){alert('Informe o valor');return;}
  if(id){const i=DB.financeiro.findIndex(x=>x.id===id);DB.financeiro[i]=obj;}else DB.financeiro.unshift(obj);
  save();closeModal('ovLancamento');renderFinanceiro();renderHome();
}
function delLancamento(){const id=$('#fId').value;if(id&&confirm('Excluir lançamento?')){DB.financeiro=DB.financeiro.filter(x=>x.id!==id);save();closeModal('ovLancamento');renderFinanceiro();renderHome();}}

/* ==================================================================
   EQUIPE
================================================================== */
function openEquipe(){renderEquipe();$('#ovEquipe').classList.add('on');}
function renderEquipe(){
  $('#equipeBody').innerHTML=DB.equipe.map(m=>`<div style="display:flex;justify-content:space-between;align-items:center;padding:7px 0;border-bottom:1px solid var(--linha)"><div><strong>${m.nome}</strong> <small style="opacity:.7">· ${m.funcao||''}</small></div>${DB.equipe.length>1?`<button class="icon-btn" onclick="delEquipe('${m.id}')">🗑</button>`:''}</div>`).join('');
}
function addEquipe(){const n=$('#eqNome').value.trim();if(!n){alert('Nome?');return;}DB.equipe.push({id:uid(),nome:n,funcao:$('#eqFuncao').value});$('#eqNome').value='';$('#eqFuncao').value='';save();renderEquipe();fillDatalists();}
function delEquipe(id){DB.equipe=DB.equipe.filter(m=>m.id!==id);save();renderEquipe();fillDatalists();}

/* ==================================================================
   TEXTO (modal genérico)
================================================================== */
function showTexto(title,txt){$('#txtTitle').textContent=title;$('#txtOut').textContent=txt;$('#ovTexto').classList.add('on');}
function copyTexto(){navigator.clipboard.writeText($('#txtOut').textContent).then(()=>alert('Copiado!')).catch(()=>alert('Selecione e copie manualmente.'));}
function fillDatalists(){
  $('#clientesList').innerHTML=DB.contatos.map(c=>`<option value="${c.nome}">`).join('');
  $('#pacotesList').innerHTML=PACOTES.flatMap(p=>p.tiers.map(t=>t.name)).map(n=>`<option value="${n}">`).join('');
  $('#equipeList').innerHTML=DB.equipe.map(m=>`<option value="${m.nome}">`).join('');
}

/* ---------- UTIL ---------- */
function closeModal(id){ $('#'+id).classList.remove('on'); }
document.querySelectorAll('.overlay').forEach(o=>o.addEventListener('click',e=>{ if(e.target===o) o.classList.remove('on'); }));
function exportData(){
  const blob=new Blob([JSON.stringify(DB,null,2)],{type:'application/json'});
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob);
  a.download='sistema-ag-backup-'+iso(today())+'.json'; a.click();
}
function importData(e){
  const f=e.target.files[0]; if(!f) return;
  const r=new FileReader(); r.onload=()=>{ try{ DB=normalize(JSON.parse(r.result)); save(); renderAll(); alert('Dados importados!'); }catch(err){ alert('Arquivo inválido.'); } };
  r.readAsText(f);
}
function renderAll(){
  renderHome(); renderFiltros(); renderContatos(); renderAgenda(); renderPacotes(); renderLines();
  renderProjKpis(); renderProjFiltros(); renderProjetos(); renderBriefings(); renderFinanceiro();
  renderOrcKpis(); renderOrcFiltros(); renderOrcamentos();
  ctCondToggle();
  fillDatalists();
}

/* ==================================================================
   NUVEM (Supabase) — login + sincronização. Sem config = modo local.
================================================================== */
const CLOUD = !!(window.AG_CONFIG && window.AG_CONFIG.SUPABASE_URL && window.AG_CONFIG.SUPABASE_ANON_KEY && window.supabase);
let sb=null, WS_ID=null, syncTimer=null, authMode='login', applyingRemote=false;
if(CLOUD) sb = window.supabase.createClient(window.AG_CONFIG.SUPABASE_URL, window.AG_CONFIG.SUPABASE_ANON_KEY);

function setCloudBadge(t){ const b=document.getElementById('cloudBadge'); if(b) b.textContent=t; }

async function boot(){
  if(!CLOUD){ setCloudBadge('● Modo local — dados neste navegador'); renderAll(); return; }
  setCloudBadge('☁ Conectando…');
  try{
    const { data:{ session } } = await sb.auth.getSession();
    if(!session){ renderAll(); showAuth(); return; }
    await afterLogin(session.user);
  }catch(e){ setCloudBadge('⚠ Falha na nuvem — modo local'); renderAll(); }
}
function showAuth(){ document.getElementById('ovAuth').classList.add('on'); }
function hideAuth(){ document.getElementById('ovAuth').classList.remove('on'); }
function toggleAuth(){
  authMode = authMode==='login'?'signup':'login';
  $('#authBtn').textContent = authMode==='login'?'Entrar':'Criar conta';
  $('#authToggle').textContent = authMode==='login'?'Não tenho conta — criar':'Já tenho conta — entrar';
  $('#authSub').textContent = authMode==='login'?'Entre para acessar seu sistema na nuvem':'Crie sua conta do Estúdio AG';
  $('#authMsg').textContent='';
}
function traduzErro(m){ m=m||'';
  if(/Invalid login/i.test(m)) return 'E-mail ou senha incorretos.';
  if(/already registered|already been registered/i.test(m)) return 'Esse e-mail já tem conta. Tente entrar.';
  if(/at least 6|password should be/i.test(m)) return 'A senha precisa ter ao menos 6 caracteres.';
  if(/Email not confirmed/i.test(m)) return 'Confirme seu e-mail (ou desligue a confirmação no Supabase).';
  return m;
}
async function doLogin(){
  const email=$('#authEmail').value.trim(), pass=$('#authPass').value;
  if(!email||!pass){ $('#authMsg').style.color='#a8331a'; $('#authMsg').textContent='Preencha e-mail e senha.'; return; }
  $('#authBtn').disabled=true; $('#authMsg').style.color='#8a6400'; $('#authMsg').textContent='Aguarde…';
  try{
    const res = authMode==='signup'
      ? await sb.auth.signUp({email,password:pass})
      : await sb.auth.signInWithPassword({email,password:pass});
    if(res.error) throw res.error;
    if(authMode==='signup' && !res.data.session){
      $('#authMsg').style.color='#2f7d4f';
      $('#authMsg').textContent='Conta criada! Confirme o e-mail (ou desligue a confirmação no Supabase) e entre.';
      authMode='login'; $('#authBtn').textContent='Entrar'; return;
    }
    hideAuth(); await afterLogin(res.data.user);
  }catch(e){ $('#authMsg').style.color='#a8331a'; $('#authMsg').textContent=traduzErro(e.message||String(e)); }
  finally{ $('#authBtn').disabled=false; }
}
async function afterLogin(user){
  setCloudBadge('☁ Carregando seus dados…');
  const { data:mem, error:e1 } = await sb.from('workspace_members').select('workspace_id').eq('user_id',user.id).limit(1);
  if(e1 || !mem || !mem.length){ alert('Não encontrei seu estúdio na nuvem. Você rodou o supabase-schema.sql no SQL Editor?'); showAuth(); return; }
  WS_ID = mem[0].workspace_id;
  const { data:row } = await sb.from('workspace_data').select('data').eq('workspace_id',WS_ID).maybeSingle();
  let remote = (row && row.data) ? row.data : {};
  if(!remote.contatos){ remote = normalize(DB); await pushRemote(remote); }  // 1ª vez: sobe o local/seed
  DB = normalize(remote);
  document.getElementById('cloudFoot').style.display='block';
  $('#cloudUser').textContent = user.email;
  setCloudBadge('☁ Sincronizado');
  applyingRemote=true; renderAll(); applyingRemote=false;
  subscribeRealtime();
}
async function pushRemote(obj){
  return sb.from('workspace_data').upsert({workspace_id:WS_ID, data:obj, updated_at:new Date().toISOString()});
}
function subscribeRealtime(){
  try{
    sb.channel('ws-'+WS_ID).on('postgres_changes',
      {event:'UPDATE',schema:'public',table:'workspace_data',filter:'workspace_id=eq.'+WS_ID},
      payload=>{ if(payload.new && payload.new.data){ applyingRemote=true; DB=normalize(payload.new.data); renderAll(); applyingRemote=false; setCloudBadge('☁ Atualizado em outro aparelho'); } }
    ).subscribe();
  }catch(e){}
}
function cloudSync(){
  if(!CLOUD || !WS_ID || !sb || applyingRemote) return;
  clearTimeout(syncTimer); setCloudBadge('☁ Salvando…');
  syncTimer = setTimeout(async ()=>{
    try{ const {error}=await pushRemote(DB); setCloudBadge(error?'⚠ Falha ao salvar':'☁ Salvo'); }
    catch(e){ setCloudBadge('⚠ Sem conexão — salvo localmente'); }
  }, 800);
}
async function doLogout(){ try{ if(sb) await sb.auth.signOut(); }catch(e){} location.reload(); }

boot();
/* fim do app.js — Sistema AG */