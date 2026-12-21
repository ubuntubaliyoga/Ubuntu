// js/partnership.js — "Leader Partnership" contract tab.
// A venue-rental + referral-commission agreement with a Retreat Leader.
// Every point is editable in place. Wording edits + partner details are
// stored per deal (inside the draft's formState as s.partnership);
// "Save wording as default" stores the wording in localStorage for new deals.

const PARTNER_SIGNATORIES={
  andrea:{name:'Andréa Drottholm',title:'Contract Representative',sig:'/signatures/andrea.png'},
  tari:{name:'Tari',title:'Contract Representative',sig:'/signatures/tari.png'},
  cynthia:{name:'Cynthia',title:'Contract Representative',sig:'/signatures/cynthia.png'},
};

const PARTNER_DETAIL_DEFS={
  leader_name:'',leader_company:'',leader_address:'',leader_contact:'',
  leader_bank_holder:'',leader_bank_name:'',leader_bank_account:'',leader_bank_swift:'',
  signatory:'andrea',agreement_date:'',valid_until:'',partnership_start:'',partnership_until:'',
  ub_address:'Bali, Indonesia',ub_phone:'+62 812 3862 0082',ub_email:'namaste@ubuntubali.com',
};

// Body markup: blank line = new block · "- " bullets · "1. " numbered list ·
// rows with " | " = table (first row is the header) · **bold** · {placeholders}.
const PARTNER_SECTION_DEFS=[
  {id:'intro',numbered:false,title:'Introduction',body:
`This agreement establishes a mutually beneficial partnership between Ubuntu Bali Yoga Retreat and the Retreat Leader for organising and hosting yoga retreats at Ubuntu.`},
  {id:'validity',numbered:false,title:'Agreement Validity',body:
`This agreement offer is valid until **{valid_until}**. If it is not signed and returned by the Retreat Leader by this date, the offer lapses, and Ubuntu reserves the right to release any provisionally held dates and rates.`},
  {id:'parties',numbered:false,special:'parties',title:'Parties',body:''},
  {id:'purpose',numbered:true,title:'Purpose of Partnership',body:
`The purpose of this partnership is to establish a fair and sustainable collaboration between Ubuntu and the Retreat Leader.

Ubuntu provides accommodation, yoga facilities and hospitality services. The Retreat Leader is responsible for organising and promoting the retreat and bringing participants to Ubuntu.

This is a venue rental arrangement, not a retreat package. Participants pay Ubuntu directly for their own accommodation. The Retreat Leader pays Ubuntu only for the Shala rental, where it applies (Section 5).`},
  {id:'commission',numbered:true,title:'Accommodation Referral Commission',body:
`Ubuntu offers the following commission structure. It is based on the number of rooms successfully booked and occupied by participants referred directly by the Retreat Leader.

Rooms booked | Commission
2 rooms | 10%
3–4 rooms | 12%
5–7 rooms | 15% OR complimentary Shala rental

The applicable commission tier will be determined by the final number of rooms occupied and paid for by the retreat participants.`},
  {id:'calc',numbered:true,title:'Commission Calculation Basis',body:
`The commission shall be calculated on the actual agreed accommodation selling price received by Ubuntu for each eligible booking.

- The applicable basis is the public room rate or the mutually agreed special retreat rate, depending on the booking.
- Government taxes, including applicable VAT and other statutory taxes, are excluded.
- Refunds, cancelled bookings and complimentary accommodation are excluded.
- Any additional discounts must be approved by Ubuntu in advance.
- Only accommodation revenue actually received and retained by Ubuntu qualifies for commission.

Any special retreat accommodation rates must be mutually agreed upon in writing before the retreat is confirmed.

The Retreat Leader may not offer accommodation below Ubuntu's agreed minimum selling price without prior written approval.`},
  {id:'rates',numbered:true,title:'Room Rates 2027',body:
`The following Ubuntu partnership room rates apply to retreats taking place in 2027. Rates are in IDR, per room, per night.

**Low Season**: 6 January – 30 June and 1 September – 19 December 2027.

Room | Low Season rate
Gladak Bungalow | IDR 650,000
Parvati Villa | IDR 750,000
Buddha Villa | IDR 950,000

**High Season**: 1 July – 31 August 2027, and the Christmas & New Year period (20 December 2027 – 5 January 2028).

Room | High Season rate
Gladak Bungalow | IDR 750,000
Parvati Villa | IDR 950,000
Buddha Villa | IDR 1,200,000

The rate for each night is set by the season that night falls in. A stay that crosses from one season into the other is charged at the matching rate for each night.`},
  {id:'shala',numbered:true,title:'Complimentary Shala Rental Option',body:
`For retreats booking a minimum of 5 rooms, the Retreat Leader may choose between the following two benefits:

**Option A – Accommodation Commission**
15% commission on eligible accommodation revenue.

**Option B – Complimentary Shala Rental**

- Complimentary Shala rental for up to 7 consecutive days.
- Maximum 2 scheduled sessions per day.
- Regular Shala rental value: IDR 2,000,000 per day.
- Total potential benefit: IDR 14,000,000.

**Conditions:**

1. A minimum of 5 rooms must be occupied and fully paid.
2. A minimum stay of 5 nights is required.
3. Complimentary Shala use is limited to the agreed retreat programme.
4. Shala use is subject to availability and prior scheduling.
5. Additional sessions, private events, external workshops and equipment requirements must be agreed upon separately.
6. The complimentary Shala benefit cannot be exchanged for cash or transferred to another retreat.
7. The Retreat Leader must select either Option A or Option B before the retreat is confirmed.

The two benefits cannot be combined.

**Shala rental when Option B does not apply**
If the Retreat Leader chooses Option A, or books fewer than 5 rooms, the Shala is rented at IDR 2,000,000 per day. The Retreat Leader pays this rental directly to Ubuntu.`},
  {id:'booking',numbered:true,title:'Booking and Reservation Conditions',body:
`- All room reservations must be communicated to Ubuntu in advance.
- Room availability and accommodation rates must be confirmed by Ubuntu.
- The Retreat Leader must provide an estimated number of participants and required rooms.
- Any changes to room numbers must be communicated to and approved by Ubuntu, no later than 14 days before the retreat start (see Section 9).
- Only participants directly referred by the Retreat Leader qualify for the commission arrangement.
- The final number of qualifying rooms will be verified by Ubuntu after guest checkout.`},
  {id:'payments',numbered:true,title:'Payments & Bank Details',body:
`Who pays what:

- **Participants** pay Ubuntu directly for their own accommodation.
- **The Retreat Leader** pays Ubuntu for the Shala rental, where it applies (see Section 5).

Payments can be made by bank transfer to the account below, or through a payment link sent from Ubuntu's official WhatsApp number ({ub_phone}) or official email ({ub_email}). Payment links or bank details received from any other number or address are not valid. Please confirm them with Ubuntu before paying.

Ubuntu bank account |
Currency | IDR
Account Holder | PT PURUSA YOGA BALI
Bank | PT Bank Permata, Tbk
Account Number | 4122048077
BIC / SWIFT | BBBAIDJAXXX
Bank Address | Jalan Subak Sari No. 1, Badung, Bali

All bank, transfer and payment-link fees are the responsibility of the paying party.

**Payment schedule:** at least 50% of the accommodation (paid by each participant) and of the Shala rental (paid by the Retreat Leader) is due no later than **14 days before the retreat start**, unless otherwise agreed in writing. The remaining balance can be paid in full after arrival, and must be settled before check-out. Rooms without the 50% payment may be released after the 14-day deadline.

**Retreat Leader's account for commission payments:**

Leader bank account |
Account Holder | {leader_bank_holder}
Bank | {leader_bank_name}
Account Number / IBAN | {leader_bank_account}
BIC / SWIFT | {leader_bank_swift}`},
  {id:'commission_pay',numbered:true,title:'Commission Payment Terms',body:
`Commission payments will be processed within 14 calendar days (two weeks) after the retreat group has checked out and departed from Ubuntu.

Payment is subject to the following conditions:

1. The retreat group has completed its stay.
2. Ubuntu has received full payment for all relevant accommodation bookings.
3. All outstanding balances have been settled.
4. The final eligible accommodation revenue and commission calculation have been verified.

If any outstanding payments remain, commission settlement will be postponed until full payment has been received.

Commission will be transferred to the bank account designated by the Retreat Leader in Section 7.`},
  {id:'reschedule',numbered:true,title:'Date Changes & Rescheduling',body:
`To keep things flexible for the Retreat Leader, there is no cancellation refund table. Instead, bookings can be moved:

- **Rescheduling the retreat:** the retreat dates can be moved to new dates, subject to availability. The request must be made at least 1 month (30 days) before the retreat start. A 10% administrative fee applies to amounts already paid.
- **Room and participant changes:** the number of rooms or participants can be adjusted until 14 days before the retreat start, as described in Section 6.
- **Within 14 days of the retreat start:** bookings are final. Payments are not refundable, except under Force Majeure (Section 16) or cancellation by Ubuntu (Section 17).
- Payments already made are carried over to the new dates. They are not refunded in cash.
- No commission or complimentary Shala benefit is due on rooms that are cancelled or not occupied.`},
  {id:'leader_resp',numbered:true,title:'Responsibilities of the Retreat Leader',body:
`The Retreat Leader agrees to:

- Organise and promote the retreat.
- Bring participants and coordinate group reservations.
- Provide accurate retreat information to participants.
- Communicate participant numbers and arrival details in advance.
- Coordinate the retreat schedule with Ubuntu.
- Pay the Shala rental where it applies (Section 5).
- Respect Ubuntu's facilities, staff, guests and house policies.
- Ensure that participants maintain appropriate conduct throughout their stay.`},
  {id:'ubuntu_resp',numbered:true,title:'Responsibilities of Ubuntu',body:
`Ubuntu agrees to:

- Provide the confirmed accommodation and facilities.
- Maintain the Shala and common facilities in good operating condition.
- Provide the agreed partnership benefits.
- Communicate accommodation rates and availability clearly.
- Calculate and settle applicable commissions according to this agreement.
- Provide a transparent commission breakdown upon settlement.`},
  {id:'additional',numbered:true,title:'Additional Services',body:
`The following services are not automatically included in the accommodation commission arrangement:

- Meals and catering.
- Additional yoga classes or instructors.
- Spa and wellness treatments.
- Workshops and special activities.
- Equipment rental and additional facilities.

These services will be quoted and agreed upon separately between both parties.`},
  {id:'liability',numbered:true,title:'Insurance, Liability & Indemnification',body:
`- All participants must carry adequate travel and health insurance covering yoga, wellness activities and medical evacuation.
- The Retreat Leader must communicate participants' health restrictions to Ubuntu in writing at least 7 days before the retreat.
- Ubuntu shall not be held liable for personal injury, loss or theft, except in cases of gross negligence.
- Ubuntu's maximum liability is limited to 50% of the total amount paid to Ubuntu for the retreat (accommodation and Shala rental).`},
  {id:'house',numbered:true,title:'House Rules & Conduct',body:
`- Quiet hours: 9:30pm – 7:00am.
- No smoking, alcohol, drugs or intoxicants on the premises.
- The Yoga Shala must be left tidy, with fans and lights switched off after each session.
- Property damage caused by participants will be charged to the Retreat Leader.`},
  {id:'facilities',numbered:true,title:'Swimming Pool, Wi-Fi & Photography',body:
`- **Swimming Pool:** Available to all registered retreat participants. All users are recommended to shower before entering.
- **Wi-Fi:** Provided across the property in common areas, subject to local service availability.
- **Photography & Media:** Ubuntu may photograph or film during the retreat for promotional use, subject to the Retreat Leader's permission. Participants will not be identified by name without written consent.`},
  {id:'force',numbered:true,title:'Force Majeure',body:
`In the event of circumstances beyond reasonable control, Ubuntu shall give immediate notice and offer one of the following:

- (a) a reschedule within 18 months,
- (b) a 100% credit valid for 24 months, or
- (c) a pro-rata refund minus a 5% administration fee.

Any refund is paid to the party who made the payment: participants for accommodation, and the Retreat Leader for Shala rental.`},
  {id:'ubuntu_cancel',numbered:true,title:'Cancellation by Ubuntu',body:
`Ubuntu may cancel with 30 days' written notice. In that case, every paying party receives a 100% refund of what they paid (participants for accommodation, the Retreat Leader for Shala rental), and the Retreat Leader receives priority rebooking within 18 months. If Ubuntu cancels at short notice (less than 30 days), they also receive a 5% credit on top of the full refund.`},
  {id:'termination',numbered:true,title:'Termination',body:
`Either party may terminate this agreement for material breach with 14 days' written notice. Commission already earned on completed stays will still be settled according to Section 8.`},
  {id:'dispute',numbered:true,title:'Dispute Resolution',body:
`Any disagreement arising from this partnership shall first be addressed through mutual discussion and good-faith negotiation, in these steps:

- **Informal resolution (7 days):** written notice.
- **Management discussion (14 days):** in-person or video meeting.
- **Mediation (30 days, optional):** a neutral third party.
- **Legal action:** only after the steps above have been attempted.`},
  {id:'law',numbered:true,title:'Governing Law',body:
`This agreement is governed by the laws of the Republic of Indonesia. Jurisdiction lies exclusively with the courts of Bali.`},
  {id:'general',numbered:true,title:'General Terms and Conditions',body:
`- All partnership benefits and special rates must be agreed upon in writing before the retreat is confirmed.
- Any changes to this agreement must be mutually agreed upon in writing.
- Both parties agree to maintain open communication and a professional, respectful working relationship.
- This agreement constitutes the entire understanding between the parties.
- This agreement becomes effective upon signature by both parties.`},
  {id:'signatures',numbered:true,special:'signatures',title:'Agreement and Signatures',body:
`By signing below, both parties acknowledge that they have read, understood and agreed to the terms and conditions of this partnership.`},
];

