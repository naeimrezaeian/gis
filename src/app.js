const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const st=s=>`<i class="st ${s}"></i>`;
const node=(id,x,y,w,h,t)=>`<button class="n" data-id="${id}" data-s="${N[id].s}" style="--c:${BL[N[id].b].c};left:${x}px;top:${y}px;width:${w}px;height:${h}px">${t||N[id].t}${st(N[id].s)}</button>`;
const legend=(x,y)=>`<div class="legend" style="left:${x}px;top:${y}px">${Object.entries(STAT).map(([k,v])=>`<span>${st(k)}${v}</span>`).join('')}</div>`;
const TT=['Титул','Общая схема','Сбор данных','Живые данные','Слои ГИС','ГНСС и ГИС','Модели ИИ','Пилотный участок','Итоги'];
const stage=$('#stage');
/* ===== рамка листа ===== */
{let s='';for(let x=40;x<1580;x+=40)s+=`<path d="M${x} 0v${x%200?5:10}M${x} 880v-${x%200?5:10}"/>`;for(let y=40;y<880;y+=40)s+=`<path d="M0 ${y}h${y%200?5:10}M1580 ${y}h-${y%200?5:10}"/>`;$('#frame').innerHTML=`<svg viewBox="0 0 1580 880" stroke="#13242c" stroke-width="1.3">${s}</svg>`}
const S=TT.map((t,i)=>{const e=el(`<section class="scene" id="s${i}" aria-label="${t}"></section>`);stage.insertBefore(e,$('#frame'));return e});
const head=(t,p)=>`<div class="head"><h2>${t}</h2><p>${p}</p></div>`;
/* ===== 1. общая схема ===== */
const block=(b,x,y,w,h,inner,go)=>`<div class="blk" data-b="${b}" style="--c:${BL[b].c};left:${x}px;top:${y}px;width:${w}px;height:${h}px"><div class="bt"><span>${BL[b].n}</span>${go!=null?`<a role="button" tabindex="0" data-go="${go}">подробнее</a>`:''}</div>${inner}</div>`;
{const c=[12,169,326],w=150;let g=node('g_alg',12,40,464,36);
 g+=['g_up','g_p1','g_res','g_pt'].map((id,i)=>node(id,c[0],86+i*62,w,52)).join('')+node('g_evi',c[1],86,307,52)+['g_col','g_p2','g_ser'].map((id,i)=>node(id,c[1],148+i*62,w,52)).join('')+['g_arc','g_map','g_vel'].map((id,i)=>node(id,c[2],148+i*62,w,52)).join('');
 let s=node('s_aoi',c[0],40,w,56)+node('s_list',c[1],40,w,56)+node('s_own',c[2],40,w,56)+node('s_an',c[0],112,307,56)+node('s_prep',c[2],112,w,56)+node('s_ten',c[0],184,307,56)+node('s_vel',c[2],184,w,56)+['s_dil','s_shr','s_msk','s_def'].map((id,i)=>node(id,12+i*117.6,256,111,62)).join('');
 S[1].innerHTML=head('Общая блок-схема','Точки показывают движение данных. Нажмите на элемент или на «подробнее» в заголовке блока.')
 +block('gnss',8,64,488,340,g,5)+block('strain',8,424,488,332,s)
 +block('data',578,64,340,340,['d_fmt','d_col','d_db','d_api'].map((id,i)=>node(id,12,46+i*72,314,58)).join(''),2)
 +block('ai',578,424,340,332,['a_1','a_2','a_3','a_4','a_5','a_gate'].map((id,i)=>node(id,12,40+i*48,314,40)).join(''),6)
 +block('base',1000,64,544,340,['l_base','l_rel','l_geo','l_flt','l_eq','l_cmt','l_sta','l_load','l_sar','l_dev'].map((id,i)=>node(id,12+(i%2)*264,42+(i>>1)*58,254,48)).join(''),4)
 +block('calc',1000,424,544,226,['c_an','c_fc','c_pr','c_st','c_df'].map((id,i)=>node(id,12,42+i*36,518,31)).join(''),4)
 +block('out',1000,664,544,94,['o_map','o_rep','o_ex'].map((id,i)=>node(id,12+i*175,40,168,44)).join(''),3)
 +legend(8,771).replace('class="legend"','class="legend tight"')+`<button class="btn pri" id="tour" style="position:absolute;right:8px;top:2px;padding:8px 16px">Пройти путь данных</button><svg class="wires" viewBox="0 0 1552 798" fill="none"></svg>`;}
/* провода: координаты берутся из самих элементов */
const box=(sc,id)=>{const e=$(`.n[data-id="${id}"]`,sc);if(!e)return;let x=0,y=0,q=e;while(q&&q!==sc){x+=q.offsetLeft+(q!==e?q.clientLeft:0);y+=q.offsetTop+(q!==e?q.clientTop:0);q=q.offsetParent}return{x,y,w:e.offsetWidth,h:e.offsetHeight,cx:x+e.offsetWidth/2,cy:y+e.offsetHeight/2}};
const route=(a,b)=>{const ox=Math.min(a.x+a.w,b.x+b.w)-Math.max(a.x,b.x),oy=Math.min(a.y+a.h,b.y+b.h)-Math.max(a.y,b.y);
 if(oy>8){const y=Math.max(a.y,b.y)+oy/2;return a.cx<b.cx?`M${a.x+a.w} ${y}H${b.x-3}`:`M${a.x} ${y}H${b.x+b.w+3}`}
 if(ox>8){const x=Math.max(a.x,b.x)+ox/2;return a.cy<b.cy?`M${x} ${a.y+a.h}V${b.y-3}`:`M${x} ${a.y}V${b.y+b.h+3}`}
 const m=a.cx<b.cx?(a.x+a.w+b.x)/2:(a.x+b.x+b.w)/2;return a.cx<b.cx?`M${a.x+a.w} ${a.cy}H${m}V${b.cy}H${b.x-3}`:`M${a.x} ${a.cy}H${m}V${b.cy}H${b.x+b.w+3}`};
