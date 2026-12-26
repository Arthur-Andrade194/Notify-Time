(()=>{
const $=s=>document.querySelector(s), params=new URLSearchParams(location.search);let lang=params.get('lang')==='es'?'es':'en',active=new Set(['GDPR','NIS2','DORA','AI Act']);
const T={en:{print:'Print',useDark:'Use dark mode',useLight:'Use light mode',title:'Know what’s due.<br>Know when.',intro:'Enter the incident details to see the notification deadlines that may apply across GDPR, NIS2, DORA and the AI Act.',details:'Incident details',discovered:'Date discovered',discoveredTime:'Time (optional)',timeHint:'Add it to get exact times for deadlines counted in hours',trustService:'Trust service provider (incident affects those services)',aiType:'AI incident type',aiTypes:{standard:'Serious incident (general)',death:'Death of a person',critical:'Widespread infringement or critical infrastructure'},progress:'Add DORA progress so far',progressSub:'Fill in only what has already happened. Later deadlines run from these times. For anything left empty, the report is assumed to go out at its deadline.',classified:'Classified as major',doraInitialSent:'Initial notification sent',doraIntermediateSent:'Latest intermediate report sent',noWeekendRule:'Bank, central counterparty, trading venue, or NIS2 essential/important entity',prompt:'Without undue delay',sent:'Sent',notYet:'Not yet',noDate:'Enter the discovery date to see the deadlines.',ignored:'Ignored because it is earlier than the step before it:',assumed:'Assumes the previous report goes out at its deadline. Send it earlier and this one moves earlier too.',capUnknown:'Add the discovery time: the 24 h maximum from awareness may fall earlier.',weekend:'Falls on a weekend, so it can be submitted until',basis:{h24:'24 h from discovery',h72:'72 h from discovery',monthNotification:'1 month after the incident notification',cap:'24 h from discovery (maximum)',classified:'4 h after classification',classifiedNoCap:'4 h after classification',late:'4 h after classification (classified after the first 24 h)',h72Initial:'72 h after the initial notification',monthIntermediate:'1 month after the latest intermediate report',ai_standard:'15 days from discovery',ai_death:'10 days from discovery',ai_critical:'2 days from discovery'},sector:'Sector',formnote:'Incident details are processed in this browser only.',timelineTitle:'Every report, in order',review:'Rules baseline: EU legislation. Last reviewed: December 2026. Verify current national implementation and applicability with qualified counsel before relying on these dates.',disclaimer:'<strong>Informational only, not legal advice.</strong> Deadlines depend on facts, applicable national law and regime-specific conditions. Spanish NIS2 transposition and authority routing may differ from this EU directive baseline.',none:'No deadlines for this selection. Turn on a law above to see its dates.',notApplicable:'Not typically in scope for the selected sector:',due:'Due by',conditional:'GDPR Art. 34 applies only where the breach is likely to result in high risk to individuals.',doraNote:'DORA applies this reporting to incidents classified as major. The initial notification is due 4 h after that classification and at most 24 h after awareness. If classification comes after those 24 h, it is due 4 h after classification. A deadline on a weekend or bank holiday can move to noon the next working day, except for the first two reports of banks and the other entities in the checkbox. The authority can also withdraw this option from other significant firms. Only weekends are calculated here, so check bank holidays yourself.',aiNote:'AI Act Art. 73 covers high-risk AI systems. Regulation (EU) 2026/1744 moved the high-risk rules to 2 December 2027 (Annex III) and 2 August 2028 (Annex I), so this report may not bind you yet.',generated:'Discovered',zone:'Madrid time',regimes:'Laws to include',firstDue:'First due by',nextDue:'Next due by',dayZero:'Day 0',notesTitle:'Before you rely on these dates'},es:{print:'Imprimir',useDark:'Activar modo oscuro',useLight:'Activar modo claro',title:'Qué debes notificar.<br>Y cuándo.',intro:'Introduce los datos del incidente para ver los plazos de notificación que podrían aplicar según el RGPD, NIS2, DORA y el Reglamento de IA.',details:'Datos del incidente',discovered:'Fecha de detección',discoveredTime:'Hora (opcional)',timeHint:'Añádela para ver la hora exacta de los plazos que se cuentan en horas',trustService:'Prestador de servicios de confianza (el incidente afecta a esos servicios)',aiType:'Tipo de incidente de IA',aiTypes:{standard:'Incidente grave (general)',death:'Fallecimiento de una persona',critical:'Infracción generalizada o infraestructuras críticas'},progress:'Añadir el progreso de DORA',progressSub:'Rellena solo lo que ya haya ocurrido. Los plazos posteriores cuentan desde estos momentos. Si dejas algo vacío, se supone que el informe se envía al vencer su plazo.',classified:'Clasificado como grave',doraInitialSent:'Notificación inicial enviada',doraIntermediateSent:'Último informe intermedio enviado',noWeekendRule:'Banco, entidad de contrapartida central, centro de negociación o entidad esencial/importante NIS2',prompt:'Sin dilación indebida',sent:'Enviado',notYet:'Todavía no',noDate:'Introduce la fecha de detección para ver los plazos.',ignored:'Se ignora por ser anterior al paso previo:',assumed:'Supone que el informe anterior se envía al vencer su plazo. Si lo envías antes, este plazo también se adelanta.',capUnknown:'Añade la hora de detección: el máximo de 24 h desde el conocimiento puede vencer antes.',weekend:'Cae en fin de semana, así que puede presentarse hasta el',basis:{h24:'24 h desde la detección',h72:'72 h desde la detección',monthNotification:'1 mes tras la notificación del incidente',cap:'24 h desde la detección (máximo)',classified:'4 h tras la clasificación',classifiedNoCap:'4 h tras la clasificación',late:'4 h tras la clasificación (clasificado pasadas las primeras 24 h)',h72Initial:'72 h tras la notificación inicial',monthIntermediate:'1 mes tras el último informe intermedio',ai_standard:'15 días desde la detección',ai_death:'10 días desde la detección',ai_critical:'2 días desde la detección'},sector:'Sector',formnote:'Los datos del incidente se procesan solo en este navegador.',timelineTitle:'Todos los informes, en orden',review:'Referencia: legislación de la UE. Última revisión: diciembre de 2026. Verifica la transposición nacional vigente y la aplicabilidad con asesoramiento jurídico antes de confiar en estas fechas.',disclaimer:'<strong>Solo información; no es asesoramiento jurídico.</strong> Los plazos dependen de los hechos, la legislación nacional aplicable y las condiciones específicas de cada régimen. La transposición española de NIS2 y la autoridad competente pueden diferir de esta referencia de la Directiva UE.',none:'No hay plazos para esta selección. Activa una norma arriba para ver sus fechas.',notApplicable:'No suele aplicarse al sector seleccionado:',due:'Fecha límite',conditional:'El art. 34 RGPD solo aplica cuando sea probable que la brecha entrañe un alto riesgo para las personas.',doraNote:'DORA exige esta notificación para los incidentes clasificados como graves. La notificación inicial vence 4 h después de esa clasificación y, como máximo, 24 h después del conocimiento. Si la clasificación llega pasadas esas 24 h, vence 4 h después de clasificar. Un plazo que cae en fin de semana o festivo puede pasar al mediodía del siguiente día hábil, salvo en los dos primeros informes de bancos y demás entidades de la casilla. La autoridad también puede retirar esta opción a otras entidades significativas. Aquí solo se calculan los fines de semana, así que comprueba los festivos.',aiNote:'El art. 73 del Reglamento de IA cubre los sistemas de IA de alto riesgo. El Reglamento (UE) 2026/1744 aplazó las normas de alto riesgo al 2 de diciembre de 2027 (anexo III) y al 2 de agosto de 2028 (anexo I), por lo que puede que este informe aún no te obligue.',generated:'Detectado',zone:'hora de Madrid',regimes:'Normas que incluir',firstDue:'Primera fecha límite',nextDue:'Próxima fecha límite',dayZero:'Día 0',notesTitle:'Antes de confiar en estas fechas'}};
let themeOverride=null;try{themeOverride=localStorage.getItem('notify-time-theme')}catch{}
const colorPreference=window.matchMedia('(prefers-color-scheme: dark)');
function setTheme(theme,save=false){document.documentElement.dataset.theme=theme;let label=theme==='dark'?T[lang].useLight:T[lang].useDark;$('#themeBtn').setAttribute('aria-label',label);$('#themeBtn').title=label;$('meta[name="theme-color"]').content=theme==='dark'?'#14201a':'#e6d8c3';if(save){themeOverride=theme;try{localStorage.setItem('notify-time-theme',theme)}catch{}}}
setTheme(themeOverride||(colorPreference.matches?'dark':'light'));
colorPreference.addEventListener?.('change',event=>{if(!themeOverride)setTheme(event.matches?'dark':'light')});
const optional=['classified','doraInitialSent','doraIntermediateSent'];
const locale=()=>lang==='es'?'es-ES':'en-GB';
function fmtDay(date,options){return new Intl.DateTimeFormat(locale(),{timeZone:'UTC',...options}).format(new Date(`${date}T00:00:00Z`))}
function fmtDate(p){return fmtDay(p.date,{day:'numeric',month:'short',year:'numeric'})}
function fmtTime(p){return new Intl.DateTimeFormat(locale(),{timeZone:'Europe/Madrid',timeStyle:'short'}).format(p.at)}
function fmtPoint(p){return p.at?`${fmtDate(p)}, ${fmtTime(p)}`:fmtDate(p)}
function fmtWeekday(p){
  const day=fmtDay(p.date,{weekday:'long'}),text=day[0].toUpperCase()+day.slice(1);
  return p.at?`${text}, ${fmtTime(p)}`:text;
}
function updateUrl(){let u=new URL(location.href);u.search='';u.searchParams.set('lang',lang);history.replaceState(null,'',u)}
function init(){let discovered=$('#discovered').value,sector=$('#sector').value;document.documentElement.lang=lang;document.querySelectorAll('[data-i]').forEach(el=>{let k=el.dataset.i;if(k==='title'||k==='disclaimer')el.innerHTML=T[lang][k];else el.textContent=T[lang][k]});$('#langBtn').textContent=lang==='en'?'Español':'English';$('#langBtn').lang=lang==='en'?'es':'en';setTheme(document.documentElement.dataset.theme||'light');let sel=$('#sector');sel.innerHTML=window.RULES.sectors.map(x=>`<option value="${x.id}">${x[lang]}</option>`).join('');sel.value=window.RULES.sectors.some(x=>x.id===sector)?sector:'finance';$('#discovered').value=discovered||Deadlines.madridDay(new Date());let aiType=$('#aiType').value||'standard';$('#aiType').innerHTML=Object.entries(T[lang].aiTypes).map(([id,label])=>`<option value="${id}">${label}</option>`).join('');$('#aiType').value=aiType;render();}
const milestone=id=>RULES.milestones.find(m=>m.id===id);
function milestoneHtml(item){
  const t=T[lang],m=milestone(item.id);
  const notes=[];
  if(item.sent)notes.push(`${t.sent}: ${fmtPoint(item.sent)}`);
  else{
    if(item.extension)notes.push(`${t.weekend} ${fmtPoint(item.extension)}.`);
    if(item.basis==='classifiedNoCap')notes.push(t.capUnknown);
    if(item.assumed)notes.push(t.assumed);
  }
  const when=item.due
    ?`<div class="label">${t.due}</div><div class="date">${fmtDate(item.due)}</div><div class="day">${fmtWeekday(item.due)}</div>`
    :`<div class="date words">${t.prompt}</div>`;
  return `<li class="milestone ${item.sent?'sent':''}" id="due-${item.id}"><div>${when}</div>
    <div><span class="badge">${m.regime}</span><h3>${m.title[lang]}</h3><p>${m.authority[lang]}</p><p>${m.article}</p></div>
    <div class="why">${item.due?`<p class="basis">${t.basis[item.basis]}</p>`:''}${notes.map(n=>`<p>${n}</p>`).join('')}</div></li>`;
}
// The earliest report still to send, plus any others due at that same moment.
function leadItems(items){
  const dated=items.filter(i=>i.due&&!i.sent),key=i=>`${i.due.date}|${i.due.at?+i.due.at:''}`;
  return dated.filter(i=>key(i)===key(dated[0]));
}
function headlineHtml(items,lead,date){
  const t=T[lang];
  if(!lead.length)return `<p class="empty">${date?t.none:t.noDate}</p>`;
  const due=lead[0].due;
  return `<p class="label">${items.some(i=>i.sent)?t.nextDue:t.firstDue}</p><p class="date">${fmtDate(due)}</p><p class="day">${fmtWeekday(due)}</p>
    <ul>${lead.map(i=>{const m=milestone(i.id);return `<li><b>${m.regime}: ${m.title[lang]}</b>${t.basis[i.basis]}</li>`}).join('')}</ul>`;
}
const DAY=86400000,utc=date=>Date.parse(`${date}T00:00:00Z`),iso=ms=>new Date(ms).toISOString().slice(0,10);
const monday=ms=>ms-(new Date(ms).getUTCDay()+6)%7*DAY;
// A calendar page from the discovery week to the last deadline's week.
function calendarHtml(items,lead,discovered){
  const t=T[lang],byDate={};
  items.filter(i=>i.due).forEach(i=>(byDate[i.due.date]??=[]).push(i));
  const marked=[discovered,...Object.keys(byDate)].sort(),first=marked[0],last=marked.at(-1);
  const month=date=>{const x=fmtDay(date,{month:'long',year:'numeric'});return x[0].toUpperCase()+x.slice(1)},from=month(first),to=month(last);
  const weeks=[];
  for(let w=monday(utc(first));w<=utc(last);w+=7*DAY)weeks.push(w);
  // A long span keeps only the weeks that have something in them.
  const busy=new Set(marked.map(d=>monday(utc(d)))),kept=weeks.length>7?weeks.filter(w=>busy.has(w)):weeks;
  const cell=date=>{
    const due=byDate[date],tags=[];
    if(date.endsWith('-01')||(kept.length<weeks.length&&(due||date===discovered)))tags.push(fmtDay(date,{month:'short'}));
    if(date===discovered)tags.push(t.dayZero);
    if(due)tags.push(...new Set(due.map(i=>milestone(i.id).regime)));
    const body=`<span class="num">${+date.slice(8)}</span>${tags.map(x=>`<small>${x}</small>`).join('')}`;
    if(!due)return `<td class="${date===discovered?'start':''}"><div>${body}</div></td>`;
    const isLead=lead.length&&lead[0].due.date===date;
    const label=`${fmtDate({date})}: ${due.map(i=>`${milestone(i.id).regime}, ${milestone(i.id).title[lang]}`).join('; ')}`;
    return `<td class="due ${isLead?'lead':''}"><a href="#due-${due[0].id}" aria-label="${label}">${body}</a></td>`;
  };
  const days=n=>Array.from({length:7},(_,i)=>iso(n+i*DAY));
  const rows=kept.map((w,i)=>`${i&&w-kept[i-1]>7*DAY?'<tr class="gap"><td colspan="7">⋯</td></tr>':''}<tr>${days(w).map(cell).join('')}</tr>`);
  const head=days(kept[0]).map(d=>`<th scope="col">${fmtDay(d,{weekday:'short'})}</th>`).join('');
  return `<table><caption>${from===to?from:`${from} – ${to}`}</caption><thead><tr>${head}</tr></thead><tbody>${rows.join('')}</tbody></table>`;
}
function render(){
  updateUrl();
  const t=T[lang],sector=RULES.sectors.find(x=>x.id===$('#sector').value);
  const shown=sector.regimes.filter(r=>active.has(r)),date=$('#discovered').value,time=$('#discoveredTime').value;
  const focused=document.activeElement?.dataset?.regime;
  $('#chips').innerHTML=sector.regimes.map(r=>`<button type="button" class="chip" aria-pressed="${active.has(r)}" data-regime="${r}">${r}</button>`).join('');
  $('#chips').querySelectorAll('button').forEach(b=>{
    b.onclick=()=>{const id=b.dataset.regime;active.has(id)?active.delete(id):active.add(id);render()};
    if(b.dataset.regime===focused)b.focus();
  });
  document.querySelectorAll('[data-for]').forEach(el=>{el.hidden=!shown.includes(el.dataset.for)});
  document.querySelectorAll('[data-sector]').forEach(el=>{el.hidden=!(el.dataset.sector===sector.id&&shown.includes('NIS2'))});
  const outside=RULES.regimes.filter(r=>!sector.regimes.includes(r.id)).map(r=>r.id).join(', ');
  $('#scope').textContent=outside?`${t.notApplicable} ${outside}`:'';
  const input={date,time,regimes:shown,aiType:$('#aiType').value,trustService:sector.id==='digital'&&$('#trustService').checked,noWeekendRule:$('#noWeekendRule').checked};
  const showProgress=$('#progressToggle').checked;
  $('#progressFields').hidden=!showProgress;
  optional.forEach(id=>{
    const value=$('#'+id).value,box=$('#'+id).parentElement;
    input[id]=showProgress?value:'';
    // Some browsers show today's date in an empty field, so cover it with "Not yet".
    box.classList.toggle('unset',!value);
    box.querySelector('span').textContent=t.notYet;
  });
  const {items,warnings}=Deadlines.compute(input);
  $('#warnings').hidden=!warnings.length;
  $('#warnings').textContent=warnings.length?`${t.ignored} ${warnings.map(id=>t[id]).join(', ')}.`:'';
  const lawNotes={GDPR:t.conditional,DORA:t.doraNote,'AI Act':t.aiNote};
  $('#lawNotes').innerHTML=shown.filter(r=>lawNotes[r]).map(r=>`<div><h3>${r}</h3>${lawNotes[r]}</div>`).join('');
  $('#generated').textContent=date?`${t.generated}: ${fmtPoint({date,at:time?Deadlines.madridInstant(`${date}T${time}`):null})} (${t.zone})`:'';
  const lead=leadItems(items);
  $('#headline').innerHTML=headlineHtml(items,lead,date);
  $('#calendar').hidden=!lead.length;
  $('#calendar').innerHTML=lead.length?calendarHtml(items,lead,date):'';
  $('#timeline').innerHTML=items.length?items.map(milestoneHtml).join(''):`<li class="none">${date?t.none:t.noDate}</li>`;
}
['discovered','discoveredTime','sector','aiType','trustService','noWeekendRule','progressToggle',...optional].forEach(id=>$('#'+id).addEventListener('input',render));$('#themeBtn').onclick=()=>setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',true);$('#printBtn').onclick=()=>window.print();$('#langBtn').onclick=()=>{lang=lang==='en'?'es':'en';init()};init();
})();