let partnerState=null;   // {details:{...}, sections:[...]}
let partnerEditing=null; // id of the point currently open for editing
// Standalone: ONE shared contract, not tied to any deal or the Edit form.
// Every Save stores the whole contract (wording + details) via appTemplateSave('partnership').

// ── Shared templates (Editable offer + Leader Partnership) ─────────────────
// Every Save of an edit makes the current version the template for new deals.
// Stored in Notion via /api/notion (getTemplate/saveTemplate) so all devices
// share it; localStorage keeps a copy for fast/offline start.
const appTemplates={offer:undefined,partnership:undefined}; // undefined = not fetched yet
const APP_TEMPLATE_LEGACY={offer:'masterOfferEditTemplate',partnership:'masterPartnershipTemplate'};
function appTemplateCached(key){
  if(appTemplates[key]!==undefined&&appTemplates[key]!==null)return appTemplates[key];
  for(const k of ['appTemplate_'+key,APP_TEMPLATE_LEGACY[key]]){
    try{const v=JSON.parse(localStorage.getItem(k)||'null');if(v)return v;}catch(e){}
  }
  return null;
}
async function appTemplateLoad(key){
  try{
    const r=await fetch('/api/notion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'getTemplate',key})});
    if(!r.ok)return false;
    const d=await r.json();
    appTemplates[key]=d.template??null;
    if(d.template){try{localStorage.setItem('appTemplate_'+key,JSON.stringify(d.template));}catch(e){}}
    return true;
  }catch(e){return false;}
}
function appTemplateSave(key,data){
  appTemplates[key]=data;
  try{localStorage.setItem('appTemplate_'+key,JSON.stringify(data));}catch(e){}
  fetch('/api/notion',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({action:'saveTemplate',key,template:data})}).catch(()=>{});
}