document.body.append(el('<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8Z" fill="context-stroke"/></marker><marker id="af" viewBox="0 0 8 8" refX="6" refY="4" markerUnits="userSpaceOnUse" markerWidth="15" markerHeight="15" orient="auto"><path d="M0 0L8 4L0 8Z" fill="context-stroke"/></marker></defs></svg>'));const mk='';
const thin=(d,c)=>`<path d="${d}" stroke="${c}" stroke-width="1.7" marker-end="url(#ar)"/>`;
const fat=(d,c,n=3,t=4)=>`<path d="${d}" stroke="${c}" stroke-width="3.5" opacity=".35"/><path d="${d}" stroke="${c}" stroke-width="1" marker-end="url(#af)"/>`+(calm?'':Array.from({length:n},(_,i)=>`<circle r="5.5" fill="${c}"><animateMotion path="${d}" dur="${t}s" begin="${-i*t/n}s" repeatCount="indefinite"/></circle>`).join(''));
const wires=()=>{const sc=S[1],B=id=>box(sc,id);let s=mk;
 for(const[a,b]of ED){const p=B(a),q=B(b);if(p&&q&&N[a].b===N[b].b&&!['a_1','a_4','a_3'].includes(a)&&!(a=='g_evi'&&b=='g_p1')&&!(a=='g_alg')&&!(a=='g_evi')&&a!='s_own'&&b!='s_msk')s+=thin(route(p,q),BL[N[a].b].c)}
 const c=k=>BL[k].c,api=B('d_api'),pr=B('s_prep'),ls=B('s_list');
 s+=thin(route(B('s_own'),{...B('s_an'),w:B('s_an').w}),c('strain'));
 let m=B('s_msk'),tn=B('s_ten');s+=thin(`M${m.x+24} ${tn.y+tn.h}V${m.y-3}`,c('strain'));
 s+=fat(`M${B('g_map').x+150} ${B('g_map').cy}H537V${B('d_fmt').cy}H${B('d_fmt').x-6}`,c('gnss'));
 s+=fat(`M${api.x} ${api.cy}H537V414H${ls.cx}V${ls.y-6}`,c('data'),5,6);
 s+=fat(`M${api.x+api.w} ${api.cy}H996`,c('data'),2,2);
 s+=fat(`M${api.cx+44} ${api.y+api.h}V${B('a_1').y-6}`,c('data'),2,2.4);
 for(const k of['a_1','a_2'])s+=fat(`M${B(k).x} ${B(k).cy}H548V${pr.cy}H${pr.x+pr.w+6}`,c('ai'),2,3);
 s+=fat(`M496 ${B('a_3').cy}H${B('a_3').x-6}`,c('strain'),2,2.4);
 const g=B('a_gate');s+=fat(`M${g.x+g.w} ${g.cy}H958V${B('c_fc').cy}H996`,c('ai'),3,4);
 s+=fat(`M496 738H537V776H974V${B('c_st').cy+18}H996`,c('strain'),4,6);
 s+=fat(`M1272 651V661`,c('calc'),1,2);
 $('.wires',sc).innerHTML=s+'<g id="hl"></g>'};
/* ===== 2. сбор ===== */
const ACC=[['Открытый','открыты без регистрации','#0b7a78'],['Регистрация','бесплатно после регистрации','#2f6690'],['По запросу','дают данные по запросу','#9a6a08'],['Платный','платные','#b9502b'],['Недоступен','недоступны','#6b7a82']];
{const cx=[584,828,1072,1316],w=212;
 const col=(ids,k)=>ids.map((id,i)=>node(id,cx[k],116+i*112,w,82)).join('');
 S[2].innerHTML=head('Сбор данных из 87 сетей','Каждая точка слева обозначает сеть из списка коллег. Нажмите, чтобы увидеть оператора и доступ.')
 +`<div class="dots">${ACC.map(([k,n,c])=>{const L=D.src.map((r,i)=>[r,i]).filter(q=>q[0][6]==k);return`<div class="acc" style="--c:${c}"><h3><b>${L.length}</b>${n}</h3><div class="dw">${L.map(([r,i])=>`<button class="dot ${r[1].startsWith('Росс')?'r':''}" data-net="${i}" aria-label="${r[2].replace(/"/g,'')}"></button>`).join('')}</div></div>`}).join('')}</div>
 <button class="btn" id="ru" style="position:absolute;left:16px;top:680px">Показать только Россию</button><p class="note" style="position:absolute;left:260px;top:680px;width:270px">Доступ указан по таблице коллег, взят самый простой путь.</p>
 ${['Сборщики','Обработка и хранение','Единый API'].map((t,i)=>`<div class="colh" style="left:${cx[i]}px">${t}</div>`).join('')}<div class="colh" style="left:${cx[3]}px;color:#33434c">Кто использует</div>`
 +col(['c_str','c_api','c_file','c_man'],0)+col(['p_q','p_chk','p_raw','p_db'],1)+col(['e_ws','e_st','e_ob','e_ev'],2)
 +['o_map','g_p2','s_an','a_5'].map((id,i)=>node(id,cx[3],116+i*112,w,82,['','Обработка ГНСС','Расчёт деформаций','Модели ИИ'][i])).join('')
 +`<svg viewBox="0 0 960 170" style="position:absolute;left:576px;top:606px;width:960px;height:170px" font-family="Commissioner" font-size="15.5"><text x="8" y="18" font-family="Literata" font-size="18" font-weight="600" fill="#13242c">Как быстро приходят данные</text><path d="M8 84H944" stroke="#13242c" stroke-width="2"/>
 ${[[30,'секунды','поток NTRIP','#c2371f'],[300,'минуты','землетрясения USGS','#0b7a78'],[570,'часы и сутки','файлы RINEX','#2f6690'],[820,'сутки и больше','ряды NGL','#4f7326']].map(([x,a,b,c],i)=>`<circle cx="${x}" cy="84" r="9" fill="${c}"/><circle cx="${x}" cy="84" r="9" stroke="${c}" fill="none" stroke-width="2">${calm?'':A('r','9;26',[1,2.5,5,8][i])+A('opacity','1;0',[1,2.5,5,8][i])}</circle><text x="${x-9}" y="56" font-weight="650" fill="#13242c">${a}</text><text x="${x-9}" y="124" fill="#4a5d66">${b}</text>`).join('')}
 <text x="8" y="158" fill="#4a5d66" font-size="14.5">Смещения каждую секунду возможны, только если блок ГНСС поддержит РРР в реальном времени.</text></svg><svg class="wires" viewBox="0 0 1552 798" fill="none"></svg>`;}
const wires2=()=>{const sc=S[2],B=id=>box(sc,id);let s=mk;const c='#0b7a78';
 [150,240,340,440].forEach((y,i)=>{s+=fat(`M524 ${y}H554V${[157,269,381,493][i]}`,ACC[i][2],1,2.4).replace(/<path[^>]*marker-end[^>]*>/,'')});s+='<path d="M554 150V493" stroke="#4a5d66" stroke-width="3.5" opacity=".45"/>';[157,269,381,493].forEach(y=>s+=fat(`M554 ${y}H580`,'#4a5d66',1,1.2));
 for(const k of['c_str','c_api','c_file','c_man']){const a=B(k);s+=fat(`M${a.x+a.w} ${a.cy}H812V${B('p_q').cy}H${B('p_q').x-6}`,c,2,3)}
 [['p_q','p_chk'],['p_chk','p_raw'],['p_raw','p_db']].forEach(e=>s+=fat(route(B(e[0]),B(e[1])),c,1,1.6));
 s+=fat(`M${B('p_q').x+212} ${B('p_q').cy}H${B('e_ws').x-6}`,'#c2371f',3,1.4);
 for(const k of['e_st','e_ob','e_ev'])s+=fat(`M${B('p_db').x+212} ${B('p_db').cy}H1056V${B(k).cy}H${B(k).x-6}`,c,2,3);
 [['e_ws','o_map'],['e_st','g_p2'],['e_ob','s_an'],['e_ev','a_5']].forEach((e,i)=>s+=fat(`M${B(e[0]).x+212} ${B(e[0]).cy}H${B(e[1]).x-6}`,i?c:'#c2371f',2,1.6));
 $('.wires',sc).innerHTML=s};
