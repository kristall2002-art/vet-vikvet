/* Полный сайт «ВикВет»: фото крупно, поиск по прайсу (прячет пустые разделы), Esc закрывает окна */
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
})();
