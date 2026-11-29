(function(){
  var $=function(id){return document.getElementById(id)};

  // Neu
  var s=$('snow');
  for(var i=0;i<35;i++){var f=document.createElement('div');f.className='flake';f.textContent='❄︎';
    f.style.left=Math.random()*100+'%';f.style.fontSize=(8+Math.random()*14)+'px';
    f.style.animationDuration=(8+Math.random()*10)+'s';f.style.animationDelay=(-Math.random()*15)+'s';s.appendChild(f);}

  // Garlanda de llums càlides
  var colors=[['#fff8e1','#f3d9a0'],['#ffe08a','#e0a93a'],['#ffc46b','#d98a2b'],['#ffb08a','#d9774f'],['#fff0b0','#e6c25c']];
  function garland(){
    var g=$('garland'),W=g.clientWidth,H=g.clientHeight,top=8,depth=H-30;
    var swags=Math.max(2,Math.round(W/320));
    var y=function(x){return top+depth*Math.abs(Math.sin(Math.PI*swags*x/W))};
    var d='M0 '+y(0);for(var x=4;x<=W;x+=4)d+=' L'+x+' '+y(x).toFixed(1);
    g.innerHTML='<svg viewBox="0 0 '+W+' '+H+'" preserveAspectRatio="none"><path d="'+d+'" fill="none" stroke="#3b2f22" stroke-width="2"/></svg>';
    var n=Math.max(12,Math.round(W/30));
    for(var k=0;k<n;k++){
      var bx=(k+.5)*W/n,c=colors[Math.floor(Math.random()*colors.length)],sz=13+Math.random()*7;
      var b=document.createElement('span');b.className='bulb';
      b.style.cssText='left:'+bx+'px;top:'+y(bx)+'px;width:'+sz+'px;height:'+sz+'px;--c:'+c[0]+';--c2:'+c[1]+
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
