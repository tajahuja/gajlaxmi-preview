{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches, hover=matchMedia('(hover:hover) and (pointer:fine)').matches, small=matchMedia('(max-width:760px)').matches;
const motion=!calm&&window.gsap&&window.ScrollTrigger;
document.documentElement.classList.toggle('js',!!window.gsap||calm);

/* Sample designs. Replace with the store's real pieces. */
const P=[
 {id:'haar',name:'Kamal haar',note:'Ruby, emerald and pearl',tags:['Bridal'],text:'A full bridal necklace that grows toward a lotus at its centre, each leaf finished with a single pearl.',specs:{Worn:'Collar to chest',Stones:'Ruby, emerald, diamond',Occasion:'Wedding'}},
 {id:'jhumka',name:'Ghumar jhumka',note:'Gold bells, pearl fringe',tags:['Bridal'],text:'Domed bells that sway from a ruby flower. The pearls move every time you turn your head.',specs:{Worn:'Ears',Stones:'Ruby, emerald, pearl',Occasion:'Wedding, festive'}},
 {id:'nath',name:'Moti nath',note:'The Maharashtrian signature',tags:['Bridal'],text:'Clusters of pearl around ruby and emerald, on a fine gold wire. The piece that makes the bride.',specs:{Worn:'Nose',Stones:'Pearl, ruby, emerald',Occasion:'Wedding, festive'}},
 {id:'kada',name:'Vel kada',note:'Three strands, one turn',tags:['Bridal','Everyday'],text:'Three polished ropes of gold wound around each other, edged with twisted wire.',specs:{Worn:'Wrist',Finish:'High polish',Occasion:'Wedding, every day'},size:['Bangle size',['2.2','2.4','2.6','2.8']]},
 {id:'mangalsutra',name:'Vati mangalsutra',note:'Black beads, twin vatis',tags:['Bridal','Everyday'],text:'The two vatis of tradition, on a double strand of black beads light enough for every day.',specs:{Worn:'Neck',Stones:'Black beads, ruby',Occasion:'Every day'}},
 {id:'ring',name:'Tara solitaire',note:'Diamond, six claws',tags:['Diamond','Gifting'],text:'One round brilliant held high on six fine claws, with a line of small diamonds along each shoulder.',specs:{Worn:'Hand',Stones:'Diamond',Occasion:'Engagement'},size:['Ring size',['10','12','14','16','18']]},
 {id:'pendant',name:'Kamal pendant',note:'Lotus with a diamond heart',tags:['Diamond','Everyday','Gifting'],text:'Our lotus, small enough to wear to work, with a diamond at its heart.',specs:{Worn:'Neck',Stones:'Diamond, pearl',Occasion:'Every day'}},
 {id:'coin',name:'Gajlaxmi coin',note:'The emblem in gold',tags:['Gifting'],text:'The lotus and elephant of our name, struck in gold. For Dhanteras, for a birth, for a beginning.',specs:{Finish:'Satin with polished edge',Occasion:'Dhanteras, gifting'}},
];
const by=id=>P.find(p=>p.id==id), img=p=>`media/c_${p.id}.webp`, vid=p=>`media/c_${p.id}.mp4`;
const play=v=>{if(calm)return;const p=v.play();p&&p.catch(()=>{})};

/* shortlist, remembered in this browser */
let bag=[];try{bag=JSON.parse(localStorage.gajShortlist||'[]').filter(by)}catch{}
let toastT;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2400)};
const drawBag=()=>{const c=$('#bagCount');c.textContent=bag.length;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');
 $$('.heart').forEach(h=>h.setAttribute('aria-pressed',bag.includes(h.dataset.id)));$$('.add').forEach(a=>a.textContent=bag.includes(a.dataset.id)?'In your shortlist':'Add to shortlist');
 $('#bagList').innerHTML=bag.length?bag.map(by).map(p=>`<div class="item"><img src="${img(p)}" alt=""><div><h3>${p.name}</h3><p>${p.note}</p></div><button type="button" data-remove="${p.id}">Remove</button></div>`).join(''):'<p>Nothing here yet. Add the pieces you love and try them all in one visit.</p>';
 $('#bagBook').hidden=!bag.length;try{localStorage.gajShortlist=JSON.stringify(bag)}catch{}};
