(function(){
  const root=document.getElementById('main');
  if(!root||!window.CrateHost)return;
  const H=window.CrateHost;
  const es=H.lang==='es';
  const t=es?{
    request:'Nueva petición',pending:'Cajas pendientes',add:'Añadir cajas',history:'Historial',catalogue:'Catálogo',reorder:'Reponer',
    physical:'Físico',reserved:'Reservado',available:'Disponible',confirm:'Confirmar salida',client:'Cliente',dog:'Perro',job:'Tipo',
    flight:'Vuelo',road:'Carretera',other:'Otro',awb:'AWB',ready:'Listo para',notes:'Notas',ref:'Referencia',save:'Guardar',
    inn:'Entrada',count:'Recuento',overdue:'Atrasado',today:'Hoy',upcoming:'Próximo',building:'Montando',readyBtn:'Marcar listo',
    dispatch:'Enviado',cancel:'Cancelar',photo:'Foto',scan:'Escanear',empty:'Aún no hay cajas. Un responsable puede importar los datos.',
    incoming:'Entrantes',suggest:'Sugerido',receive:'Recibir',low:'Bajo',stock:'Existencias'
  }:{
    request:'New Request',pending:'Pending Crates',add:'Add Crates',history:'History',catalogue:'Catalogue',reorder:'Reorder',
    physical:'Physical',reserved:'Reserved',available:'Available',confirm:'Confirm OUT',client:'Client',dog:'Dog',job:'Job type',
    flight:'Flight',road:'Road Transport',other:'Other',awb:'AWB',ready:'Ready by',notes:'Notes',ref:'Shipment reference',save:'Save',
    inn:'IN',count:'Stocktake',overdue:'Overdue',today:'Today',upcoming:'Upcoming',building:'Building',readyBtn:'Mark ready',
    dispatch:'Dispatched',cancel:'Cancel',photo:'Photo',scan:'Scan',empty:'No crates yet. A manager can import crate data.',
    incoming:'Incoming',suggest:'Suggested',receive:'Receive',low:'Low',stock:'Stock'
  };
  let tab='request', crates=[], jobs=[], moves=[], reorder={rows:[],incoming:[]}, qty={}, err='', manager=false;
  const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  async function api(path,opt){
    const res=await fetch(path,Object.assign({credentials:'same-origin',cache:'no-store'},opt||{}));
    const type=res.headers.get('content-type')||'';
    const data=type.includes('json')?await res.json():null;
    if(!res.ok)throw new Error((data&&data.error)||'Could not save');
    return data;
  }
  function nav(){
    return `<div class="cratesub"><button type="button" data-ctab="request" class="${tab==='request'?'on':''}">${t.request}</button><button type="button" data-ctab="pending" class="${tab==='pending'?'on':''}">${t.pending}</button></div>
      <div class="cratesub second"><button type="button" data-ctab="add">${t.add}</button><button type="button" data-ctab="history">${t.history}</button><button type="button" data-ctab="catalogue">${t.catalogue}</button><button type="button" data-ctab="reorder">${t.reorder}</button></div>`;
  }
  function card(c){
    const n=qty[c.id]||0;
    const bad=n>c.available;
    return `<article class="card cratecard ${c.status==='OUT OF STOCK'?'out':''}"><h2>${esc(c.name)} <small>${esc(c.modelCode||c.code)}</small></h2>
      <p>${esc(c.dimensions)}${c.weightKg?` · ${esc(c.weightKg)} kg`:''}</p>
      <p>${t.physical} ${c.atFinca} · ${t.reserved} ${c.reserved} · ${t.available} ${c.available}</p>
      ${c.status!=='OK'?`<p class="err">${esc(c.status)}</p>`:''}
      ${tab==='request'?`<div class="qtyrow"><button type="button" data-q="${c.id}" data-d="-1">−</button><b>${n}</b><button type="button" data-q="${c.id}" data-d="1">+</button></div>${bad?`<p class="err">Unable to add — ${c.available<=0?'there is no stock.':'only '+c.available+' in stock.'}</p>`:''}`:''}
      ${tab==='add'?`<div class="qtyrow"><button type="button" data-q="${c.id}" data-d="-1">−</button><b>${n}</b><button type="button" data-q="${c.id}" data-d="1">+</button></div>`:''}
      <button type="button" class="btn sm" data-qr="${c.id}">QR</button></article>`;
  }
  function group(job){
    const day=job.readyBy||'';
    const today=new Date().toLocaleDateString('en-CA',{timeZone:'Europe/Madrid'});
    if(day&&day<today)return 'overdue';
    if(day===today)return 'today';
    return 'upcoming';
  }
  function render(){
    let body='';
    if(!crates.length)body=`<p class="sub">${t.empty}</p>`;
    else if(tab==='request'||tab==='add'||tab==='catalogue')body=`<div class="crategrid">${crates.filter(c=>tab==='catalogue'||!c.isOld).map(card).join('')}</div>`;
    if(tab==='request')body+=`<div class="card"><h2>${t.confirm}</h2><div class="field"><label>${t.client}</label><input id="c-client"></div><div class="field"><label>${t.dog}</label><input id="c-dog"></div><div class="field"><label>${t.job}</label><select id="c-job"><option>Flight</option><option>Road Transport</option><option>Other</option></select></div><div class="field"><label>${t.awb}</label><input id="c-awb"></div><div class="field"><label>${t.ready}</label><input id="c-ready" type="date"></div><div class="field"><label>${t.ref}</label><input id="c-ref"></div><div class="field"><label>${t.notes}</label><input id="c-notes"></div><button type="button" class="btn blue" data-save="OUT">${t.confirm}</button></div>`;
    if(tab==='add')body+=`<button type="button" class="btn blue" data-save="IN">${t.inn}</button>${manager?`<button type="button" class="btn" data-save="COUNT">${t.count}</button>`:''}`;
    if(tab==='pending'){
      const open=jobs.filter(j=>j.status!=='dispatched'&&j.status!=='cancelled');
      body=['overdue','today','upcoming'].map(g=>`<h2>${t[g]}</h2>`+(open.filter(j=>group(j)===g).map(j=>`<article class="card buildcard" data-job="${j.id}"><b>${esc(j.items.map(i=>i.crateName+' × '+i.qty).join(' · '))}</b><p>${esc(j.clientName)} · ${esc(j.dogName)} · ${esc(j.status)}</p><p>${esc(j.readyBy||'')} ${esc(j.shipmentRef||'')}</p><div class="row">${j.status==='requested'?`<button type="button" class="btn sm" data-stage="${j.id}" data-to="building">${t.building}</button>`:''}${j.status==='requested'||j.status==='building'?`<label class="btn sm">${t.readyBtn}<input type="file" accept="image/jpeg,image/png,image/webp" hidden data-photo="${j.id}"></label>`:''}${j.status==='ready'?`<button type="button" class="btn sm" data-stage="${j.id}" data-to="dispatched">${t.dispatch}</button>`:''}<button type="button" class="btn sm" data-cancel="${j.id}">${t.cancel}</button></div></article>`).join('')||'<p class="sub">—</p>')).join('');
    }
    if(tab==='history')body=`<p><a class="btn sm" href="/api/crate/export?format=xlsx">xlsx</a> <a class="btn sm" href="/api/crate/export?format=csv">csv</a></p>`+moves.map(m=>`<div class="item"><span class="tx"><b>${esc(m.moved_on)} ${esc(m.action)} ${esc(m.crate_name)} × ${m.qty}</b><span>${esc(m.who)} ${esc(m.client_name||'')}</span></span></div>`).join('');
    if(tab==='reorder')body=reorder.rows.map(r=>`<div class="card"><b>${esc(r.name)}</b><p>${t.available} ${r.available} · ${t.incoming} ${r.incoming} · ${t.suggest} ${r.suggested}</p><p class="sub">${esc(r.working)}</p></div>`).join('')+reorder.incoming.filter(d=>!d.receivedAt).map(d=>`<div class="item"><span class="tx"><b>${esc(d.crateName)} × ${d.qty}</b><span>${esc(d.expectedOn||'')}</span></span>${manager?`<button type="button" class="btn sm" data-recv="${d.id}">${t.receive}</button>`:''}</div>`).join('')+(manager?`<div class="card"><select id="in-crate">${crates.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select><input id="in-qty" type="number" min="1" value="1"><button type="button" class="btn sm" data-incoming="1">${t.incoming}</button></div>`:'');
    if(tab==='catalogue'&&manager)body+=`<div class="card"><input id="cat-name" placeholder="Name"><input id="cat-code" placeholder="Model code"><input id="cat-dim" placeholder="Dimensions"><input id="cat-kg" placeholder="kg"><button type="button" class="btn sm" data-cat="1">${t.save}</button></div>`;
    root.innerHTML=`<h1>Crate</h1>${nav()}${err?`<p class="err">${esc(err)}</p>`:''}<p><button type="button" class="btn sm" data-scan="1">${t.scan}</button></p>${body}`;
  }
  async function load(){
    try{
      const stock=await api('/api/crate/stock');
      crates=stock.crates||[];
      manager=stock.role==='admin'||stock.role==='manager'||stock.viewer==='Stuart'||stock.viewer==='Lucy'||stock.viewer==='James Parsons';
      const built=await api('/api/crate/builds');
      jobs=[...(built.pending||[]),...(built.built||[])];
      const hist=await api('/api/crate/movements');
      moves=hist.movements||[];
      reorder=await api('/api/crate/reorder');
      err='';
    }catch(e){err=e.message}
    render();
  }
  root.addEventListener('click',async e=>{
    const b=e.target.closest('button,label'); if(!b)return;
    try{
      if(b.dataset.ctab){tab=b.dataset.ctab;qty={};render();return}
      if(b.dataset.q){const id=+b.dataset.q;qty[id]=Math.max(0,(qty[id]||0)+(+b.dataset.d));render();return}
      if(b.dataset.save){
        const action=b.dataset.save;
        const items=crates.filter(c=>(qty[c.id]||0)>0||action==='COUNT').map(c=>({crateId:c.id,qty:action==='COUNT'?c.atFinca:(qty[c.id]||0)})).filter(i=>action==='COUNT'||i.qty>0);
        const body={action,items,clientName:document.getElementById('c-client')?.value||'',dogName:document.getElementById('c-dog')?.value||'',jobType:document.getElementById('c-job')?.value||'',awbNumber:document.getElementById('c-awb')?.value||'',readyBy:document.getElementById('c-ready')?.value||'',shipmentRef:document.getElementById('c-ref')?.value||'',awbNote:document.getElementById('c-notes')?.value||''};
        await api('/api/crate/movements',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(body)});
        qty={};await load();return;
      }
      if(b.dataset.stage){await api('/api/crate/builds/'+b.dataset.stage+'/status',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({status:b.dataset.to})});await load();return}
      if(b.dataset.cancel){await api('/api/crate/builds/'+b.dataset.cancel+'/cancel',{method:'POST'});await load();return}
      if(b.dataset.recv){await api('/api/crate/reorder',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({receiveId:+b.dataset.recv})});await load();return}
      if(b.dataset.incoming){await api('/api/crate/reorder',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({crateId:+document.getElementById('in-crate').value,qty:+document.getElementById('in-qty').value})});await load();return}
      if(b.dataset.cat){await api('/api/crate/catalogue',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({name:document.getElementById('cat-name').value,modelCode:document.getElementById('cat-code').value,code:document.getElementById('cat-code').value,dimensions:document.getElementById('cat-dim').value,weightKg:document.getElementById('cat-kg').value})});await load();return}
      if(b.dataset.qr){window.open('/api/crate/qr/'+b.dataset.qr,'_blank');return}
      if(b.dataset.scan){
        if(!('BarcodeDetector' in window)){err=es?'El escáner no está disponible en este navegador.':'Scanning is not available in this browser.';render();return}
        const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});
        const video=document.createElement('video');video.srcObject=stream;await video.play();
        const detector=new BarcodeDetector({formats:['qr_code']});
        const tick=async()=>{const codes=await detector.detect(video);if(codes[0]){stream.getTracks().forEach(tr=>tr.stop());const key=new URL(codes[0].rawValue,location.origin).searchParams.get('crate')||codes[0].rawValue;const hit=crates.find(c=>c.modelCode===key||String(c.id)===key);if(hit){tab='request';qty[hit.id]=1}await load();return}requestAnimationFrame(tick)};
        tick();
      }
    }catch(ex){err=ex.message;render()}
  });
  root.addEventListener('change',async e=>{
    const input=e.target;
    if(!input.dataset||!input.dataset.photo||!input.files||!input.files[0])return;
    const form=new FormData();form.append('photo',input.files[0]);
    try{await api('/api/crate/builds/'+input.dataset.photo+'/complete',{method:'POST',body:form});await load()}catch(ex){err=ex.message;render()}
  });
  let sx=0;
  root.addEventListener('pointerdown',e=>{sx=e.clientX});
  root.addEventListener('pointerup',async e=>{
    const card=e.target.closest('.buildcard'); if(!card)return;
    const dx=e.clientX-sx; if(Math.abs(dx)<60)return;
    const id=card.dataset.job; const job=jobs.find(j=>String(j.id)===String(id)); if(!job)return;
    try{
      if(dx>0&&job.status==='requested')await api('/api/crate/builds/'+id+'/status',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({status:'building'})});
      if(dx<0&&job.status==='ready')await api('/api/crate/builds/'+id+'/status',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({status:'dispatched'})});
      await load();
    }catch(ex){err=ex.message;render()}
  });
  load();
})();
