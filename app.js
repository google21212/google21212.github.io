"use strict";
const $=id=>document.getElementById(id);
const contact='https://t.me/googlexw';
const services=[
  ['Сайт-визитка','Одна страница до трёх блоков с услугами, контактами и кнопкой связи.','3 000 ₽'],
  ['Лендинг','До шести блоков с индивидуальным оформлением, галереей, ценами и ответами на вопросы.','4 500 ₽'],
  ['Сайт с калькулятором','Посетитель отмечает нужные услуги и сразу видит предварительную стоимость.','6 000 ₽'],
  ['Заявки в Telegram','Форма отправляет данные клиента в ваш Telegram. Вы сами подтверждаете запись.','7 000 ₽'],
  ['Готовая онлайн-запись','Подключу сервис, которым вы уже пользуетесь, через виджет или ссылку.','7 000–9 000 ₽'],
  ['Система бронирования','Разработаю выбор свободного времени для клиентов и управление расписанием для вас.','от 20 000 ₽']
];
for(const [title,desc,price] of services){
  const row=document.createElement('article');row.className='rate';
  row.innerHTML='<h3>'+title+'</h3><p>'+desc+'</p><a class="pill"></a>';
  const a=row.querySelector('a');
  a.dataset.topic='проект «'+title+'» ('+price+')';a.textContent=price;
  a.setAttribute('aria-label',title+', '+price+' — обсудить в Telegram');
  $('rates').append(row);
}
document.querySelectorAll('[data-topic]').forEach(a=>{
  a.href=contact+'?text='+encodeURIComponent('Здравствуйте! Хочу обсудить '+a.dataset.topic+'.');
  a.target='_blank';a.rel='noopener noreferrer';
});
function menu(open){
  $('links').classList.toggle('open',open);$('menu').setAttribute('aria-expanded',String(open));
}
$('menu').onclick=()=>menu(!$('links').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('links').classList.contains('open')){menu(false);$('menu').focus()}});
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){
 const hero=document.querySelector('.hero');
 hero.onpointermove=e=>hero.style.setProperty('--tilt',((e.clientX/innerWidth-.5)*8)+'deg');
 hero.onpointerleave=()=>hero.style.removeProperty('--tilt');
}
const projects=[
 ['BOR','Аренда дома · Рассчитать отдых','Сколько ночей вы проведёте в доме?',[['Ночь для двоих',8500,1,30],['Сеанс в бане',2500,0,10],['Завтрак на двоих',1200,0,30]]],
 ['Flora','Цветочная студия · Собрать букет','Соберите свой букет',[['Антуриум',790,0,30],['Калла',480,0,30],['Пион',650,0,30]]],
 ['SHIFT','Детейлинг · Выбрать услуги','Выберите услуги',[['Комплексная мойка',2100,0,1],['Полировка кузова',14000,0,1],['Химчистка салона',8500,0,1]]],
 ['Caffè Uno','Кофейня · Открыть меню','Что приготовить?',[['Эспрессо',180,0,12],['Капучино',280,0,12],['Миндальный круассан',320,0,12]]]
];
const gallery=$('gallery'),demo=$('demo');
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
function preview(index){
  const [name,,task,items]=projects[index];
  $('cover').dataset.p=index;$('project-title').textContent=name;$('task').textContent=task;
  $('options').replaceChildren();
  const values=items.map(it=>it[2]);
  items.forEach(([label,price,min,max],i)=>{
    const row=document.createElement('div');row.className='choice';
    row.innerHTML='<span>'+label+'<small>'+rub(price)+'</small></span><div class="qty"><button>−</button><span></span><button>+</button></div>';
    const [minus,plus]=row.querySelectorAll('button');
    minus.setAttribute('aria-label','Уменьшить — '+label);plus.setAttribute('aria-label','Добавить — '+label);
    function change(amount){
      values[i]=Math.max(min,Math.min(max,values[i]+amount));
      row.querySelector('.qty span').textContent=values[i];
      minus.disabled=values[i]===min;plus.disabled=values[i]===max;
      $('sum').textContent=rub(values.reduce((sum,n,j)=>sum+n*items[j][1],0));
    }
    minus.onclick=()=>change(-1);plus.onclick=()=>change(1);change(0);$('options').append(row);
  });
  demo.showModal();demo.scrollTop=0;
}
$('close').onclick=()=>demo.close();
demo.onclick=e=>{if(e.target===demo){const r=demo.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)demo.close()}};
projects.forEach(([name,tag],i)=>{
  const b=document.createElement('button');b.className='project cover';b.dataset.p=i;
  b.setAttribute('aria-haspopup','dialog');b.innerHTML='<b>'+name+'</b><small>'+tag+'</small>';b.onclick=()=>preview(i);gallery.append(b);
});
const visible=()=>matchMedia('(max-width:760px)').matches?1:2;
const step=()=>gallery.children[1].offsetLeft-gallery.children[0].offsetLeft;
const first=()=>Math.round(gallery.scrollLeft/step());
function counter(){
 const start=first()+1;
 $('counter').textContent=start+(visible()===2?'–'+(start+1):'')+' / '+projects.length;
}
function move(dir){
 const count=projects.length-visible()+1;
 gallery.scrollTo({left:step()*((first()+dir+count)%count),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('next').onclick=()=>move(1);$('prev').onclick=()=>move(-1);
gallery.onscroll=counter;window.addEventListener('resize',counter);counter();