/* ===== 3. живые данные ===== */
S[3].innerHTML=head('Живые данные: пример работы сборщика','Страница сама запрашивает землетрясения M ≥ 2,5 за сутки у USGS и обновляет их раз в минуту.')
 +`<div id="live"></div><div class="lst"><div><b id="qn"></b>событий за сутки</div><div><b id="qm"></b>самое сильное</div><div><b id="qa"></b>возраст данных</div></div><div id="qlist"></div>
 <p id="qd" style="position:absolute;left:16px;top:684px;width:1050px;font-size:18px;line-height:1.4"></p><p class="note" id="qs" style="position:absolute;right:16px;top:684px;width:458px"></p>
 <div style="position:absolute;left:16px;top:738px;display:flex;gap:12px;align-items:center"><button class="btn on" data-mm="2.5">M ≥ 2,5</button><button class="btn" data-mm="4.5">M ≥ 4,5</button><button class="btn" id="qr">Обновить сейчас</button></div>`;
let Q=[],mm=2.5,qt=0,qsel=null,live=false;
const wx=(lo,la)=>[(lo+180)*D.world.k,(D.world.top-Math.log(Math.tan(Math.PI/4+la*Math.PI/360))*180/Math.PI)*D.world.k];
const fmt=n=>n.toFixed(1).replace('.',',');const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function drawQ(){const L=Q.filter(q=>q[0]>=mm).sort((a,b)=>b[2]-a[2]),now=Date.now();
 $('#live').innerHTML=`<svg viewBox="0 0 1000 ${D.world.H}" preserveAspectRatio="xMidYMid slice"><path d="${D.world.land}" fill="#f4f8f9" stroke="#7f97a1" stroke-width=".7"/>${[...L].reverse().map(q=>{const[x,y]=wx(q[3],q[4]),r=2+Math.pow(q[0],1.9)/5,i=Q.indexOf(q),nw=qt-q[2]<36e5*3;return`<g data-q="${i}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${r}" fill="#c2371f" fill-opacity="${i===qsel?.95:.42}" stroke="#c2371f"/>${nw||i===qsel?`<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${i===qsel?'#13242c':'#c2371f'}" stroke-width="2">${calm?'':A('r',`${r};${r+18}`,2)+A('opacity','1;0',2)}</circle>`:''}</g>`}).join('')}</svg>`;
 $('#qlist').innerHTML=L.map(q=>{const i=Q.indexOf(q);return`<button data-q="${i}" class="${i===qsel?'sel':''}"><b>${fmt(q[0])}</b><span>${esc(q[1])}</span><time>${new Date(q[2]).toLocaleTimeString('ru',{hour:'2-digit',minute:'2-digit'})}</time></button>`}).join('');
 $('#qn').textContent=L.length;$('#qm').textContent=L.length?'M '+fmt(Math.max(...L.map(q=>q[0]))):'–';
 const q=Q[qsel];$('#qd').innerHTML=q?`<b>M ${fmt(q[0])}</b>, ${esc(q[1])}. Глубина ${Math.round(q[5])} км, ${new Date(q[2]).toLocaleString('ru')}.`:'Нажмите на событие на карте или в списке. Мигают события последних трёх часов.';age()}
const age=()=>{const m=Math.max(0,Math.round((Date.now()-qt)/6e4));$('#qa').textContent=m<1?'< 1 мин':m<120?m+' мин':m<2880?Math.round(m/60)+' ч':Math.round(m/1440)+' сут'};
async function pull(){try{const r=await fetch('https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson',{cache:'no-store'});if(!r.ok)throw 0;const j=await r.json(),id=qsel!=null?Q[qsel]?.[2]:null;Q=j.features.map(f=>[f.properties.mag,f.properties.place,f.properties.time,...f.geometry.coordinates]);qt=j.metadata.generated;live=true;qsel=id?Q.findIndex(q=>q[2]===id):null;if(qsel===-1)qsel=null;$('#qs').textContent='Связь с USGS есть, данные живые. Время местное. Карта: Natural Earth.'}
 catch{if(!live){Q=D.snap.q;qt=D.snap.t}$('#qs').textContent=live?'Связь с USGS потеряна. Показаны последние полученные данные.':'Нет связи с USGS. Показан сохранённый снимок от '+new Date(D.snap.t).toLocaleString('ru')+'.'}drawQ()}
