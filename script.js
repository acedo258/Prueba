(function(){
  var $=function(id){return document.getElementById(id)};
  var s=$('snow');
  for(var i=0;i<35;i++){var f=document.createElement('div');f.className='flake';f.textContent='❄';
    f.style.left=Math.random()*100+'%';f.style.fontSize=(8+Math.random()*14)+'px';
    f.style.animationDuration=(8+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*15)+'s';s.appendChild(f);}

  function render(dias){
    var g=$('grid'),n=0;g.innerHTML='';
    for(var d=1;d<=24;d++){
      var name=((dias[d]||'')+'').trim();
      var c=document.createElement('div');c.className='day';
      var a=document.createElement('div');a.className='n';a.textContent=d;
      var w=document.createElement('div');w.className='w';
      if(name){c.classList.add('won');w.textContent=name;n++}else{w.textContent='x x x'}
      c.appendChild(a);c.appendChild(w);g.appendChild(c);
    }
    $('count').textContent=n;
  }
  fetch('data.json?'+Date.now()).then(function(r){return r.json()}).then(function(d){render(d.dias||{})})
    .catch(function(){$('msg').textContent='No se pudo cargar data.json'});
})();
