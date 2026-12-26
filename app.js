const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
const tg='https://t.me/superremont_812/',design='https://t.me/supper_interior/'
const projects=[
 ['Кухня-гостиная','Планировка и освещение','Светлые фасады и рисунок камня объединяют кухню с гостиной. Для стола и зоны отдыха предусмотрели отдельные светильники, чтобы менять свет в каждой части комнаты независимо.',design+48,'d48_3 d48_0 d48_2 d48_1'],
 ['ЖК «Георгий Ландрин»','Санкт-Петербург','После демонтажа перегородок застройщика пространство открыли для новой планировки. В проекте кухня, обеденный стол и гостиная расположены рядом. Деревянные панели переходят из гостиной в спальню.',design+151,'d151_3 d151_0 d151_2 d151_1 d151_4 d151_5'],
 ['Футуро Парк','Спальня и гардеробная','Мягкое изголовье занимает всю стену за кроватью. По краям оставили место для подвесных светильников. В гардеробной подсветку встроили в полки.',design+275,'d275_0 d275_1 d275_2 d275_3 d275_4'],
 ['ЖК «ДаВинчи»','110 м² · Квартира сдана','В санузле использовали крупный рисунок камня и тёмные смесители. Подсветка по контуру зеркала даёт мягкий свет. В галерее — детали готовой квартиры, в обзоре — вся планировка.',design+178,'d178_1 d178_0 d178_2',55],
 ['Центр Петербурга','Санкт-Петербург · Ремонт завершён','В интерьере сохранили мотивы петербургских парадных. Белые карнизы подчёркивают высоту стен, а в спальне рисунок панно обрамляет изголовье. В галерее — кадры из обзора команды.',design+150,'spb1 spb3 spb2 spb0 spb6'],
 ['Свердловская набережная','Санкт-Петербург · Авторский надзор','Для молодой пары спроектировали квартиру с компактной обеденной зоной. После монтажа перегородок дизайнеры проверили размеры помещений. В конце подборки — фотографии с этого выезда.',design+194,'d194_2 d194_3 d194_4 d194_0 d194_1'],
 ['ЖК «Кварталы»','Москва · Две квартиры','В двух квартирах одного дома команда вела черновые работы. На снимках можно проследить, как собраны перегородки, проходят коммуникации и как мастер проверяет углы и вертикали.',design+128,'d128_0 d128_1 d128_2 d128_3 d128_5 d128_6'],
 ['Городские тропики','43 м² · Санкт-Петербург','Свет за круглым зеркалом подчёркивает фактуру зелёной стены. Дерево и тёмный камень повторяются у раковины и в зоне ванны. Это визуализации из публикации об авторском надзоре.',tg+39,'39_2 39_1'],
 ['Электрический щит','Сборка и подключение','До закрытия щита видно, как сгруппированы и уложены провода. Расположение крупной техники, освещения и розеток согласуем до монтажа.',tg+133,'133_2 133 133_1'],
 ['Душевой поддон','Гидроизоляция и мозаика','Сначала защищаем основание и стыки от воды. Затем укладываем мозаику с уклоном к сливу. На крупных планах можно рассмотреть подрезку плитки и примыкания.',tg+98,'98_8 drain0 drain1 98_5 98_6 98_9'],
 ['Защита квартиры','Подготовка объекта','Перед началом работ закрываем входную дверь и окна, чтобы защитить готовые поверхности от пыли и повреждений.',tg+88,'88_4 88 88_3'],
 ['Щит и коллекторы','Инженерные системы','Два этапа черновых работ на одном объекте. Через коллекторы распределяем воду по точкам, в электрическом щите собираем отдельные группы питания.',tg+189,'189 189_1'],
 ['Санузел с подсветкой','Готовая отделка','Встроили полки в нишу и спрятали источник света под выступом. У душевой и раковины разная фактура плитки. Кадры из видео Эдуарда показывают, как выполнены стыки и углы.',tg+108,'bath0 bath1 bath3 bath2 bath4']
]
const clipSrc=k=>k+'.mp4'
const img=k=>'img/'+k+'.jpg'
const refs=new Set(),moods=['Дизайн-проект','С объекта','Готовая работа','Ход работ']
const stagesOf=(j,k)=>[3,12,4].includes(j)?2:[6,8,9,10,11].includes(j)?3:j===1&&k>3||j===5&&k>2?1:0
const str=(j,k)=>moods[stagesOf(j,k)]
const picsOf=j=>projects[j][4].split(' ')
const count=n=>String(n)
const svg=n=>'<svg aria-hidden="true"><use href="#'+n+'"/></svg>'
function swipe(el,fn){let x,y;el.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};el.ontouchend=e=>{let dx=e.changedTouches[0].clientX-x;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(e.changedTouches[0].clientY-y)*1.7)fn(dx<0?1:-1)}}
let slide=0,idx=0,frame=0,filter=0,allShown=false
const reduced=matchMedia('(prefers-reduced-motion:reduce)')
function motion(node,frames,duration=620){
 if(!reduced.matches)node.animate(frames,{duration,easing:'cubic-bezier(.2,.72,.2,1)'})
}
const reveal=new IntersectionObserver(items=>items.forEach(entry=>{
 if(entry.isIntersecting){entry.target.classList.add('seen');reveal.unobserve(entry.target)}
}),{rootMargin:'0px 0px -4% 0px'})
function watchNodes(s){all(s).forEach(e=>reveal.observe(e))}