S[3].addEventListener('click',e=>{const q=e.target.closest('[data-q]'),m=e.target.closest('[data-mm]');if(q){qsel=+q.dataset.q;drawQ()}if(m){mm=+m.dataset.mm;$$('[data-mm]',S[3]).forEach(b=>b.classList.toggle('on',b===m));drawQ()}if(e.target.id==='qr')pull()});
/* ===== 4. слои ===== */
const K=D.kam,KH=K.H;
function iso(f,lv,step=11){let s='';for(let x=0;x<460;x+=step)for(let y=0;y<KH;y+=step){const v=[f(x,y),f(x+step,y),f(x+step,y+step),f(x,y+step)],p=[[x,y],[x+step,y],[x+step,y+step],[x,y+step]],h=[];for(let i=0;i<4;i++){const a=v[i]-lv,b=v[(i+1)%4]-lv;if(a*b<0){const t=a/(a-b),q=p[(i+1)%4];h.push([(p[i][0]+(q[0]-p[i][0])*t).toFixed(1),(p[i][1]+(q[1]-p[i][1])*t).toFixed(1)])}}for(let i=0;i+1<h.length;i+=2)s+=`M${h[i]}L${h[i+1]}`}return s}
const gs=(x,y,a,b,s,r=.6)=>{const c=Math.cos(r),d=Math.sin(r),u=(x-a)*c+(y-b)*d,v=-(x-a)*d+(y-b)*c;return Math.exp(-(u*u/(s*s*4)+v*v/(s*s)))};
const relief=(x,y)=>gs(x,y,190,250,50,-1.05)*1.2+gs(x,y,255,165,34)*.9-gs(x,y,330,400,40,-.9)*1.1+.12*Math.sin(x/31)*Math.cos(y/27);
const strain=(x,y)=>gs(x,y,225,320,48,-1.0)-.7*gs(x,y,120,440,38,-1)+.12*Math.sin(x/40+y/33);
const land=(f,s='none')=>`<path d="${K.land}" fill="${f}" stroke="${s}" stroke-width="1.2"/>`;
const cells=(f,c)=>{let s='';for(let x=0;x<460;x+=23)for(let y=0;y<KH-10;y+=23){const v=f(x+11,y+11);if(v>.05)s+=`<rect x="${x}" y="${y}" width="22" height="22" fill="${c}" opacity="${Math.min(.85,v).toFixed(2)}"/>`}return s};
const bbs=(x,y,c,i)=>`<g transform="translate(${x} ${y}) rotate(${i*37})"><circle r="13" fill="#fff" stroke="#13242c" stroke-width="1.5"/><path d="M-13 0A13 13 0 0 1 0 -13V0H13A13 13 0 0 1 0 13V0Z" fill="${c}"/></g>`;
const staC=(r,f)=>K.sta.map(s=>`<circle cx="${s[1]}" cy="${s[2]}" r="${r}" fill="${f}"/>`).join('');
const PL={l_base:['реальная береговая линия',c=>land('#dfe6d6','#13242c')],
l_rel:['условный рисунок',c=>[.15,.3,.5,.7,.9].map(l=>`<path d="${iso(relief,l)}" stroke="${c}" stroke-width="1.4" fill="none"/>`).join('')+[-.25,-.5,-.75].map(l=>`<path d="${iso(relief,l)}" stroke="#2f6690" stroke-width="1.4" fill="none"/>`).join('')],
l_geo:['условный рисунок',c=>`<clipPath id="kl"><path d="${K.land}"/></clipPath><g clip-path="url(#kl)">${['#c9b458','#a9c27a','#d99a7c','#9bb7d4','#c79bc0','#c9b458','#a9c27a'].map((q,i)=>`<path d="M${i*70-90} 540L${i*70+130} -10h75L${i*70-15} 540Z" fill="${q}" opacity=".85"/>`).join('')}</g>`+land('none','#13242c')],
l_flt:[`${K.nf} разлома из GEM`,c=>land('rgba(255,255,255,.4)','#9fb3bb')+`<path d="${K.faults}" stroke="#c2371f" stroke-width="2.4" fill="none"/>`],
l_sta:['8 станций NGL',c=>land('rgba(255,255,255,.4)','#9fb3bb')+K.sta.map(s=>`<path d="M${s[1]} ${s[2]-13}l12 21h-24z" fill="${c}" stroke="#fff"/>`).join('')],
l_eq:[`${K.eq.length} события M ≥ 6, USGS`,c=>land('rgba(255,255,255,.4)','#9fb3bb')+K.eq.map(e=>`<circle cx="${e[0]}" cy="${e[1]}" r="${Math.pow(e[2]-5,1.7)*3.2}" fill="#c2371f" fill-opacity=".35" stroke="#c2371f"/>`).join('')],
l_cmt:['условные знаки на реальных эпицентрах',c=>land('rgba(255,255,255,.4)','#9fb3bb')+[...K.eq].sort((a,b)=>b[2]-a[2]).slice(0,8).map((e,i)=>bbs(e[0],e[1],c,i)).join('')],
l_load:['условный рисунок',c=>cells((x,y)=>.5*gs(x,y,200,200,70,-1),'#2f6690')],
l_sar:['условный рисунок',c=>[1,.86,.74,.63,.53,.44,.36,.29,.22].map((l,i)=>`<path d="${iso((x,y)=>gs(x,y,190,330,70,-1),l*.95)}" stroke="${['#b9502b','#9a6a08','#0b7a78','#2f6690','#6a4a9c'][i%5]}" stroke-width="5" fill="none" opacity=".75"/>`).join('')],
c_df:['условный рисунок',c=>[...Array(9)].map((_,i)=>`<path d="M${318-i*32} ${210+i*36}l34 14l-32 36l-34 -14z" fill="${c}" opacity="${[.3,.5,.8,.9,.85,.6,.7,.4,.3][i]}" stroke="#fff"/>`).join('')],
c_st:['условный рисунок',c=>cells(strain,'#b9502b')+cells((x,y)=>-strain(x,y),'#2f6690')],
c_an:['условный рисунок',c=>land('rgba(255,255,255,.3)','#9fb3bb')+`<ellipse cx="225" cy="320" rx="70" ry="44" transform="rotate(-55 225 320)" fill="#c2371f" fill-opacity=".25" stroke="#c2371f" stroke-width="3" stroke-dasharray="8 6"/>`],
c_fc:['условный рисунок',c=>land('rgba(255,255,255,.3)','#9fb3bb')+K.sta.map((s,i)=>`<path d="M${s[1]} ${s[2]}l-54 ${-20-i%3*6}" stroke="${c}" stroke-width="4"/><ellipse cx="${s[1]-54}" cy="${s[2]-20-i%3*6}" rx="13" ry="8" fill="${c}" fill-opacity=".3" stroke="${c}"/>`).join('')],
c_pr:['плотность событий M ≥ 6 за 2000–2026 годы, пример вида',c=>cells((x,y)=>K.eq.reduce((a,e)=>a+Math.exp(-((e[0]-x)**2+(e[1]-y)**2)/900),0)*.055,'#6a4a9c')]};
const PO=Object.keys(PL),PG={src:PO.slice(0,9),cal:PO.slice(9)},GAP={src:50,cal:92};let grp='src',flat=false,lay=null;
S[4].innerHTML=head('Слои ГИС','Камчатка. Нажмите на слой в стопке или в списке: он откроется, остальные станут прозрачными.')
 +`<div id="iso">${PO.map(id=>`<div class="pl" data-id="${id}" data-pl style="--c:${BL[N[id].b].c}"><svg viewBox="0 0 460 ${KH}">${PL[id][1](BL[N[id].b].c)}</svg></div>`).join('')}</div>
 <div class="ll"><h3 style="color:${BL.base.c}">Исходные слои</h3>${['l_base','l_rel','l_geo','l_flt','l_sta','l_eq','l_cmt','l_load','l_sar','l_dev'].map(id=>node(id,0,0,0,0)).join('')}<h3 style="color:${BL.calc.c}">Расчётные слои</h3>${['c_st','c_df','c_an','c_fc','c_pr'].map(id=>node(id,0,0,0,0)).join('')}</div>
 <div style="position:absolute;left:16px;top:76px;display:flex;gap:10px"><button class="btn on" data-grp="src">Исходные: 9</button><button class="btn" data-grp="cal">Расчётные: 5</button></div><div style="position:absolute;left:16px;top:750px;display:flex;gap:12px;align-items:center"><button class="btn" id="fold">Сложить</button><button class="btn" id="play">Показать по очереди</button><span class="note" id="pn" style="width:440px"></span></div>`+legend(896,756);
$$('.ll .n').forEach(n=>n.style.cssText='--c:'+n.style.getPropertyValue('--c'));
function stack(){if(lay)grp=PG.src.includes(lay)?'src':'cal';const L=PG[grp],k=L.indexOf(lay),g=flat?3:GAP[grp];$$('.pl').forEach(p=>{const i=L.indexOf(p.dataset.id),off=i<0;p.style.transform=`translateZ(${off?(grp==='src'?560:-160):i*g+(i===k?12:0)}px)`;p.style.opacity=off?0:k<0||i===k?1:i>k?.04:.3;p.style.visibility=off?'hidden':'';p.style.pointerEvents=off||(k>=0&&i>k)?'none':''});
 $$('[data-grp]').forEach(b=>b.classList.toggle('on',b.dataset.grp===grp));$('#pn').textContent=k<0?(grp==='src'?'Берег, разломы, станции и события настоящие, остальное условно.':'Рисунки условные: расчётов для Камчатки ещё нет.'):N[lay].t+': '+PL[lay][0]+'.'}
