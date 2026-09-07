(function(){
  var toggle=document.querySelector('.mobile-toggle');
  var nav=document.querySelector('.nav nav');
  if(toggle&&nav){toggle.addEventListener('click',function(){nav.classList.toggle('open');});nav.querySelectorAll('a').forEach(function(link){link.addEventListener('click',function(){nav.classList.remove('open');});});}
})();