const views=[
 [[8,0,'Электрика'],[9,1,'Душевой трап'],[6,0,'Перегородки'],[10,1,'Защита окон']],
 [[1,picsOf(1).indexOf("d151_0"),'Кухня'],[12,0,'Ванная'],[0,0,'Гостиная'],[5,0,'Спальня']]
]
const model=$('.model'),modelSwitch=all('.toggle button')
function setView(n){
 model.classList.toggle('rough',!n)
 modelSwitch.forEach((b,i)=>b.setAttribute('aria-pressed',n===i))
 $('.modelNav small').innerHTML='<span>+</span> '+(n?'Проекты по комнатам':'Черновые работы')
 all('.pins button').forEach((b,i)=>{
   const [id,k,name]=views[n][i]
   b.querySelector('span').textContent=name+' ↗'
   b.setAttribute('aria-label',name+'. Открыть пример работы')
   b.onclick=()=>{if($('#plan').open)$('#plan').close();openCase(id,k)}
 })
}
modelSwitch.forEach((b,i)=>b.onclick=()=>{model.classList.remove('first');setView(i)})
setView(1)
$('#planOpen').onclick=()=>{
 model.classList.remove('first')
 $('#plan').showModal()
 setView(1)
 void model.offsetWidth
 model.classList.add('first')
}
$('.tour').onclick=()=>$('.shorts [data-video]').click()
$('#light').onclick=()=>{
 const on=document.body.classList.toggle('night')
 $('#light').setAttribute('aria-pressed',on)
 $('#light').setAttribute('aria-label',on?'Показать дневной свет':'Показать вечерний свет')
}

swipe(model,d=>modelSwitch[d===1?0:1].click())
const topbar=$('header')
let prevY=0,scheduled=false
function scrollFX(){
 const y=Math.max(0,scrollY)
 topbar.classList.toggle('pinned',y>30)
 if(Math.abs(y-prevY)>6||y<100){
  topbar.classList.toggle('hide',y>prevY&&y>innerHeight*.82&&!$('nav').classList.contains('show'))
  prevY=y
 }
 scheduled=false
}
window.addEventListener('scroll',()=>{if(!scheduled)requestAnimationFrame(scrollFX);scheduled=true},{passive:true})
scrollFX()
const films=[['centre',design+150],['bath',tg+108],['base',tg+98]]
const movie=$('#film'),screenEl=$('#film video')
all('[data-video]').forEach((b,i)=>b.onclick=()=>{
 const [f,url]=films[i]
 screenEl.src=clipSrc(f)
 $('#film a').href=url
 movie.showModal()
 screenEl.play().catch(()=>{})
})
movie.addEventListener('close',()=>{screenEl.pause();screenEl.removeAttribute('src');screenEl.load()})

