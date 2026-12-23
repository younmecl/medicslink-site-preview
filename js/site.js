(function(){
  var hd=document.querySelector('.hd');
  function onS(){ if(!hd)return; var solid=hd.hasAttribute('data-solid')||window.scrollY>40; hd.classList.toggle('solid',solid); }
  window.addEventListener('scroll',onS,{passive:true}); onS();
  var mn=document.querySelector('.mnav');
  document.querySelectorAll('.burger').forEach(function(b){b.addEventListener('click',function(){mn.classList.add('open');document.body.style.overflow='hidden'})});
  document.querySelectorAll('.mnav .x, .mnav a').forEach(function(b){b.addEventListener('click',function(){mn.classList.remove('open');document.body.style.overflow=''})});
  // hero video: pick by viewport
  var v=document.querySelector('.hero video');
  if(v){
    var mob=window.matchMedia('(max-width:640px), (orientation:portrait) and (max-width:900px)').matches;
    v.src=v.getAttribute(mob?'data-mobile':'data-desktop');
    v.muted=true; v.playsInline=true;
    var p=v.play(); if(p&&p.catch)p.catch(function(){});
    v.addEventListener('error',function(){ setTimeout(function(){ var t=v.currentTime; v.load(); v.currentTime=t; v.play().catch(function(){}); },500); });
  }
  // reveal
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  // counters
  var co=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var el=e.target,to=+el.getAttribute('data-count'),t0=null;
    function st(ts){if(!t0)t0=ts;var p=Math.min(1,(ts-t0)/1400);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(st)}requestAnimationFrame(st);co.unobserve(el)})},{threshold:.5});
  document.querySelectorAll('[data-count]').forEach(function(el){co.observe(el)});
  // draft form
  document.querySelectorAll('form[data-draft]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();alert('시안 화면입니다. 실제 접수는 되지 않습니다.')})});
})();
