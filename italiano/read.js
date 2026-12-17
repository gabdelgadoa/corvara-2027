'use strict';
// ---------- Leer: cuentos cortos con preguntas y corrección de Claude ----------
// Usa variables globales de index.html (S, save, say, slow, esc, header, app, go, route, today, $).

const CLAUDE_MODEL='claude-haiku-5-5'; // el más barato
let _Anthropic=null,_client=null,_clientKey='';
async function claudeClient(){
  if(!S.set.key)throw {msg:'Falta la clave de Claude. Agrégala en ⚙️ Ajustes.'};
  if(!_Anthropic)_Anthropic=(await import('./vendor/anthropic.js')).default;
  if(!_client||_clientKey!==S.set.key){
    // La clave vive solo en este teléfono; la app habla directo con Anthropic.
    _client=new _Anthropic({apiKey:S.set.key,dangerouslyAllowBrowser:true});_clientKey=S.set.key;
  }
  return _client;
}
function claudeErr(e){
  if(e&&e.msg)return e.msg;
  const A=_Anthropic;
  if(A){
    if(e instanceof A.AuthenticationError)return 'La clave de Claude no es válida. Revísala en ⚙️ Ajustes.';
    if(e instanceof A.PermissionDeniedError)return 'Tu cuenta de Claude no tiene permiso para esto. Revisa la consola de Claude.';
    if(e instanceof A.RateLimitError)return 'Demasiadas solicitudes seguidas. Espera un minuto y vuelve a intentar.';
    if(e instanceof A.APIConnectionError)return 'Sin conexión a internet. Intenta de nuevo cuando tengas señal.';
    if(e instanceof A.BadRequestError&&/credit|balance|billing/i.test(e.message||''))return 'Tu cuenta de Claude no tiene saldo. Agrega crédito en la consola de Claude.';
    if(e instanceof A.APIError)return 'Claude respondió con un error ('+(e.status||'?')+'). Intenta de nuevo.';
  }
  return 'No pude conectar con Claude.';
}

const FEEDBACK_SCHEMA={type:'object',additionalProperties:false,
  required:['comprension','ideas_cubiertas','ideas_faltantes','errores','version_corregida','comentario'],
  properties:{
    comprension:{type:'integer',description:'0 a 100'},
    ideas_cubiertas:{type:'array',items:{type:'string'}},
    ideas_faltantes:{type:'array',items:{type:'string'}},
    errores:{type:'array',items:{type:'object',additionalProperties:false,required:['original','correccion','explicacion'],
      properties:{original:{type:'string'},correccion:{type:'string'},explicacion:{type:'string'}}}},
    version_corregida:{type:'string'},
    comentario:{type:'string'}}};

const TEACHER=`You are a warm, precise Italian teacher. Your student is a Spanish-speaking adult (around A2 level) learning everyday Italian for travel. The student read a short Italian story and then retold it in their own words, usually in Italian, sometimes in Spanish. The retelling is often dictated by voice, so ignore missing capital letters, punctuation and accents caused by dictation.

Fill in the fields:
- comprension: 0-100, how well the retelling captures the story's main events. Judge understanding, not language quality.
- ideas_cubiertas and ideas_faltantes: the story's main events, each as a short phrase in Spanish, split into those the student mentioned and those they left out (at most 4 each).
- errores: real Italian mistakes in grammar, vocabulary or spelling, most important first, at most 5. "original" quotes the student's words, "correccion" gives the correct Italian, "explicacion" is one short sentence in Spanish. Use an empty list if the retelling is in Spanish or has no real mistakes.
- version_corregida: the student's retelling rewritten as natural, correct Italian at their level, keeping their ideas. If they wrote in Spanish, translate it into simple Italian.
- comentario: one or two specific, encouraging sentences in Spanish, addressing the student as "tú".
Write all Spanish in Latin American Spanish.`;