let pt=0;
const unplay=()=>{clearInterval(pt);pt=0;lay=null;stack();$('#play').textContent='Показать по очереди'};
$('#fold').onclick=()=>{if(pt)unplay();closeCard();flat=!flat;lay=null;$('#fold').textContent=flat?'Разложить':'Сложить';stack()};
$$('[data-grp]').forEach(b=>b.onclick=()=>{if(pt)unplay();closeCard();lay=null;grp=b.dataset.grp;stack()});
$('#play').onclick=()=>{if(pt)return unplay();closeCard();flat=false;$('#fold').textContent='Сложить';let i=0;const f=()=>{if(i>=PO.length)return unplay();lay=PO[i++];stack()};pt=setInterval(f,1600);f();$('#play').textContent='Остановить'};
/* ===== 0. титул: сама схема в семи блоках ===== */
{const X=i=>52+i*303,Y=[474,578,682],W=236,H=84;
 const T={gnss:[0,1,'координаты станций',5],data:[1,1,'87 сетей, единый API',2],base:[2,0,'разломы, рельеф, сейсмичность',4],strain:[2,1,'дилатация, сдвиг, точность',1],ai:[2,2,'контроль рядов и прогноз',6],calc:[3,1,'деформации на карте',4],out:[4,1,'живая карта и отчёт',3]};
 const R=k=>X(T[k][0])+W,L=k=>X(T[k][0]),M=k=>Y[T[k][1]]+H/2,C=k=>BL[k].c;
 const w=(p,q,n=2,d=3)=>{const m=(R(p)+L(q))/2;return fat(M(p)===M(q)?`M${R(p)} ${M(p)}H${L(q)-5}`:`M${R(p)} ${M(p)}H${m}V${M(q)}H${L(q)-5}`,C(p),n,d)};
 const f=(x,y)=>gs(x,y,150,190,62,-.7)*1.25+gs(x,y,300,330,54,.5)-.55*gs(x,y,330,120,50,-.4)+.1*Math.sin(x/36)*Math.cos(y/30);
 S[0].innerHTML=`<svg class="iso0" viewBox="0 0 460 ${KH}" preserveAspectRatio="xMidYMid slice" fill="none">${[-.4,-.25,-.1,.05,.18,.32,.46,.6,.74,.88,1.02,1.15].map((l,i)=>`<path d="${iso(f,l,8)}" stroke="${l<0?'#2f6690':'#0b7a78'}" stroke-width="${i%4===3?1.5:.8}" style="--d:${i*90}"/>`).join('')}</svg>
 <h1 class="in">Блок-схема интеллектуальной ГИС для мониторинга деформаций земной коры</h1>
 <p class="sub in" style="--d:150">Как система собирает данные, рассчитывает деформации и показывает результат на карте. Нажмите на любой блок, чтобы открыть его.</p>
 <div class="go in" style="--d:300"><button class="btn pri" data-go="1">Открыть схему</button><button class="btn" id="t0">Пройти путь данных</button></div>
 <svg class="wires" viewBox="0 0 1552 798" fill="none">${w('gnss','data')}${w('data','base')}${w('data','strain')}${w('data','ai')}${w('strain','calc')}${w('ai','calc')}${w('calc','out')}${fat(`M${R('base')} ${M('base')}H${L('out')+W/2}V${Y[1]-5}`,C('base'),3,5)}</svg>
 ${Object.entries(T).map(([k,v],i)=>`<button class="tb0 in" data-go="${v[3]}" data-k="${k}" style="--c:${C(k)};--d:${400+i*90};left:${L(k)}px;top:${Y[v[1]]}px;width:${W}px;height:${H}px"><b>${BL[k].n}</b><span>${v[2]}</span></button>`).join('')}`;}
/* ===== 5. интерфейс ===== */
{const L=['g_col','g_p2','g_ser','g_vel','g_map'],R=['d_col','a_1','s_prep','s_ten','c_st'],F=['i_xyz','i_cov','i_frm','i_ev','i_vel','i_ver'];
 S[5].innerHTML=head('Что блок ГНСС передаёт в ГИС','Шесть обязательных полей на каждую станцию и дату. Красные точки: записи в пути.')
 +`<div class="blk" style="--c:${BL.gnss.c};left:8px;top:70px;width:350px;height:420px"><div class="bt">Обработка ГНСС (коллеги)</div>${L.map((id,i)=>node(id,14,46+i*74,320,58)).join('')}</div>
 <div class="blk" style="--c:${BL.data.c};left:1194px;top:70px;width:350px;height:420px"><div class="bt">ГИС (наша группа)</div>${R.map((id,i)=>node(id,14,46+i*74,320,58)).join('')}</div>`
 +F.map((id,i)=>node(id,570,74+i*70,412,56)).join('')
 +`<svg class="wires" viewBox="0 0 1552 798" fill="none">${F.map((_,i)=>{const y=102+i*70;return`<path d="M358 ${y}H566M986 ${y}H1190" stroke="#9fb3bb" stroke-width="2"/>${calm?'':`<circle cy="${y}" r="6" fill="#c2371f"><animate attributeName="cx" values="358;566;986;1190" keyTimes="0;.4;.6;1" dur="3.4s" begin="${-i*.55}s" repeatCount="indefinite"/></circle>`}`}).join('')}<path d="M1368 490V516H184V494" stroke="#6a4a9c" stroke-width="2.5" class="fl"/></svg>
 <div style="position:absolute;left:560px;top:502px;width:432px;text-align:center;font-size:16px;font-weight:600;color:#6a4a9c;background:var(--sheet);z-index:2;padding:4px">Обратно: станции и даты на перепроверку</div>
 <pre style="left:8px;top:548px;width:760px"><b style="color:#fff">Пример записи, станция PETT</b>
дата         2025-07-30        система  IGS20
E, N, U      0,627  0,210  0,442 м <em>(дробная часть)</em>
σE, σN, σU   0,7    1,0    2,9 мм
корреляции   0,018  0,014  −0,020
событие      <em>землетрясение M8,8, 29.07.2025</em>
версия       <em>заполняет блок ГНСС</em></pre>
 <div style="position:absolute;left:800px;top:548px;width:744px;font-size:18px;line-height:1.45"><h3 style="font-size:22px;margin-bottom:8px">Граница ответственности</h3>За координаты и их точность отвечает блок ГНСС. ГИС не меняет исходный ряд: очищенный ряд хранится отдельно, каждая изменённая точка помечена.<h3 style="font-size:22px;margin:16px 0 8px">Нужно согласовать</h3>Кто собирает RINEX, как часто обновляются ряды, какая система отсчёта, может ли алгоритм выдавать ковариацию.</div>
 <p class="note" style="position:absolute;left:8px;top:762px">Координаты и погрешности: файл NGL .tenv3. Событие: каталог USGS.</p>`;}
