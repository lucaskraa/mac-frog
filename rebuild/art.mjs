import {renderHeroFrame,renderFlySprite,spritesReady} from "./sprite-render.mjs";
// Arte original construída em resolução nativa. Atlases gerados uma vez, sem suavização.
const P=(c,color,pts)=>{c.fillStyle=color;c.beginPath();c.moveTo(...pts[0]);for(let i=1;i<pts.length;i++)c.lineTo(...pts[i]);c.closePath();c.fill()};
const R=(c,color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const L=(c,color,x,y,x2,y2,w=1)=>{c.strokeStyle=color;c.lineWidth=w;c.beginPath();c.moveTo(Math.round(x),Math.round(y));c.lineTo(Math.round(x2),Math.round(y2));c.stroke()};
const shades={
base:["#263a31","#4c6034","#81934b","#b2bc65"],vento:["#21463d","#498f7d","#a3d5ba","#e4f6dc"],areia:["#493c2c","#9c744c","#c79d61","#e8c693"],agua:["#133e4d","#277b91","#50b9c9","#ace4dd"],lama:["#352e2a","#624b37","#947050","#c0a177"],raizes:["#293d2a","#526d3d","#819b51","#bdc881"],trovao:["#42392a","#987535","#d7b746","#fff098"],veneno:["#3d2b46","#79548b","#ac74b3","#d8e99b"],eco:["#533942","#a35e62","#dd9a8a","#f8c7a6"],sombra:["#20233d","#44476e","#7572aa","#aaa5d4"],sal:["#3c5260","#899eab","#d4dfdb","#f7f3d9"]};
const forms=Object.keys(shades),frames=12,states=["idle","run","jump","fall","punch","punch2","kick","air","q","e","r","roll","hurt","tongue","swing","swallow","transform","land"];
function spriteCanvas(w,h){let c=document.createElement("canvas");c.width=w;c.height=h;return c;}
function frog(c,id,state,k){
const [outline,shade,skin,light]=shades[id],phase=k/frames*Math.PI*2,t=Math.sin(phase),u=Math.cos(phase);
const bulky=id==="lama"||id==="areia"||id==="sal",slim=id==="vento"||id==="sombra"||id==="trovao",wide=bulky?4:slim?-2:0;
let dy=state==="run"?Math.abs(t)*-2:state==="idle"?Math.round(t):state==="jump"?-5:state==="fall"?-2:state==="roll"?10:0;
const skill=["q","e","r"].includes(state),attack=Math.sin(Math.PI*k/(frames-1)),punch=state==="punch"||state==="punch2"||(skill&&!["vento","agua","lama","sombra"].includes(id)),kick=state==="kick"||state==="air"||(skill&&["vento","agua","lama","sombra"].includes(id)),step=state==="run"?t*15:0;
const airborne=["jump","fall","air","swing"].includes(state),crouch=state==="roll"||state==="land"||(id==="areia"&&state==="q"),cast=skill&&(id==="eco"||id==="raizes"||id==="sal"||state==="r");
if(crouch)dy+=Math.round(attack*7);if(state==="hurt")dy+=Math.round(attack*4);if(state==="transform"||state==="swallow")dy-=Math.round(attack*5);
let x=47,y=58+dy;
c.save();c.translate(x,y);
const leg=(hx,hy,kx,ky,fx,fy,back=false)=>{L(c,outline,hx,hy,kx,ky,12);L(c,back?"#8d998a":"#d4d6b9",hx,hy,kx,ky,9);L(c,outline,kx,ky,fx,fy,11);L(c,back?"#bbc1aa":"#f2efd4",kx,ky,fx,fy,8);L(c,back?shade:skin,fx-1,fy,fx+9,fy+1,6);L(c,light,fx+4,fy-1,fx+10,fy-1,1);};
leg(-7,5,-13-step*.5,airborne?14-attack*8:15,Math.round(-14+step+(airborne?6:0)),airborne?20:27-dy,true);
leg(7,6,kick?11+attack*15:12+step*.5,kick?5-attack*7:airborne?12:17,kick?18+attack*24:9-step+(airborne?-4:0),kick?8-attack*12:airborne?17+attack*4:28-dy);
if(state==="run"){L(c,"#788b83",6,10,12+step*.2,17,2);L(c,"#faf0d1",-7,10,-10-step*.3,17,2);}
P(c,outline,[[-16-wide,-21],[-10,-29],[9,-29],[17+wide,-19],[19+wide,2],[9,10],[-10,9],[-19-wide,0]]);
P(c,shade,[[-14-wide,-19],[-9,-25],[8,-25],[15+wide,-16],[15+wide,0],[8,6],[-12,4]]);
P(c,skin,[[-7,-22],[10,-21],[13+wide,-9],[7,4],[-5,3],[-10,-10]]);
R(c,"#efe8c5",-16-wide,2,32+wide*2,6);R(c,"#a7ad97",-14,7,28,3);L(c,"#b18c4c",-13,4,13,4,2);L(c,"#d7b66b",8,5,14+Math.round(t*2),16,2);
const ax=state==="swing"?15:cast?22+attack*8:punch?15+attack*(state==="punch2"?26:20):18-step*.3,ay=state==="swing"?-45:cast?-25-attack*8:punch?-15+(state==="punch2"?attack*8:-attack*2):-2+step*.45;
L(c,outline,-9,-16,cast?-22:-19+step*.35,cast?-31:-5-step*.35,9);L(c,shade,-9,-16,cast?-22:-19+step*.35,cast?-31:-5-step*.35,6);L(c,outline,10,-17,ax,ay,11);L(c,skin,10,-17,ax,ay,8);L(c,light,ax-1,ay-2,ax+3,ay-1,3);
R(c,"#39734b",ax-4,ay-3,2,6);R(c,"#d3bd4c",ax-2,ay-3,2,6);R(c,"#b94e42",ax,ay-3,2,6);
P(c,outline,[[-22-wide,-36],[-15,-46],[1,-49],[13,-45],[22+wide,-36],[25+wide,-27],[20,-21],[-9,-21],[-22-wide,-27]]);
P(c,shade,[[-19-wide,-36],[-13,-43],[3,-46],[14,-42],[21+wide,-34],[22+wide,-28],[16,-24],[-10,-24],[-19,-29]]);
P(c,skin,[[-12,-40],[1,-44],[13,-40],[20+wide,-33],[20,-28],[8,-26],[-4,-29]]);
P(c,light,[[1,-39],[6,-43],[11,-42],[13,-36],[10,-33],[3,-34]]);
R(c,"#241f22",5,-39,7,5);R(c,"#e8d69c",6,-38,5,3);R(c,"#282427",6,-37,5,1);R(c,"#ffffff",7,-38,1,1);
L(c,outline,8,-27,22,-29,2);R(c,light,18,-33,2,2);
for(let i=0;i<7;i++){let a=-15-i%3*2,b=-44+i*2;L(c,"#171f22",a,b,a-3-Math.round(t*i*.4),b+10+i%3,4);L(c,id==="raizes"?skin:id==="trovao"?"#e0bc48":"#51453b",a,b+1,a-3-Math.round(t*i*.4),b+8+i%3,1);}
for(let i=0;i<9;i++){let a=-15+(i*7)%29,b=-35+(i*11)%26;R(c,i%2?shade:light,a,b,2,1);}
if(id==="lama"||id==="areia"||id==="sal"){for(let i=0;i<5;i++){const xx=-17+i*7,yy=-16+(i%2)*5;P(c,outline,[[xx,yy],[xx+4,yy-7],[xx+8,yy],[xx+5,yy+6],[xx,yy+5]]);P(c,light,[[xx+1,yy],[xx+4,yy-5],[xx+6,yy],[xx+3,yy+3]]);}}
if(id==="raizes"){for(let i=0;i<3;i++)P(c,light,[[-20,-18+i*7],[-29,-27+i*7],[-27,-16+i*7],[-20,-12+i*7]]);}
if(id==="agua"){P(c,light,[[-15,-29],[-25,-43],[-24,-23],[-14,-18]]);P(c,skin,[[15,-8],[26,-2],[18,1]]);}
if(id==="vento"){P(c,light,[[-14,-16],[-30,-20],[-24,-10],[-13,-7]]);L(c,light,-16,-32,-28,-34,2);}
if(id==="trovao"){P(c,light,[[-19,-33],[-26,-46],[-20,-43],[-17,-50],[-10,-44],[-13,-34]]);}
if(id==="veneno"){R(c,light,-19,-26,7,6);R(c,skin,-17,-24,3,2);R(c,light,12,-18,5,5);}
if(id==="eco"){P(c,outline,[[0,-22],[15,-25],[21,-18],[18,-9],[7,-6],[0,-13]]);P(c,light,[[3,-21],[13,-22],[18,-17],[15,-11],[7,-10],[3,-14]]);}
if(id==="sombra"){P(c,outline,[[-16,-17],[-30,-25],[-28,-8],[-18,2]]);R(c,"#f0d9ad",6,-38,5,2);}
if(state==="tongue"||state==="swallow"){R(c,outline,15,-29,9,Math.round(4+attack*3));R(c,"#c77e8a",18,-27,6,Math.round(2+attack*2));}
if(state==="swallow"){R(c,light,-2,-22,5,Math.round(3+attack*5));}
if(state==="transform"){for(let i=0;i<8;i++){let angle=i*Math.PI/4+k*.25;R(c,light,Math.cos(angle)*(19+attack*15),-18+Math.sin(angle)*(25+attack*10),2,2);}}
if(cast){for(let i=0;i<5;i++){let a=-18+i*7;R(c,light,a,-50-Math.round(attack*(3+i%3)),2,2);}}
if(skill&&id==="eco"){P(c,light,[[1,-20],[15,-22],[20+attack*6,-11],[12,-5],[3,-10]]);}
if(skill&&id==="trovao"){L(c,light,ax,ay,ax-7,ay-12,2);L(c,light,ax-7,ay-12,ax+2,ay-17,2);}
if(skill&&id==="sal"){P(c,light,[[ax-4,ay],[ax+2,ay-12],[ax+6,ay],[ax+1,ay+5]]);}
if(skill&&id==="raizes"){L(c,light,ax,ay,ax+8,ay-9,3);L(c,skin,ax+8,ay-9,ax+12,ay-3,2);}
if(skill&&id==="veneno"){R(c,light,-21,-27,5+Math.round(attack*3),6);R(c,light,12,-21,5,4);}
if(skill&&id==="agua"){L(c,light,-20,-6,-27,-15,3);L(c,light,10,-31,19,-40,2);}
c.restore();
}
export function makeArt(){
const atlases=new Map();
return {atlases,forms,states,frames,usingOriginal:spritesReady()};
}
export function getAtlas(art,id){
if(!art.forms.includes(id))throw Error("Forma inválida");if(art.usingOriginal!==spritesReady()){art.atlases.clear();art.usingOriginal=spritesReady();}
if(!art.atlases.has(id)){const atlas=spriteCanvas(96*frames,96*states.length),pc=atlas.getContext("2d");pc.imageSmoothingEnabled=false;for(let j=0;j<states.length;j++)for(let k=0;k<frames;k++){pc.save();pc.translate(k*96,j*96);if(!renderHeroFrame(pc,id,states[j],k,frames))frog(pc,id,states[j],k);pc.restore();}if(art.atlases.size>=3)art.atlases.delete(art.atlases.keys().next().value);art.atlases.set(id,atlas);}return art.atlases.get(id);}
export function drawPlayer(c,art,s){const p=s.player;if(p.inv>0&&Math.floor(s.clock*18)%2)return;
let state=s.aim?(s.aim.kind==="fly"&&s.aim.t>s.aim.max*.75?"swallow":"tongue"):s.transform>0?"transform":p.roll>0?"roll":s.attack?(s.attack.kind==="normal"?(s.attack.type==="kick"?"kick":s.attack.type==="air"?"air":s.attack.combo===2?"punch2":"punch"):s.attack.kind):s.anchor?"swing":p.inv>.55?"hurt":p.land>0?"land":!p.ground?p.vy<0?"jump":"fall":Math.abs(p.vx)>25?"run":"idle";
const j=art.states.indexOf(state),k=s.attack?Math.min(frames-1,Math.floor(s.attack.t/s.attack.max*frames)):state==="transform"?Math.min(frames-1,Math.floor((1-s.transform/.52)*frames)):state==="land"?Math.min(frames-1,Math.floor((1-p.land/.15)*frames)):Math.floor(s.clock*(state==="run"?19:12))%frames;
c.save();c.translate(Math.round(p.x),Math.round(p.y));c.scale(p.face,1);c.globalAlpha=p.stealth>0?.48:1;c.drawImage(getAtlas(art,s.form),Math.max(0,k)*96,j*96,96,96,-32,-58,64,64);c.restore();}
export function drawFly(c,fly,form,time){if(renderFlySprite(c,fly,time))return;let x=Math.round(fly.x),y=Math.round(fly.y),wing=Math.sin(time*34),col=form.color,id=fly.id;const [dark,shade,skin,light]=shades[id];c.save();c.translate(x,y);const w=id==="eco"?17:id==="lama"?8:id==="vento"?19:13,h=id==="sal"?12:8,dy=wing*4;
P(c,shade,[[-2,-2],[-w,-h+dy],[-w-2,-3],[-9,2],[-3,3]]);P(c,light,[[-3,-2],[-w+1,-h+dy+1],[-w,-3],[-8,1]]);P(c,shade,[[2,-2],[w,-h+dy],[w+2,-3],[9,2],[3,3]]);P(c,light,[[3,-2],[w-1,-h+dy+1],[w,-3],[8,1]]);
L(c,shade,-4,-1,-w+3,-h+dy+2,1);L(c,shade,4,-1,w-3,-h+dy+2,1);
P(c,dark,[[-7,-5],[3,-8],[8,-3],[6,7],[-4,9],[-9,1]]);P(c,skin,[[-5,-4],[3,-6],[6,-2],[4,6],[-3,7],[-7,1]]);R(c,light,1,-4,3,3);R(c,"#27252e",2,-3,1,1);L(c,col,-4,-5,-8,-10);L(c,col,3,-5,7,-10);
for(let i=0;i<3;i++){R(c,shade,-5+i*3,3+i%2,2,2);}
if(id==="areia"||id==="sal"){for(let i=0;i<3;i++)P(c,light,[[-5+i*4,3],[-3+i*4,-3],[-1+i*4,3]]);}
if(id==="raizes"){P(c,light,[[-4,-6],[-7,-15],[1,-12],[1,-7]]);}
if(id==="agua"){R(c,light,-2,7,3,5);R(c,skin,0,12,2,2);}
if(id==="trovao"){L(c,light,-5,7,-9,12,2);L(c,light,-9,12,-4,14,1);}
if(id==="veneno"){R(c,light,-4,3,2,2);R(c,light,1,5,2,2);}
if(id==="eco"){R(c,light,-6,6,11,2);R(c,shade,-3,8,6,2);}
if(id==="sombra"){L(c,dark,-w,-3,-w-3,3,2);L(c,dark,w,-3,w+3,3,2);}
if(id==="vento"){L(c,light,-8,7,-16,7,1);L(c,light,-10,10,-21,10,1);}
if(id==="lama"){R(c,shade,-5,7,3,4);R(c,shade,3,8,2,3);}
c.restore();}
export function drawEnemy(c,e,time){if(!e||e.hp<=0)return;let x=Math.round(e.x),y=Math.round(e.y),s=Math.sin(time*(e.stage==="strike"?19:8)),boss=e.id==="rastro"||e.id==="varko";c.save();c.translate(x,y);c.scale(e.face,1);if(e.flash>0)c.globalAlpha=.55;
if(e.id==="garca"){L(c,"#413e3a",-9,-8,-15,0,3);L(c,"#413e3a",3,-8,9,0,3);P(c,"#e5e5d7",[[-19,-24],[-7,-32],[11,-27],[17,-18],[2,-9],[-17,-13]]);P(c,"#99adac",[[-15,-23],[-24,-30-12*s],[-4,-19],[3,-13]]);L(c,"#e9e4d5",10,-23,17,-42,7);L(c,"#e9e4d5",17,-42,25,-44,9);P(c,"#c9a95b",[[29,-45],[43,-42],[28,-39]]);R(c,"#242d2b",24,-45,2,2);}
else if(e.id==="aranha"||e.id==="barata"){let bug=e.id==="barata",n=bug?3:4;for(let i=0;i<n;i++){let z=-15+i*8;L(c,"#231d1d",z,-13,z-12,-22+s*(i%2?3:-3),3);L(c,"#584d37",z-12,-22+s*(i%2?3:-3),z-15,0,2);L(c,"#352c25",z+3,-12,z+14,-23-s*(i%2?3:-3),3);L(c,"#81654a",z+14,-23-s*(i%2?3:-3),z+19,0,2);}P(c,"#261f1c",[[-22,-14],[-16,-26],[6,-26],[18,-16],[15,-7],[-17,-7]]);P(c,bug?"#76664d":"#8b5e46",[[-18,-15],[-12,-23],[6,-23],[15,-15],[10,-10],[-16,-10]]);L(c,"#ba9c72",-13,-21,9,-12,1);R(c,"#e3a15a",13,-16,3,2);}
else if(e.id==="varko"){const ext=e.stage==="strike"?45+e.phase*20:0;L(c,"#23372d",-9,-25,-19,0,10);L(c,"#6f9155",-9,-25,-19,0,7);L(c,"#23372d",8,-26,18,0,11);L(c,"#b0bb68",8,-26,18,0,7);P(c,"#263e31",[[-18,-55],[-4,-64],[18,-60],[23,-38],[15,-19],[-12,-19]]);P(c,"#799e57",[[-13,-52],[-3,-61],[15,-56],[18,-38],[12,-23],[-8,-23]]);L(c,"#243d30",12,-50,36+ext,-34,14);L(c,"#92b469",12,-50,36+ext,-34,9);L(c,"#bdd083",36+ext,-34,46+ext,-33,5);P(c,"#9eb66a",[[-21,-67],[-13,-81],[9,-83],[23,-70],[20,-60],[-16,-60]]);R(c,"#f2c46e",9,-75,8,6);R(c,"#251f27",10,-73,7,2);L(c,"#364e34",8,-62,23,-65,2);}
else {const fox=e.id==="rastro",body=fox?44:30,skin=fox?"#a68a66":"#747d57",dark=fox?"#4c4038":"#303b30";for(let i of [-1,1]){L(c,dark,i*body*.45,-15,i*body*.65+s*i*6,-2,fox?8:5);L(c,skin,i*body*.45,-15,i*body*.65+s*i*6,-2,fox?5:3);}P(c,dark,[[-body,-22],[-body*.5,-35],[body*.6,-35],[body,-21],[body*.4,-11],[-body*.6,-12]]);P(c,skin,[[-body+4,-22],[-body*.5,-31],[body*.5,-30],[body-4,-21],[body*.3,-15],[-body*.6,-16]]);L(c,dark,-body+4,-22,-body-22,-13+s*7,fox?12:6);L(c,skin,-body+4,-22,-body-22,-13+s*7,fox?7:3);P(c,skin,[[body*.55,-34],[body+12,-39],[body+25,-28],[body+22,-22],[body-3,-22]]);if(fox){P(c,dark,[[body-5,-34],[body-8,-53],[body+8,-38]]);P(c,"#c5a883",[[body-4,-36],[body-6,-48],[body+4,-39]]);}R(c,"#e6ca70",body+8,-34,4,3);R(c,"#252422",body+10,-34,2,2);R(c,dark,body+22,-29,4,4);for(let i=0;i<6;i++)R(c,dark,-body*.6+i*9,-27+(i%2)*5,3,2);}
c.restore();if(e.stage==="windup"){c.fillStyle="#f1ce88";c.fillRect(x-10,y-(e.id==="varko"?93:boss?65:40),20*Math.min(1,e.time/.6),2);} }
function noise(x,y){let z=(x*374761393+y*668265263)|0;z=(z^(z>>>13))*1274126177;return (z^(z>>>16))>>>0;}
const biome=[["#102f2c","#23483c","#476a4b","#283e32","#72856a"],["#253c38","#506358","#927956","#544737","#c0a77b"],["#102b3b","#235064","#427e85","#233b43","#789f93"],["#252f29","#4a5133","#747f46","#3d4a31","#a6ab67"],["#24283d","#414362","#667080","#303a49","#858e9b"],["#282e35","#4c5050","#8a8171","#49463c","#c5b799"]];
// Composições específicas de mangue, restinga, gruta, ponte, lago, copa e ruínas.
export function drawScenery(c,r,t){
const [sky,far,mid,soil,edge]=biome[r.region],seed=(r.x+3)*19+(r.y+3)*37;
const rand=(a,b,n)=>noise(a+seed,b)%n;
R(c,sky,0,0,640,360);
for(let y=0;y<312;y+=4){c.globalAlpha=.16+(y/312)*.14;R(c,far,0,y,640,4);}c.globalAlpha=1;
const cave=r.scene==="cave",water=["lagoon","shore","pier"].includes(r.scene)||r.region===2,canopy=r.scene==="canopy",ruin=["ruin","shrine","arena"].includes(r.scene);
const sunX=70+rand(5,6,470),sunY=35+rand(8,9,60);
if(!cave){c.globalAlpha=.2;for(let i=0;i<8;i++){const w=42-i*4;R(c,edge,sunX-w/2,sunY+i*4,w,4);}c.globalAlpha=1;}
function tree(x,top,width,col,accent,layer){
const b=311,k=rand(x,layer,19)-9;
P(c,col,[[x-width-5,b],[x-width*.7,top+50],[x+k-width*.5,top],[x+k+width*.5,top],[x+width,top+75],[x+width+6,b]]);
for(let j=0;j<3;j++){const side=j%2?1:-1,y=top+18+j*39,len=25+rand(x+j,layer+2,43);
P(c,col,[[x-width*.35,y+10],[x+side*len,y-15],[x+side*(len+12),y-35],[x+side*len,y-5],[x+width*.5,y+17]]);
for(let a=0;a<4;a++){let dx=x+side*len+rand(x+a,layer,30)-15,dy=y-25+rand(a,x,20);P(c,col,[[dx-13,dy],[dx-6,dy-7],[dx+11,dy-8],[dx+18,dy-1],[dx+9,dy+6],[dx-7,dy+8]]);}}
for(let j=0;j<4;j++){const d=j%2?1:-1,by=220+j*11,rx=x+d*(34+rand(x,j,40));P(c,col,[[x-width*.55,by],[x+d*17,by+26],[rx,b-4],[rx+d*11,b],[rx-d*7,b],[x+d*7,by+39],[x-width*.6,by+14]]);}
if(layer===2){for(let j=0;j<17;j++){const xx=x-width*.55+rand(x,j,Math.max(2,Math.floor(width))),yy=top+rand(j,x,Math.max(2,310-top));R(c,accent,xx,yy,1,3+rand(j,3,12));}for(let j=0;j<4;j++){const d=j%2?1:-1;L(c,accent,x+d*4,229+j*13,x+d*(17+j*7),278+j*6,1);}}
}
for(let layer=0;layer<3;layer++){const spacing=[51,91,145][layer],col=[far,mid,soil][layer];c.globalAlpha=[.76,.72,.92][layer];
for(let i=-1;i<Math.ceil(640/spacing)+1;i++){let x=i*spacing+rand(i,layer,35),top=(canopy?-30:35)+rand(i,layer+8,95);tree(x,top,5+layer*5,col,edge,layer);}
}c.globalAlpha=1;
if(cave){P(c,soil,[[0,0],[640,0],[640,91],[583,56],[548,70],[495,35],[425,66],[370,38],[324,81],[280,44],[212,69],[150,26],[86,65],[0,96]]);for(let i=0;i<16;i++){let x=i*42+rand(i,5,12),h=27+rand(i,8,47);P(c,far,[[x,10],[x+18,10],[x+12,h],[x+8,h+14]]);L(c,edge,x+4,17,x+8,h-7,1);}}
if(water){R(c,"#234b50",0,292,640,48);for(let y=296;y<342;y+=4){for(let i=0;i<16;i++){let x=(i*43+rand(i,y,32))%640;R(c,y%8===0?"#477a77":"#315e62",x,y,7+rand(i,y,22),1);}}}
if(ruin){const cx=210+rand(2,3,200);for(let i=0;i<4;i++){let x=cx-93+i*60;R(c,soil,x,106,32,206);R(c,mid,x+3,110,23,196);R(c,far,x+21,110,7,198);for(let y=120;y<302;y+=22){R(c,soil,x+3,y,27,2);R(c,edge,x+4,y-2,12,1);}R(c,mid,x-5,100,42,12);}P(c,soil,[[cx-117,100],[cx-80,62],[cx+85,62],[cx+130,100],[cx+109,113],[cx-108,113]]);for(let i=0;i<10;i++){R(c,mid,cx-86+i*17,81+(i%2)*7,12,4);}if(r.scene==="shrine"){P(c,far,[[cx-34,292],[cx-24,237],[cx,208],[cx+24,237],[cx+34,292]]);P(c,edge,[[cx-5,232],[cx,218],[cx+5,232],[cx,246]]);}}
if(r.scene==="pier"||r.scene==="bridge"){for(let i=0;i<4;i++){let x=36+i*187;L(c,soil,x,251,x-9,326,12);L(c,edge,x-2,253,x-10,310,2);}for(let i=0;i<3;i++)L(c,mid,42+i*190,240,224+i*190,245,3);}
if(r.scene==="dunes"){for(let j=0;j<4;j++){let x=j*180-35;P(c,mid,[[x,301],[x+36,257],[x+88,241],[x+143,261],[x+211,301]]);for(let i=0;i<12;i++)R(c,edge,x+30+rand(i,j,115),270+rand(j,i,23),2,1);}}
if(r.scene==="nest"){const [x,y]=r.nest;P(c,soil,[[x-34,312],[x-22,283],[x-12,288],[x,274],[x+13,288],[x+25,279],[x+36,312]]);for(let i=0;i<10;i++){let xx=x-26+rand(i,3,52);L(c,mid,xx,308,xx+rand(i,9,13)-6,288+rand(i,5,13),2);}}
function ledge(x,y,w,h=14,ground=false){
R(c,soil,x,y,w,h);R(c,far,x,y+3,w,h-3);
for(let i=0;i<w;i+=4){const v=rand(x+i,y,12);R(c,v<4?soil:mid,x+i,y+4+v%Math.max(1,h-4),Math.min(w-i,3),1);if(v<3&&h>10)R(c,soil,x+i,y+h-4,3,3);}
for(let i=0;i<w;i+=7){const v=rand(x+i,y+9,5);R(c,edge,x+i,y,Math.min(w-i,7),2+v%2);R(c,mid,x+i,y+3,Math.min(w-i,5),2);if(v===0){R(c,mid,x+i+1,y-4,2,4);R(c,edge,x+i+2,y-5,3,2);}if(!ground&&v===1){L(c,soil,x+i,y+h-2,x+i-4,y+h+7,3);}}
if(!ground){R(c,sky,x,y+h,w,1);R(c,mid,x+1,y+5,Math.max(0,w-2),1);}
}
const cuts=[...r.basins.map(([a,b])=>[a,b,340]),...(r.doors.some(d=>d.dir==="down")?[[275,365,360]]:[])].sort((a,b)=>a[0]-b[0]);
let cursor=0;for(const [a,b,y] of cuts){if(a>cursor)ledge(cursor,312,a-cursor,48,true);if(y<360){R(c,water?"#284e53":far,a,312,b-a,y-312);ledge(a,y,b-a,360-y,true);R(c,soil,a,312,2,y-312);R(c,soil,b-2,312,2,y-312);}cursor=Math.max(cursor,b);}if(cursor<640)ledge(cursor,312,640-cursor,48,true);
for(const [x,y,w] of [...r.platforms,...r.climb])ledge(x,y,w);
for(let i=0;i<28;i++){let x=rand(i,10,640),y=48+rand(i,11,229);if(i%4===0){R(c,edge,x,y,1,1);}}
for(let i=0;i<10;i++){const x=rand(i,47,640);if(cuts.some(([a,b])=>x>=a&&x<=b))continue;const h=8+rand(i,31,20);L(c,mid,x,312,x-5,312-h,2);P(c,mid,[[x-5,312-h], [x-14,307-h],[x-11,312-h],[x-2,318-h]]);P(c,edge,[[x-3,312-h],[x+5,307-h],[x+9,309-h],[x,316-h]]);}
}
