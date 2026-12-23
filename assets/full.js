/* Полный сайт «ВикВет»: фото крупно, поиск по прайсу (прячет пустые разделы), Esc закрывает окна, переключатели фона и анимации, появление блоков, счёт цифр */
(function(){
  var d=document,l=d.querySelector('.lb'),i=l&&l.querySelector('img');
  if(l)d.addEventListener('click',function(e){
    var b=e.target.closest('.gal button');
    if(b){var s=b.querySelector('img');i.src=s.src;i.alt=s.alt;l.classList.add('on')}
    else if(e.target.closest('.lb'))l.classList.remove('on');
  });
  var q=d.getElementById('pq');
  if(q)q.addEventListener('input',function(){
    var n=0,v=q.value.trim().toLowerCase();
    /* ищем с начала слова: «узи» не должно находить «инфузия» */
    d.querySelectorAll('[data-row]').forEach(function(r){var t=' '+r.textContent.toLowerCase().replace(/[^a-zа-яё0-9]+/g,' ');r.style.display=!v||v.split(/\s+/).every(function(w){return t.indexOf(' '+w)>=0})?'':'none'});
    d.querySelectorAll('.pgroups .card').forEach(function(c){
      var k=[].some.call(c.querySelectorAll('[data-row]'),function(r){return r.style.display!=='none'});
      c.style.display=k?'':'none';if(k)n++;
    });
    d.querySelector('.none').classList.toggle('on',!n);
  });
  d.addEventListener('keydown',function(e){
    if(e.key!=='Escape')return;
    if(l)l.classList.remove('on');
    var m=d.getElementById('rec');if(m)m.classList.remove('on');
  });

  /* фон: положение переключателей и цвет панели браузера; само переключение — site.js */
  var H=d.documentElement,tc=d.querySelector('meta[name="theme-color"]');
  function theme(){
    var L=H.getAttribute('data-alt')==='1';
    [].forEach.call(d.querySelectorAll('.tsw'),function(b){b.setAttribute('aria-checked',L?'true':'false')});
    if(tc)tc.content=L?'#eceef1':'#101010';
  }
  theme();
  d.addEventListener('click',function(e){
    var t=e.target.closest&&e.target.closest('[data-a]');if(!t)return;var a=t.getAttribute('data-a');
    if(a==='alt'){H.classList.add('thx');setTimeout(theme,0);setTimeout(function(){H.classList.remove('thx')},450)}
    if(a==='mv'){var on=H.classList.contains('mvoff')||H.classList.contains('mvg');try{localStorage.setItem('vmv',on?'1':'0')}catch(x){}vmv(on?'1':'0');motion()}
  });
  /* анимация: «вкл.» — только когда едет всё; из мягкого движения (.mvg) нажатие включает всё */
  function motion(){
    var off=H.classList.contains('mvoff');
    [].forEach.call(d.querySelectorAll('.msw'),function(b){b.setAttribute('aria-checked',off||H.classList.contains('mvg')?'false':'true')});
    if(off)[].forEach.call(d.querySelectorAll('.rv'),function(x){x.classList.remove('rv','in')});
  }
  motion();
  if(!window.IntersectionObserver||H.classList.contains('mvoff'))return;
  /* блоки появляются, когда до них докрутили; то, что уже на экране, не трогаем */
  var vh=innerHeight,io=new IntersectionObserver(function(es){es.forEach(function(e){
    if(!e.isIntersecting)return;var x=e.target;io.unobserve(x);x.classList.add('in');
    setTimeout(function(){x.classList.remove('rv','in');x.style.removeProperty('--rd')},1700);
  })},{rootMargin:'0px 0px -7% 0px'});
  [].forEach.call(d.querySelectorAll('main .card:not(.float),main .tile,main .doc,main .art,main .gal button,main .pstrip img,main .aimgs img,main .two>*,main .lst li,main .steps li,main .acc,main h2,main .warn'),function(x){
    if(x.closest('.pxfirst')||x.closest('.lh')||x.getBoundingClientRect().top<vh)return;
    var p=x.parentNode.closest&&x.parentNode.closest('.rv');if(p)return;
    var k=[].indexOf.call(x.parentNode.children,x)%(vh>innerWidth?2:4);
    x.style.setProperty('--rd',(k*.08)+'s');x.classList.add('rv');io.observe(x);
  });
  /* цифры на главной набегают, когда их блок показался */
  var f=d.querySelector('.pxfirst'),ns=d.querySelector('.nums');
  if(f&&ns){
    var seen=false,done=false,B=[].filter.call(ns.querySelectorAll('b'),function(b){return /^\d+(\s\S+)?$/.test(b.textContent)});
    var run=function(){
      if(done||!seen||!f.classList.contains('on'))return;done=true;
      B.forEach(function(b){var t=b.textContent,n=parseInt(t,10),r=t.slice(String(n).length),t0=performance.now();
        (function st(){var k=Math.min(1,(performance.now()-t0)/1100);b.textContent=Math.round(n*(1-Math.pow(1-k,3)))+r;if(k<1)requestAnimationFrame(st)})()});
    };
    new IntersectionObserver(function(es){seen=es[es.length-1].isIntersecting;run()},{threshold:.4}).observe(ns);
    if(window.MutationObserver)new MutationObserver(run).observe(f,{attributes:true,attributeFilter:['class']});
  }
})();
