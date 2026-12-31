(function(){
  var b=document.getElementById('burger'), m=document.getElementById('menu');
  if(!b||!m) return;
  b.addEventListener('click',function(){
    var open=m.classList.toggle('open');
    b.setAttribute('aria-expanded',open?'true':'false');
  });
  m.addEventListener('click',function(e){
    if(e.target.tagName==='A'){m.classList.remove('open');b.setAttribute('aria-expanded','false');}
  });

  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var v=btn.getAttribute('data-copy')||'';
      var done=function(){btn.classList.add('done');var t=btn.textContent;btn.textContent='اتنسخ';setTimeout(function(){btn.classList.remove('done');btn.textContent=t;},1800);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(v).then(done,function(){});}
      else{var i=document.createElement('input');i.value=v;document.body.appendChild(i);i.select();try{document.execCommand('copy');done();}catch(e){}document.body.removeChild(i);}
    });
  });
})();
