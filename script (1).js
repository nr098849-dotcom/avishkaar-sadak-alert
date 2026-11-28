(function(){
var NAMES=["Mussoorie Diversion","Rajpur Road","Sahastradhara Crossing","Raipur Chowk","Thano Road",
"Ballupur","Dilaram Chowk","Survey Chowk","Race Course","Jakhan",
"Prem Nagar","Paltan Bazaar","Clock Tower","Ashley Hall","Haridwar Bypass",
"Rispana","ISBT","Saharanpur Chowk","Nehru Colony","Selaqui"];
var TYPES={rain:{l:"Waterlogging",w:4,c:"var(--water)",g:"W",d:""},
crash:{l:"Accident",w:6,c:"var(--crash)",g:"A",d:""},
block:{l:"Road blocked",w:Infinity,c:"var(--block)",g:"B",d:"4 5"},
work:{l:"Construction",w:2.5,c:"var(--work)",g:"C",d:"10 6"}};
var P=function(i){return{x:80+(i%5)*110,y:55+Math.floor(i/5)*90}};
var E=[];for(var i=0;i<20;i++){if(i%5<4)E.push([i,i+1]);if(i<15)E.push([i,i+5])}
var id=function(a,b){return a<b?a+"-"+b:b+"-"+a};
var inc={},sel=null,alerts=[];
var $=function(s){return document.getElementById(s)};
var mins=function(c){return Math.round(c*3)};
var label=function(e){var p=e.split("-");return NAMES[p[0]]+" to "+NAMES[p[1]]};

function cost(a,b,use){var e=id(a,b);return use&&inc[e]?TYPES[inc[e].t].w:1}
function dij(s,t,use){var d=[],prev=[],done=[];for(var i=0;i<20;i++){d[i]=Infinity}d[s]=0;
for(var k=0;k<20;k++){var u=-1;for(i=0;i<20;i++)if(!done[i]&&(u<0||d[i]<d[u]))u=i;
if(u<0||d[u]===Infinity)break;done[u]=1;
E.forEach(function(x){var v=x[0]===u?x[1]:x[1]===u?x[0]:-1;if(v<0)return;var n=d[u]+cost(u,v,use);if(n<d[v]){d[v]=n;prev[v]=u}})}
if(d[t]===Infinity)return null;var p=[t];while(p[0]!==s)p.unshift(prev[p[0]]);return{p:p,c:d[t]}}
function pathCost(p){var c=0;for(var i=1;i<p.length;i++)c+=cost(p[i-1],p[i],true);return c}

function drawMap(r,u){
var s="";
E.forEach(function(x){var a=P(x[0]),b=P(x[1]);s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="var(--road)" stroke-width="10" stroke-linecap="round"/>'});
function line(p,col,w,cls,dash,op){for(var i=1;i<p.length;i++){var a=P(p[i-1]),b=P(p[i]);s+='<line class="'+(cls||"")+'" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+col+'" stroke-width="'+w+'" stroke-linecap="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+(op?' opacity="'+op+'"':'')+'/>'}}
if(u&&r&&u.p.join()!==r.p.join())line(u.p,"var(--muted)",3,"","3 7",.8);
Object.keys(inc).forEach(function(e){var q=e.split("-"),a=P(+q[0]),b=P(+q[1]),t=TYPES[inc[e].t];
s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="'+t.c+'" stroke-width="7" stroke-linecap="round"'+(t.d?' stroke-dasharray="'+t.d+'"':'')+'/>'});
if(r)line(r.p,"var(--accent)",5,"route");
if(sel){var q=sel.split("-"),a=P(+q[0]),b=P(+q[1]);s+='<line x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="var(--ink)" stroke-width="18" stroke-linecap="round" opacity=".18"/>'}
Object.keys(inc).forEach(function(e){var q=e.split("-"),a=P(+q[0]),b=P(+q[1]),t=TYPES[inc[e].t],mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
s+='<circle cx="'+mx+'" cy="'+my+'" r="10" fill="var(--surface)" stroke="'+t.c+'" stroke-width="2.5"/><text x="'+mx+'" y="'+(my+4)+'" text-anchor="middle" font-size="11" font-weight="700" fill="var(--ink)">'+t.g+'</text>'});
for(var i=0;i<20;i++){var p=P(i),end=r&&(i===r.p[0]||i===r.p[r.p.length-1]);
s+='<circle cx="'+p.x+'" cy="'+p.y+'" r="'+(end?8:5)+'" fill="'+(end?"var(--accent)":"var(--surface)")+'" stroke="var(--ink)" stroke-width="2"/>';
s+='<text x="'+p.x+'" y="'+(p.y+22)+'" text-anchor="middle" font-size="10" fill="var(--muted)">'+NAMES[i]+'</text>'}
E.forEach(function(x){var a=P(x[0]),b=P(x[1]);s+='<line class="hit" data-e="'+id(x[0],x[1])+'" x1="'+a.x+'" y1="'+a.y+'" x2="'+b.x+'" y2="'+b.y+'" stroke="transparent" stroke-width="26" stroke-linecap="round"/>'});
$("map").innerHTML=s}

function drawRoute(){
var f=+$("from").value,t=+$("to").value,out=$("route"),r=null,u=null;
if(f===t){out.innerHTML="Pick two different places.";drawMap(null,null);return}
r=dij(f,t,true);u=dij(f,t,false);
if(!r){out.innerHTML='<b class="bad">No open route.</b><br>Every path between these places is blocked.';drawMap(null,u);return}
var uc=pathCost(u.p),h='<div class="big ok">'+mins(r.c)+' min</div><div>Best route via '+(r.p.length-2)+' junctions</div>';
if(uc===Infinity)h+='<p class="bad" style="margin:8px 0 0">Your usual route is blocked. This detour avoids it.</p>';
else if(uc>r.c)h+='<p class="ok" style="margin:8px 0 0">Saves '+mins(uc-r.c)+' min compared with your usual route ('+mins(uc)+' min now).</p>';
else h+='<p style="margin:8px 0 0;color:var(--muted)">Your usual route is the best one right now.</p>';
out.innerHTML=h;drawMap(r,u)}

function drawSel(){$("sel").textContent=sel?"Selected: "+label(sel)+(inc[sel]?" ("+TYPES[inc[sel].t].l+", "+inc[sel].n+" confirmed)":""):"No road selected. Tap a road on the map."}
function drawAlerts(){$("alerts").innerHTML=Object.keys(inc).filter(function(e){return inc[e].a}).map(function(e){return'<div class="alert"><b>Authority alert:</b> '+TYPES[inc[e].t].l+" on "+label(e)+". Avoid this road.</div>"}).join("")}
function drawList(){var k=Object.keys(inc).sort(function(a,b){return TYPES[inc[b].t].w-TYPES[inc[a].t].w}),ver=k.filter(function(e){return inc[e].n>=3}).length;
$("stats").innerHTML='<div><strong>'+k.length+'</strong>active reports</div><div><strong>'+ver+'</strong>verified</div><div><strong>'+Math.round(k.length/E.length*100)+'%</strong>roads affected</div>';
$("list").innerHTML=k.length?k.map(function(e){var o=inc[e];return'<div class="inc"><b>'+TYPES[o.t].l+'</b> – '+label(e)+'<br>'+o.n+' of 3 confirmations'+(o.n>=3?" (verified)":"")+
'<div class="row"><button data-a="c" data-e="'+e+'">Confirm</button><button data-a="s" data-e="'+e+'">'+(o.a?"Alert sent":"Send alert")+'</button><button data-a="x" data-e="'+e+'">Mark cleared</button></div></div>'}).join(""):'<p class="note">No active reports. Tap a road on the map to report one.</p>'}
function all(){drawRoute();drawSel();drawAlerts();drawList()}

NAMES.forEach(function(n,i){["from","to"].forEach(function(s){var o=document.createElement("option");o.value=i;o.textContent=n;$(s).appendChild(o)})});
$("from").value=16;$("to").value=1;
Object.keys(TYPES).forEach(function(k){var b=document.createElement("button");b.textContent=TYPES[k].l;b.onclick=function(){
if(!sel){$("sel").textContent="Tap a road on the map first.";return}
if(inc[sel]&&inc[sel].t===k)inc[sel].n++;else inc[sel]={t:k,n:1,a:false};all()};$("types").appendChild(b)});
$("clear").onclick=function(){if(sel&&inc[sel]){delete inc[sel];all()}};
$("map").onclick=function(ev){var e=ev.target.getAttribute&&ev.target.getAttribute("data-e");if(e){sel=e;all()}};
$("from").onchange=$("to").onchange=drawRoute;
$("list").onclick=function(ev){var a=ev.target.getAttribute("data-a"),e=ev.target.getAttribute("data-e");if(!a)return;
if(a==="c")inc[e].n++;if(a==="s")inc[e].a=true;if(a==="x")delete inc[e];all()};
$("rain").onclick=function(){var u=dij(+$("from").value,+$("to").value,false);if(!u)return;
[1,2].forEach(function(i){if(u.p[i+1]!==undefined)inc[id(u.p[i],u.p[i+1])]={t:"rain",n:3,a:i===1}});all()};
$("reset").onclick=function(){inc={};sel=null;all()};
function tab(n){$("p1").hidden=n!==1;$("p2").hidden=n!==2;$("t1").setAttribute("aria-selected",n===1);$("t2").setAttribute("aria-selected",n===2)}
$("t1").onclick=function(){tab(1)};$("t2").onclick=function(){tab(2)};
all();
})();