async function claudeFeedback(story,retelling){
  const client=await claudeClient();
  const text=story.s.map(x=>x[0]).join(' ');
  const res=await client.messages.create({
    model:CLAUDE_MODEL,max_tokens:4000,
    output_config:{effort:'low',format:{type:'json_schema',schema:FEEDBACK_SCHEMA}},
    system:TEACHER,
    messages:[{role:'user',content:`<story title="${story.it}">\n${text}\n</story>\n\n<retelling>\n${retelling}\n</retelling>`}],
  });
  if(res.stop_reason==='refusal')throw {msg:'Claude no pudo revisar este texto. Intenta reescribirlo.'};
  if(res.stop_reason==='max_tokens')throw {msg:'La respuesta de Claude quedó incompleta. Intenta con un texto más corto.'};
  const block=res.content.find(b=>b.type==='text');
  try{return JSON.parse(block.text)}catch(e){throw {msg:'No entendí la respuesta de Claude. Intenta de nuevo.'}}
}
async function claudeTest(){
  const client=await claudeClient();
  const r=await client.messages.create({model:CLAUDE_MODEL,max_tokens:500,output_config:{effort:'low'},
    messages:[{role:'user',content:'Rispondi solo con: Ciao! Tutto pronto.'}]});
  const b=r.content.find(x=>x.type==='text');return b?b.text:'';
}

// ----- Pantallas -----
function storyState(id){S.st=S.st||{};return S.st[id]||{}}
function setStory(id,patch){S.st=S.st||{};S.st[id]=Object.assign({},S.st[id],patch,{last:today()});save()}

function renderStories(){
  const done=STORIES.filter(s=>storyState(s.id).told).length;
  app.innerHTML=header('📚 Cuentos',`Lee, entiende y cuéntalo · ${done} de ${STORIES.length} terminados`,true)+`<main>
  <p class="small" style="margin-top:14px">Lee el cuento (toca una frase para ver su traducción), contesta 3 preguntas y luego cuéntalo con tus palabras. ${S.set.key?'Claude te corrige.':'Con una clave de Claude (en ⚙️ Ajustes) te corrige lo que escribas.'}</p>
  ${STORIES.map(s=>{const st=storyState(s.id);return `<button class="card story-row" data-act="story" data-id="${s.id}">
    <span class="e">${s.icon}</span><span class="t"><b>${esc(s.it)}</b><span>${esc(s.es)}</span></span>
    <span class="badge ${st.told?'ok':''}">${st.told?(st.comp!=null?st.comp+'%':'✓'):st.quiz!=null?'📖':''}</span></button>`}).join('')}
  </main>`;
}

function renderStory(){
  const s=STORIES.find(x=>x.id===route.id);if(!s)return go({v:'stories'});
  route.step=route.step||'read';
  app.innerHTML=header(`${s.icon} ${esc(s.it)}`,esc(s.es),true)+`<main>
  <div class="tabs">${[['read','1 · Leer'],['quiz','2 · Preguntas'],['tell','3 · Cuéntalo']].map(([k,l])=>`<button class="${route.step===k?'on':''}" data-step="${k}">${l}</button>`).join('')}</div>
  <div id="stage"></div></main>`;
  app.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>{route.step=b.dataset.step;renderStory()});
  ({read:storyRead,quiz:storyQuiz,tell:storyTell})[route.step]($('#stage'),s);
}

function storyText(s,open){
  return `<div class="story">${s.s.map((x,i)=>`<p class="sent" data-k="${i}"><span class="si">${esc(x[0])}</span><span class="se"${open?'':' hidden'}>${esc(x[1])}</span></p>`).join('')}</div>`;
}
function wireSentences(root,s){
  root.querySelectorAll('.sent').forEach(p=>p.onclick=()=>{const e=p.querySelector('.se');e.hidden=!e.hidden});
}