const tabs=all('#filters button'),groups=[[1,5,7,0,3,12,2,6,4,11],[3,12,4],[0,1,5,7,2],[6,11,1,5]]
const rail=$('#cases'),catalog=$('#works'),stageBtn=$('.spread'),show=$('#showcase'),fav=$('#showcase .love')
let ids=[],active=0,token=0
const firstFrame=j=>filter===3?(j===5?3:j===1?4:0):0
function dockText(){$('.dock').innerHTML=(refs.size?'Обсудить избранное · '+refs.size:'Рассчитать стоимость')+svg('up')}
function highlight(i,delta=0){
 if(!ids.length)return
 active=(i+ids.length)%ids.length
 const j=ids[active],k=firstFrame(j),p=projects[j],photos=picsOf(j),stamp=++token
 const second=[1,1,1,2,3,1,1,1,1,1,1,1,2][j]
 const frames=[k,k>0?k+1:second]
 const layer=document.createElement('span')
 layer.className=delta?'pair':'pair arrival'
 layer.innerHTML=frames.map(n=>'<img src="'+img(photos[n])+'" alt="">').join('')
 stageBtn.dataset.case=j;stageBtn.dataset.at=k
 stageBtn.setAttribute('aria-label','Открыть проект '+p[0])
 $('.folioCaption').innerHTML='<span>'+str(j,k)+' <i></i> '+p[1]+'</span><strong>'+p[0]+'</strong>'
 fav.dataset.save=j
 fav.setAttribute('aria-pressed',refs.has(j));fav.setAttribute('aria-label',(refs.has(j)?'Убрать из избранного':'В избранное')+' — '+p[0])
 $('.openProject').innerHTML='Смотреть проект'+svg('up')
 const holder=$('.frames')
 function swap(){
  if(stamp!==token)return
  while(holder.children.length>1)holder.firstChild.remove()
  holder.append(layer)
  if(delta&&!reduced.matches){
   const anim=layer.animate([{clipPath:delta>0?'inset(0 0 0 100%)':'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:620,easing:'cubic-bezier(.74,0,.19,1)'})
   anim.onfinish=()=>{if(token===stamp)holder.replaceChildren(layer)}
   layer.querySelectorAll('img').forEach((el,n)=>motion(el,[{transform:'scale(1.16)'},{transform:'scale(1)'}],970+n*150))
  }else holder.replaceChildren(layer)
 }
 if(!delta||reduced.matches)swap()
 else Promise.all([...layer.children].map(el=>el.decode().catch(()=>{}))).then(swap)
 if(delta)motion($('.folioCaption'),[{transform:'translateY(20px)',opacity:0},{transform:'none',opacity:1}],620)
 all('#cases .card').forEach((b,n)=>b.setAttribute('aria-current',n===active))
 const current=$('#cases [aria-current=true]')
 if(current&&!catalog.classList.contains('compact')){
  const box=current.getBoundingClientRect()
  if(box.left<0||box.right>innerWidth||!delta)rail.scrollBy({left:box.left+box.width/2-innerWidth/2,behavior:!delta||reduced.matches?'instant':'smooth'})
 }

}
function list(keep=false){
 const old=ids[active]
 ids=filter===4?[...refs]:groups[filter]
 tabs.forEach((t,j)=>t.setAttribute('aria-pressed',filter===j))

 show.hidden=!ids.length
 all('.browse button').forEach(b=>b.disabled=ids.length<2)
 rail.innerHTML=ids.map((j,i)=>{
 const k=firstFrame(j),[name,type]=projects[j]
 return '<div class="workCard"><button class="card" aria-label="'+name+'"><span class="pic"><img loading="lazy" src="'+img(picsOf(j)[k])+'" alt=""></span><span class="below"><strong>'+name+'</strong></span><small>'+type+'</small></button><button class="love" aria-label="'+(refs.has(j)?'Убрать из избранного':'В избранное')+' — '+name+'" aria-pressed="'+refs.has(j)+'" data-save="'+j+'">'+svg('heart')+'</button></div>'
 }).join('')
 all('#cases .card').forEach((b,i)=>b.onclick=()=>{
  if(catalog.classList.contains('compact')||active===i)openCase(ids[i],firstFrame(ids[i]))
  else highlight(i,Math.sign(i-active))
 })
 if(!ids.length)rail.innerHTML='<div class="empty"><h3>Здесь будут ваши примеры</h3><p>Нажмите на сердце в проекте, чтобы добавить его к заявке. Подборка хранится до перезагрузки страницы.</p><button class="inline" id="viewAll">Вернуться к проектам →</button></div>'
 $('#more').innerHTML=ids.length?'<span>Сохраните понравившиеся проекты для расчёта</span><a href="#cost" class="inline">'+(refs.size?'Обсудить избранное ('+refs.size+')':'Рассчитать свой ремонт')+' ↗</a>':''
 if($('#viewAll'))$('#viewAll').onclick=()=>tabs[0].click()
 highlight(keep?Math.max(0,ids.indexOf(old)):0)
 if(!keep)motion(rail,[{opacity:.3,transform:'translateY(10px)'},{opacity:1,transform:'none'}],400)
}
function walk(n){if(ids.length>1)highlight(active+n,n)}
all('.browse button').forEach((b,i)=>b.onclick=()=>walk(i?1:-1))
swipe(stageBtn,walk)
catalog.addEventListener('keydown',e=>{
 if(!catalog.classList.contains('compact')&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();walk(e.key==='ArrowRight'?1:-1)}
})
all('.viewType button').forEach((b,i)=>b.onclick=()=>{
 catalog.classList.toggle('compact',!!i)
 all('.viewType button').forEach(k=>k.setAttribute('aria-pressed',b===k))
 if(!i)highlight(active)
 all('.workCard').forEach((c,k)=>{if(!reduced.matches)c.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:430,delay:k*32,fill:'backwards',easing:'ease-out'})})
})
tabs.forEach((b,j)=>b.onclick=()=>{filter=j;list()})
list()


const dlg=$('#gallery')
function updateSave(){
 const active=refs.has(idx)
 $('.save').setAttribute('aria-pressed',active);$('.save span').textContent=active?'Убрать из избранного':'В избранное'
 $('#saved span').textContent=refs.size;dockText()
}
function toggle(j){
 refs.has(j)?refs.delete(j):refs.add(j)
 updateSave()
 if(filter===4)list(true)
 else{
 all('[data-save="'+j+'"]').forEach(b=>{b.setAttribute('aria-pressed',refs.has(j));b.setAttribute('aria-label',(refs.has(j)?'Убрать из избранного':'В избранное')+' — '+projects[j][0])})
 if($('#more a'))$('#more a').textContent=(refs.size?'Обсудить избранное ('+refs.size+')':'Рассчитать свой ремонт')+' ↗'
 }
 syncSelection()
}
$('.save').onclick=()=>toggle(idx)
function openCase(j,n=0){
 idx=j;const [name,type,desc,url,photos,video]=projects[j],arr=picsOf(j)
 frame=(n+arr.length)%arr.length
 $('#full').src=img(arr[frame]);motion($('#full'),[{opacity:.45,transform:'translateX(12px) scale(.99)'},{opacity:1,transform:'none'}],410);$('#full').alt=name+' · '+str(j,frame)
 $('#kind').textContent=type
 $('#imageType').textContent=str(j,frame)+'  ·  '+(frame+1)+' / '+arr.length
 $('article h3').textContent=name
 $('article p').textContent=desc
 $('#caseLinks').innerHTML='<a class="inline" target="_blank" rel="noopener" href="'+url+'">'+([4,12].includes(j)?'Видео с объекта':'Публикация студии')+' ↗</a>'+(video?'<a class="inline" target="_blank" rel="noopener" href="'+tg+video+'">Видеообзор ↗</a>':'')
 $('#thumbs').innerHTML=arr.map((k,i)=>'<button aria-label="'+str(j,i)+' '+(i+1)+'" aria-pressed="'+(i===frame)+'" data-to="'+i+'"><img alt="" src="'+img(k)+'"></button>').join('')
 updateSave()
 if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
 const cur=$('#thumbs [aria-pressed=true]')
 $('#thumbs').scrollLeft=cur.offsetLeft-cur.parentElement.clientWidth/2+cur.clientWidth/2
}
$('#thumbs').onclick=e=>{let b=e.target.closest('button');if(b){openCase(idx,+b.dataset.to);$('#thumbs [aria-pressed=true]').focus({preventScroll:true})}}
$('.viewer .next').onclick=()=>openCase(idx,frame+1)
$('.viewer .prev').onclick=()=>openCase(idx,frame-1)
swipe($('.viewer'),n=>openCase(idx,frame+n))
dlg.onkeydown=e=>{if(e.key==='ArrowLeft')openCase(idx,frame-1);if(e.key==='ArrowRight')openCase(idx,frame+1)}
$('article .btn').onclick=()=>{reference=projects[idx][0];dlg.close();resetStep();requestAnimationFrame(()=>$('#cost').scrollIntoView())}
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close())
all('dialog').forEach(d=>d.onclick=e=>{const box=d.getBoundingClientRect();if(e.target===d&&(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom))d.close()})
function policy(){$('#policy').showModal()}
function menu(on){$('nav').classList.toggle('show',!!on);$('#menu').setAttribute('aria-expanded',!!on);topbar.classList.toggle('opened',!!on)}
document.addEventListener('click',e=>{
 let b=e.target.closest('[data-case]');if(b)openCase(+b.dataset.case,+b.dataset.at)
 let fav=e.target.closest('[data-save]');if(fav)toggle(+fav.dataset.save)
 if(e.target.closest('.privacy'))policy()
 menu(e.target.closest('#menu')&&!$('nav').classList.contains('show'))
})
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
const services=[
 ['В новостройке','Начинаем с плана перегородок, розеток и сантехники. Разводим коммуникации, готовим стены и пол, укладываем покрытия и устанавливаем светильники.','d151_0',151],
 ['Капитальный ремонт','Проверяем состояние старых полов, стен и коммуникаций. Согласуем демонтаж, замену электрики и труб, выравнивание и новую отделку.','d48_0',48],
 ['По дизайн-проекту','Сверяем размеры и чертежи, согласуем раскладку плитки, встроенную мебель, освещение и скрытые узлы. Если проекта нет, его могут подготовить дизайнеры студии.','d275_0',275],
 ['Косметический ремонт','Если основания ровные, а проводка и трубы в порядке, обновим краску или обои, заменим напольное покрытие, плинтусы и освещение.','d48_2',48]
]
const stages=[
 ['Знакомство и замер','Обсудим, кто будет жить в квартире, какие помещения нужно изменить и что важно сохранить. На бесплатном замере проверим размеры и состояние оснований.'],
 ['Планировка и проект','Разберём ваш проект или подготовим новый. До начала работ определим расположение мебели и техники, чтобы привязать к ним розетки, свет и выводы воды.'],
 ['Смета и договор','Согласуем перечень работ, стоимость и график. В договоре зафиксируем смету и сроки.'],
 ['Инженерия и отделка','Подготовим объект, смонтируем перегородки, электрику и сантехнику. Проверим черновые работы, затем перейдём к покрытиям, дверям и освещению.'],
 ['Приёмка квартиры','Вместе проверим результат по согласованному объёму работ. На выполненные работы действует гарантия четыре года.']
]
const stepBox=$('.stepsRow')
stepBox.innerHTML=stages.map((s,i)=>'<button aria-pressed="false"><span>'+count(i+1)+'</span>'+['Замер','Проект','Договор','Ремонт','Приёмка'][i]+'</button>').join('')
let stage=0
function turnPage(n){
 stage=(n+5)%5
 all('.stepsRow button').forEach((b,i)=>b.setAttribute('aria-pressed',i===stage))
 stepBox.style.setProperty('--at',stage)
 $('#stageText').innerHTML='<div class="eyebrow">Этап '+count(stage+1)+' / 5</div><h3>'+stages[stage][0]+'</h3><p>'+stages[stage][1]+'</p><button class="inline">'+(stage<4?'Следующий этап':'Перейти к расчёту')+svg('arr')+'</button>'
 $('#stageText button').onclick=()=>stage<4?turnPage(stage+1):$('#cost').scrollIntoView({behavior:reduced.matches?'auto':'smooth'})
 const keys=['measure','layout','contract','build','finish']
 $('.drawing').dataset.step=keys[stage]
 $('.drawing').style.setProperty('--phase',stage)
 $('#stageText').setAttribute('data-n',count(stage+1))
 motion($('#stageText'),[{opacity:.15,transform:'translate(15px,0)'},{opacity:1,transform:'translate(0,0)'}])
 all('#lines path').forEach((line,i)=>{
  const len=line.getTotalLength()
  motion(line,[{strokeDasharray:len+' '+len,strokeDashoffset:len},{strokeDasharray:len+' '+len,strokeDashoffset:0}],950+i*145)
 })
}
turnPage(0)
all('.stepsRow button').forEach((b,i)=>b.onclick=()=>turnPage(i))
swipe($('.stageBody'),d=>turnPage(stage+d))
watchNodes('h2, .shorts, .portrait, .pledge, .drawing, .budget, .end, .spread')

