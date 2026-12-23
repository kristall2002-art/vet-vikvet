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
  /* следы лап: шаги расставляем по ширине экрана, идут, только пока цепочка видна */
  var T=[].slice.call(d.querySelectorAll('.ltr'));
  function steps(t){
    var w=t.offsetWidth,h=t.offsetHeight,L=w>860,z=L?36:26,st=L?62:44,n=Math.floor((w-st)/st)+1,o=(w-(n-1)*st)/2,back=t.classList.contains('bk'),g=t.querySelector('svg');
    if(!w||t._w===w)return;t._w=w;t._k=0;t.classList.toggle('lg',L);
    [].forEach.call(t.querySelectorAll('span'),function(x){t.removeChild(x)});
    for(var i=0;i<n;i++){
      var p=d.createElement('span'),q=o+i*st;p.appendChild(g.cloneNode(true));
      p.style.left=(back?w-q:q).toFixed(1)+'px';p.style.top=(h/2+(i%2?-1:1)*z*.36+Math.sin(i*.5)*h*.07).toFixed(1)+'px';
      t.appendChild(p);
    }
  }
  T.forEach(steps);
  addEventListener('resize',function(){T.forEach(steps)});
  if(!window.IntersectionObserver)return;
  var to=new IntersectionObserver(function(es){es.forEach(function(e){e.target._on=e.isIntersecting})});
  T.forEach(function(t){to.observe(t)});
  function op(l,i,v){if(l[i])l[i].style.opacity=v}
  if(T.length)setInterval(function(){
    if(d.hidden||H.classList.contains('mvoff'))return;
    T.forEach(function(t){
      if(!t._on)return;
      var l=t.querySelectorAll('span'),n=l.length,k=t._k++;   /* n шагов вперёд, 4 с стоят, хвост гаснет шаг за шагом */
      op(l,k,.95);op(l,k-2,.64);op(l,k-n-24,0);
      if(k>2*n+30)t._k=0;
    });
  },170);
  if(H.classList.contains('mvoff'))return;
  /* блоки появляются, когда до них докрутили; то, что уже на экране, не трогаем */
  var vh=innerHeight,W=[],io=new IntersectionObserver(function(es){es.forEach(function(e){
    var k=W.indexOf(e.target);if(!e.isIntersecting||k<0)return;
    W.slice(0,k+1).forEach(show);   /* быстро пролистали — то, что выше, тоже показываем */
  })},{rootMargin:'0px 0px -7% 0px'});
  function show(x){
    var k=W.indexOf(x);if(k<0)return;W.splice(k,1);io.unobserve(x);x.classList.add('in');
    setTimeout(function(){x.classList.remove('rv','in');x.style.removeProperty('--rd')},1700);
  }
  [].forEach.call(d.querySelectorAll('main .card:not(.float),main .tile,main .doc,main .art,main .gal button,main .pstrip img,main .aimgs img,main .two>*,main .lst li,main .steps li,main .acc,main h2,main .warn'),function(x){
    if(x.closest('.pxfirst')||x.closest('.lh')||x.getBoundingClientRect().top<vh)return;
    var p=x.parentNode.closest&&x.parentNode.closest('.rv');if(p)return;
    var k=[].indexOf.call(x.parentNode.children,x)%(vh>innerWidth?2:4);
    x.style.setProperty('--rd',(k*.08)+'s');x.classList.add('rv');W.push(x);io.observe(x);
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
