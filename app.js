const BOT="myktyel_bot"; // имя вашего бота без @
document.querySelectorAll("[data-bot]").forEach(a=>a.href="https://t.me/myktyel_bot"+BOT);
// Демо-данные. В рабочей версии список будет приходить из Telegram-бота.
const CUR="сом";
let CASES=[
 {id:1,name:"Айгерим, 34 года",city:"Бишкек",cat:"Лечение",need:"Операция маме",goal:180000,got:112000,txt:"У маме поставили диагноз, нужна срочная операция. Страховка покрывает меньше половины, остальное придётся оплатить самим.",card:"4169 0000 0000 0000",tg:"@aigerim_demo",c:"#1F6B4F"},
 {id:2,name:"Семья Асановых",city:"Ош",cat:"Жильё",need:"Ремонт крыши после бури",goal:90000,got:31000,txt:"Ветер сорвал крышу, в доме трое детей. Холода уже близко, нужны материалы и работа мастера.",card:"4169 1111 1111 1111",tg:"@asanov_demo",c:"#B5651D"},
 {id:3,name:"Эрлан, 17 лет",city:"Каракол",cat:"Образование",need:"Оплата первого курса",goal:60000,got:54000,txt:"Эрлан поступил на бюджет не прошёл, а на контракт не хватает денег. Подрабатывает, но собрать всё сам не успевает.",card:"4169 2222 2222 2222",tg:"@erlan_demo",c:"#3A6EA5"},
 {id:4,name:"Нурия, мама двоих детей",city:"Джалал-Абад",cat:"Семья",need:"Еда и одежда на зиму",goal:40000,got:12000,txt:"После потери работы семья живёт на одно пособие. Нужны тёплые вещи детям и продукты на ближайшие месяцы.",card:"4169 3333 3333 3333",tg:"@nuria_demo",c:"#8A4F7D"},
 {id:5,name:"Бакыт, 62 года",city:"Талас",cat:"Лечение",need:"Лекарства на три месяца",goal:35000,got:35000,txt:"Пенсии хватает только на оплату квартиры. Лекарства от сердца стоят дороже, чем он может себе позволить.",card:"4169 4444 4444 4444",tg:"@bakyt_demo",c:"#1F6B4F"},
 {id:6,name:"Малика, 9 лет",city:"Бишкек",cat:"Образование",need:"Слуховой аппарат",goal:75000,got:20000,txt:"Девочка плохо слышит и не успевает в школе. Слуховой аппарат поможет ей учиться наравне с остальными.",card:"4169 5555 5555 5555",tg:"@malika_demo",c:"#3A6EA5"}
];
const $=s=>document.querySelector(s), fmt=n=>n.toLocaleString("ru-RU");
const X={1:{addr:"Бишкек, ул. Примерная, 12 (демо)",ll:[42.8746,74.5698],bank:"МБанк",by:"Рассказала соседка",ph:"+996 555 100 101",wa:"+996 555 100 101",tg:"@aigerim_demo",pend:5000,up:[["5 дек","Получено 20 000 сом наличными, подтвердила Айгерим"],["1 дек","Историю проверил волонтёр"]]},
2:{addr:"Ош, ул. Примерная, 5 (демо)",ll:[40.5283,72.7985],bank:"О!Банк",by:"Рассказал сам",ph:"+996 700 200 202",wa:"+996 700 200 203",tg:null,pend:0,up:[["4 дек","Получено 10 000 сом переводом"]]},
3:{addr:"Каракол, ул. Примерная, 8 (демо)",ll:[42.4907,78.3936],bank:"Optima Bank",by:"Рассказала учительница",ph:"+996 770 300 303",wa:"+996 770 300 303",tg:"@erlan_demo",pend:3000,up:[["6 дек","Получено 4 000 сом, подтвердил Эрлан"]]},
4:{addr:null,bank:null,by:"Рассказала сама",ph:"+996 555 400 404",wa:"+996 555 400 405",tg:null,card:null,pend:0,up:[["2 дек","Получено 6 000 сом наличными, подтвердила Нурия"]]},
5:{addr:"Талас, ул. Примерная, 3 (демо)",ll:[42.5228,72.2428],bank:"Элкарт",by:"Рассказал сосед",ph:"+996 700 500 505",wa:"+996 700 500 505",tg:null,pend:0,up:[["3 дек","Цель собрана. Спасибо всем!"]]},
6:{addr:"Бишкек, мкр Примерный, 21 (демо)",ll:[42.88,74.61],bank:"МБанк",by:"Рассказала классная руководительница",ph:"+996 770 600 606",wa:"+996 770 600 607",tg:"@malika_mama_demo",pend:0,up:[["5 дек","Получено 5 000 сом переводом"]]}};
CASES.forEach(c=>Object.assign(c,X[c.id]));
let cat="Все";
function buildFilters(){const cats=["Все",...new Set(CASES.map(c=>c.cat))];;$("#filters").innerHTML=cats.map(c=>`<button class="chip" aria-pressed="${c===cat}">${c}</button>`).join("")}
$("#filters").onclick=e=>{const b=e.target.closest(".chip");if(!b)return;cat=b.textContent;
 document.querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));render()};