/* ===== 6. ИИ ===== */
{const R=[['a_1','Тренд, сезон и ступеньки, критерий BIC','Свёрточная сеть','Ложных скачков на ряд',[['BIC',.19],['Сеть',1.27]],1.27,''],['a_2','Сглаживание LOESS','EM-PCA и гауссовский процесс','Ошибка на скрытых участках, мм',[['LOESS',2.22],['PCA и GP',1.44]],2.22,''],['a_3','Порог по σ, фильтр Калмана','Автокодировщик','','','','В слепом поиске сигнал до 20 мм не найден'],['a_4','Тренд и сезон, фильтр Калмана','Графовая сеть ST-GNN','','','','Сравнение запланировано'],['a_5','ETAS, сглаженная сейсмичность','Бустинг с признаками деформации','','','','Сравнение запланировано']];
 S[6].innerHTML=head('Модели ИИ: сначала сравнение, потом слой','Для каждой задачи есть простая базовая модель. ИИ заменяет её, только если точнее.')
 +[['Задача',16],['Базовая модель',290],['Кандидат от ИИ',600],['Что уже измерено группой (Калифорния)',910]].map(([t,x])=>`<div class="th" style="left:${x}px;top:72px">${t}</div>`).join('')
 +R.map((r,i)=>{const y=100+i*82;return node(r[0],16,y,254,70)+`<div class="cell" style="left:290px;top:${y}px;width:290px;height:70px">${r[1]}</div><div class="cell" style="left:600px;top:${y}px;width:290px;height:70px">${r[2]}</div><div class="cell" style="left:910px;top:${y}px;width:634px;height:70px;display:block">${r[4]?`<div style="font-size:14px;color:var(--ink2);margin:-3px 0 1px;line-height:1.2">${r[3]}, меньше лучше</div>`+r[4].map((b,k)=>{const best=b[1]===Math.min(...r[4].map(q=>q[1]));return`<div style="display:flex;align-items:center;gap:8px;height:19px;font-size:14.5px"><span style="width:80px">${b[0]}</span><div class="hb" style="--c:${best?BL.ai.c:'#9fb3bb'};width:${b[1]/r[5]*430}px;height:13px"></div><b>${b[1].toFixed(2).replace('.',',')}</b></div>`}).join(''):`<span style="display:flex;height:100%;align-items:center;color:var(--ink2)">${r[6]}</span>`}</div>`}).join('')
 +`<h3 style="position:absolute;left:16px;top:522px;font-size:22px">Как модель попадает в систему</h3>`+['t_1','t_2','t_3','t_4','t_5','t_6','t_7','t_8'].map((id,i)=>node(id,16+i*192.6,562,180,64)).join('')
 +node('a_gate',786,694,254,58)+`<p style="position:absolute;left:1062px;top:690px;width:482px;font-size:17px;line-height:1.4">Аномалия не считается предвестником. Точное время, место и магнитуду система не называет.</p><p style="position:absolute;left:491px;top:672px;width:280px;font-size:17px;line-height:1.4;color:#c2371f;font-weight:550">Если точность падает, модель обучается заново.</p>
 <svg class="wires" viewBox="0 0 1552 798" fill="none">${mk}${[0,1,2,3,5,6].map(i=>fat(`M${196+i*192.6} 594h10`,BL.ai.c,1,1.4)).join('')}<path d="M1454 626V662H491V632" stroke="#c2371f" stroke-width="2.5" class="fl" marker-end="url(#ar)"/>${fat('M850 626V688',BL.ai.c,1,1.8)}${fat('M1010 694V632',BL.ai.c,1,1.8)}</svg>`;}
/* ===== 7. пилот ===== */
const Ar=D.arc,ak=900/29,mer=la=>Math.log(Math.tan(Math.PI/4+la*Math.PI/360))*180/Math.PI,ap=(lo,la)=>[(lo-138)*ak,(mer(58)-mer(la))*ak];
const rg=(x0,y0,x1,y1)=>{const a=ap(x0,y1),b=ap(x1,y0);return[a[0],a[1],b[0]-a[0],b[1]-a[1]]};
const RG={arc:[0,142,900,722],kam:rg(154,50,166,58),hok:rg(139.3,41.2,146,45.7)};
S[7].innerHTML=head('Пилотный участок','Камчатка и Курилы как цель, Хоккайдо для проверки методов: та же тектоническая дуга, но плотная сеть.')
 +`<div id="arc"><svg viewBox="0 142 900 722" preserveAspectRatio="xMidYMid slice" width="100%" height="100%"><path d="${Ar.land}" fill="#f4f8f9" stroke="#7f97a1"/><path d="${Ar.faults}" fill="none" stroke="#b9502b" stroke-width="1.1" opacity=".7"/>
 <g id="eqs">${Ar.eq.map((e,i)=>`<circle data-e="${i}" cx="${e[0]}" cy="${e[1]}" r="${Math.pow(e[2]-5,1.6)*2.1}" fill="#c2371f" fill-opacity=".28" stroke="#c2371f" stroke-width=".8" style="cursor:pointer"/>`).join('')}</g>
 <circle cx="690.2" cy="300.3" r="18" fill="none" stroke="#c2371f" stroke-width="2.5">${calm?'':A('r','18;46',2.6)+A('opacity','1;0',2.6)}</circle><text x="716" y="306" font-family="Commissioner" font-weight="650" font-size="17" fill="#c2371f">M8,8, 29.07.2025</text>
 <g id="stas">${Ar.sta.map((s,i)=>`<path data-t="${i}" d="M${s[1]} ${s[2]-5}l5 8.5h-10z" fill="#4f7326" stroke="#fff" stroke-width=".7" style="cursor:pointer"/>`).join('')}</g>
 <g font-family="Literata" font-size="19" font-weight="600" fill="#13242c">${[['Камчатка',156.1,54.7],['Сахалин',143.9,50.6],['Хоккайдо',146.4,43.1],['Курилы',148.1,46.9],['Охотское море',147.5,53.2]].map(([n,a,b],i)=>`<text x="${ap(a,b)[0]}" y="${ap(a,b)[1]}" ${i==4?'font-style="italic" fill="#2f6690" font-weight="400"':''}>${n}</text>`).join('')}</g>${['kam','hok'].map(k=>`<rect x="${RG[k][0]}" y="${RG[k][1]}" width="${RG[k][2]}" height="${RG[k][3]}" fill="none" stroke="#13242c" stroke-width="2" stroke-dasharray="7 5"/>`).join('')}</svg></div>
 <div style="position:absolute;left:900px;top:84px;width:640px"><div style="display:flex;gap:10px"><button class="btn on" data-rg="arc">Вся дуга</button><button class="btn" data-rg="kam">Камчатка</button><button class="btn" data-rg="hok">Хоккайдо</button></div>
 <p id="ei" style="margin:14px 0 8px;font-size:17px;line-height:1.4;height:50px">Нажмите на землетрясение (круг) или станцию (треугольник).</p>
 <table class="tb"><tr><th>Район</th><th class="r">Длинных рядов</th><th style="width:250px"></th><th class="r">M ≥ 6</th></tr>${[['Хоккайдо',202,HOK],['Камчатка',8,75],['Байкал',11,2]].map(r=>`<tr><td><b>${r[0]}</b></td><td class="r">${r[1]}</td><td><div class="hb" style="--c:#4f7326;width:${Math.max(3,r[1]/202*230)}px;height:14px"></div></td><td class="r">${r[2]}</td></tr>`).join('')}</table>
 <p class="note" style="margin-top:8px">Длинный ряд: больше 1000 суток, каталог NGL. Землетрясения: USGS, с 2000 года.</p>
 <h3 style="font-size:22px;margin:20px 0 8px">Почему два района</h3><p style="font-size:18px;line-height:1.45">На Камчатке станции стоят группами, поэтому по открытым данным надёжную карту деформаций не построить. На Хоккайдо соседняя станция обычно в 16,7 км (медиана), и методы можно проверить.</p>
 <p style="font-size:18px;line-height:1.45;margin-top:10px">Когда появятся ряды KAMNET и Росреестра, проверенные методы переносятся на Камчатку.</p></div>`;
let vb=[...RG.arc],va=0;
function zoom(k){const r=RG[k],m=k==='arc'?0:r[2]*.08,to=[r[0]-m,r[1]-m,r[2]+2*m,r[3]+2*m],fr=[...vb],t0=performance.now();cancelAnimationFrame(va);const s=$('#arc svg');s.classList.toggle('near',k!=='arc');const f=n=>{const t=calm?1:Math.min(1,(n-t0)/900),e=t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;vb=fr.map((a,i)=>a+(to[i]-a)*e);s.setAttribute('viewBox',vb.join(' '));s.style.setProperty('--z',Math.pow(vb[2]/900,.72));if(t<1)va=requestAnimationFrame(f)};va=requestAnimationFrame(f);$$('[data-rg]').forEach(b=>b.classList.toggle('on',b.dataset.rg===k));s.setAttribute('preserveAspectRatio',k==='arc'?'xMidYMid slice':'xMidYMid meet')}
S[7].addEventListener('click',e=>{const r=e.target.closest('[data-rg]'),q=e.target.closest('[data-e]'),t=e.target.closest('[data-t]');if(r)zoom(r.dataset.rg);const d=s=>s.split('-').reverse().join('.');
 if(q){const v=Ar.eq[q.dataset.e];$('#ei').innerHTML=`<b>Землетрясение M ${fmt(v[2])}</b>, ${d(v[3])}, глубина ${Math.round(v[4])} км. ${esc(v[5])}`}
 if(t){const v=Ar.sta[t.dataset.t];$('#ei').innerHTML=`<b>Станция ${v[0]}</b>: ${v[5]} суточных решений с ${d(v[3])} по ${d(v[4])}`}});