function partnerFreshState(){
  const saved=appTemplateCached('partnership');
  // Older saves held only the sections array; current saves hold {sections, details}.
  const sections=Array.isArray(saved)?saved:(saved&&Array.isArray(saved.sections)?saved.sections:null);
  const details=saved&&!Array.isArray(saved)&&saved.details?saved.details:{};
  const today=todayStr();
  return {
    sections:JSON.parse(JSON.stringify(sections&&sections.length?sections:PARTNER_SECTION_DEFS)),
    details:{...PARTNER_DETAIL_DEFS,agreement_date:today,valid_until:addDays(today,7),...details},
  };
}
function partnerEnsure(){if(!partnerState)partnerState=partnerFreshState();return partnerState;}
// Reload from the shared copy (after it is fetched), unless a point is open.
function partnerReload(){if(partnerEditing)return;partnerState=null;if(activeDealTab==='partnership')renderPartnership();}

function partnerVal(k){return partnerEnsure().details[k]||'';}

const pEsc=s=>String(s??'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
function pInline(s){
  const blank='<span style="color:#B5AAA0;">___________</span>';
  return pEsc(s)
    .replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')
    .replace(/\{(\w+)\}/g,(m,k)=>{
      if(k==='valid_until'||k==='agreement_date'){const v=partnerVal(k);return v?pEsc(fmtDS(v)):blank;}
      if(k in PARTNER_DETAIL_DEFS){const v=partnerVal(k);return v?pEsc(v):blank;}
      return m;
    });
}
function pMarkup(body){
  return String(body||'').split(/\n\s*\n/).map(block=>{
    const lines=block.split('\n').filter(l=>l.trim());
    if(!lines.length)return '';
    if(lines.every(l=>/^\s*-\s+/.test(l)))
      return `<ul>${lines.map(l=>`<li>${pInline(l.replace(/^\s*-\s+/,''))}</li>`).join('')}</ul>`;
    if(lines.every(l=>/^\s*\d+[.)]\s+/.test(l)))
      return `<ol>${lines.map(l=>`<li>${pInline(l.replace(/^\s*\d+[.)]\s+/,''))}</li>`).join('')}</ol>`;
    if(lines.every(l=>l.includes('|'))){
      const rows=lines.map(l=>l.split('|').map(c=>c.trim()));
      const [hd,...rest]=rows;
      return `<table class="c-table"><thead><tr>${hd.map(c=>`<th>${pInline(c)}</th>`).join('')}</tr></thead><tbody>${rest.map(r=>`<tr>${r.map(c=>`<td>${pInline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
    }
    return `<p>${lines.map(pInline).join('<br>')}</p>`;
  }).join('');
}

function partnerSigBlock(forPrint){
  const s=PARTNER_SIGNATORIES[partnerVal('signatory')]||PARTNER_SIGNATORIES.andrea;
  const date=partnerVal('agreement_date');
  const sigImg=`<img src="${s.sig}" alt="" style="height:46px;display:block;margin:6px 0 -6px;" onerror="this.remove()">`;
  return `<div class="c-sigs-grid">
    <div><div class="c-sig-party">First Party – Ubuntu Bali Yoga Retreat</div>
      <p style="font-size:12px;margin-bottom:3px;">Company: PT Purusa Yoga Bali</p>
      <p style="font-size:12px;margin-bottom:3px;">Name: ${pEsc(s.name)}</p>
      <p style="font-size:12px;margin-bottom:3px;">Position: ${pEsc(s.title)}</p>
      <p style="font-size:12px;margin-bottom:4px;">Date: ${date?pEsc(fmtDS(date)):'___________'}</p>
      <p style="font-size:12px;margin-bottom:0;">Signature:</p>${sigImg}
      <div class="c-sig-line"></div></div>
    <div><div class="c-sig-party">Second Party – Retreat Leader</div>
      <p style="font-size:12px;margin-bottom:3px;">Name: ${pInline('{leader_name}')}</p>
      <p style="font-size:12px;margin-bottom:3px;">&nbsp;</p>
      <p style="font-size:12px;margin-bottom:3px;">&nbsp;</p>
      <p style="font-size:12px;margin-bottom:4px;">Date: ___________</p>
      <p style="font-size:12px;margin-bottom:0;">Signature:</p>
      <div class="c-sig-line"></div></div>
  </div>`;
}
function partnerPartiesBlock(){
  const s=PARTNER_SIGNATORIES[partnerVal('signatory')]||PARTNER_SIGNATORIES.andrea;
  return `<div class="c-parties">
    <div class="c-party"><div class="c-party-title">First Party – Ubuntu</div>
      <p>PT Purusa Yoga Bali</p><p>Operating as Ubuntu Bali Yoga Retreat</p>
      <p>Address: ${pInline('{ub_address}')}</p><p>Phone: ${pInline('{ub_phone}')}</p><p>Email: ${pInline('{ub_email}')}</p>
      <p>Represented by: ${pEsc(s.name)}, ${pEsc(s.title)}</p></div>
    <div class="c-party"><div class="c-party-title">Second Party – Retreat Leader</div>
      <p>Full Name: ${pInline('{leader_name}')}</p><p>Company / Brand: ${pInline('{leader_company}')}</p>
      <p>Address: ${pInline('{leader_address}')}</p><p>Email / Contact: ${pInline('{leader_contact}')}</p>
      <p style="font-style:italic;color:#8B7355;margin-top:6px;">Hereinafter referred to as the "Retreat Leader".</p></div>
  </div>`;
}

function partnerSectionLabel(sec,sections){
  if(!sec.numbered)return '';
  return (sections.filter(x=>x.numbered).indexOf(sec)+1)+'. ';
}

// Read-only contract body (used for both the tab and print).
function partnerSectionHTML(sec,sections,forPrint){
  const label=partnerSectionLabel(sec,sections);
  let inner;
  if(sec.special==='parties')inner=partnerPartiesBlock();
  else if(sec.special==='signatures')inner=pMarkup(sec.body)+partnerSigBlock(forPrint);
  else inner=pMarkup(sec.body);
  if(sec.id==='validity')return `<div class="c-validity"><strong style="font-family:'Libre Baskerville',serif;font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;">${pEsc(sec.title)}: </strong>${inner.replace(/^<p>|<\/p>$/g,'')}</div>`;
  if(sec.id==='intro')return `<div class="c-sec">${inner}</div>`;
  return `<div class="c-sec${sec.special==='signatures'?' c-sigs':''}"><div class="c-sec-hd">${label}${pEsc(sec.title)}</div>${inner}</div>`;
}
function partnerHeaderHTML(){
  return `<div class="c-hd">
    <img class="c-logo" src="https://images.squarespace-cdn.com/content/v1/601cf6a4fabc2a27672c7e92/1612600900318-S8C53NTKP4MK405H0BTU/Ubuntu+logo+9-12-20-09.png?format=400w" style="height:44px;display:block;margin:0 auto 14px;filter:brightness(0) sepia(1) saturate(3) hue-rotate(5deg) brightness(.35);">
    <div class="c-hd-title">Retreat Leader Partnership Agreement</div>
    <div class="c-hd-sub">PT Purusa Yoga Bali · Operating as Ubuntu Bali Yoga Retreat</div>
  </div>
  <div class="c-datebar">Partnership period: ${partnerPeriodDate('partnership_start')} &nbsp;–&nbsp; ${partnerPeriodDate('partnership_until')}</div>`;
}
// Start defaults to the agreement date until a start date is chosen.
function partnerPeriodDate(k){
  const v=partnerVal(k)||(k==='partnership_start'?partnerVal('agreement_date'):'');
  return v?pEsc(fmtDS(v)):'___________';
}
function buildPartnershipHTML(){
  const st=partnerEnsure();
  return `<div class="contract-doc">${partnerHeaderHTML()}${st.sections.map(s=>partnerSectionHTML(s,st.sections,true)).join('')}</div>`;
}

// ── Interactive tab ──────────────────────────────────────────────
function renderPartnership(){
  const out=$('partnership-output');if(!out)return;
  const st=partnerEnsure();
  const body=st.sections.map((sec,i)=>{
    const open=partnerEditing===sec.id;
    const btn=`<button class="pship-edit-btn" onclick="partnerEdit('${sec.id}')">✎ Edit</button>`;
    return `<div class="pship-point${open?' editing':''}" id="pship-${sec.id}">${open?'':btn}${open?partnerEditorHTML(sec,i,st.sections):partnerSectionHTML(sec,st.sections,false)}</div>`;
  }).join('');
  // Header with an editable date bar (the date is a detail, not a section).
  const [hd,dateBar]=partnerHeaderHTML().split('<div class="c-datebar">');
  const dateOpen=partnerEditing==='__date';
  const datePoint=`<div class="pship-point${dateOpen?' editing':''}" id="pship-__date">${dateOpen
    ?`<div class="c-sec-hd">Partnership period</div>${partnerField('partnership_start','Start date','date',partnerVal('agreement_date'))}${partnerField('partnership_until','Until','date')}
      <div class="pship-actions"><button class="pill-btn dark" onclick="partnerSaveDate()">Save</button><button class="pill-btn" onclick="partnerCancel()">Cancel</button></div>`
    :`<button class="pship-edit-btn" onclick="partnerEdit('__date')">✎ Edit</button><div class="c-datebar">${dateBar}`}</div>`;
  out.innerHTML=`<div class="contract-doc">${hd}${datePoint}${body}
    <div style="text-align:center;margin-top:18px;"><button class="pill-btn" onclick="partnerAddPoint()">+ Add point</button></div></div>`;
}

function partnerField(k,label,type='text',fallback=''){
  return `<label class="pship-lbl">${label}<input class="pship-in" type="${type}" data-pk="${k}" value="${pEsc(partnerEnsure().details[k]||fallback)}" placeholder=""></label>`;
}
function partnerSignatorySelect(){
  const cur=partnerEnsure().details.signatory;
  return `<label class="pship-lbl">Ubuntu signs as<select class="pship-in" data-pk="signatory">${Object.entries(PARTNER_SIGNATORIES).map(([k,v])=>`<option value="${k}"${k===cur?' selected':''}>${pEsc(v.name)} — ${pEsc(v.title)}</option>`).join('')}</select></label>`;
}
function partnerEditorHTML(sec,i,sections){
  const label=partnerSectionLabel(sec,sections);
  const actions=`<div class="pship-actions">
      <button class="pill-btn dark" onclick="partnerSave('${sec.id}')">Save</button>
      <button class="pill-btn" onclick="partnerCancel()">Cancel</button>
      ${sec.special?'':`<button class="pill-btn" style="margin-left:auto;color:#B04A3A;" onclick="partnerDelete('${sec.id}')">Delete point</button>`}
    </div>`;
  const titleIn=`<label class="pship-lbl">Heading<input class="pship-in" id="pship-title" value="${pEsc(sec.title)}"></label>`;
  const bodyIn=`<label class="pship-lbl">Text<textarea class="pship-in pship-ta" id="pship-body" rows="${Math.min(24,Math.max(4,String(sec.body).split('\n').length+2))}">${pEsc(sec.body)}</textarea></label>
    <div class="pship-hint">Blank line = new paragraph · "- " = bullet · "1. " = numbered · rows with "|" = table (first row is the header) · **bold** · {leader_name}, {valid_until} etc. are filled in automatically.</div>`;
  let extra='';
  if(sec.special==='parties'){
    extra=`<div class="pship-sub">Ubuntu</div>${partnerSignatorySelect()}${partnerField('ub_address','Address')}${partnerField('ub_phone','Official WhatsApp / phone')}${partnerField('ub_email','Official email')}
      <div class="pship-sub">Retreat Leader</div>
      ${partnerField('leader_name','Full name')}${partnerField('leader_company','Company / brand')}${partnerField('leader_address','Address')}${partnerField('leader_contact','Email / contact')}
      <div class="pship-sub">Leader's bank account (for commission)</div>
      ${partnerField('leader_bank_holder','Account holder')}${partnerField('leader_bank_name','Bank')}${partnerField('leader_bank_account','Account number / IBAN')}${partnerField('leader_bank_swift','BIC / SWIFT')}
      <div class="pship-sub">Dates</div>${partnerField('agreement_date','Agreement date','date')}${partnerField('valid_until','Offer valid until','date')}`;
    return `<div class="c-sec-hd">${pEsc(sec.title)}</div>${extra}${actions}`;
  }
  if(sec.special==='signatures')extra=`${partnerSignatorySelect()}${partnerField('agreement_date','Date (Ubuntu side)','date')}`;
  if(sec.id==='validity')extra=partnerField('valid_until','Offer valid until','date');
  return `<div class="c-sec-hd">${label}Editing</div>${titleIn}${bodyIn}${extra}${actions}`;
}

function partnerEdit(id){
  partnerEditing=id;renderPartnership();
  const el=$('pship-'+id);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});
}
function partnerCancel(){partnerEditing=null;renderPartnership();}
// Any saved change also becomes the template wording for new contracts.
function partnerTouched(){appTemplateSave('partnership',JSON.parse(JSON.stringify(partnerEnsure())));}
function partnerSave(id){
  const st=partnerEnsure();
  const sec=st.sections.find(s=>s.id===id);if(!sec)return;
  const t=$('pship-title'),b=$('pship-body');
  if(t)sec.title=t.value.trim()||sec.title;
  if(b)sec.body=b.value;
  document.querySelectorAll('#pship-'+id+' [data-pk]').forEach(el=>{st.details[el.dataset.pk]=el.value.trim();});
  partnerEditing=null;partnerTouched();renderPartnership();
}
function partnerSaveDate(){
  document.querySelectorAll('#pship-__date [data-pk]').forEach(el=>{partnerEnsure().details[el.dataset.pk]=el.value.trim();});
  partnerEditing=null;partnerTouched();renderPartnership();
}
function partnerDelete(id){
  if(!confirm('Delete this point from the contract?'))return;
  const st=partnerEnsure();
  st.sections=st.sections.filter(s=>s.id!==id);
  partnerEditing=null;partnerTouched();renderPartnership();
}
function partnerAddPoint(){
  const st=partnerEnsure();
  const id='custom_'+Date.now().toString(36);
  const sigIdx=st.sections.findIndex(s=>s.special==='signatures');
  const sec={id,numbered:true,title:'New Point',body:''};
  if(sigIdx>=0)st.sections.splice(sigIdx,0,sec);else st.sections.push(sec);
  partnerEdit(id);
}
function printPartnership(){
  const w=window.open('','_blank');
  const extra=`.c-sec{page-break-inside:avoid;}.c-parties{page-break-inside:avoid;}.c-sec ol{margin:0 0 9px 18px;font-size:12px;}.c-sec ol li{margin-bottom:3px;}`;
  w.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><title>Ubuntu Bali – Retreat Leader Partnership Agreement</title><link href="https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=Lora:ital,wght@0,400;0,500;0,600;1,400&display=swap" rel="stylesheet"><style>${CONTRACT_STYLES}${extra}</style></head><body>${buildPartnershipHTML()}<script>window.onload=function(){window.print();}<\/script></body></html>`);
  w.document.close();
}