function render(){
 const list=CASES.filter(c=>cat==="Все"||c.cat===cat);
 $("#grid").innerHTML=list.length?list.map((c,i)=>{const p=Math.round(c.got/c.goal*100);
  return `<article class="case" style="animation-delay:${i*70}ms">
  <div class="top">${av(c)}<div><h3>${c.name}</h3><div class="meta">${c.city}</div></div></div>
  <span class="tag">${c.cat}</span><p><b style="color:var(--ink)">${c.need}.</b> ${c.txt.slice(0,70)}…</p>
  ${bar(c)}
  <div class="sum"><span>Собрано <b>${fmt(c.got)} ${CUR}</b></span><span>из ${fmt(c.goal)}</span></div>
  <button class="btn" data-id="${c.id}">${p>=100?"Цель собрана":"Помочь"}</button></article>`}).join(""):`<p class="empty">В этой категории пока нет историй.</p>`;
 grow();
}
load();
$("#grid").onclick=e=>{const b=e.target.closest("[data-id]");if(b)open(+b.dataset.id)};
function open(id,ok){const c=CASES.find(x=>x.id===id),p=Math.round(c.got/c.goal*100);
 $("#modal").innerHTML=`${av(c)}${c.photo?`<img class="pic" src="${c.photo}" alt="">`:""}<h3 id="mt">${c.name}</h3><div class="meta">${c.city} · ${c.cat}. ${c.by}</div>
 <p>${c.txt}</p>${bar(c)}
 <div class="sum" style="margin-top:8px"><span>Собрано <b>${fmt(c.got)} ${CUR}</b></span><span>из ${fmt(c.goal)}</span></div>
 <div class="note" style="margin-top:6px">Сплошная полоса: подтверждено получателем. Штрихи: ${c.pend?fmt(c.pend)+" "+CUR+" ждёт подтверждения":"ждущих подтверждения сумм нет"}.</div>
 <div class="req">${c.card?`<div><span>${c.bank||"Карта"}</span><code>${c.card}</code></div>`:`<div><span>Передача</span><code>Лично, наличными</code></div>`}
 ${c.card?`<div><span></span><button class="mini" id="cp">Скопировать номер карты</button></div>`:""}</div>
 ${ok?`<p class="ok">Спасибо! Отметка отправлена получателю на подтверждение.</p>`:""}
 <div class="ct"><a class="ph" href="tel:+${d(c.ph)}">Позвонить</a>${c.wa?`<a class="wa" href="https://wa.me/${d(c.wa)}" target="_blank" rel="noopener">WhatsApp</a>`:""}${c.tg?`<a class="tgl" href="https://t.me/${c.tg.slice(1)}" target="_blank" rel="noopener">Telegram</a>`:""}</div>
 <div class="note">${c.ph}${c.tg?"":". Telegram автор не указал"}</div>
 ${addr(c)}<ul class="ups">${c.up.map(u=>`<li><b>${u[0]}</b> ${u[1]}</li>`).join("")}</ul>
 <a class="btn sun" style="display:block;text-align:center" href="https://t.me/${BOT}?start=help_${c.id}" target="_blank" rel="noopener">Я помог(ла)</a><p class="note" style="margin-top:8px">Откроется Telegram-бот: укажите сумму, и получатель подтвердит.</p>
 <p class="note">Перевод идёт напрямую человеку. Мы не берём комиссию и не видим ваши деньги.</p>
 <button class="btn ghost" id="cl" style="width:100%;margin-top:8px">Закрыть</button>`;
 $("#ov").classList.add("open");document.documentElement.classList.add("lock");grow();
 if($("#cp"))$("#cp").onclick=async e=>{try{await navigator.clipboard.writeText(c.card.replace(/\s/g,""))}catch(x){}e.target.textContent="Номер скопирован"};
 $("#cl").onclick=close}
function close(){$("#ov").classList.remove("open");document.documentElement.classList.remove("lock")}
$("#ov").onclick=e=>{if(e.target.id==="ov")close()};
addEventListener("keydown",e=>{if(e.key==="Escape")close()});

