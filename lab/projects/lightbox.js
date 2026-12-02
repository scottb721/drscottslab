// Simple photo viewer for project galleries.
// Any <a class="gallery-item" href="big.jpg"> opens full-size; swipe, arrow keys or tap the sides to move, Esc or tap ✕ to close.
(function(){
  var items=[].slice.call(document.querySelectorAll('a.gallery-item'));
  if(!items.length) return;

  var box=document.createElement('div');
  box.className='lightbox';
  box.innerHTML='<button class="lb-close" aria-label="Close">✕</button>'+
    '<button class="lb-prev" aria-label="Previous">‹</button>'+
    '<img alt=""><div class="lb-caption"></div>'+
    '<button class="lb-next" aria-label="Next">›</button>';
  document.body.appendChild(box);
  var img=box.querySelector('img'), cap=box.querySelector('.lb-caption'), cur=0;

  function show(i){
    cur=(i+items.length)%items.length;
    var a=items[cur], s=a.querySelector('span');
    img.src=a.href;
    cap.textContent=(s?s.textContent+'  ·  ':'')+(cur+1)+' / '+items.length;
  }
  function open(i){ show(i); box.classList.add('open'); document.body.style.overflow='hidden'; }
  function close(){ box.classList.remove('open'); document.body.style.overflow=''; }

  items.forEach(function(a,i){ a.addEventListener('click',function(e){ e.preventDefault(); open(i); }); });
  box.querySelector('.lb-close').onclick=close;
  box.querySelector('.lb-prev').onclick=function(e){ e.stopPropagation(); show(cur-1); };
  box.querySelector('.lb-next').onclick=function(e){ e.stopPropagation(); show(cur+1); };
  box.addEventListener('click',function(e){ if(e.target===box) close(); });
  document.addEventListener('keydown',function(e){
    if(!box.classList.contains('open')) return;
    if(e.key==='Escape') close();
    if(e.key==='ArrowLeft') show(cur-1);
    if(e.key==='ArrowRight') show(cur+1);
  });

  var x0=null;
  box.addEventListener('touchstart',function(e){ x0=e.touches[0].clientX; },{passive:true});
  box.addEventListener('touchend',function(e){
    if(x0===null) return;
    var dx=e.changedTouches[0].clientX-x0; x0=null;
    if(Math.abs(dx)>40) show(cur+(dx<0?1:-1));
  });
})();
