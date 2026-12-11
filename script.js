(function(){
  var $=function(i){return document.getElementById(i)};
  var nameIn=$("nameIn"),fromIn=$("fromIn"),nameOut=$("nameOut"),fromOut=$("fromOut"),msg=$("msg");
  var DEF="Someone Special";
  function cur(){return nameIn.value.trim()||DEF}

  nameIn.addEventListener("input",function(){
    nameOut.textContent=cur();
    nameOut.classList.remove("pop");void nameOut.offsetWidth;nameOut.classList.add("pop");
  });
  fromIn.addEventListener("input",function(){
    var v=fromIn.value.trim();fromOut.textContent=v?"— "+v:"";
  });

  /* String lights */
  var cols=["#ff4d5e","#ffd166","#5ee0a0","#7ad7ff","#ff9ff3"];
  var lights=$("lights"),wire=$("wire");
  function buildLights(){
    var w=lights.clientWidth,n=Math.max(8,Math.round(w/38));
    Array.prototype.slice.call(lights.querySelectorAll(".bulb")).forEach(function(b){b.remove()});
    wire.setAttribute("viewBox","0 0 "+w+" 64");
    var pts=[],d="M0,6";
    for(var i=0;i<n;i++){pts.push([(i+.5)*w/n,i%2?22:10])}
    d+=pts.map(function(p,i){var px=i?pts[i-1][0]:0;return"Q"+((px+p[0])/2)+","+(p[1]+8)+" "+p[0]+","+p[1]}).join("");
    wire.innerHTML='<path d="'+d+'" fill="none" stroke="#243242" stroke-width="2"/>';
    pts.forEach(function(p,i){
      var b=document.createElement("span");b.className="bulb";
      b.style.left=(p[0]-7)+"px";b.style.top=p[1]+"px";
      b.style.background=cols[i%cols.length];b.style.color=cols[i%cols.length];
      b.style.animationDelay=(-(i*.45)%2.4)+"s";
      lights.appendChild(b);
    });
  }

  /* Hanging colourful balls */
  var hang=$("hang");
  var ballCols=[["#ff6b81","#c0102e"],["#ffd166","#d9930d"],["#5ee0a0","#0f8a52"],["#7ad7ff","#1a74b8"],["#d9a3ff","#7a2fc0"],["#ff9f43","#d35400"]];
  function buildBalls(){
    hang.innerHTML="";
    var w=hang.clientWidth,small=w<600,per=small?2:4,size=small?28:38;
    var left=small?[4,12]:[3,8,13,18],right=small?[88,96]:[82,87,92,97];
    left.concat(right).forEach(function(pc,i){
      var c=ballCols[i%ballCols.length],len=34+((i*37)%70);
      var o=document.createElement("div");o.className="ornament";
      o.style.left="calc("+pc+"% - "+(size/2)+"px)";
      o.style.animationDelay=(-(i*.7))+"s";o.style.animationDuration=(3+(i%3)*.6)+"s";
      o.innerHTML='<i style="height:'+len+'px"></i><b></b><span style="width:'+size+'px;height:'+size+'px;background:radial-gradient(circle at 35% 30%,'+c[0]+','+c[1]+' 70%)"></span>';
      hang.appendChild(o);
    });
  }
  buildLights();buildBalls();
  window.addEventListener("resize",function(){buildLights();buildBalls()});

  /* Snow */
  var cv=$("snow"),cx=cv.getContext("2d"),flakes=[],W,H;
  function size(){W=cv.width=innerWidth;H=cv.height=innerHeight}
  size();window.addEventListener("resize",size);
  for(var i=0;i<160;i++){
    var r=Math.random()*3.4+.7;
    flakes.push({x:Math.random()*innerWidth,y:Math.random()*innerHeight,r:r,v:r*.28+.35,s:Math.random()*6.28,a:.45+r/6});
  }
  var calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
  function snow(){
    cx.clearRect(0,0,W,H);
    flakes.forEach(function(f){
      if(!calm){f.y+=f.v;f.s+=.012;f.x+=Math.sin(f.s)*.6;if(f.y>H+6){f.y=-6;f.x=Math.random()*W}}
      cx.globalAlpha=Math.min(f.a,1);cx.fillStyle="#fff";
      cx.beginPath();cx.arc(f.x,f.y,f.r,0,6.283);cx.fill();
    });
    cx.globalAlpha=1;
    if(!calm)requestAnimationFrame(snow);
  }
  snow();

  /* Card tilt */
  var st=$("stage"),card=$("card");
  function tilt(e){
    var p=e.touches?e.touches[0]:e,r=st.getBoundingClientRect();
    card.style.setProperty("--ry",(((p.clientX-r.left)/r.width-.5)*14)+"deg");
    card.style.setProperty("--rx",(-((p.clientY-r.top)/r.height-.5)*14)+"deg");
  }
  function rst(){card.style.setProperty("--rx","0deg");card.style.setProperty("--ry","0deg")}
  st.addEventListener("mousemove",tilt);st.addEventListener("touchmove",tilt,{passive:true});
  st.addEventListener("mouseleave",rst);st.addEventListener("touchend",rst);

  /* Share as card image */
  function wrap(c,t,x,y,mw,lh){
    var words=t.split(" "),line="",yy=y;
    words.forEach(function(w){
      var test=line?line+" "+w:w;
      if(c.measureText(test).width>mw&&line){c.fillText(line,x,yy);line=w;yy+=lh}else line=test;
    });
    c.fillText(line,x,yy);return yy;
  }
  function draw(){
    var c=document.createElement("canvas");c.width=900;c.height=1100;var g=c.getContext("2d");
    var gd=g.createLinearGradient(0,0,900,1100);
    gd.addColorStop(0,"#f6d98b");gd.addColorStop(.5,"#c9953c");gd.addColorStop(1,"#f6d98b");
    g.fillStyle=gd;g.fillRect(0,0,900,1100);
    var rg=g.createRadialGradient(450,0,40,450,300,900);
    rg.addColorStop(0,"#b3122b");rg.addColorStop(1,"#7d0b1f");
    g.fillStyle=rg;g.fillRect(40,40,820,1020);
    for(var i=0;i<70;i++){
      g.fillStyle="rgba(255,255,255,"+(Math.random()*.6+.2)+")";
      g.beginPath();g.arc(60+Math.random()*780,60+Math.random()*980,Math.random()*3+1,0,6.283);g.fill();
    }
    g.textAlign="center";
    g.fillStyle="#f6d98b";g.font='110px "Great Vibes",cursive';g.fillText("Merry Christmas",450,220);
    g.fillStyle="#ffe9c7";g.font='italic 42px "Playfair Display",Georgia,serif';g.fillText("To my dearest",450,380);
    var ng=g.createLinearGradient(0,430,0,600);
    ng.addColorStop(0,"#fff7d6");ng.addColorStop(.6,"#f6d98b");ng.addColorStop(1,"#c9953c");
    g.fillStyle=ng;var fs=190,nm=cur();
    do{g.font=fs+'px "Great Vibes",cursive';fs-=8}while(g.measureText(nm).width>720&&fs>50);
    g.fillText(nm,450,560);
    g.fillStyle="#ffe9c7";g.font='40px "Playfair Display",Georgia,serif';
    var ly=wrap(g,"May your life be filled with light, laughter and lots of joy. Merry Christmas!",450,720,640,60);
    var fv=fromIn.value.trim();
    if(fv){g.fillStyle="#f6d98b";g.font='72px "Great Vibes",cursive';g.fillText("— "+fv,450,ly+120)}
    g.font="64px sans-serif";g.fillText("🔔 🎄 🔔",450,1010);
    return c;
  }
  $("share").addEventListener("click",function(){
    var text="🎄 Merry Christmas, "+cur()+"! Here is a card for you.";
    msg.textContent="Creating your card...";
    Promise.all([document.fonts.load('100px "Great Vibes"'),document.fonts.load('40px "Playfair Display"')]).catch(function(){}).then(function(){
      draw().toBlob(function(b){
        var f=b&&new File([b],"christmas-card.png",{type:"image/png"});
        if(f&&navigator.canShare&&navigator.canShare({files:[f]})){
          navigator.share({files:[f],text:text}).then(function(){msg.textContent="Shared!"},function(){msg.textContent=""});
        }else if(navigator.share){
          navigator.share({text:text,url:location.href}).then(function(){msg.textContent="Shared!"},function(){msg.textContent=""});
        }else{
          try{
            navigator.clipboard.writeText(text+" "+location.href).then(
              function(){msg.textContent="Message copied. Paste it anywhere."},
              function(){msg.textContent="Sharing did not work in this browser. Please copy the link yourself."});
          }catch(e){msg.textContent="Sharing did not work in this browser. Please copy the link yourself."}
        }
      },"image/png");
    });
  });
})();