function storyRead(stage,s){
  stage.innerHTML=`<div class="card">
   <div class="ctrls" style="margin-top:0"><button class="pill pri" data-a="play">🔊 Escuchar</button><button class="pill" data-a="slow">🐢 Lento</button><button class="pill" data-a="all">🇪🇸 Traducir todo</button></div>
   <p class="small" style="text-align:center">Toca una frase para ver qué significa.</p>
   ${storyText(s,false)}
   <div class="ctrls"><button class="pill terra" data-a="next">Ya lo leí › Preguntas</button></div></div>`;
  wireSentences(stage,s);
  const full=s.s.map(x=>x[0]).join(' ');let open=false;
  wire(stage,{play:()=>say(full),slow:()=>slow(full),
    all:()=>{open=!open;stage.querySelectorAll('.se').forEach(e=>e.hidden=!open)},
    next:()=>{route.step='quiz';renderStory()}});
}

function storyQuiz(stage,s){
  const ans=new Array(s.q.length).fill(null);
  stage.innerHTML=`<div class="card">${s.q.map(([q,opts],i)=>`<div class="qz"><b>${i+1}. ${esc(q)}</b>
    <div class="opts">${opts.map((o,j)=>`<button class="opt" data-q="${i}" data-o="${j}">${esc(o)}</button>`).join('')}</div></div>`).join('')}
    <div id="qres"></div></div>`;
  stage.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{
    const i=+b.dataset.q,j=+b.dataset.o;if(ans[i]!==null)return;ans[i]=j;
    const ok=j===s.q[i][2];b.classList.add(ok?'right':'wrong');
    stage.querySelector(`[data-q="${i}"][data-o="${s.q[i][2]}"]`).classList.add('right');
    if(ans.every(a=>a!==null)){
      const n=ans.filter((a,k)=>a===s.q[k][2]).length;setStory(s.id,{quiz:n});
      S.days[today()]=(S.days[today()]||0)+1;save();
      $('#qres').innerHTML=`<div class="score ${n===s.q.length?'g':n>=2?'m':'b'}">${n} de ${s.q.length} correctas ${n===s.q.length?'🎉':''}</div>
        <div class="ctrls"><button class="pill terra" id="totell">Ahora cuéntalo tú ›</button></div>`;
      $('#totell').onclick=()=>{route.step='tell';renderStory()};
    }
  });
}

function storyTell(stage,s){
  const st=storyState(s.id);
  stage.innerHTML=`<div class="card">
    <p style="margin-top:0">Cuenta el cuento con tus palabras <b>en italiano</b>, en 2 a 4 frases. Puedes dictarlo con el 🎙️ del teclado (cambia al teclado italiano con 🌐).</p>
    <details><summary class="small">Ver el cuento otra vez</summary>${storyText(s,false)}</details>
    <textarea id="tell" class="dict" rows="5" lang="it" autocapitalize="sentences" autocorrect="off" spellcheck="false" placeholder="Marco arriva a Roma e…">${esc(st.text||'')}</textarea>
    <div class="ctrls">${S.set.key?'<button class="pill terra" data-a="fix">✨ Corregir con Claude</button>':''}<button class="pill" data-a="model">📝 Ver resumen modelo</button></div>
    ${S.set.key?'':'<p class="small" style="text-align:center">Para que Claude te corrija, agrega tu clave en ⚙️ Ajustes.</p>'}
    <div id="fb"></div></div>`;
  const ta=$('#tell'),fb=$('#fb');
  ta.oninput=()=>setStory(s.id,{text:ta.value});
  const modelHtml=`<div class="fbk"><h3>Resumen modelo</h3><p class="it" style="font-size:20px">${esc(s.r)}</p><div class="ctrls"><button class="pill" data-a="hear">🔊 Escuchar</button></div></div>`;
  wire(stage,{
    model:()=>{fb.innerHTML=modelHtml;wire(fb,{hear:()=>say(s.r)});if(ta.value.trim())setStory(s.id,{told:true})},
    fix:async()=>{
      const txt=ta.value.trim();if(txt.split(/\s+/).length<4){fb.innerHTML='<div class="score m">Escribe o dicta al menos una frase completa.</div>';return}
      ta.blur();fb.innerHTML='<div class="heard">✨ Claude está leyendo lo que escribiste…</div>';
      try{
        const r=await claudeFeedback(s,txt);
        const comp=Math.max(0,Math.min(100,Math.round(+r.comprension||0)));
        setStory(s.id,{told:true,comp,text:txt});S.days[today()]=(S.days[today()]||0)+1;save();
        const c=comp>=80?'g':comp>=50?'m':'b';
        fb.innerHTML=`<div class="score ${c}">Comprensión: ${comp}%</div>
          ${r.comentario?`<p>${esc(r.comentario)}</p>`:''}
          ${r.ideas_cubiertas.length?`<h3>Lo que contaste</h3><ul class="ideas">${r.ideas_cubiertas.map(x=>`<li>✅ ${esc(x)}</li>`).join('')}</ul>`:''}
          ${r.ideas_faltantes.length?`<h3>Lo que faltó</h3><ul class="ideas">${r.ideas_faltantes.map(x=>`<li>➕ ${esc(x)}</li>`).join('')}</ul>`:''}
          ${r.errores.length?`<h3>Correcciones</h3><ul class="ideas">${r.errores.map(x=>`<li><span class="w-no">${esc(x.original)}</span> → <b class="w-ok">${esc(x.correccion)}</b><br><span class="small">${esc(x.explicacion)}</span></li>`).join('')}</ul>`:'<p class="small">Sin errores de italiano que corregir. 👏</p>'}
          <div class="fbk"><h3>Tu texto, corregido</h3><p class="it" style="font-size:20px">${esc(r.version_corregida)}</p><div class="ctrls"><button class="pill" data-a="hear2">🔊 Escuchar</button></div></div>
          <details><summary class="small">Ver resumen modelo</summary><p class="it" style="font-size:18px">${esc(s.r)}</p></details>`;
        wire(fb,{hear2:()=>say(r.version_corregida)});
      }catch(e){fb.innerHTML=`<div class="score b">${esc(claudeErr(e))}</div>`}
    }});
  wireSentences(stage,s);
}

