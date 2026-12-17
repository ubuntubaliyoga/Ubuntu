// js/offer-edit.js — "Editable offer" mode for the Offer tab.
// The Original offer is rendered live from the Edit form (buildOfferHTML).
// The Editable offer splits that same offer into points; each point has an
// ✎ Edit button that makes it editable in place. Edited points are stored per
// deal (formState 'offer-edits') and override the generated point; points
// that were never edited keep following the form.

let offerMode='original';  // 'original' | 'editable'
let offerEdits={};         // key -> edited HTML
let offerEditing=null;     // key of the point open for editing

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

function buildEditableOfferHTML(){
  const {rootClass,blocks}=offerBlocks();
  return `<div class="${rootClass}">${blocks.map(b=>offerEdits[b.key]??b.html).join('')}</div>`;
}
// What Print / Save PDF uses: the version currently on screen.
function offerHTMLForPrint(){return offerMode==='editable'?buildEditableOfferHTML():buildOfferHTML();}

function setOfferMode(m){
  offerMode=m==='editable'?'editable':'original';
  offerEditing=null;
  document.querySelectorAll('.offer-mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode===offerMode));
  const r=$('offer-reset-all');if(r)r.style.display=offerMode==='editable'?'':'none';
  renderOffer();
}

function renderEditableOffer(){
  const out=$('offer-output');if(!out)return;
  const {rootClass,blocks}=offerBlocks();
  out.innerHTML=`<div class="${rootClass}">${blocks.map(b=>{
    const edited=b.key in offerEdits;
    const html=edited?offerEdits[b.key]:b.html;
    const kEsc=encodeURIComponent(b.key);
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
  offerEditing=decodeURIComponent(k);renderEditableOffer();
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
  if(!Object.keys(offerEdits).length){alert('There are no edits to reset.');return;}
  if(!confirm('Remove all edits and go back to the offer generated from the Edit form?'))return;
  offerEdits={};offerEditing=null;if(typeof markDraftActive==='function')markDraftActive();renderEditableOffer();
}

// Draft persistence hooks (called from getFormState / setFormState / newDraft).
function getOfferEditsState(){return Object.keys(offerEdits).length?{...offerEdits}:null;}
function setOfferEditsState(s){offerEdits=s&&typeof s==='object'?{...s}:{};offerEditing=null;}
function resetOfferEditsState(){offerEdits={};offerEditing=null;offerMode='original';
  document.querySelectorAll('.offer-mode-btn').forEach(b=>b.classList.toggle('active',b.dataset.mode==='original'));
  const r=$('offer-reset-all');if(r)r.style.display='none';}
