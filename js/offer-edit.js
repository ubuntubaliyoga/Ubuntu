// js/offer-edit.js — "Editable offer" mode for the Offer tab.
// The Original offer is rendered live from the Edit form (buildOfferHTML).
// The Editable offer splits that same offer into points; each point has an
// ✎ Edit button that makes it editable in place. Edited points are stored per
// deal (formState 'offer-edits') and override the generated point; points
// that were never edited keep following the form.

let offerMode='original';  // 'original' | 'editable'
let offerEdits={};         // key -> edited HTML
let offerEditing=null;     // key of the point open for editing
// Encode a point key for use inside onclick='...' — encodeURIComponent leaves ' unescaped,
// which broke the Edit button on "What's Included".
const offerKeyEnc=k=>encodeURIComponent(k).replace(/['()*!]/g,c=>'%'+c.charCodeAt(0).toString(16).toUpperCase());

function offerBlocks(){
  const tmp=document.createElement('template'); // inert: nothing loads or runs while parsing
  tmp.innerHTML=buildOfferHTML();
  const root=tmp.content.firstElementChild;
  if(!root)return {rootClass:'contract-doc',blocks:[]};
  const seen={};let pricingSeen=false;
  const blocks=[...root.children].map(el=>{
    const hd=el.querySelector(':scope > .c-sec-hd');
    let key,label;
    if(el.classList.contains('c-hd')){key='header';label='Header';}
    else if(el.classList.contains('c-parties')){key='parties';label='Prepared for / by';}
    else if(el.classList.contains('c-sec-pricing')){key='pricing';label='Package & Pricing';pricingSeen=true;}
    else if((el.getAttribute('style')||'').includes('border-top')){key='closing';label='Closing';}
    else if(hd){key='sec:'+hd.textContent.trim();label=hd.textContent.trim();}
    else if(!pricingSeen){key='intro';label='Introduction';}
    else {key='notes';label='Notes & terms';}
    seen[key]=(seen[key]||0)+1;
    if(seen[key]>1)key+='#'+seen[key];
    return {key,label,html:el.outerHTML};
  });
  return {rootClass:root.className,blocks};
}

function offerSanitize(html){
  const tpl=document.createElement('template');tpl.innerHTML=html; // inert parse
  const t=tpl.content;
  t.querySelectorAll('script,iframe,object,embed,link,meta,style,form').forEach(n=>n.remove());
  t.querySelectorAll('*').forEach(n=>[...n.attributes].forEach(a=>{
    if(/^on/i.test(a.name)||/^\s*javascript:/i.test(a.value))n.removeAttribute(a.name);
    if(a.name==='contenteditable')n.removeAttribute(a.name);
  }));
  const out=document.createElement('div');out.appendChild(t);
  return out.innerHTML;
}

function offerFillName(html){
  const n=($('f-name')?.value||'').trim();
  return n?html.replace(/\[Name\]/g,n.replace(/&/g,'&amp;').replace(/</g,'&lt;')):html;
}
function buildEditableOfferHTML(){
  const {rootClass,blocks}=offerBlocks();
  return `<div class="${rootClass}">${blocks.map(b=>b.key==='pricing'?offerPriceListHTML():offerFillName(offerEdits[b.key]??b.html)).join('')}</div>`;
}
// What Print / Save PDF uses: the version currently on screen.
function offerHTMLForPrint(){return offerMode==='editable'?buildEditableOfferHTML():buildOfferHTML();}

function setOfferMode(m){
  offerMode=m==='editable'?'editable':'original';
  offerEditing=null;
  document.querySelectorAll('.offer-mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode===offerMode));
  document.querySelectorAll('.offer-editable-only').forEach(e=>e.style.display=offerMode==='editable'?'':'none');
  renderOffer();
}

function renderEditableOffer(){
  const out=$('offer-output');if(!out)return;
  const {rootClass,blocks}=offerBlocks();
  out.innerHTML=`<div class="${rootClass}">${blocks.map(b=>{
    if(b.key==='pricing')return offerPriceListPoint();
    const edited=b.key in offerEdits;
    const html=edited?(offerEditing===b.key?offerEdits[b.key]:offerFillName(offerEdits[b.key])):b.html;
    const kEsc=offerKeyEnc(b.key);
    if(offerEditing===b.key){
      return `<div class="pship-point editing offer-point" data-key="${kEsc}">
        <div class="offer-edit-bar">
          <span class="offer-edit-label">Editing: ${b.label.replace(/</g,'&lt;')}</span>
          <button class="offer-fmt-btn" onmousedown="event.preventDefault();document.execCommand('bold')"><b>B</b></button>
          <button class="offer-fmt-btn" onmousedown="event.preventDefault();document.execCommand('italic')"><i>I</i></button>
        </div>
        <div class="offer-editable" id="offer-editable" contenteditable="true">${html}</div>
        <div class="pship-hint">Click into the text and type. Enter = new line. Changes here don't change the Edit form or the original offer.</div>
        <div class="pship-actions">
          <button class="pill-btn dark" onclick="offerSavePoint('${kEsc}')">Save</button>
          <button class="pill-btn" onclick="offerCancelPoint()">Cancel</button>
          ${edited?`<button class="pill-btn" style="margin-left:auto;" onclick="offerResetPoint('${kEsc}')">Reset to original</button>`:''}
        </div>
      </div>`;
    }
    return `<div class="pship-point offer-point" data-key="${kEsc}">
      <button class="pship-edit-btn" onclick="offerEditPoint('${kEsc}')">✎ Edit</button>
      ${edited?'<span class="offer-edited-tag">edited</span>':''}${html}</div>`;
  }).join('')}</div>`;
  const ed=$('offer-editable');if(ed)ed.focus();
}

function offerEditPoint(k){
  offerEditing=decodeURIComponent(k);offerPLDraft=null;renderEditableOffer();
  const el=document.querySelector(`.offer-point[data-key="${k}"]`);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
}
function offerCancelPoint(){offerEditing=null;renderEditableOffer();}
function offerSavePoint(k){
  const key=decodeURIComponent(k),ed=$('offer-editable');
  if(ed)offerEdits[key]=offerSanitize(ed.innerHTML);
  offerEditing=null;if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();
}
function offerResetPoint(k){
  delete offerEdits[decodeURIComponent(k)];
  offerEditing=null;if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();
}
function offerResetAll(){
  if(!confirm('Undo all changes to this offer and start again from the template?'))return;
  offerApplyTemplate();if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();
}


// ── Editable offer template ───────────────────────────────────────────────
// Built-in template = the Editable offer Ubuntu set up on 17 Dec 2026.
// Every deal without its own edits starts from this. "Save as template"
// stores a newer version on this device (localStorage), overriding it.
const OFFER_EDIT_TEMPLATE_DEFAULT={
  intro:`<div class="c-sec">
    <p>Hi [Name],</p><p>Warm greetings from Ubuntu Bali!</p><p>We’d love to welcome you and your community to our sanctuary in Canggu. Below, you’ll find our retreat leader rate sheet options. Take a look through, and let us know your preferred dates or group size so we can put together the best setup for your retreat.</p>
  </div>`,
  notes:`<div class="c-sec"><p><b>Maximum Capacity:</b> 15 overnight guests. Additional participants are welcome in the shala for classes and sessions, but we do not recommend exceeding 15 overnight guests to keep everyone comfortable.</p></div>`,
  'sec:Also of Interest':`<div class="c-sec">
    <div class="c-sec-hd">Also of Interest</div>
    <p>Ayurvedic or Balinese menus available on request.</p><p>Day trips and activities around Bali can be arranged.</p><p>Massages, rituals, and photography available.</p><p>Airport pick-up available on request.</p><p>Motor bike rentals available on request.</p>
  </div>`,
  __pricelist:{
    title:'Retreat Hosting Rate',
    subtitle:'Rates in IDR, per room, per night, one person',
    rows:[
      {item:'Gladak Bungalow',low:'650000',high:'750000'},
      {item:'Parvati Villa',low:'750000',high:'850000'},
      {item:'Buddha Villa',low:'850000',high:'1300000'},
      {item:'Additional cost per person in one room',low:'200000',high:'200000'},
    ],
    discounts:[{label:'Discount',pct:''}],
    note:'Room prices do not include the 15% tax (10% government tax + 5% service charge).',
  },
};
function offerTemplate(){
  let t=null;try{t=JSON.parse(localStorage.getItem('masterOfferEditTemplate')||'null');}catch(e){}
  return JSON.parse(JSON.stringify(t&&typeof t==='object'?t:OFFER_EDIT_TEMPLATE_DEFAULT));
}
function offerApplyTemplate(){
  const t=offerTemplate();
  offerPriceList=t.__pricelist||null;delete t.__pricelist;delete t.pricing;
  offerEdits=t;offerPLDraft=null;offerEditing=null;
}
function offerSaveAsTemplate(){
  if(!confirm('Use this Editable offer as the template for all new offers on this device?'))return;
  const st=getOfferEditsState()||{};
  localStorage.setItem('masterOfferEditTemplate',JSON.stringify(st));
  alert('Saved as the Editable offer template.');
}

// Draft persistence hooks (called from getFormState / setFormState / newDraft).
function getOfferEditsState(){
  const o={...offerEdits};if(offerPriceList)o.__pricelist=JSON.parse(JSON.stringify(offerPriceList));
  return Object.keys(o).length?o:null;
}
function setOfferEditsState(s){
  if(!s||typeof s!=='object'||!Object.keys(s).length){offerApplyTemplate();return;} // deals without edits start from the template
  offerEdits={...s};
  offerPriceList=offerEdits.__pricelist||null;delete offerEdits.__pricelist;delete offerEdits.pricing;
  offerEditing=null;offerPLDraft=null;
}
function resetOfferEditsState(){offerApplyTemplate();offerMode='original';
  document.querySelectorAll('.offer-mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode==='original'));
  document.querySelectorAll('.offer-editable-only').forEach(e=>e.style.display='none');}

// ── Package & Pricing in the Editable offer: a manual IDR price list ──────
// No calculations: Item | Low Season | High Season, typed in by hand,
// plus a separate Discount box (% filled in per client) and a tax note.
let offerPriceList=null;  // null = defaults below
let offerPLDraft=null;    // working copy while the editor is open

function offerPriceListDefault(){
  return {
    title:'Retreat Hosting Rate',
    subtitle:'Rates in IDR, per room, per night',
    rows:[
      {item:'Gladak Bungalow',low:'650000',high:'750000'},
      {item:'Parvati Villa',low:'750000',high:'950000'},
      {item:'Buddha Villa',low:'950000',high:'1200000'},
      {item:'Additional cost per person (Meals, Shala, Staff)',low:'',high:''},
    ],
    discounts:[{label:'Discount',pct:''}],
    note:'Room prices do not include the 15% tax (10% government tax + 5% service charge).',
  };
}
function offerPL(){return offerPriceList||offerPriceListDefault();}
const oplEsc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function oplIDR(v){
  const t=String(v??'').trim();
  if(!t)return '<span style="color:#C0B8B0;">—</span>';
  if(/^(idr\s*)?[\d.,\s]+$/i.test(t)){const n=Number(t.replace(/[^\d]/g,''));if(n)return 'IDR '+n.toLocaleString('en-US');}
  return oplEsc(t); // free text such as "on request"
}
function offerPriceListHTML(){
  const pl=offerPL();
  const disc=pl.discounts.filter(d=>d.label.trim()||String(d.pct).trim()).map(d=>`
        <div class="e-invest-row" style="padding:7px 0;border-bottom:1px solid #E2D9CE;">
          <span>${oplEsc(d.label||'Discount')}</span>
          <span style="font-size:13px;font-weight:600;color:#3D3935;">${String(d.pct).trim()?oplEsc(String(d.pct).trim().replace(/%$/,''))+' %':'<span style="color:#C0B8B0;font-weight:400;">______ %</span>'}</span>
        </div>`).join('');
  return `<div class="c-sec c-sec-pricing">
    <div class="c-sec-hd">${oplEsc(pl.title)}</div>
    ${pl.subtitle?`<p style="font-size:11px;color:#9E948A;font-style:italic;">${oplEsc(pl.subtitle)}</p>`:''}
    <div class="e-package" style="margin:8px 0 0;">
      <table class="ptable">
        <thead><tr class="pt-colhead"><td class="col-item">ITEM</td><td class="col-rate">LOW SEASON</td><td class="col-sub">HIGH SEASON</td></tr></thead>
        <tbody>${pl.rows.map(r=>`<tr class="pt-item"><td class="col-item">${oplEsc(r.item)}</td><td class="col-rate">${oplIDR(r.low)}</td><td class="col-sub">${oplIDR(r.high)}</td></tr>`).join('')}</tbody>
      </table>
      ${disc?`<div class="e-investment" style="margin-top:14px;">
        <div class="e-invest-section-label" style="padding-top:0;margin-bottom:4px;font-family:'Cormorant Garamond',serif;font-size:14px;letter-spacing:0;text-transform:none;color:#3D3935;font-weight:600;">Discount</div>${disc}
      </div>`:''}
      ${pl.note?`<p style="margin-top:12px;font-size:11px;color:#7A6040;font-style:italic;">* ${oplEsc(pl.note)}</p>`:''}
    </div>
  </div>`;
}
function offerPriceListPoint(){
  const k=offerKeyEnc('pricing');
  if(offerEditing==='pricing')return `<div class="pship-point editing offer-point" data-key="${k}">${offerPriceListEditor()}</div>`;
  return `<div class="pship-point offer-point" data-key="${k}">
      <button class="pship-edit-btn" onclick="offerEditPoint('${k}')">✎ Edit</button>
      ${offerPriceList?'<span class="offer-edited-tag">edited</span>':''}${offerPriceListHTML()}</div>`;
}
function offerPriceListEditor(){
  if(!offerPLDraft)offerPLDraft=JSON.parse(JSON.stringify(offerPL()));
  const d=offerPLDraft;
  const inp=(cls,i,f,v,ph='')=>`<input class="pship-in opl-in" data-opl="${cls}" data-i="${i}" data-f="${f}" value="${oplEsc(v)}" placeholder="${ph}">`;
  return `<div class="offer-edit-bar"><span class="offer-edit-label">Editing: Package &amp; Pricing (no calculations — type the prices)</span></div>
    <label class="pship-lbl">Heading<input class="pship-in" id="opl-title" value="${oplEsc(d.title)}"></label>
    <label class="pship-lbl">Line under the heading<input class="pship-in" id="opl-subtitle" value="${oplEsc(d.subtitle)}"></label>
    <div class="pship-sub">Price list (IDR)</div>
    <div class="opl-grid opl-head"><span>Item</span><span>Low season</span><span>High season</span><span></span></div>
    ${d.rows.map((r,i)=>`<div class="opl-grid">${inp('row',i,'item',r.item,'Item')}${inp('row',i,'low',r.low,'e.g. 650000')}${inp('row',i,'high',r.high,'e.g. 750000')}<button class="opl-del" title="Remove row" onclick="offerPLRemove('rows',${i})">✕</button></div>`).join('')}
    <button class="pill-btn" style="margin-top:8px;" onclick="offerPLAdd('rows')">+ Add row</button>
    <div class="pship-sub">Discount box (fill in % per client — leave empty to show a blank line)</div>
    ${d.discounts.map((r,i)=>`<div class="opl-grid opl-grid2">${inp('disc',i,'label',r.label,'Label')}${inp('disc',i,'pct',r.pct,'%')}<button class="opl-del" title="Remove" onclick="offerPLRemove('discounts',${i})">✕</button></div>`).join('')}
    <button class="pill-btn" style="margin-top:8px;" onclick="offerPLAdd('discounts')">+ Add discount line</button>
    <label class="pship-lbl">Note under the table<textarea class="pship-in pship-ta" id="opl-note" rows="2">${oplEsc(d.note)}</textarea></label>
    <div class="pship-hint">Numbers are shown as IDR with thousands separators (650000 → IDR 650,000). You can also type text like "on request".</div>
    <div class="pship-actions">
      <button class="pill-btn dark" onclick="offerPLSave()">Save</button>
      <button class="pill-btn" onclick="offerPLCancel()">Cancel</button>
      ${offerPriceList?`<button class="pill-btn" style="margin-left:auto;" onclick="offerPLReset()">Reset to default</button>`:''}
    </div>`;
}
function offerPLRead(){
  const d=offerPLDraft;if(!d)return;
  const v=id=>{const e=$(id);return e?e.value:'';};
  d.title=v('opl-title');d.subtitle=v('opl-subtitle');d.note=v('opl-note');
  document.querySelectorAll('.opl-in').forEach(e=>{
    const list=e.dataset.opl==='row'?d.rows:d.discounts;const it=list[+e.dataset.i];if(it)it[e.dataset.f]=e.value;
  });
}
function offerPLAdd(list){
  offerPLRead();
  offerPLDraft[list].push(list==='rows'?{item:'',low:'',high:''}:{label:'Discount',pct:''});
  renderEditableOffer();
}
function offerPLRemove(list,i){offerPLRead();offerPLDraft[list].splice(i,1);renderEditableOffer();}
function offerPLSave(){
  offerPLRead();const d=offerPLDraft;
  d.rows=d.rows.filter(r=>r.item.trim()||r.low.trim()||r.high.trim());
  offerPriceList=d;offerPLDraft=null;offerEditing=null;
  if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();
}
function offerPLCancel(){offerPLDraft=null;offerEditing=null;renderEditableOffer();}
function offerPLReset(){offerPriceList=null;offerPLDraft=null;offerEditing=null;if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();}

// Start the first session from the template too.
offerApplyTemplate(); // offerTemplate() guards localStorage access
