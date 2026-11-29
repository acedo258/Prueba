(function(){
  var $=function(id){return document.getElementById(id)};

  // Neu
  var s=$('snow');
  for(var i=0;i<35;i++){var f=document.createElement('div');f.className='flake';f.textContent='❄︎';
    f.style.left=Math.random()*100+'%';f.style.fontSize=(8+Math.random()*14)+'px';
    f.style.animationDuration=(8+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*15)+'s';s.appendChild(f);}

  // Garlanda de llums càlides
  var colors=[['#ff4040','#b30f1a'],['#3dff7a','#0e8f3a'],['#ffd23f','#d48a00'],['#4db8ff','#1259c9'],['#ff4040','#b30f1a'],['#fff4d6','#e8c27a']];
  function garland(){
    var g=$('garland'),W=g.clientWidth,H=g.clientHeight,top=8,depth=H-30;
    var swags=Math.max(2,Math.round(W/320));
    var y=function(x){return top+depth*Math.abs(Math.sin(Math.PI*swags*x/W))};
    var d='M0 '+y(0);for(var x=4;x<=W;x+=4)d+=' L'+x+' '+y(x).toFixed(1);
    g.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="#1f5a2c" stroke-width="3"/></svg>';
    var n=Math.max(12,Math.round(W/34));
    for(var k=0;k<n;k++){
      var bx=(k+.5)*W/n,c=colors[k%colors.length];
      var b=document.createElement('span');b.className='bulb';
      b.style.cssText='left:'+bx+'px;top:'+(y(bx)+3)+'px;--r:'+(k%2?8:-8)+'deg;--c:'+c[0]+';--c2:'+c[1]+
        ';--g:'+c[0]+'cc;--g2:'+c[1]+'55;--d:'+(1.4+Math.random()*1.8).toFixed(2)+'s;--dl:'+(-Math.random()*3).toFixed(2)+'s';
      g.appendChild(b);
    }
  }
  garland();
  var t;window.addEventListener('resize',function(){clearTimeout(t);t=setTimeout(garland,150)});

  // Calendari
  function render(dias){
    var g=$('grid');g.innerHTML='';
    for(var d=1;d<=24;d++){
      var name=((dias[d]||'')+'').trim();
      var c=document.createElement('div');c.className='day';
      var a=document.createElement('div');a.className='n';a.textContent=d;
      var w=document.createElement('div');w.className='w';
      if(name){c.classList.add('won');w.textContent=name;w.style.setProperty('--dl',(-Math.random()*1.8).toFixed(2)+'s')}
      else{w.textContent='x x x'}
      c.appendChild(a);c.appendChild(w);g.appendChild(c);
    }
  }
  fetch('data.json?'+Date.now()).then(function(r){return r.json()}).then(function(d){render(d.dias||{})})
    .catch(function(){$('msg').textContent="No s'ha pogut carregar data.json"});
})();