const questions=[
 ['Что входит в 30 000 ₽ за м²?','Это опубликованная стартовая ставка за работы. В калькуляторе материалы и мебель в неё не включены. Точный состав работ и стоимость определим по вашему проекту после замера.'],
 ['Можно со своим дизайн-проектом?','Да. Пришлите план, чертежи и ведомости материалов. Обсудим с вами и вашим дизайнером решения, которые влияют на стоимость и график.'],
 ['Сколько времени займёт ремонт?','Срок зависит от площади, демонтажа, инженерных работ и сроков поставки материалов. График закрепим в договоре до начала ремонта.'],
 ['Кто подбирает материалы и мебель?','Поможем подобрать материалы. Комплектацию мебелью обсуждаем отдельно и подключаем партнёров.'],
 ['На что распространяется гарантия?','Гарантия студии на выполненные работы — четыре года. Условия фиксируем в договоре. Гарантии на оборудование и материалы зависят от их производителей.'],
 ['Как подготовиться к замеру?','Достаточно обеспечить доступ в квартиру. Если есть план от застройщика, чертежи или фотографии желаемого интерьера, подготовьте их к встрече.']
]
function accordion(el,rows){
 $(el).innerHTML=rows.map(([title,text],j)=>'<details name="'+el+'"><summary><span>'+(el==='#timeline'?'<small>'+(j+1)+'</small>':'')+title+'</span></summary><p>'+text+'</p>'+(el==='#types'?'<a class="inline" href="#cost">Обсудить стоимость ↗</a>':'')+'</details>').join('')
 all(el+' details').forEach((d,j)=>{
 d.ontoggle=()=>{if(!d.open)return;all(el+' details').forEach(t=>{if(t!==d)t.open=false});}
 if(el==='#types')d.querySelector('a').onclick=()=>{repair=[1,1,2,0][j];if(j===0){home=0;condition=0}else if(j===1){home=1;condition=2}else if(j===3){home=1;condition=2}reference='';resetStep()}
 })
 if(el!=='#questions')$(el+' details').open=true
}
accordion('#questions',questions);accordion('#types',services)
const zoom=$('.expand')
function enlarge(on){
 dlg.classList.toggle('expanded',on)
 zoom.setAttribute('aria-pressed',on)
 zoom.setAttribute('aria-label',on?'Вернуть описание':'Увеличить фото')
 dlg.scrollTop=0
 motion($('#full'),[{opacity:.5},{opacity:1}],380)
}
zoom.onclick=()=>enlarge(!dlg.classList.contains('expanded'))
$('#full').onclick=zoom.onclick
dlg.addEventListener('close',()=>{dlg.classList.remove('expanded');zoom.setAttribute('aria-pressed','false');zoom.setAttribute('aria-label','Увеличить фото')})
dlg.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&dlg.classList.contains('expanded')){e.preventDefault();enlarge(false)}
})
all('#types details').forEach((d,i)=>{
 const s=d.querySelector('summary'),photo=document.createElement('span')
 photo.className='serviceFrame';photo.innerHTML='<img alt="" loading="lazy" src="'+img(services[i][2])+'">'
 s.prepend(photo)
 d.querySelector('.inline').textContent='Рассчитать стоимость ↗'
 d.insertAdjacentHTML('beforeend','<a class="source" target="_blank" rel="noopener" href="'+design+services[i][3]+'">Дизайн-проект ↗</a>')
})
all('.shorts button').forEach((b,i)=>{
 const video=document.createElement('video')
 video.muted=true;video.loop=true;video.playsInline=true;video.preload='none'
 b.prepend(video)
 const start=()=>{
  if(reduced.matches||movie.open)return
  if(!video.src)video.src=clipSrc(films[i][0])
  video.play().catch(()=>{})
 }
 video.onplaying=()=>b.classList.add('playing')
 function stop(){video.pause();b.classList.remove('playing')}
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')start()})
 b.addEventListener('pointerleave',stop)
 b.addEventListener('focus',()=>{if(b.matches(':focus-visible'))start()});b.addEventListener('blur',stop);b.addEventListener('click',stop)
})
const sticky=$('.dock')
function floatLink(){
 const offset=$('#works').getBoundingClientRect().bottom
 sticky.classList.toggle('visible',offset<innerHeight-35&&$('#cost').getBoundingClientRect().top>innerHeight-20&&!$('nav').classList.contains('show'))
}
addEventListener('scroll',floatLink,{passive:true})
addEventListener('resize',floatLink)
floatLink()