const toggle=(id,force)=>{const has=bag.includes(id);if(force&&has)return;bag=has?bag.filter(x=>x!=id):[...bag,id];drawBag();toast(has?`${by(id).name} removed`:`${by(id).name} added to your shortlist`)};

/* cards */
$('#grid').innerHTML=P.map(p=>`<article class="card" data-tags="${p.tags}"><button class="heart" type="button" data-id="${p.id}" aria-label="Shortlist ${p.name}"><svg viewBox="0 0 24 24"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.500 2.5c0 6.100-8.500 11.200-8.500 11.200Z"/></svg></button><button class="pic" type="button" data-open="${p.id}" aria-label="See ${p.name}"><span class="in"><img src="${img(p)}" alt="${p.name}" loading="lazy"><video src="${vid(p)}" muted loop playsinline preload="none"></video></span></button><h3>${p.name}</h3><p>${p.note}</p><button class="add" type="button" data-id="${p.id}"></button></article>`).join('');
const cards=$$('.card');
const start=c=>{const v=$('video',c);v.onplaying=()=>c.classList.add('play');play(v)},stop=c=>{$('video',c).pause();c.classList.remove('play')};
if(hover)cards.forEach(c=>{const pic=$('.pic',c),inn=$('.in',c);pic.onpointerenter=()=>start(c);pic.onpointerleave=()=>{stop(c);inn.style.transform=''};
 pic.onpointermove=e=>{if(calm)return;const r=pic.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;inn.style.transform=`rotateY(${x*2.4}deg) rotateX(${-y*2.4}deg)`}});