// Tarjeta de ajustes para la clave de Claude
function claudeSettingsCard(){
  return `<div class="card"><h3>✨ Claude (corrige tus cuentos)</h3>
   <p class="small">Claude revisa lo que cuentas de cada cuento. Usa su modelo más barato: cada corrección cuesta una fracción de centavo de dólar.</p>
   <div class="sw" style="border:0"><input type="password" id="ckey" autocomplete="off" placeholder="${S.set.key?'Clave guardada ✓':'Pega aquí tu clave (sk-ant-…)'}" style="flex:1;font:inherit;padding:10px;border-radius:10px;border:1px solid var(--line);background:var(--card);color:var(--ink)"></div>
   <div class="ctrls" style="margin-top:6px"><button class="pill pri" id="ksave">Guardar</button><button class="pill" id="ktest" ${S.set.key?'':'disabled'}>Probar</button>${S.set.key?'<button class="pill" id="kdel">Quitar</button>':''}</div>
   <div id="kres" class="hint" style="margin-top:8px"></div>
   <details><summary class="small">Cómo obtener la clave</summary><p class="small">1. Entra a <b>platform.claude.com</b> (la consola de Claude para desarrolladores; es una cuenta distinta de claude.ai).<br>2. En <b>Billing</b>, agrega $5 de crédito y pon un límite de gasto mensual bajo (por ejemplo $5).<br>3. En <b>API Keys</b>, crea una clave y cópiala.<br>4. Pégala arriba y toca Guardar.<br>La clave se guarda solo en este teléfono.</p></details></div>`;
}
function wireClaudeSettings(){
  $('#ksave').onclick=()=>{const v=$('#ckey').value.trim();if(!v){$('#kres').textContent='Pega la clave primero.';return}
    S.set.key=v;save();renderSettings();$('#kres').textContent='✅ Clave guardada. Toca Probar.'};
  const kt=$('#ktest');if(kt)kt.onclick=async()=>{$('#kres').textContent='Probando…';
    try{const t=await claudeTest();$('#kres').textContent='✅ Claude responde: '+t}catch(e){$('#kres').textContent='❌ '+claudeErr(e)}};
  const kd=$('#kdel');if(kd)kd.onclick=()=>{if(confirm('¿Quitar la clave de este teléfono?')){delete S.set.key;save();renderSettings()}};
}
