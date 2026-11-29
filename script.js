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

  // Calendari amb rasca i guanya
  function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}

  function scratchCard(cell,d,key){
    var cv=document.createElement('canvas');cell.appendChild(cv);
    var ctx=cv.getContext('2d'),dpr=window.devicePixelRatio||1,W,H,done=false,last=null,moves=0;
    function paint(){
      var r=cell.getBoundingClientRect();W=r.width;H=r.height;
      cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
      var g=ctx.createLinearGradient(0,0,W,H);
      g.addColorStop(0,'#b9bcc2');g.addColorStop(.45,'#f2f3f5');g.addColorStop(.55,'#d6d8dc');g.addColorStop(1,'#9a9da3');
      ctx.globalCompositeOperation='source-over';ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
      for(var i=0;i<40;i++){ctx.fillStyle='rgba(255,255,255,'+(.3+Math.random()*.5)+')';
        ctx.fillRect(Math.random()*W,Math.random()*H,1.5,1.5)}
      ctx.textAlign='center';ctx.textBaseline='middle';
      ctx.fillStyle='#8f1424';ctx.font='bold '+Math.round(W*.34)+'px Georgia,serif';ctx.fillText(d,W/2,H*.42);
      ctx.fillStyle='#5a5d63';ctx.font='bold '+Math.round(W*.14)+'px "Trebuchet MS",sans-serif';ctx.fillText('Rasca!',W/2,H*.78);
    }
    paint();
    function pos(e){var r=cv.getBoundingClientRect();return{x:e.clientX-r.left,y:e.clientY-r.top}}
    function scratch(p){
      ctx.globalCompositeOperation='destination-out';ctx.lineCap='round';ctx.lineJoin='round';ctx.lineWidth=W*.2;
      ctx.beginPath();ctx.moveTo((last||p).x,(last||p).y);ctx.lineTo(p.x+.1,p.y);ctx.stroke();last=p;
      if(++moves%6===0)check();
    }
    function check(){
      var data=ctx.getImageData(0,0,cv.width,cv.height).data,clear=0,tot=0;
      for(var i=3;i<data.length;i+=4*16){tot++;if(data[i]<40)clear++}
      if(clear/tot>.5)reveal();
    }
    function reveal(){if(done)return;done=true;cv.classList.add('gone');store(key,'1');
      setTimeout(function(){cv.remove();cell.classList.remove('scratch');cell.classList.add('just')},650)}
    cv.addEventListener('pointerdown',function(e){cv.setPointerCapture(e.pointerId);last=null;scratch(pos(e))});
    cv.addEventListener('pointermove',function(e){if(e.buttons||e.pointerType==='touch'){if(cv.hasPointerCapture(e.pointerId))scratch(pos(e))}});
    cv.addEventListener('pointerup',function(){last=null;check()});
    window.addEventListener('resize',function(){if(!done){last=null;paint()}});
  }

  function render(data){
    var dias=data.dias||{},rascar=(data.rascar||[]).map(String),g=$('grid');g.innerHTML='';
    for(var d=1;d<=24;d++){
      var name=((dias[d]||'')+'').trim();
      var c=document.createElement('div');c.className='day';
      var a=document.createElement('div');a.className='n';a.textContent=d;c.appendChild(a);
      if(name){var w=document.createElement('div');w.className='w';w.textContent=name;c.appendChild(w)}
      g.appendChild(c);
      var key='rascat-'+d+'-'+name;
      if(name&&rascar.indexOf(String(d))>-1&&!store(key)){c.classList.add('scratch');scratchCard(c,d,key)}
    }
  }
  fetch('data.json?'+Date.now()).then(function(r){return r.json()}).then(function(d){render(d)})
    .catch(function(){$('msg').textContent="No s'ha pogut carregar data.json"});
})();