else{const near=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting?start(e.target):stop(e.target)),{threshold:.6});cards.forEach(c=>near.observe(c))}
const tags=['All','Bridal','Diamond','Everyday','Gifting'];$('#chips').innerHTML=tags.map((t,i)=>`<button type="button" aria-pressed="${!i}" data-tag="${t}">${t}</button>`).join('');
const filter=t=>{$$('#chips button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tag==t));cards.forEach(c=>c.hidden=t!='All'&&!c.dataset.tags.split(',').includes(t));
 if(motion){gsap.fromTo(cards.filter(c=>!c.hidden),{opacity:0,y:26},{opacity:1,y:0,duration:.6,stagger:.05,ease:'power3.out',overwrite:true});ScrollTrigger.refresh()}};

/* bridal set */
const set=['haar','jhumka','nath','kada','mangalsutra'];$('#setList').innerHTML=set.map(id=>`<button type="button" aria-pressed="true" data-set="${id}" aria-label="${by(id).name}"><img src="${img(by(id))}" alt=""></button>`).join('');
$('#addSet').onclick=()=>{const s=$$('[data-set][aria-pressed=true]').map(b=>b.dataset.set);if(!s.length)return toast('Choose at least one piece');bag=[...new Set([...bag,...s])];drawBag();show('bag')};

/* promise */
$('#promises').innerHTML=[['Hallmarked gold','Ask to see the BIS hallmark and HUID number on any gold piece.'],['A clear bill','Weight, purity, making charges and tax, each on its own line.'],['Fair exchange','Old gold weighed and tested in front of you.'],['Care for life','Bring your jewellery back for cleaning and a check-up.'],['Try before you buy','Sit with your family and try on every piece you like.']].map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('');

/* savings */
const rs=n=>'₹'+n.toLocaleString('en-IN'),amt=$('#amt'),mon=$('#mon');const sum=()=>{for(const i of[amt,mon])i.style.setProperty('--f',(i.value-i.min)/(i.max-i.min)*100+'%');$('#amtO').textContent=rs(+amt.value);$('#monO').textContent=mon.value+' months';$('#tot').textContent=rs(amt.value*mon.value)};amt.oninput=mon.oninput=sum;sum();

/* dialogs */
let lenis;const show=id=>{$$('dialog[open]').forEach(d=>d.close());$('#'+id).showModal();lenis?.stop()};
$$('dialog').forEach(d=>{d.setAttribute('data-lenis-prevent','');d.addEventListener('close',()=>{if(!$('dialog[open]'))lenis?.start();if(d.id=='piece')$('#pFilm').pause()});d.addEventListener('click',e=>{if(e.target==d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
let cur;const openPiece=id=>{cur=by(id);$('#pName').textContent=cur.name;$('#pText').textContent=cur.text;$('#pSpecs').innerHTML=Object.entries(cur.specs).map(([a,b])=>`<div><dt>${a}</dt><dd>${b}</dd></div>`).join('');
 $('#pSize').innerHTML=cur.size?`<span>${cur.size[0]}</span>`+cur.size[1].map((s,i)=>`<button type="button" aria-pressed="${i==1}">${s}</button>`).join(''):'';const v=$('#pFilm');v.poster=img(cur);v.src=vid(cur);$('#pAdd span').textContent=bag.includes(id)?'Remove from shortlist':'Add to shortlist';show('piece');play(v)};
const book=(why,store)=>{$('#vForm').hidden=false;$('#vDone').hidden=true;if(why)$('#vFor').value=why;if(store)$('#vStore').value=store;const d=new Date;$('#vDate').min=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;$('#vPieces').textContent=bag.length?'To try on: '+bag.map(i=>by(i).name).join(', '):'';show('visit')};
$('#vForm').onsubmit=e=>{e.preventDefault();const d=$('#vDone');d.textContent=`Thank you, ${$('#vName').value.trim()}. This is how your request for ${$('#vStore').value} will look.`;const p=document.createElement('p');p.textContent='This is a preview, so nothing was sent to the store.';d.append(p);d.hidden=false;e.target.hidden=true;e.target.reset()};
const menu=o=>{$('#menu').hidden=!o;$('#openMenu').setAttribute('aria-expanded',o);$('#openMenu').setAttribute('aria-label',o?'Close menu':'Open menu');$('header').classList.toggle('solid',!o&&scrollY>innerHeight*.8);o?lenis?.stop():lenis?.start()};
const go=h=>{const t=h=='#top'?0:$(h);lenis?lenis.scrollTo(t,{duration:1.4,offset:h=='#top'?0:-20}):h=='#top'?scrollTo(0,0):t.scrollIntoView()};
document.addEventListener('click',e=>{const t=e.target.closest('a,button');if(!t)return;const d=t.dataset;
 if(t.matches('a[href^="#"]')){e.preventDefault();if(!$('#menu').hidden)menu(false);go(t.getAttribute('href'))}
 else if(d.open)openPiece(d.open);else if('book'in d)book(d.book,d.store);else if('close'in d)t.closest('dialog').close();
 else if(t.matches('.heart,.add'))toggle(d.id);else if(d.remove)toggle(d.remove);else if(d.tag)filter(d.tag);else if(d.filter){filter(d.filter);go('#pieces')}
 else if(d.set)t.setAttribute('aria-pressed',t.getAttribute('aria-pressed')!='true');
 else if(t.closest('#pSize'))$$('#pSize button').forEach(b=>b.setAttribute('aria-pressed',b==t))});
$('#pAdd').onclick=()=>{toggle(cur.id);$('#piece').close()};$('#pBook').onclick=()=>{toggle(cur.id,true);book()};$('#openBag').onclick=()=>show('bag');$('#bagBook').onclick=()=>book();$('#openMenu').onclick=()=>menu($('#menu').hidden);
addEventListener('keydown',e=>e.key=='Escape'&&!$('#menu').hidden&&menu(false));
drawBag();

/* films play only while on screen */
const hf=$('#heroFilm');hf.poster=`media/hero${small?'m':''}.webp`;hf.src=`media/hero${small?'m':''}.mp4`;
const seen=new IntersectionObserver(es=>es.forEach(({target:v,isIntersecting:on})=>{if(on){if(!v.src)v.src=`media/${v.dataset.film}.mp4`;play(v)}else v.pause()}),{rootMargin:'15% 0px'});[hf,...$$('[data-film]')].forEach(v=>seen.observe(v));

/* header */
let ly=0;const hd=$('header');addEventListener('scroll',()=>{const y=scrollY;hd.classList.toggle('solid',y>innerHeight*.85);hd.classList.toggle('away',y>ly&&y>innerHeight);ly=y},{passive:true});

/* solitaire: frames follow the scroll */
const N=96,fr=[],rc=$('#ringC'),rx=rc.getContext('2d');let want=0,shown=-1;
const paint=()=>{let i=want;while(i>=0&&!fr[i]?.ok)i--;if(i<0){i=want;while(i<N&&!fr[i]?.ok)i++;if(i>=N)return}if(i==shown)return;shown=i;const w=rc.width,h=rc.height,s=Math.min(Math.max(w/1600,h/900),w/620),m=fr[i];rx.fillStyle='#160407';rx.fillRect(0,0,w,h);const y=(h-900*s)*.36;rx.drawImage(m,(w-1600*s)/2,y,1600*s,900*s);
 if(900*s<h-2){for(const[a,b]of[[y,y+90*s],[y+900*s,y+780*s]]){const g=rx.createLinearGradient(0,a,0,b);g.addColorStop(0,'#160407');g.addColorStop(1,'#16040700');rx.fillStyle=g;rx.fillRect(0,Math.min(a,b)-1,w,Math.abs(b-a)+2)}}};
const fit=()=>{const d=Math.min(devicePixelRatio||1,1.75);rc.width=rc.clientWidth*d;rc.height=rc.clientHeight*d;shown=-1;paint()};new ResizeObserver(fit).observe(rc);
const load=()=>{const order=[];for(const st of[16,8,4,2,1])for(let i=0;i<N;i+=st)if(!order.includes(i))order.push(i);if(!order.includes(N-1))order.unshift(N-1);let k=0;const next=()=>{if(k>=order.length)return;const i=order[k++],m=new Image;fr[i]=m;m.onload=()=>{m.ok=1;shown=-1;paint();next()};m.onerror=next;m.src=`media/ring/${String(i).padStart(3,'0')}.webp`};for(let j=0;j<6;j++)next()};
if(calm||!motion)want=N-1;
const pre=new IntersectionObserver(es=>{if(es[0].isIntersecting){pre.disconnect();load()}},{rootMargin:'150% 0px'});pre.observe($('#ring'));

/* marquee */
const mq=$('#mq');mq.innerHTML=(['Haar','Jhumka','Nath','Kada','Mangalsutra','Solitaire'].map(w=>`<span>${w}</span><i></i>`).join('')).repeat(6);

if(motion){
 gsap.registerPlugin(ScrollTrigger);
 if(window.Lenis&&hover){lenis=new Lenis({lerp:.075,wheelMultiplier:.85});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}
 const scrub=(tr,o={})=>({trigger:tr,start:'top bottom',end:'bottom top',scrub:true,...o});
 // hero closes into a frame as you leave it
 gsap.timeline({scrollTrigger:{trigger:'.hero',start:'top top',end:'bottom top',scrub:true}}).to('.hero .frame',{scale:1.04,ease:'none'},0).to('.hero .copy',{y:-60,opacity:0,ease:'none',duration:.4},0);
 // marquee runs with the scroll speed
 let x=0,vel=0;const third=()=>mq.scrollWidth/6;ScrollTrigger.create({onUpdate:s=>vel=Math.max(-2,Math.min(2,s.getVelocity()/1400))});gsap.ticker.add((t,dt)=>{vel*=.94;x-=(.6+vel)*dt/16;const w=third();x=((x%w)-w)%w;mq.style.transform=`translate3d(${x}px,0,0)`});
 // ring: ease toward the scroll position, so every frame flows
 let goal=0,at=0;gsap.ticker.add((t,dt)=>{if(Math.abs(goal-at)<.02)return;at+=(goal-at)*(1-Math.exp(-dt/130));want=Math.round(at);paint()});
 gsap.timeline({scrollTrigger:{trigger:'#ring',start:'top top',end:'bottom bottom',scrub:1,onUpdate:s=>goal=Math.min(1,s.progress/.86)*(N-1)}})
  .to('.c1',{autoAlpha:1,duration:.06},.02).to('.c1',{autoAlpha:0,y:-50,duration:.07},.26).fromTo('.c2',{y:50},{autoAlpha:1,y:0,duration:.08},.38).to('.c2',{autoAlpha:0,y:-50,duration:.07},.6).fromTo('.c3',{y:50},{autoAlpha:1,y:0,duration:.1},.78).to({},{duration:.12},.88);
 // headings rise word by word
 $$('.rise').forEach(h=>{const t=h.textContent;h.setAttribute('aria-label',t);h.innerHTML=t.split(' ').map(w=>`<span aria-hidden="true" style="display:inline-block;overflow:hidden;padding-bottom:.16em;margin-bottom:-.16em"><span style="display:inline-block">${w}</span></span>`).join(' ');gsap.from(h.querySelectorAll('span>span'),{yPercent:110,duration:1.3,ease:'power3.out',stagger:.06,scrollTrigger:{trigger:h,start:'top 88%'}})});
 $$('.card .pic').forEach((c,i)=>gsap.fromTo(c,{opacity:0,y:34},{opacity:1,y:0,duration:1.2,delay:(i%4)*.1,ease:'power3.out',scrollTrigger:{trigger:c.parentNode,start:'top 86%'}}));
 // collections slide sideways
 const mm=gsap.matchMedia();mm.add('(min-width:761px)',()=>{const tr=$('.track'),d=()=>tr.scrollWidth-innerWidth;const tw=gsap.to(tr,{x:()=>-d(),ease:'none',scrollTrigger:{trigger:'#worlds',start:'top top',end:()=>'+='+d(),pin:true,scrub:1,invalidateOnRefresh:true}});$$('.world img').forEach(im=>gsap.fromTo(im,{xPercent:-3},{xPercent:3,ease:'none',scrollTrigger:{trigger:im.parentNode,containerAnimation:tw,start:'left right',end:'right left',scrub:true}}))});
 // films open up
 gsap.fromTo('#bridal .film',{clipPath:'inset(6% 8% 6% 8%)'},{clipPath:'inset(0% 0% 0% 0%)',ease:'none',scrollTrigger:{trigger:'#bridal',start:'top 85%',end:'top top',scrub:true}});
 for(const s of['#bridal','#story','#savings'])gsap.fromTo(s+' video',{scale:1.06,yPercent:-2},{scale:1.06,yPercent:2,ease:'none',scrollTrigger:scrub(s+' .film')});
 // story lights up as you read
 const w=$('.words');w.innerHTML=w.textContent.split(' ').map(t=>`<span>${t}</span>`).join(' ');gsap.fromTo('.words span',{opacity:.22},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:w,start:'top 82%',end:'bottom 48%',scrub:true}});
 gsap.from('#promise li',{y:26,opacity:0,duration:1.1,stagger:.08,ease:'power3.out',scrollTrigger:{trigger:'#promises',start:'top 85%'}});
 gsap.fromTo('.big',{'--gx':'100%'},{'--gx':'0%',ease:'none',scrollTrigger:{trigger:'.big',start:'top bottom',end:'bottom 80%',scrub:true}});
 // gold dust over the hero film
 const dc=$('#dust'),dx=dc.getContext('2d'),bits=Array.from({length:small?14:26},()=>({x:Math.random(),y:Math.random(),r:.5+Math.random()*1.7,s:.2+Math.random()*.8,p:Math.random()*6.3}));let on=true;const vis=new IntersectionObserver(e=>on=e[0].isIntersecting);vis.observe(dc);const ds=()=>{dc.width=dc.clientWidth;dc.height=dc.clientHeight};new ResizeObserver(ds).observe(dc);
 gsap.ticker.add(t=>{if(!on)return;dx.clearRect(0,0,dc.width,dc.height);for(const b of bits){const y=((b.y-t*.012*b.s)%1+1)%1,a=Math.max(0,Math.sin(t*b.s*1.6+b.p));dx.globalAlpha=a*.85;dx.fillStyle='#ffe2a3';dx.beginPath();dx.arc((b.x+Math.sin(t*.2+b.p)*.012)*dc.width,y*dc.height,b.r,0,7);dx.fill()}});
 document.fonts?.ready.then(()=>ScrollTrigger.refresh());
}
}