const q=$('#quiz'),homes=['Новостройка','Вторичное жильё'],states=['Без отделки','Предчистовая отделка','Есть старая отделка'],kinds=['Косметический','Капитальный','По дизайн-проекту'],extra=['Разработка дизайн-проекта','Демонтаж','Шумоизоляция','Тёплый пол','Комплектация мебелью']
let step=0,city='Санкт-Петербург',home=0,condition=0,area=60,repair=1,extras=[],clientName='',contact='',reference=''
function examples(){return [...new Set([reference,...[...refs].map(j=>projects[j][0])].filter(Boolean))]}
function syncSelection(){
 if(step===0&&$('#area').checkValidity())area=+$('#area').value
 render()
}
function updateQuick(){
 const valid=step!==0||$('#area').checkValidity()
 if(!step){
  const bar=$('#areaBar');bar.value=area
  bar.style.setProperty('--fill',((bar.value-10)/240*100)+'%')
  bar.oninput=()=>{area=+bar.value;$('#area').value=area;updateQuick()}
 }
 $('#quick div').textContent=repair?'Работы без материалов':'Косметический ремонт'
 $('#quick strong').textContent=repair?(valid?'от '+Math.round(area*30000).toLocaleString('ru-RU')+' ₽':'Укажите площадь'):'По смете'
 $('#quick').classList.toggle('elsewhere',step===0||step>3)
 if($('#livePrice'))$('#livePrice').textContent=repair&&valid?'Работы '+$('#quick strong').textContent:repair?'Введите от 1 до 1 000 м²':'Косметический ремонт — по смете'
 $('.calc').style.setProperty('--amount',Math.max(0,Math.min(100,(area-10)/240*100))+'%')
 $('#quick small').textContent=repair?(valid?area+' м² × 30 000 ₽/м²':'От 1 до 1 000 м²'):'По площади стен, пола и потолка'
}
function resetStep(){step=0;render()}
function render(focus=false){
 $('.calc').classList.toggle('complete',step===5)
 if(step===5){
  q.innerHTML='<div class="enter thanks"><svg viewBox="0 0 56 56" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="28" cy="28" r="26"/><path d="M16 28l8 8 16-17"/></svg><h3 tabindex="-1" role="status">Заявка отправлена</h3><button type="button" class="inline" id="again">Новый расчёт</button></div>'
  $('#again').onclick=()=>{
   city='Санкт-Петербург';home=0;condition=0;area=60;repair=1;extras=[];reference='';step=0;render(true)
  }
  if(focus){q.querySelector('h3').focus({preventScroll:true});$('.calc').scrollIntoView({block:'center'})}
  return
 }
 const full=repair!==0,price=Math.round(area*30000).toLocaleString('ru-RU')+' ₽',rows=[homes,states,kinds,extra],picked=[home,condition,repair,extras]
 $('#step').textContent=step<4?'Шаг '+(step+1)+' из 4':'Ваша квартира'
 $('.progress i').style.width=Math.min(100,25*(step+1))+'%'
 const choices=(rows[step]||[]).map((v,j)=>step===2&&!condition&&!j?'':'<button class="choice '+(step===3?'multi':'')+'" aria-pressed="'+(step===3?extras.includes(j):picked[step]===j)+'" type="button" data-option="'+j+'">'+v+'</button>').join('')
 let h='<h3>'+['Параметры квартиры','Что в квартире сейчас?','Какой ремонт планируете?','Дополнительные работы',full?'Бюджет на работы':'Расчёт по объёму работ'][step]+'</h3>'
 if(step===0)h+='<label>Город<select id="city"><option>Санкт-Петербург</option><option>Москва</option></select></label><label>Площадь, м²<input id="area" type="number" step="0.1" min="1" max="1000" inputmode="decimal" required value="'+area+'"></label><input class="range" type="range" min="10" max="250" step="1" id="areaBar" aria-label="Выбрать площадь ползунком"><output for="area" id="livePrice"></output>'
 if(step===3)h+='<p>Отметьте нужные пункты или перейдите дальше.</p>'
 h+=choices
 if(step===2&&!condition)h+='<p>Для квартиры без отделки нужны черновые работы. Одного косметического ремонта недостаточно.</p>'
 if(step===4)h+=(full?'<div class="sum">от '+price+'</div><p>'+area+' м² × 30 000 ₽/м². Это стартовый ориентир без материалов. Состояние квартиры и дополнительные работы уточним при составлении сметы.</p>':'<p>Для обновления отделки важна площадь стен, полов и потолков. Отправьте параметры Эдуарду, чтобы получить смету по видам работ.</p>')+'<p>'+city+' · '+area+' м² · '+homes[home]+'<br>'+states[condition]+' · '+kinds[repair]+'<br>'+extras.map(j=>extra[j]).join(', ')+'</p><label>Имя<input id="clientName" name="name" autocomplete="given-name" maxlength="70" placeholder="Ваше имя" required></label><label>Телефон или Telegram<input id="contact" name="contact" placeholder="+7 или @username" maxlength="40" required></label>'
 const selected=examples()
 if(selected.length)h+='<div class="picked">Примеры для заявки'+selected.map((title,j)=>'<button type="button" data-dismiss="'+j+'" aria-label="Убрать '+title+'">'+title+' ×</button>').join('')+'</div>'
 if(step>=4)h+='<button type="button" class="inline privacy">Конфиденциальность</button>'
 h+='<div class="row">'+(step?'<button type="button" id="back">← Назад</button>':'')+'<button class="btn" type="submit">'+(step===3?(full?'Узнать стоимость':'Перейти к заявке'):step===4?'Отправить заявку':'Далее')+(step===4?'':' →')+'</button></div>'
 q.innerHTML='<div class="enter">'+h+'</div>'
 all('[data-dismiss]').forEach(b=>b.onclick=()=>{
  const title=selected[+b.dataset.dismiss]
  if(reference===title)reference=''
  let j=projects.findIndex(p=>p[0]===title)
  if(refs.has(j))toggle(j);else syncSelection()
 })
 updateQuick()
 if(step)$('#back').onclick=()=>{step--;render(true)}
 if(!step){$('#area').oninput=e=>{if(e.target.checkValidity())area=+e.target.value;updateQuick()};$('#city').value=city;$('#city').onchange=e=>city=e.target.value}
 all('.choice').forEach(b=>b.onclick=()=>{
 let j=+b.dataset.option
 if(step===3){extras=extras.includes(j)?extras.filter(x=>x!==j):[...extras,j];b.setAttribute('aria-pressed',extras.includes(j));return}
 if(!step)home=j
 if(step===1){condition=j;if(!j&&!repair)repair=1;updateQuick()}
 if(step===2){repair=j;updateQuick()}
 all('.choice').forEach(t=>t.setAttribute('aria-pressed',t===b))
 })
 if(step===4){
  $('#clientName').value=clientName
  $('#clientName').oninput=e=>{clientName=e.target.value;e.target.setCustomValidity('')}
  $('#contact').value=contact
  $('#contact').oninput=e=>{contact=e.target.value;e.target.setCustomValidity('')}
 }
 if(focus){q.querySelector('h3').tabIndex=-1;q.querySelector('h3').focus({preventScroll:true});$('.calc').scrollIntoView({block:'nearest'})}
}
q.onsubmit=e=>{
 e.preventDefault()
 if(!step)area=+$('#area').value
 if(step===4){
  const field=$('#clientName')
  clientName=field.value.trim()
  contact=$('#contact').value.trim()
  if(!clientName){field.setCustomValidity('Укажите имя');field.reportValidity();return}
 }
 if(step===4&&!/^@[a-z][a-z0-9_]{4,31}$/i.test(contact)&&! /^(?:[+]7|7|8)\d{10}$/.test(contact.replace(/[() -]/g,''))){$('#contact').setCustomValidity('Введите номер с +7 или 8 либо имя Telegram с @');$('#contact').reportValidity();return}
 if(step===4){clientName='';contact=''}
 if(step<5){step++;render(true)}
}
render()
all('a[href^="https://"]').forEach(a=>{a.target='_blank';a.rel='noopener noreferrer'})
