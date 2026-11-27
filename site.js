/* ===== AYARLAR: burayı kendine göre düzenle ===== */
const CONFIG={siteName:"MOSU",tagline:"PATH OF EXILE 2 · BUILD’LER & ACT REHBERİ",kickChannel:"bugramosu",kickChatroom:"58022733",
builds:[
{name:"Örnek Build 1",cls:"Sorceress · Stormweaver",desc:"Hızlı harita temizliği için ideal. Buraya build’in kısa özetini yaz.",links:[["Path of Building","#"],["Video","#"]]},
{name:"Örnek Build 2",cls:"Warrior · Titan",desc:"Boss kesmede güçlü, sağlam bir build. Neden seçtiğini kısaca anlat.",links:[["Path of Building","#"]]},
{name:"Örnek Build 3",cls:"Ranger · Deadeye",desc:"Hızlı ve akıcı oynanış. Güçlü ve zayıf yönlerini yaz.",links:[["Path of Building","#"],["Rehber","#"]]}],
acts:[
{n:"Act 1",lv:"Clearfell → Ogham · Lvl 1–14",yt:"https://www.youtube.com/watch?v=wU-eB2M3n68&t",rw:["4 Skill Point","30 Spirit","%10 Cold Res","20 Max Life"],z:[
["Riverbank",["Silah ve ilk skill’i kuşan","☠ Bloated Miller’ı öldür","Clearfell Encampment’a gir ve Renly ile konuş"],"Lvl 1"],
["Clearfell",["★ Beira of the Rotten Pack (opsiyonel boss) → %10 Cold Resistance {r3}","Waypoint’leri aç","(Opsiyonel) Mud Burrow → The Devourer (Skill Gem)"],"Lvl 2–3"],
["Grelwood",["Una ile konuş; Red Vale ve Grim Tangle yolunu aç","Grim Tangle’a gir, waypoint’i al, geri dön","(Opsiyonel) Gerung, the Brambleghast → Skill Gem"],"Lvl 3–5"],
["Red Vale",["3 Obelisk of Rust’ı aktive et","☠ Rust King (son obeliskte)","Quest eşyalarını Grelwood’a götür"],"Lvl 5–6"],
["Cemetery of the Eternals",["Mausoleum of the Praetor → ☠ Draven","Tomb of the Consort → ☠ Asinia","İki anahtar parçasını Memorial Gate’te kullan → ☠ Lachlann","(Opsiyonel) Haunted Treasure gizli odası → Support Gem"],"Lvl 6–9"],
["Hunting Grounds & Freythorn",["★ Crowbell → 2 Weapon Set Skill Point {r1}","Freythorn: 3 küçük Ritual Altar’ı tamamla","Büyük altarı kullan → ☠ King in the Mists","★ 30 Spirit ödülü (Freythorn) {r2}"],"Lvl 10–12"],
["Ogham Farmlands",["★ Una’s Lute’u bir evde bul, Una’ya ver → 2 Skill Point {r1}","Ogham Village’a geç"],"Lvl 12"],
["Ogham Village & Manor",["Smithing Tools’u kurtar (Salvage Bench hesapta açık değilse)","☠ The Executioner","Manor Ramparts’ı geç, Ogham Manor’a gir","★ Candlemass → 20 Maximum Life {r4}","☠ Count Geonor (Act 1 sonu)","Manor’a girmeden Lvl 10 flask ve Lvl 11 gövde zırhı hazır olsun","Act sonu: Clearfell’e dön, Hooded One ile konuş → Act 2"],"Lvl 12–14"]]},
{n:"Act 2",lv:"Vastiri → Dreadnought · Lvl 14–29",yt:"https://www.youtube.com/watch?v=qdAcQiBwZBc&t",rw:["4 Skill Point","%10 Lightning Res","1 Charm slotu","İlk Ascendancy"],z:[
["Vastiri Outskirts",["☠ Rathbreaker","Ardura Caravan’a bin","Hooded One ve Sekhema Asala ile konuş"]],
["Mawdun Quarry & Mine",["Ray izlerini takip et","☠ Rudja","Risu’yu kurtar, karavana dön"]],
["Traitor’s Passage & Halani Gates",["Ancient Seal yolunu aç","Balbala’dan Djinn Barya al (Trial için)","Halani Gates’te Asala’ya yardım et","☠ Jamanra (ilk karşılaşma)"]],
["Mastodon Badlands & Bone Pits",["☠ Iktab ve Ekbab (hikâye eşyası)","Bone Pits’te düşen Sun Clan Relic’i al"]],
["Keth & Heart of Keth",["Kabala Clan Relic’i bul","★ ☠ Kabala (Venom Pit) → 2 Skill Point {r1}","Lost City → Buried Shrines","☠ Azarian (Heart of Keth), quest eşyasını al"]],
["Valley of the Titans",["3 Ancient Seal’i aktive et","☠ Zalmarath (Titan Grotto)","★ Relic Altar’a iki Relic’i koy → 1 Charm slotu (Charm Charges veya Duration seç) {r3}"]],
["Deshar & Spires of Deshar",["★ Fallen Dekhara’dan Final Letter → Shambrin’e ver → 2 Skill Point {r1}","★ Sisters of Garukhan shrine → %10 Lightning Res {r2}","☠ Tor Gul"]],
["The Dreadnought",["Doğrudan Dreadnought’a git (Vanguard alanı kaldırıldı)","☠ Jamanra, the Abomination (Act 2 sonu)"]],
["Trial of the Sekhemas",["★ Djinn Barya ile Trial’ı bitir → ilk Ascendancy puanları (hasar ve iyileşme hazırsa gir) {r4}"]]]},
{n:"Act 3",lv:"Sandswept → Ziggurat · Lvl 30–42",yt:"https://www.youtube.com/watch?v=ljFJ0L2Odyc&t",rw:["4 Skill Point","30 Spirit","%10 Fire Res","İkinci Ascendancy"],z:[
["Sandswept Marsh & Jungle Ruins",["Ziggurat Encampment’a ulaş","★ ☠ Mighty Silverfist → 2 Skill Point {r1}","★ Venom Crypts: Corpse-snake Venom’u Servi’ye ver → Stun Threshold, Ailment Threshold veya Mana Regen seç"]],
["Infested Barrens & Chimeral Wetlands",["Alva ile konuş","☠ Xyclucian","★ Inscribed Ultimatum’u al (Trial of Chaos anahtarı)"]],
["Jiquani’s Machinarium & Sanctum",["Small Soul Core topla, mekanizmaları çalıştır","★ ☠ Blackjaw + Flame Core → %10 Fire Res {r3}","Sanctum’da jeneratörleri çalıştır","☠ Zicoatl, Large Soul Core’u al"]],
["Matlan Waterways",["Large Soul Core’u Jungle Ruins’teki Stone Altar’a koy","Pressure pad’lere bas, Waterways’i geç","★ Azak Bog: ☠ Ignagduk + Gemrot Skull → 30 Spirit {r2}"]],
["Drowned City",["Molten Vault: ☠ Mektul, çekici Oswald’a ver (Reforging Bench)","Apex of Filth: ☠ Queen of Filth","Temple Door Idol’u al"]],
["Temple of Kopec & Utzaal",["Idol ile Temple’a gir → ☠ Ketzuli","Gateway’i aktive et, Utzaal’ı geç","☠ Viper Napuatzi → Aggorat"]],
["Aggorat & Black Chambers",["Vaal Goliath’tan Sacrificial Heart al","★ Sacrificial Altar → 2 Skill Point {r1}","☠ Doryani (Act 3 sonu)"]],
["Trial of Chaos (opsiyonel)",["★ Inscribed Ultimatum ile Trial’ı bitir → ikinci Ascendancy {r4}"]]]},
{n:"Act 4",lv:"Karui Archipelago · Lvl 42–52",yt:"https://www.youtube.com/watch?v=cTv4YR5YkYQ&t",rw:["4 Skill Point","%5 Max Mana","Tattoo seçimi","Flask recovery seçimi"],z:[
["Kingsmarch hazırlığı",["Doryani, Alva, Tujen, Hooded One ve Makoru ile konuş","Gemiyle yelken aç"]],
["Whakapanu Island",["Singing Caverns → ☠ Diamora","★ ☠ Great White One (Shark Pit) → Shark Fin","★ Shark Fin’i Kaimana’ya ver → Uncut Gem + Tukuama blessing"]],
["Shrike Island",["☠ Scourge of the Skies","Raporu Kingsmarch’a ilet"]],
["Abandoned Prison",["Chapel Key’i al, şapeli aç → ☠ Forael","★ Goddess of Justice: Life veya Mana flask recovery seç {r4}","Solitary Confinement → ☠ The Prisoner"]],
["Isle of Kin & Volcanic Warrens",["Matiki’nin kafesini bul","☠ Krutog (Volcanic Warrens)"]],
["Eye of Hinekora & Halls of the Dead",["Kuyuda Matiki ile konuş","★ Silent Hall’da saygı göster → %5 Max Mana {r2}","3 testi tamamla, Halls of the Dead’e gir","Trial of Ngakanu: her testten Tattoo seç → ☠ Yama the White {r3}","★ Trial of the Ancestors → 2 Skill Point {r1}"]],
["Kedge Bay & Journey’s End",["Captain Harlin ile konuş","Totemde ☠ Omniphobia’yı çağır ve öldür","★ Tujen’e dön → 2 Skill Point {r1}"]],
["Arastas & Excavation",["Missionary Lorandis’i takip et → ☠ Torvian","Excavation → ☠ Benedictus (Precursor Forge)"]],
["Ngakanu",["Heart of the Tribe → ☠ Tavakai (Act 4 sonu)","Hooded One ile konuş"]]]},
{n:"Act 5",soon:1},{n:"Act 6",soon:1}]};
/* ================================================= */
const san=o=>typeof o=='string'?o.replace(/[<>"]/g,''):Array.isArray(o)?o.map(san):o&&typeof o=='object'?Object.fromEntries(Object.entries(o).map(([k,v])=>[k,san(v)])):o;
const fixB=b=>({name:b.name||'',cls:b.cls||'',desc:b.desc||'',tags:b.tags||[],links:(b.links||[]).map(l=>[l[0]||'',/^(https?:\/\/|#)/.test(l[1])?l[1]:'#'])});
const normA=a=>({...a,n:a.n||'Act',lv:a.lv||'',yt:/^https?:\/\//.test(a.yt||'')?a.yt:'',rw:a.rw||[],z:(a.z||[]).map(z=>[z[0]||'',z[1]||[],z[2]||''])});
const kick=v=>{v=String(v==null?'':v).trim().replace(/^(https?:\/\/)?(www\.)?kick\.com\//i,'').replace(/[\/?#].*$/,'');return /^[\w-]{1,40}$/.test(v)?v:''};
const applyCfg=o=>{o=san(o);if(!o||!Array.isArray(o.builds)||!Array.isArray(o.acts)||!o.acts.length)return 0;['siteName','tagline'].forEach(k=>{if(typeof o[k]=='string')CONFIG[k]=o[k]});const kc=kick(o.kickChannel);if(kc)CONFIG.kickChannel=kc;if(typeof o.kickChatroom=='string'||typeof o.kickChatroom=='number'){const r=String(o.kickChatroom).trim();if(/^\d{1,12}$/.test(r))CONFIG.kickChatroom=r}CONFIG.builds.splice(0,CONFIG.builds.length,...o.builds.map(fixB));CONFIG.acts.splice(0,CONFIG.acts.length,...o.acts.map(normA));return 1};
let lts=0;try{const o=JSON.parse(localStorage.getItem('cfg4')||'null');if(o&&applyCfg(o))lts=o.ts||0}catch(e){}
document.getElementById('name').textContent=CONFIG.siteName;document.getElementById('sub').textContent=CONFIG.tagline;if(matchMedia('(pointer:coarse)').matches)document.querySelector('.hint').textContent='GİRMEK İÇİN DOKUN';
document.getElementById('ft').textContent='© '+new Date().getFullYear()+' '+CONFIG.siteName+' · Path of Exile 2 hayran sitesidir; Grinding Gear Games ile bağlantılı değildir.';document.title=CONFIG.siteName+' – '+(document.body.dataset.t||'Build & Act Guide');
const rb=()=>{if(!document.getElementById('bg'))return;document.getElementById('bg').innerHTML=CONFIG.builds.map(b=>`<div class="card"><div class="meta" lang="en">${b.cls}</div><h3>${b.name}</h3><p>${b.desc}</p><div class="lk">${b.links.map(l=>l[1]==='#'?`<span class="off" title="Bağlantı yakında">${l[0]}</span>`:`<a href="${l[1]}" target="_blank" rel="noopener noreferrer">${l[0]}</a>`).join('')}</div></div>`).join('');
};rb();
// act guide
let cur=0,done={},hideDone=false;try{done=JSON.parse(localStorage.getItem('actdone2')||'{}')}catch(e){}
const save=()=>{try{localStorage.setItem('actdone2',JSON.stringify(done))}catch(e){}};
const $=id=>document.getElementById(id),A=CONFIG.acts,bd=s=>(s.includes('★')?'<b class="bdg r">ÖDÜL</b>':'')+(s.includes('☠')?'<b class="bdg b">BOSS</b>':'')+s.replace(/\s*\{r\d+\}/g,'').replace(/[★☠]\s*/g,'');
const cnt=(a,i)=>{let n=0,d=0;a.z.forEach((z,zi)=>z[1].forEach((s,si)=>{n++;if(done[i+':'+zi+':'+si])d++}));return[d,n]};
const mz=m=>(m||'').split('·').map(x=>x.trim()).filter(x=>x&&!/^(wp|waypoint)$/i.test(x)).map(x=>/^town$/i.test(x)?'<b class="bdg t">TOWN</b>':'<span class="lv">'+x+'</span>').join('');
const rwKeys=(a,i)=>{const m={};a.z.forEach((z,zi)=>z[1].forEach((s,si)=>{for(const x of s.matchAll(/\{r(\d+)\}/g))(m[x[1]]=m[x[1]]||[]).push(i+':'+zi+':'+si)}));return m};
const rwUpd=()=>{const a=A[cur];if(!a||a.soon)return;const m=rwKeys(a,cur);document.querySelectorAll('#nt .chip.rw').forEach(c=>{const k=m[c.dataset.r];c.classList.toggle('dn3',!!k&&k.every(x=>done[x]))})};
function renderAct(){if(!$('zn'))return;const a=A[cur];
$('tabs').innerHTML=A.map((x,i)=>{if(x.soon)return`<button class="off" data-i="${i}" disabled>${x.n}<small>YAKINDA</small></button>`;const[d,n]=cnt(x,i);return`<button role="tab" aria-selected="${i==cur}" class="${i==cur?'on':''}" data-i="${i}">${x.n}<small>${Math.round(d/(n||1)*100)}%</small></button>`}).join('');
document.querySelector('.ctl').style.display=a.soon?'none':'flex';
if(a.soon){$('nt').innerHTML=`<div class="soon"><b>YAKINDA</b><p>${a.n} rehberi oyuna eklendikçe hazırlanacak.</p></div>`;$('zn').innerHTML='';$('pb').style.width='0';$('pl').textContent='';return}
$('nt').innerHTML=`<div class="info">${a.lv?`<div class="ir"><span class="lb">SEVİYE</span><span class="chip lv">${a.lv}</span></div>`:''}<div class="ir"><span class="lb">VİDEO’LU REHBER</span>${a.yt?`<a class="chip yt" href="${a.yt}" target="_blank" rel="noopener noreferrer">▶ YouTube’da izle</a>`:`<span class="chip yt off" title="Bağlantı yakında">▶ yakında</span>`}</div><div class="ir"><span class="lb">ÖDÜLLER</span>${a.rw.map((r,j)=>`<span class="chip rw" data-r="${j+1}">${r}</span>`).join('')}</div></div>`;
$('zn').innerHTML=a.z.map((z,zi)=>{const n=z[1].filter((s,si)=>done[cur+':'+zi+':'+si]).length;
return`<details open data-z="${zi}" class="${n==z[1].length?'dn':''}"><summary>${z[0]}${mz(z[2])}<em>${n}/${z[1].length}</em></summary><div class="it">${z[1].map((s,si)=>{const k=cur+':'+zi+':'+si,c=s.includes('★')?'rw':s.includes('☠')?'bs':'',ch=done[k];return`<label class="${c} ${ch?'dn2':''}"><input type="checkbox" data-k="${k}" ${ch?'checked':''}><span>${bd(s)}</span></label>`}).join('')}</div></details>`}).join('');
prog()}
function prog(){const a=A[cur];if(a.soon)return;rwUpd();const[d,n]=cnt(a,cur);$('pb').style.width=(d/(n||1)*100)+'%';$('pl').textContent=`${d} / ${n} adım · %${Math.round(d/(n||1)*100)}${d==n?' · '+a.n+' tamamlandı':''}`}
if($('zn')){$('tabs').onclick=e=>{const b=e.target.closest('button');if(b&&!b.disabled){cur=+b.dataset.i;renderAct()}};
$('zn').onchange=e=>{const t=e.target;done[t.dataset.k]=t.checked;save();t.closest('label').classList.toggle('dn2',t.checked);const d=t.closest('details'),L=d.querySelectorAll('input'),n=[...L].filter(i=>i.checked).length;d.querySelector('summary em').textContent=n+'/'+L.length;d.classList.toggle('dn',n==L.length);prog();A.forEach((x,i)=>{if(!x.soon){const[a,b]=cnt(x,i);$('tabs').children[i].querySelector('small').textContent=Math.round(a/b*100)+'%'}})};
$('hd').onclick=e=>{hideDone=!hideDone;document.documentElement.classList.toggle('hd',hideDone);e.target.classList.toggle('on',hideDone)};
let rt;$('rs').onclick=e=>{const b=e.target;if(!b.dataset.s){b.dataset.s=1;b.textContent='Emin misin? Tekrar tıkla';b.classList.add('on');rt=setTimeout(()=>{delete b.dataset.s;b.textContent='Act ilerlemesini sıfırla';b.classList.remove('on')},3000);return}clearTimeout(rt);Object.keys(done).forEach(k=>{if(k.startsWith(cur+':'))delete done[k]});save();renderAct();delete b.dataset.s;b.textContent='Act ilerlemesini sıfırla';b.classList.remove('on')};
$('op').onclick=()=>document.querySelectorAll('details').forEach(d=>d.open=true);
$('cl').onclick=()=>document.querySelectorAll('details').forEach(d=>d.open=false);}
renderAct();
// yayin + chat (Kick)
const chatFoot=ch=>`<div class="kf"><a class="kb" id="kw" href="https://kick.com/popout/${ch}/chat" target="_blank" rel="noopener noreferrer">Giriş yapamıyor musun? Sohbeti ayrı pencerede aç ↗</a></div>`;
const bindKw=()=>{const k=document.getElementById('kw');if(k)k.onclick=e=>{const w=window.open(e.currentTarget.href,'kickchat','popup=yes,width=440,height=760');if(w){e.preventDefault();w.focus()}}};
const chatFrame=(cb,ch)=>{cb.innerHTML=`<iframe src="https://kick.com/popout/${ch}/chat" title="Kick sohbet"></iframe>`+chatFoot(ch);bindKw()};
const tw=()=>{const ch=kick(CONFIG.kickChannel)||'bugramosu',st=document.getElementById('st'),cb=document.getElementById('ch');if(!st)return;
st.classList.add('lv');cb.classList.add('lv');
st.innerHTML=`<div class="bh"><i></i>Canlı yayın<a href="https://kick.com/${ch}" target="_blank" rel="noopener noreferrer">Kick’te aç ↗</a></div><iframe src="https://player.kick.com/${ch}?autoplay=true&muted=true" title="Kick canlı yayın" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>`;
chatFrame(cb,ch)};tw();let shown=kick(CONFIG.kickChannel);
fetch('content.json',{cache:'no-store'}).then(r=>r.ok?r.json():null).then(o=>{if(o&&(o.ts||0)>lts&&applyCfg(o)){if(cur>=A.length)cur=0;rb();renderAct();document.getElementById('name').textContent=CONFIG.siteName;document.getElementById('sub').textContent=CONFIG.tagline;document.title=CONFIG.siteName+' – '+(document.body.dataset.t||'Build & Act Guide');if(kick(CONFIG.kickChannel)!==shown)tw()}}).catch(()=>{});
// imlec parlamasi
const cg=document.createElement('div');cg.className='cg';document.body.appendChild(cg);let cx=0,cy=0,mx=0,my=0;
addEventListener('pointermove',e=>{mx=e.clientX;my=e.clientY;cg.style.opacity=1;if(!run){run=1;requestAnimationFrame(l)}},{passive:true});document.addEventListener('pointerleave',()=>cg.style.opacity=0);
let run=0;const l=()=>{cx+=(mx-cx)*.35;cy+=(my-cy)*.35;cg.style.transform='translate('+cx+'px,'+cy+'px)';if(Math.abs(mx-cx)+Math.abs(my-cy)>.5)requestAnimationFrame(l);else run=0};
// giris
const hero=document.getElementById('hero');
const hd0=document.documentElement.classList.contains('in');if(hd0)['role','tabindex','aria-label'].forEach(k=>hero.removeAttribute(k));else if('scrollRestoration' in history)history.scrollRestoration='manual';
const enter=()=>{const d=document.documentElement;if(d.classList.contains('in'))return;d.classList.add('in');hero.removeAttribute('role');hero.removeAttribute('tabindex');hero.removeAttribute('aria-label');scrollTo(0,0)};
/* F5: her zaman Hooded One giriş ekranı. Eski #builds/#act adresini ve kaydırma konumunu sıfırla */
if(location.hash){try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}}
const top0=()=>{if(!document.documentElement.classList.contains('in'))scrollTo(0,0)};top0();addEventListener('load',top0);addEventListener('pageshow',top0);
hero.addEventListener('click',enter);hero.addEventListener('keydown',e=>{if(e.target===hero&&(e.key==='Enter'||e.key===' ')){e.preventDefault();enter()}});
const up=document.getElementById('up');addEventListener('scroll',()=>up.classList.toggle('show',scrollY>600),{passive:true});up.onclick=()=>scrollTo({top:0,behavior:'smooth'});
// goz takibi
const img=new Image();img.onload=go;img.src="kapuson.webp";
function go(){
const c=document.getElementById('c'),ctx=c.getContext('2d');c.width=img.naturalWidth;c.height=img.naturalHeight;
const k=img.naturalWidth/1344,W=c.width,H=c.height;
const cv=(w,h)=>{const o=document.createElement('canvas');o.width=Math.ceil(w);o.height=Math.ceil(h);return o};
const E=[{x:584*k,y:257*k,far:-1},{x:751*k,y:257*k,far:1}];
const base=cv(W,H),b=base.getContext('2d');b.drawImage(img,0,0);
for(const e of E){b.save();b.translate(e.x,e.y);b.scale(1,.7);const g=b.createRadialGradient(0,0,0,0,0,75*k);g.addColorStop(0,'rgba(1,3,5,1)');g.addColorStop(.7,'rgba(1,3,5,1)');g.addColorStop(1,'rgba(1,3,5,0)');b.fillStyle=g;b.beginPath();b.arc(0,0,75*k,0,7);b.fill();b.restore()}
const P=[[430,0],[940,0],[1000,200],[1050,380],[1100,470],[1200,560],[1344,640],[1344,768],[0,768],[0,680],[80,620],[250,520],[320,400],[380,200]];
const hood=cv(W,H),h=hood.getContext('2d');h.drawImage(base,0,0);
const mk=cv(W,H),m=mk.getContext('2d');m.filter='blur('+(10*k)+'px)';m.fillStyle='#fff';m.beginPath();P.forEach((p,i)=>i?m.lineTo(p[0]*k,p[1]*k):m.moveTo(p[0]*k,p[1]*k));m.closePath();m.fill();
h.globalCompositeOperation='destination-in';h.drawImage(mk,0,0);
let tx=0,ty=0,gx=0,gy=0,vx=0,vy=0,hs=0,time=0,bt=-1,nx=160,sx=0,sy=0,sn=60,last=-999,ix=0,iy=0;
['pointermove','pointerdown'].forEach(ev=>addEventListener(ev,e=>{tx=Math.max(-1,Math.min(1,e.clientX/innerWidth*2-1));ty=Math.max(-1,Math.min(1,e.clientY/innerHeight*2-1));last=time}));
let vis=true;new IntersectionObserver(e=>{vis=e[0].isIntersecting}).observe(hero);
const PX=690*k,PY=768*k;
function draw(){if(!vis||document.hidden){requestAnimationFrame(draw);return}time++;const idle=time-last>240;
if(idle&&time%130===0){ix=(Math.random()*2-1)*.8;iy=(Math.random()*2-1)*.4}if(!idle){ix=tx;iy=ty}
if(--sn<=0){sx=(Math.random()-.5)*.14;sy=(Math.random()-.5)*.1;sn=40+Math.random()*120}
vx+=(ix+sx-gx)*.13;vy+=(iy+sy-gy)*.13;vx*=.7;vy*=.7;gx+=vx;gy+=vy;hs+=(ix*.7-hs)*.03;
if(--nx<=0){bt=0;nx=150+Math.random()*260;if(Math.random()<.2)nx=22}
let bl=1;if(bt>=0){bl=1-Math.sin(Math.PI*bt/13)*.96;if(++bt>13)bt=-1}
const sq=1-.12*Math.abs(gy);
ctx.clearRect(0,0,W,H);ctx.drawImage(base,0,0);
ctx.save();ctx.translate(PX+hs*11*k,PY);ctx.rotate(hs*.022);ctx.scale(1-.022*Math.abs(hs),1);ctx.translate(-PX,-PY);ctx.drawImage(hood,0,0);
const fl=.9+.1*Math.sin(time*.11)*Math.sin(time*.043);ctx.globalCompositeOperation='lighter';
for(const e of E){const far=e.far*gx>0,s=1-(far?.28:.08)*Math.abs(gx),px=e.x+gx*30*k,py=e.y+gy*15*k+(1-bl)*3*k,a=(far?1-.2*Math.abs(gx):1)*(.5+.5*bl),rot=e.far<0?.36:-.36;
let g=ctx.createRadialGradient(px,py,0,px,py,46*k);g.addColorStop(0,'rgba(255,185,80,'+(.34*fl*a)+')');g.addColorStop(.4,'rgba(255,140,40,'+(.1*fl*a)+')');g.addColorStop(1,'rgba(255,120,30,0)');
ctx.globalAlpha=1;ctx.fillStyle=g;ctx.fillRect(px-50*k,py-50*k,100*k,100*k);
ctx.save();ctx.translate(px,py);ctx.rotate(rot);ctx.scale(s,Math.max(.05,bl*sq));ctx.globalAlpha=a;
const w=24*k,h=9*k;ctx.shadowColor='rgba(255,165,50,.95)';ctx.shadowBlur=12*k;
ctx.beginPath();ctx.moveTo(-w,0);ctx.quadraticCurveTo(0,-h*1.5,w,0);ctx.quadraticCurveTo(0,h*1.5,-w,0);ctx.closePath();
g=ctx.createRadialGradient(0,0,0,0,0,w);g.addColorStop(0,'#fffbe8');g.addColorStop(.28,'#ffe27a');g.addColorStop(.65,'#ffa526');g.addColorStop(1,'#c8560c');
ctx.fillStyle=g;ctx.fill();ctx.shadowBlur=0;
ctx.beginPath();ctx.ellipse(0,0,w*.34,h*.32,0,0,7);ctx.fillStyle='rgba(255,255,255,.85)';ctx.fill();ctx.restore()}
ctx.restore();requestAnimationFrame(draw)}
draw()}

/* arka plan: kivilcim + duman */
(function(){if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const c=document.createElement('canvas');c.id='fx';c.setAttribute('aria-hidden','true');document.body.prepend(c);const x=c.getContext('2d');
const sp=(r,st)=>{const o=document.createElement('canvas');o.width=o.height=r*2;const g=o.getContext('2d'),q=g.createRadialGradient(r,r,0,r,r,r);st.forEach(s=>q.addColorStop(s[0],s[1]));g.fillStyle=q;g.fillRect(0,0,r*2,r*2);return o};
const spark=sp(16,[[0,'rgba(255,240,200,1)'],[.18,'rgba(255,190,90,.9)'],[.5,'rgba(255,120,40,.25)'],[1,'rgba(255,100,30,0)']]);
const smoke=sp(128,[[0,'rgba(190,170,150,.5)'],[.5,'rgba(150,130,115,.18)'],[1,'rgba(120,100,90,0)']]);
let W,H,dpr,P=[],S=[],t=0;
const mk=i=>({x:Math.random()*W,y:i?Math.random()*H:H+20,v:.3+Math.random()*.9,r:.25+Math.random()*.5,ph:Math.random()*6.28,sw:.2+Math.random()*.6,f:.02+Math.random()*.05});
const ms=i=>({x:Math.random()*W,y:i?Math.random()*H:H+150,v:.12+Math.random()*.2,s:200+Math.random()*260,a:.5+Math.random()*.5,ph:Math.random()*6.28});
const rs=()=>{dpr=1;W=innerWidth;H=innerHeight;c.width=W*dpr;c.height=H*dpr;const n=W<700?18:38,m=W<700?3:4;while(P.length<n)P.push(mk(1));P.length=n;while(S.length<m)S.push(ms(1));S.length=m};
rs();let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(innerWidth!==W||Math.abs(innerHeight-H)>150)rs()},200)});
(function f(){requestAnimationFrame(f);if(document.hidden||!document.documentElement.classList.contains('in'))return;t++;x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);x.globalCompositeOperation='source-over';
for(const s of S){s.y-=s.v;s.x+=Math.sin(t*.003+s.ph)*.25;if(s.y<-s.s)Object.assign(s,ms(0));const fd=Math.max(0,Math.min(1,(H-s.y+100)/200)*Math.min(1,(s.y+s.s)/200));x.globalAlpha=s.a*fd*.47;x.drawImage(smoke,s.x-s.s/2,s.y-s.s/2,s.s,s.s)}
x.globalCompositeOperation='lighter';
for(const p of P){p.y-=p.v;p.x+=Math.sin(t*.01*p.sw+p.ph)*.5;if(p.y<-20)Object.assign(p,mk(0));const fl=.55+.45*Math.sin(t*p.f*6+p.ph),lf=Math.min(1,p.y/(H*.35)+.15);x.globalAlpha=Math.max(0,Math.min(1,fl*lf))*.85;const d=32*p.r;x.drawImage(spark,p.x-d/2,p.y-d/2,d,d)}
x.globalAlpha=1})()})();