// счётчики и появление чата
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;io.unobserve(e.target);
 if(e.target.id==="chat")e.target.classList.add("show");
 else{const el=e.target,n=+el.dataset.n,t=performance.now();
  (function f(now){const k=Math.min(1,(now-t)/1400);el.textContent=fmt(Math.round(n*(1-Math.pow(1-k,3))));if(k<1)requestAnimationFrame(f)})(t)}}),{threshold:.4});
document.querySelectorAll("[data-n],#chat").forEach(x=>io.observe(x));

const d=p=>(p||"").replace(/\D/g,"");
function addr(c){if(!c.addr)return `<p class="note">Адрес скрыт по просьбе человека. Уточните его по телефону.</p>`;
const q=encodeURIComponent(c.addr+", "+c.city),ll=c.ll&&c.ll.length==2;
const g=ll?`https://www.google.com/maps/dir/?api=1&destination=${c.ll[0]},${c.ll[1]}`:`https://www.google.com/maps/search/?api=1&query=${q}`;
const t=ll?`https://2gis.kg/geo/${c.ll[1]},${c.ll[0]}`:`https://2gis.kg/search/${q}`;
return `<div class="adr"><b>${c.addr}</b><div class="ct"><a class="mp" href="${g}" target="_blank" rel="noopener">Маршрут в Google Картах</a><a class="mp" href="${t}" target="_blank" rel="noopener">Открыть в 2ГИС</a></div></div>`}
function bar(c){const f=x=>Math.min(100,Math.round(x/c.goal*100));return `<div class="bar"><i class="pe" data-p="${f(c.got+(c.pend||0))}"></i><i class="cf" data-p="${f(c.got)}"></i></div>`}
function grow(){requestAnimationFrame(()=>setTimeout(()=>document.querySelectorAll(".bar i").forEach(i=>i.style.width=i.dataset.p+"%"),80))}
function boom(){for(let i=0;i<46;i++){const s=document.createElement("span");s.className="cf2";const a=Math.random()*6.28,r=120+Math.random()*220;s.style.cssText=`--x:${Math.cos(a)*r}px;--y:${Math.sin(a)*r-80}px;--r:${Math.random()*720}deg;background:${["#F0B429","#1F6B4F","#E5484D","#3A6EA5"][i%4]}`;document.body.appendChild(s);setTimeout(()=>s.remove(),1500)}}
const ev=[["Азамат","Айгерим","2 000"],["Аноним","Семье Асановых","5 000"],["Диана","Эрлану","1 500"],["Тимур","Малике","10 000"],["Аноним","Нурие","3 000"]];
$("#tk").innerHTML=ev.concat(ev).map(e=>`<span><i>♥</i><b>${e[0]}</b> помог(ла) ${e[1]} на ${e[2]} сом</span>`).join("");
let sh='<circle r="30" fill="var(--sun)"/>';for(let i=0;i<40;i++){const a=i*Math.PI/20;sh+=`<line x1="${Math.cos(a)*42}" y1="${Math.sin(a)*42}" x2="${Math.cos(a)*70}" y2="${Math.sin(a)*70}"/>`}$("#sun").innerHTML=sh;
// плывущие сердечки на фоне
const H=$("#hearts");for(let i=0;i<9;i++){const s=document.createElement("span");s.textContent="♥";
 s.style.cssText=`left:${Math.random()*100}%;font-size:${14+Math.random()*18}px;animation-duration:${14+Math.random()*14}s;animation-delay:${-Math.random()*20}s`;H.appendChild(s)}

// ---- данные с сервера: бот обновляет data/stories.json ----
function av(c){return `<div class="av" style="background:${c.c}">${c.photo?`<img src="${c.photo}" alt="" loading="lazy">`:c.name[0]}</div>`}
function showFeed(f){$("#tk").innerHTML=f.concat(f).map(e=>`<span><i>♥</i><b>${e.n}</b> помог(ла) ${e.to} на ${fmt(e.s)} сом</span>`).join("")}
function showStats(s){const el=document.querySelectorAll("[data-n]");[s.stories,s.help].forEach((n,i)=>{el[i].dataset.n=n;if(el[i].textContent!=="0")el[i].textContent=fmt(n)})}
async function load(){
 const PAL=["#1F6B4F","#B5651D","#3A6EA5","#8A4F7D","#2F7D8C","#9A5B3C"];
 try{const r=await fetch("data/stories.json?"+Date.now(),{cache:"no-store"});
  if(r.ok){const j=await r.json();CASES=j.stories||[];if(j.feed&&j.feed.length)showFeed(j.feed);if(j.stats)showStats(j.stats)}}catch(e){}
 CASES.forEach(c=>{c.c=c.c||PAL[c.id%PAL.length];c.up=c.up||[];c.by=c.by||"";c.name=c.name||"Без имени"});
 buildFilters();render();
}

