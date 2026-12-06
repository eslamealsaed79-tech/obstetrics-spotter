'use strict';
// Independent oral revision deck. Practical modes and progress stay unchanged.
const oralLectures=[
 {id:'1',label:'Lecture 1',title:'Physiology of Pregnancy I',desc:'مراحل الحمل • الأغشية والسوائل الجنينية • الحبل السري',file:'Obstetrics Lec1.pdf'},
 {id:'2',label:'Lecture 2',title:'Physiology of Pregnancy II',desc:'المشيمة وتصنيفاتها ووظائفها',file:'Obstetrics Lec2.pdf'},
 {id:'34',label:'Lectures 3 & 4',title:'Disturbances Arising from the Fetus',desc:'التخصيب والتوائم • التشوهات • موت الجنين',file:'L.3 & 4 Weladaa (5 year).pdf'},
 {id:'6',label:'Lecture 6',title:'Disturbances Arising from the Dam',desc:'اضطرابات الحمل • Prolapse • Uterine torsion',file:'L.6 Weladaa (5 General).pdf'}
];
let oralProgress={};
try { oralProgress=JSON.parse(localStorage.getItem('ost-oral-v1'))||{}; } catch {}
let oralFilter='all',oralScope='quick',oralOrder='section',oralSession=null;
const oralStatus=c=>oralProgress[c.id]||'new';
function oralSave(){try{localStorage.setItem('ost-oral-v1',JSON.stringify(oralProgress))}catch{}}
const oralLecture=c=>oralLectures.find(l=>l.id===c.lecture);
function oralPool(){return ORAL_CARDS.filter(c=>(oralFilter==='all'||c.lecture===oralFilter)&&(oralScope==='all'||(oralScope==='quick'&&c.priority)||(oralScope==='review'&&oralStatus(c)==='review')||(oralScope==='new'&&oralStatus(c)==='new')))}
function oralHome(reset=true){
 openView('oral');
 if(reset){oralFilter='all';oralScope='quick';oralOrder='section'}
 oralRenderSetup();
}
function oralRenderSetup(){
 const pool=oralPool(),known=ORAL_CARDS.filter(c=>oralStatus(c)==='known').length,review=ORAL_CARDS.filter(c=>oralStatus(c)==='review').length;
 main.innerHTML=`<div class="oral-shell">
 <section class="oral-hero"><div><span class="eyebrow">ORAL EXAM • QUICK REVISION</span><h1>الشفوي من غير حفظ كتير.</h1><p>افهم الفكرة واتدرب تشرحها للدكتور. سؤال على وش الكارت، وإجابة قصيرة بالمصري بالمصطلحات العلمية، ومعاها نقطة للنقاش على الضهر.</p><div class="miniStats"><span>${ORAL_CARDS.length} Flashcards</span><span>${oralLectures.length} ملفات محاضرات</span><span>${known} متقنة • ${review} للمراجعة</span></div></div><div class="oral-hero-art" aria-hidden="true"><div class="oral-deck-back"></div><div class="oral-deck-front"><small>ORAL EXAM</small><b>Q ↔ A</b><span>Understand, don't memorize.</span></div></div></section>
 <div class="heading"><h2>اختار المحاضرة</h2><p>الاختيار بيحدد الكروت اللي هتظهر في الجولة</p></div>
 <div class="oral-lectures"><button class="oral-lecture ${oralFilter==='all'?'active':''}" data-oral-lecture="all"><b>كل المحاضرات</b><small>${ORAL_CARDS.length} كارت</small></button>${oralLectures.map(l=>{let group=ORAL_CARDS.filter(c=>c.lecture===l.id);return `<button class="oral-lecture ${oralFilter===l.id?'active':''}" data-oral-lecture="${l.id}"><span class="pill">${l.label}</span><b dir="ltr">${l.title}</b><span class="hint">${l.desc}</span><small>${group.length} كارت • ${group.filter(c=>oralStatus(c)==='known').length} متقن</small></button>`}).join('')}</div>
 <div class="panel oral-settings"><div><label>اختار نوع الجولة</label><div class="chips">${[['quick','مراجعة سريعة'],['all','كل الكروت'],['review','محتاج أراجع'],['new','كروت جديدة']].map(([v,t])=>`<button data-oral-scope="${v}" class="chip ${oralScope===v?'active':''}" aria-pressed="${oralScope===v}">${t}</button>`).join('')}</div><p class="hint">${oralScope==='quick'?'أهم الكروت اللي تديك فكرة عامة بسرعة.':oralScope==='all'?'مراجعة أشمل، لكن الإجابات مختصرة.':oralScope==='review'?'الكروت اللي علمت عليها محتاجة مراجعة.':'الكروت اللي لسه ما قيّمتهاش.'}</p><label>الترتيب</label><div class="chips">${[['section','ترتيب المحاضرات'],['random','عشوائي']].map(([v,t])=>`<button data-oral-order="${v}" class="chip ${oralOrder===v?'active':''}" aria-pressed="${oralOrder===v}">${t}</button>`).join('')}</div></div><button class="btn primary oral-start" id="oralBegin" ${pool.length?'':'disabled'}>ابدأ المراجعة • ${pool.length} كارت ←</button>${!pool.length?'<p class="hint">مفيش كروت بالاختيار ده. جرّب «كل الكروت».</p>':''}</div>
 <div class="oral-tip"><b>💡 طريقة المذاكرة:</b> حاول تقول الإجابة بصوتك في 30–60 ثانية، وبعدها اقلب الكارت، وقارن كلامك بالفكرة الأساسية. مش مطلوب تحفظ الصياغة بالحرف.</div>
 </div>`;
 document.querySelectorAll('[data-oral-lecture]').forEach(b=>{b.setAttribute('aria-pressed',String(b.dataset.oralLecture===oralFilter));b.onclick=()=>{oralFilter=b.dataset.oralLecture;oralRenderSetup()}});
 document.querySelectorAll('[data-oral-scope]').forEach(b=>b.onclick=()=>{oralScope=b.dataset.oralScope;oralRenderSetup()});
 document.querySelectorAll('[data-oral-order]').forEach(b=>b.onclick=()=>{oralOrder=b.dataset.oralOrder;oralRenderSetup()});
 $('oralBegin').onclick=()=>{const cards=oralPool();if(!cards.length)return;oralBegin(oralOrder==='random'?shuffled(cards):cards)};
}
function oralBegin(cards){oralSession={cards,index:0,revealed:new Set(),rated:{}};openView('oral-study');oralRenderCard();}
function oralMove(index){if(index>=oralSession.cards.length){oralResults();return}if(index<0)return;oralSession.index=index;oralRenderCard();window.scrollTo({top:0,behavior:'instant'})}
function oralRate(card,grade){oralProgress[card.id]=grade;oralSession.rated[card.id]=grade;oralSave();oralMove(oralSession.index+1)}
function oralRenderCard(){
 const {cards,index,revealed}=oralSession,c=cards[index],isBack=revealed.has(c.id),l=oralLecture(c);
 main.innerHTML=`<div class="oral-shell oral-study">
 <div class="stationbar"><div class="row"><button class="btn" id="oralExit">→ المحاضرات</button><span class="count">كارت ${index+1} / ${cards.length}</span></div><span class="pill">${l.label}</span></div>
 <div class="meter"><i style="width:${100*(index+1)/cards.length}%"></i></div>
 <article class="oral-flash ${isBack?'oral-revealed':''}">
 <div class="oral-flash-label"><span class="pill">${isBack?'ANSWER':'QUESTION'}</span><span dir="ltr">${escapeHtml(c.topic)}</span></div>
 <h1 dir="auto">${escapeHtml(c.question)}</h1>
 ${isBack?`<section class="oral-answer"><div class="oral-kicker">إجابة تقدر تقولها للدكتور</div><p dir="auto">${escapeHtml(c.answer)}</p></section><section class="oral-follow"><div class="oral-kicker">لو الدكتور حب يكمل معاك</div><p dir="auto">${escapeHtml(c.followup)}</p></section><div class="source" dir="ltr">Source: ${escapeHtml(l.file)} • PDF pp. ${escapeHtml(c.pages)}</div>`:`<p class="oral-prompt">فكّر في الإجابة أو قولها بصوتك، واقلب الكارت لما تكون جاهز.</p><div class="oral-turn" aria-hidden="true">↻</div>`}
 </article>
 <div class="oral-actions">${isBack?`<button class="btn good" id="oralKnown">✓ عرفتها</button><button class="btn danger" id="oralReview">↻ محتاج أراجع</button><button class="btn" id="oralHide">إخفاء الإجابة</button>`:`<button class="btn primary" id="oralReveal">إظهار الإجابة ↻</button>`}</div>
 <div class="oral-nav"><button class="btn" id="oralPrev" ${index===0?'disabled':''}>→ السابق</button><span class="hint">${oralStatus(c)==='known'?'متقن':oralStatus(c)==='review'?'محتاج مراجعة':'لم يتم تقييمه'}</span><button class="btn" id="oralNext">${index===cards.length-1?'إنهاء الجولة':'التالي ←'}</button></div></div>`;
 $('oralExit').onclick=()=>oralHome(false);
 $('oralPrev').onclick=()=>oralMove(index-1);
 $('oralNext').onclick=()=>oralMove(index+1);
 if(isBack){
  $('oralKnown').onclick=()=>oralRate(c,'known');$('oralReview').onclick=()=>oralRate(c,'review');
  $('oralHide').onclick=()=>{revealed.delete(c.id);oralRenderCard()};
 } else $('oralReveal').onclick=()=>{revealed.add(c.id);oralRenderCard()};
}
function oralResults(){
 const {cards,rated}=oralSession,known=cards.filter(c=>rated[c.id]==='known').length,review=cards.filter(c=>rated[c.id]==='review');
 openView('oral-results');main.innerHTML=`<div class="panel oral-finish"><span class="pill">ORAL ROUND COMPLETE</span><h1>عاش! خلصت الجولة.</h1><p>الهدف إنك تعرف تتكلم عن كل فكرة، مش تحفظها بالنص.</p><div class="row" style="justify-content:center"><span class="pill">${cards.length} كارت</span><span class="pill">${known} عرفتها</span><span class="pill">${review.length} محتاج أراجع</span><span class="pill">${cards.length-known-review.length} بدون تقييم</span></div><div class="oral-actions"><button class="btn primary" id="oralBack">رجوع للمحاضرات</button><button class="btn" id="oralRetry" ${review.length?'':'disabled'}>راجع اللي صعب عليك (${review.length})</button><button class="btn" id="oralAgain">أعد الجولة</button></div></div>`;
 $('oralBack').onclick=()=>oralHome(false);$('oralRetry').onclick=()=>oralBegin(review);$('oralAgain').onclick=()=>oralBegin(cards);
}
$('navOral').onclick=()=>askLeave(()=>oralHome());