/* ===== 8. итоги ===== */
const CI=['g_alg','d_fmt','d_col','d_api','o_map','d_db','l_eq','l_sta','l_flt','s_dil','s_def','a_gate','a_5','l_load','l_sar',null];
const CS={'Не меняли':'old','Изменено':'chg','Добавлено':'add','Эксперимент':'exp'};
S[8].innerHTML=head('Что изменилось и что нужно решить','Нажмите на строку, чтобы открыть карточку элемента.')
 +`<div style="position:absolute;left:16px;top:76px;display:flex;gap:10px"><button class="btn on" data-f="">Все: ${CH.length-1}</button>${Object.entries(CS).map(([k,v])=>`<button class="btn" data-f="${v}">${k}: ${CH.filter(r=>r[1]===k).length}</button>`).join('')}</div>
 <div id="chg">${CH.slice(1).map((r,i)=>`<button data-s="${CS[r[1]]}" ${CI[i]?`data-id="${CI[i]}"`:'data-go="7"'} style="--c:${CI[i]?BL[N[CI[i]].b].c:'#13242c'}">${st(CS[r[1]])}<b>${r[0]}</b><span>${r[2]}</span></button>`).join('')}</div>
 <div class="q" style="left:956px;width:580px"><h3 style="font-size:24px">Вопросы коллегам</h3><ol>${['Кто собирает RINEX: блок ГНСС или общий сборщик?','Может ли алгоритм выдавать ковариацию координат?','Какая система отсчёта и как часто обновляются ряды?','Поддержит ли блок РРР в реальном времени?','Как определяется «дефицит смещений»?','Будет ли доступ к данным Росреестра и KAMNET?','С какими платными сетями заключать договор?','Подходят ли условия API Яндекс Карт?'].map(t=>`<li>${t}</li>`).join('')}</ol>
 <p class="note" style="margin-top:18px">Источники: сводная таблица сетей и блок-схема коллег; каталоги NGL, USGS, GEM (CC BY-SA 4.0), Natural Earth; расчёты группы gis2 (22.09.2026). Публикации указаны в карточках.</p></div>`;
S[8].addEventListener('click',e=>{const f=e.target.closest('[data-f]');if(!f)return;$$('[data-f]',S[8]).forEach(b=>b.classList.toggle('on',b===f));$$('#chg button').forEach(b=>b.classList.toggle('hide',!!f.dataset.f&&b.dataset.s!==f.dataset.f))});
/* ===== навигация ===== */
let cur=-1,k=1;
const bar=$('#bar');bar.innerHTML=TT.map((t,i)=>`<button data-go="${i}">${t}<i></i></button>`).join('');
function fit(){const w=innerWidth,h=innerHeight;k=Math.min(w/1600,h/900);stage.style.transform=`scale(${k}) translate(-50%,-50%)`;document.documentElement.style.setProperty('--k',k)}
addEventListener('resize',fit);fit();
function go(i,rect){i=Math.max(0,Math.min(TT.length-1,i));if(i===cur)return;const a=S[cur],b=S[i],back=i<cur;closeCard();if(pt)unplay();
 cur=i;S.forEach(s=>{s.getAnimations().forEach(q=>q.cancel());if(s!==a&&s!==b)s.classList.remove('on')});b.classList.add('on');
 $$('button',bar).forEach((e,j)=>{e.classList.toggle('on',j===i);e.classList.toggle('past',j<i);j===i?e.setAttribute('aria-current','page'):e.removeAttribute('aria-current')});
 if(a&&!calm){let o='50% 50%';if(rect){const s=stage.getBoundingClientRect();o=`${((rect.left+rect.width/2-s.left)/k-24)}px ${((rect.top+rect.height/2-s.top)/k-24)}px`}
  a.style.transformOrigin=o;b.style.transformOrigin=o;const E='cubic-bezier(.6,0,.2,1)',z=rect?2.6:1.12;
  a.animate([{transform:'none',opacity:1},{transform:`scale(${back?.88:z})`,opacity:0}],{duration:560,easing:E,fill:'forwards'}).onfinish=()=>{if(S[cur]!==a)a.classList.remove('on');a.getAnimations().forEach(q=>q.cancel())};
  b.animate([{transform:`scale(${back?1.12:rect?.45:.88})`,opacity:0},{transform:'none',opacity:1}],{duration:620,easing:E})}
 else if(a)a.classList.remove('on');
 S.forEach((s,j)=>$$('svg',s).forEach(v=>{if(v.pauseAnimations)j===i?v.unpauseAnimations():v.pauseAnimations()}));
 if(i===1)wires();if(i===2)wires2();if(i===3&&!Q.length)pull();if(i===4){lay=null;flat=true;$$('.pl').forEach(p=>p.style.transitionDuration='0s');stack();setTimeout(()=>{$$('.pl').forEach(p=>p.style.transitionDuration='');flat=false;stack()},420);$('#fold').textContent='Сложить'}
 history.replaceState(null,'','#'+i)}
