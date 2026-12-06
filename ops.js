'use strict';
let opsFilter='all',opsQuery='';
function opsHome(reset=true){
 openView('operations');
 if(reset){opsFilter='all';opsQuery=''}
 main.innerHTML=`<div class="ops-shell">
 <section class="ops-hero"><div><span class="eyebrow">ILLUSTRATED EXAM NOTES • OBSTETRICAL OPERATIONS</span><h1>العمليات في كام نقطة.</h1><p>كل عملية معاها صور، تعريف وIndications لو موجودة، وخطوات قصيرة بالإنجليزي تقدر تكتبها في الامتحان. وفي الآخر مفتاح حفظ بالمصري.</p><div class="miniStats"><span>${OP_CARDS.length} موضوع</span><span>4 مجموعات</span><span>صور من المنهج</span></div></div><div class="ops-hero-art" aria-hidden="true"> <span>01</span><b>Definition</b><span>02</span><b>Steps</b><span>03</span><b>Recall</b></div></section>
 <div class="ops-filters"><div class="chips ops-chips"><button class="chip active" data-ops-filter="all">الكل • ${OP_CARDS.length}</button>${OPS_GROUPS.map(g=>`<button class="chip" data-ops-filter="${g.id}">${g.title} • ${OP_CARDS.filter(c=>c.g===g.id).length}</button>`).join('')}</div><label class="ops-search-label" for="opsSearch">ابحث عن عملية</label><input id="opsSearch" type="search" placeholder="مثلاً: Rotation, German, Hock..." value="${escapeHtml(opsQuery)}"><div class="hint" id="opsCount" aria-live="polite"></div></div>
 <div id="opsList"></div><aside class="oral-tip"><b>ملحوظة:</b> دي إجابات مختصرة للمذاكرة، والصور التوضيحية من السكاشن والمحاضرة أو من محطات الموقع. مش دليل لإجراء عمليات على الحيوانات؛ التدخل البيطري لازم يكون تحت إشراف متخصص.</aside>
 </div>`;
 document.querySelectorAll('[data-ops-filter]').forEach(b=>b.onclick=()=>{opsFilter=b.dataset.opsFilter;opsList()});
 $('opsSearch').oninput=e=>{opsQuery=e.target.value;opsList()};
 opsList();
}
function opsList(){
 const q=opsQuery.trim().toLowerCase();
 const filtered=OP_CARDS.filter(c=>(opsFilter==='all'||c.g===opsFilter)&&(!q||[c.title,c.ar,c.def,c.ind,c.tip,c.steps.join(' ')].filter(Boolean).join(' ').toLowerCase().includes(q)));
 document.querySelectorAll('[data-ops-filter]').forEach(b=>{const active=b.dataset.opsFilter===opsFilter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 $('opsCount').textContent=filtered.length+' موضوع';
 $('opsList').innerHTML=filtered.length?OPS_GROUPS.map(g=>{const group=filtered.filter(c=>c.g===g.id);return group.length?`<section class="ops-group"><div class="heading"><div><span class="eyebrow">${escapeHtml(g.ar)}</span><h2 dir="ltr">${escapeHtml(g.title)}</h2></div><span class="pill">${group.length}</span></div><div class="ops-grid">${group.map(c=>`<button class="ops-tile" data-op-id="${c.id}"><div class="ops-thumb"><img loading="lazy" src="${c.images[0].src}" alt="${escapeHtml(c.images[0].caption)}"><span>${c.images.length} صور</span></div><div class="ops-tile-body"><strong dir="ltr">${escapeHtml(c.title)}</strong><p>${escapeHtml(c.ar)}</p><div class="ops-tile-bottom"><span class="hint">${c.steps.length} نقاط</span><span class="go">افتح العملية ←</span></div></div></button>`).join('')}</div></section>`:''}).join(''):'<div class="panel"><p>ملقيناش عملية بالاسم ده. جرّب كلمة تانية أو اختار الكل.</p></div>';
 document.querySelectorAll('[data-op-id]').forEach(b=>b.onclick=()=>opsDetail(b.dataset.opId));
}
function opsAnswer(c){return [c.title,'Definition: '+c.def,c.ind&&'Indications: '+c.ind,c.contra&&'Contraindications: '+c.contra,'Steps:',...c.steps.map((s,i)=>(i+1)+'. '+s)].filter(Boolean).join('\n')}
function opsDetail(id){
 const c=OP_CARDS.find(x=>x.id===id);if(!c){opsHome(false);return}
 openView('operations-detail');
 const group=OPS_GROUPS.find(x=>x.id===c.g),i=OP_CARDS.indexOf(c);
 main.innerHTML=`<div class="ops-shell ops-detail">
 <div class="stationbar"><button class="btn" id="opsBack">→ العمليات</button><span class="pill">${escapeHtml(group.title)}</span><span class="count">${i+1} / ${OP_CARDS.length}</span></div>
 <header class="ops-detail-head"><span class="eyebrow">EXAM ANSWER • ${escapeHtml(c.source)}</span><h1 dir="ltr">${escapeHtml(c.title)}</h1><p>${escapeHtml(c.ar)}</p></header>
 <div class="ops-detail-layout">
 <article class="panel ops-answer"><div class="ops-answer-title"><b>الإجابة اللي تكتبها في الامتحان</b><button class="btn" id="opsCopy">نسخ الإجابة</button></div>
 <div class="ops-english" dir="ltr"><span class="ops-kicker">DEFINITION</span><p>${escapeHtml(c.def)}</p>${c.ind?`<span class="ops-kicker">INDICATIONS</span><p>${escapeHtml(c.ind)}</p>`:''}${c.contra?`<span class="ops-kicker">CONTRAINDICATIONS</span><p>${escapeHtml(c.contra)}</p>`:''}
 <span class="ops-kicker">PROCEDURE / EXAM POINTS</span><ol>${c.steps.map(s=>`<li>${escapeHtml(s)}</li>`).join('')}</ol></div>
 <div class="ops-memory"><b>مفتاح الحفظ بالمصري</b><p dir="auto">${escapeHtml(c.tip)}</p></div>
 </article>
 <aside class="ops-gallery panel"><div class="ops-answer-title"><b>صور العملية</b><span class="hint">اضغط للتكبير</span></div><div class="ops-photos">${c.images.map((im,n)=>`<figure><button class="ops-zoom" data-ops-image="${n}" aria-label="تكبير الصورة"><img loading="lazy" src="${im.src}" alt="${escapeHtml(im.caption)}"><span>⤢</span></button><figcaption dir="ltr">${escapeHtml(im.caption)}</figcaption></figure>`).join('')}</div></aside>
 </div>
 <div class="ops-bottom"><button class="btn" id="opsPrev" ${i===0?'disabled':''}>→ العملية السابقة</button><button class="btn" id="opsBackBottom">كل العمليات</button><button class="btn primary" id="opsNext" ${i===OP_CARDS.length-1?'disabled':''}>العملية التالية ←</button></div>
 <div class="hint">المصدر: <span dir="ltr">${escapeHtml(c.source)}</span> • ملخص للمذاكرة وليس بروتوكولًا ميدانيًا.</div></div>`;
 $('opsBack').onclick=$('opsBackBottom').onclick=()=>opsHome(false);
 $('opsPrev').onclick=()=>{if(i>0)opsDetail(OP_CARDS[i-1].id)};
 $('opsNext').onclick=()=>{if(i<OP_CARDS.length-1)opsDetail(OP_CARDS[i+1].id)};
 document.querySelectorAll('[data-ops-image]').forEach(b=>b.onclick=()=>{const im=c.images[Number(b.dataset.opsImage)];$('zoomImage').src=im.src;$('zoomImage').alt=im.caption;$('zoomDialog').showModal()});
 $('opsCopy').onclick=async()=>{try{await navigator.clipboard.writeText(opsAnswer(c));$('opsCopy').textContent='تم النسخ ✓'}catch{$('opsCopy').textContent='حدد النص وانسخه'}};
}
$('navOps').onclick=()=>askLeave(opsHome);
