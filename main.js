(function(){
  var btn=document.querySelector('[data-menu-toggle]');
  var menu=document.querySelector('[data-mobile-menu]');
  if(btn&&menu){
    btn.addEventListener('click',function(){
      var open=menu.hasAttribute('hidden');
      if(open){menu.removeAttribute('hidden');}else{menu.setAttribute('hidden','');}
      btn.setAttribute('aria-expanded',String(open));
    });
    menu.querySelectorAll('a').forEach(function(a){
      a.addEventListener('click',function(){menu.setAttribute('hidden','');btn.setAttribute('aria-expanded','false');});
    });
  }
  // scroll-spy
  var links=document.querySelectorAll('[data-spy]');
  var secs=[];
  links.forEach(function(l){var s=document.getElementById(l.getAttribute('data-spy'));if(s)secs.push({l:l,s:s});});
  function spy(){
    var y=window.scrollY+140,cur=null;
    secs.forEach(function(o){if(o.s.offsetTop<=y)cur=o;});
    links.forEach(function(l){l.classList.toggle('active',!!cur&&l===cur.l);});
  }
  window.addEventListener('scroll',spy,{passive:true});spy();
  // FAQ
  document.querySelectorAll('.faq-item').forEach(function(item){
    var q=item.querySelector('.faq-q'),a=item.querySelector('.faq-a');
    q.addEventListener('click',function(){
      var open=a.hasAttribute('hidden');
      document.querySelectorAll('.faq-a').forEach(function(x){x.setAttribute('hidden','');});
      document.querySelectorAll('.faq-q').forEach(function(x){x.setAttribute('aria-expanded','false');x.querySelector('span').textContent='+';});
      if(open){a.removeAttribute('hidden');q.setAttribute('aria-expanded','true');q.querySelector('span').textContent='–';}
    });
  });
  // lightbox
  var items=Array.prototype.slice.call(document.querySelectorAll('.g-item'));
  var lb=document.getElementById('lightbox'),img=document.getElementById('lbImg'),cap=document.getElementById('lbCap'),idx=0;
  function show(i){
    idx=(i+items.length)%items.length;
    img.src=items[idx].getAttribute('data-full');
    img.alt=items[idx].getAttribute('data-cap');
    cap.textContent=items[idx].getAttribute('data-cap');
    lb.removeAttribute('hidden');
    document.body.style.overflow='hidden';
  }
  function hide(){lb.setAttribute('hidden','');document.body.style.overflow='';}
  items.forEach(function(it,i){it.addEventListener('click',function(){show(i);});});
  lb.querySelector('.lb-close').addEventListener('click',hide);
  lb.querySelector('.lb-prev').addEventListener('click',function(){show(idx-1);});
  lb.querySelector('.lb-next').addEventListener('click',function(){show(idx+1);});
  lb.addEventListener('click',function(e){if(e.target===lb)hide();});
  document.addEventListener('keydown',function(e){
    if(lb.hasAttribute('hidden'))return;
    if(e.key==='Escape')hide();
    if(e.key==='ArrowLeft')show(idx-1);
    if(e.key==='ArrowRight')show(idx+1);
  });
})();