setInterval(()=>{if(cur===3)pull()},60000);setInterval(()=>{if(cur===3&&qt)age()},15000);
/* ===== карточка ===== */
const card=$('#card'),ghost=$('#ghost');let sel=null,side='right',tour=null,last=null;
function chips(ids,t){return ids.length?`<b>${t}</b>`+ids.map(i=>`<button data-open="${i}" style="--lc:${BL[N[i].b].c}">${N[i].t}</button>`).join(''):''}
function html(id){if(id.startsWith('net:')){const r=D.src[id.slice(4)],a=ACC.find(q=>q[0]===r[6]);const u=[...new Set((r[4]+' '+r[5]).match(/https?:\/\/\S+/g)||[])].slice(0,4);
  return[a[2],`<div class="top"><small>Сеть № ${esc(r[0])}, ${esc(r[1])}</small><h3>${esc(r[2])}</h3><button class="x" data-x aria-label="Закрыть">×</button></div><div class="body"><p class="lead">Сеть относится к группе «${a[1]}».</p><dl><dt>Оператор</dt><dd>${esc(r[3])}</dd><dt>Доступ</dt><dd>${esc(r[6])}</dd><dt>Подключение</dt><dd>${esc(r[7])}</dd></dl><p class="src"><b>Адреса из таблицы коллег</b><br>${u.map(h=>`<a href="${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(h)}</a>`).join('<br>')||'не указаны'}</p></div>`]}
 const n=N[id],b=BL[n.b],inn=[...new Set(ED.filter(e=>e[1]===id).map(e=>e[0]))],out=[...new Set(ED.filter(e=>e[0]===id).map(e=>e[1]))];
 const L=tour!=null?TOUR:Object.keys(N).filter(q=>N[q].b===n.b&&$(`[data-id="${q}"]`,S[cur])),p=tour!=null?tour:L.indexOf(id);
 return[b.c,`<div class="top"><small>${st(n.s)}${b.n}. ${STAT[n.s]}</small><h3>${n.t}</h3><button class="x" data-x aria-label="Закрыть">×</button></div><div class="body"><p class="lead">${n.w}</p>${n.v?`<div class="viz">${V[n.v](b.c)}</div><p class="cap">${n.v==='sticks'?'Реальные события M ≥ 6 с 2000 года, Камчатка, каталог USGS':'Условный рисунок'}</p>`:''}${n.f?`<div class="f">${n.f}</div>`:''}<dl><dt>Вход</dt><dd>${n.i}</dd><dt>Выход</dt><dd>${n.o}</dd><dt>Как работает</dt><dd>${n.h}</dd><dt>Зачем</dt><dd>${n.y}</dd><dt class="lim">Ограничение</dt><dd>${n.l}</dd></dl><div class="links">${chips(inn,'Получает от')}${chips(out,'Передаёт в')}</div><p class="src">Основание: ${n.r}</p></div>
 <div class="ft"><button data-step="-1" ${p<=0?'disabled':''}>Назад</button><button data-step="1" ${tour==null&&p>=L.length-1?'disabled':''}>${tour!=null?(p>=TOUR.length-1?'Завершить':`Дальше, шаг ${p+1} из ${TOUR.length}`):'Следующий элемент'}</button></div>`]}
function mark(id){const sc=S[cur];sc.classList.toggle('focus',!!id&&!id.startsWith('net:'));const nb=id?new Set(ED.filter(e=>e.includes(id)).flat()):new Set;
 $$('.n',sc).forEach(e=>{e.classList.toggle('sel',e.dataset.id===id);e.classList.toggle('lit',e.dataset.id!==id&&nb.has(e.dataset.id))});$$('.dot').forEach(e=>e.classList.toggle('sel','net:'+e.dataset.net===id));
 const h=$('#hl');if(h){h.innerHTML='';if(cur===1&&id&&N[id]){const a=box(sc,id);if(a)h.innerHTML=ED.filter(e=>e.includes(id)).map(e=>{const p=box(sc,e[0]),q=box(sc,e[1]);if(!p||!q)return'';const dx=(q.cx-p.cx)*.45;return`<path d="M${p.cx} ${p.cy}C${p.cx+dx} ${p.cy} ${q.cx-dx} ${q.cy} ${q.cx} ${q.cy}" stroke="#c2371f" stroke-width="3" class="fl"/>`}).join('')}}}
function openCard(id,from){const was=card.classList.contains('on');if(!was)last=document.activeElement;
 let e=from||(id.startsWith('net:')?$(`[data-net="${id.slice(4)}"]`,S[cur]):$(`.n[data-id="${id}"]`,S[cur]));
 if(!e&&N[id]){const c=[1,2,4,5,6].find(s=>$(`.n[data-id="${id}"]`,S[s]));if(c==null)return;const t=tour;go(c);tour=t;return setTimeout(()=>openCard(id),calm?0:640)}
 sel=id;const r=e.getBoundingClientRect(),[c,h]=html(id),ns=r.left+r.width/2>innerWidth/2?'left':'right';
 if(cur===4&&PL[id]){lay=id;stack()}else if(cur===4){lay=null;stack()}
 const show=()=>{card.style.setProperty('--c',c);card.innerHTML=h;card.style.left=side==='left'?0:'auto';card.style.right=side==='right'?0:'auto';card.classList.add('on');if(!calm)$$('.body>*,.top>*',card).forEach((q,i)=>q.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:320,delay:i*28,fill:'backwards',easing:'ease-out'}));$('.x',card).focus({preventScroll:true})};
 mark(id);const want=cur===4||cur===8?'right':ns;
 if(was&&want===side||calm){side=want;return show()}
 side=want;card.classList.remove('on');const W=card.offsetWidth;ghost.style.cssText=`display:block;background:${c}`;
 const X=side==='left'?0:innerWidth-W;ghost.animate([{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'},{left:X+'px',top:0,width:W+'px',height:innerHeight+'px'}],{duration:380,easing:'cubic-bezier(.5,0,.15,1)',fill:'forwards'}).onfinish=()=>{if(sel===id)show();ghost.style.display='none';ghost.getAnimations().forEach(q=>q.cancel())}}
function closeCard(){if(!sel)return;sel=null;tour=null;if(cur>=0)mark(null);if(cur===4){lay=null;stack()}card.classList.remove('on');last?.focus?.({preventScroll:true})}
function step(d){if(tour!=null){const t=tour+d;if(t<0)return;if(t>=TOUR.length)return closeCard();tour=t;return openCard(TOUR[t])}if(!N[sel])return;const L=Object.keys(N).filter(q=>N[q].b===N[sel].b&&$(`[data-id="${q}"]`,S[cur])),n=L[L.indexOf(sel)+d];if(n)openCard(n)}
function startTour(){const f=()=>{tour=0;openCard(TOUR[0])};if(cur!==1){go(1);setTimeout(f,calm?0:680)}else{closeCard();f()}}
document.addEventListener('click',e=>{const q=s=>e.target.closest(s);let t;
 if(q('[data-x]'))return closeCard();if(t=q('[data-open]')){tour=null;return openCard(t.dataset.open)}if(t=q('[data-step]'))return step(+t.dataset.step);
 if(q('#tour')||q('#t0'))return startTour();
 if(t=q('.tb0'))grp=t.dataset.k==='calc'?'cal':'src';
 if(t=q('[data-go]'))return go(+t.dataset.go,t.closest('.blk,.tb0')?.getBoundingClientRect());
 if(t=q('[data-net]')){tour=null;return openCard('net:'+t.dataset.net)}
 if(t=q('[data-id]')){if(pt)unplay();tour=null;return t.dataset.id===sel?closeCard():openCard(t.dataset.id,t)}
 if(t=q('#ru')){const on=S[2].classList.toggle('ru');t.textContent=on?'Показать все сети':'Показать только Россию';return}
 if(sel&&!q('#card')&&!q('button'))closeCard()});
$('#prev').onclick=()=>go(cur-1);$('#next').onclick=()=>go(cur+1);
addEventListener('keydown',e=>{if(e.key==='Escape')return closeCard();if(e.key==='ArrowRight'||e.key==='PageDown'){e.preventDefault();sel?step(1):go(cur+1)}if(e.key==='ArrowLeft'||e.key==='PageUp'){e.preventDefault();sel?step(-1):go(cur-1)}if((e.key==='Enter'||e.key===' ')&&e.target.matches('a[data-go]')){e.preventDefault();e.target.click()}if(e.key==='f'||e.key==='а')document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()});
const tip=$('#tip');document.addEventListener('mouseover',e=>{const d=e.target.closest?.('.dot');if(!d){tip.style.opacity=0;return}const r=D.src[d.dataset.net],b=d.getBoundingClientRect();tip.textContent=r[2]+', '+r[1];tip.style.left=Math.min(b.left,innerWidth-350)+'px';tip.style.top=b.bottom+8+'px';tip.style.opacity=1});
document.fonts.ready.then(()=>go(+(location.hash.slice(1)||0)));
