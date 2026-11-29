export function createGame(world,record=null){
const W=640,H=360,FLOOR=312,dt=1/60,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),distance=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
const rooms=new Map(world.rooms.map(r=>[r.id,r])),forms=new Map(world.forms.map(f=>[f.id,f])),bosses=new Set(["rastro","varko"]);
const valid=record?.version===1&&rooms.has(record.checkpoint)?record:null;
const list=(v)=>Array.isArray(v)?v.filter(x=>typeof x==="string"):[];
const s={room:valid?.checkpoint||"A01",checkpoint:valid?.checkpoint||"A01",visited:new Set(list(valid?.visited).filter(x=>rooms.has(x))),forms:new Set(["base",...list(valid?.forms).filter(x=>forms.has(x))]),bosses:new Set(list(valid?.bosses).filter(x=>bosses.has(x))),gates:new Set(list(valid?.gates)),form:"base",hp:100,energy:100,ultimate:0,clock:0,transform:0,notice:"",noticeTime:0,mode:"play",combo:0,comboTime:0,attack:null,cd:{},effects:[],shots:[],fly:null,enemy:null,anchor:null,aim:null,player:{x:90,y:FLOOR,vx:0,vy:0,ground:true,face:1,coyote:0,buffer:0,inv:0,roll:0,airJump:false,land:0,shield:0,stealth:0,burrow:0}};
const p=s.player,room=()=>rooms.get(s.room),f=()=>forms.get(s.form);
const msg=t=>{s.notice=t;s.noticeTime=2.5;};
const save=()=>({version:1,checkpoint:s.checkpoint,visited:[...s.visited],forms:[...s.forms],bosses:[...s.bosses],gates:[...s.gates]});
const gateKey=d=>[s.room,d.to].sort().join(":");
const allowed=d=>!d.gate||s.gates.has(gateKey(d))||(bosses.has(d.gate)?s.bosses.has(d.gate):s.form===d.gate);
function enter(id,from){
s.room=id;s.visited.add(id);s.transform=0;p.land=0;s.anchor=s.aim=s.attack=null;s.combo=0;s.effects=[];s.shots=[];
p.vx=p.vy=0;p.ground=false;p.airJump=false;p.burrow=0;
p.x=from==="left"?26:from==="right"?614:from==="up"||from==="down"?390:90;
p.y=from==="up"?42:FLOOR;
const r=room(),cfg={teiu:[62,18,75,30],aranha:[46,13,115,25],barata:[56,17,85,27],garca:[52,19,105,31],rastro:[210,23,150,48],varko:[380,27,124,58]}[r.event];
s.fly=r.fly&&!s.forms.has(r.fly)?{id:r.fly,x:r.nest[0],y:r.nest[1],t:0,stored:false}:null;
s.enemy=cfg&&!s.bosses.has(r.event)?{id:r.event,x:477,y:r.event==="garca"?220:FLOOR,hp:cfg[0],max:cfg[0],damage:cfg[1],speed:cfg[2],size:cfg[3],face:-1,stage:"patrol",time:.6,phase:1,pattern:0,stun:0,poison:0,slow:0,flash:0}:null;
if(r.event==="rest"){s.checkpoint=id;s.hp=s.energy=100;msg("Descanso • progresso salvo");}
else if(r.event==="ending"){s.mode="won";msg("O manguezal respira novamente.");}else msg(r.fly&&!s.forms.has(r.fly)?"Mosca "+forms.get(r.fly).fly+" nesta sala • aproxime-se e use K":r.name);
}
function transition(dir){const d=room().doors.find(d=>d.dir===dir);if(!d)return false;if(!allowed(d)){msg("Caminho fechado: "+(forms.get(d.gate)?.name||"derrote "+d.gate));return false;}s.gates.add(gateKey(d));enter(d.to,{left:"right",right:"left",up:"down",down:"up"}[dir]);return true;}
function choose(id){if(!s.forms.has(id)||s.fly||s.anchor||s.attack)return false;if(id==="base"){s.form=id;msg("Forma base");return true;}if(id===s.form)return true;s.fly={id,x:clamp(p.x+p.face*52,24,W-24),y:clamp(p.y-38,25,280),t:0,stored:true};msg("Capture "+forms.get(id).fly+" com K");return true;}
function anchors(){return [{x:320,y:35},...room().platforms.map(([x,y,w])=>({x:x+w/2,y:Math.max(25,y-85)}))];}
function tongue(up=false){if(s.anchor){s.anchor=null;return true;}if(s.aim)return false;const mouth={x:p.x+p.face*12,y:p.y-30},reach=s.form==="raizes"?275:220,face=a=>up?a.y<mouth.y+10:(a.x-mouth.x)*p.face>=-8;
if(s.fly&&distance(mouth,s.fly)<=reach){s.aim={kind:"fly",target:s.fly,t:0,max:.42};p.face=s.fly.x<p.x?-1:1;return true;}
const a=anchors().filter(a=>distance(mouth,a)<=reach&&a.y<mouth.y&&face(a)).sort((a,b)=>distance(mouth,a)-distance(mouth,b))[0];
s.aim={kind:a?"anchor":"miss",target:a||{x:clamp(mouth.x+p.face*reach,0,W),y:up?Math.max(0,mouth.y-100):mouth.y},t:0,max:a ? .16 : .22};return !!a;}
function hurt(n){if(p.inv>0||p.roll>0||p.burrow>0||s.mode!=="play")return;if(p.shield>0)n*=.25;s.hp=Math.max(0,s.hp-n/f().defense);p.inv=.8;p.vx=-p.face*155;p.vy=-140;s.anchor=null;if(s.hp===0){s.mode="dead";msg("MAC caiu • Enter para retornar");}}
function damage(e,n,knock=0){if(!e||e.hp<=0)return;e.hp=Math.max(0,e.hp-n);e.flash=.12;s.ultimate=clamp(s.ultimate+n*.7,0,100);if(!bosses.has(e.id)){e.x=clamp(e.x+knock,30,610);if(n>=20)e.stun=.24;}if(e.hp<=0){if(bosses.has(e.id))s.bosses.add(e.id);msg(e.id+" derrotado");s.energy=Math.min(100,s.energy+15);}}
function area(kind,x,y,r,n,extra={}){s.effects.push({kind,x,y,r,time:.4,max:.4});const e=s.enemy;if(e?.hp>0&&Math.hypot(e.x-x,e.y-e.size*.5-y)<r+e.size*.55){damage(e,n,p.face*(extra.knock||0));if(extra.stun)e.stun=extra.stun;if(extra.poison)e.poison=extra.poison;if(extra.slow)e.slow=extra.slow;}}
function projectile(kind,vx,vy,n,life=.8){s.shots.push({kind,x:p.x+p.face*20,y:p.y-24,vx:vx*p.face,vy,n,life,hostile:false});}
function normal(){if(s.attack||p.roll>0||p.burrow>0)return false;s.combo=s.comboTime>0?(s.combo%3)+1:1;s.comboTime=.6;const speed={base:.29,vento:.23,areia:.36,agua:.25,lama:.43,raizes:.30,trovao:.18,veneno:.28,eco:.36,sombra:.21,sal:.4}[s.form],max=speed+(s.combo===3?.09:0);s.attack={kind:"normal",type:!p.ground?"air":s.combo===3?"kick":"punch",t:0,max,active:max*.37,done:false,form:s.form,combo:s.combo};return true;}
function ability(slot){if(s.form==="base"||s.attack||p.roll>0||p.burrow>0||!["q","e","r"].includes(slot))return false;const key=s.form+":"+slot,ult=slot==="r",cost=slot==="q"?20:28;if((s.cd[key]||0)>0||(ult?s.ultimate<100:s.energy<cost)){msg(ult?"Ultimate não carregada":"Energia ou recarga insuficiente");return false;}if(ult)s.ultimate=0;else s.energy-=cost;s.cd[key]=ult?8:slot==="q"?1.8:3.2;s.attack={kind:slot,type:slot,t:0,max:ult?.7:.38,active:ult?.25:.11,done:false,form:s.form};return true;}
function perform(a){const id=a.form,k=a.kind,x=p.x,y=p.y-22,d=p.face;const fx=(r,n,ex={})=>area(id,x,y,r,n,ex),front=(r,n,ex={})=>area(id,x+d*50,y,r,n,ex);
if(k==="normal"){const n=12+(a.combo===3?8:0)+(["lama","sal"].includes(id)?7:0);area(id,x+d*(a.type==="kick"?31:23),y,a.type==="kick"?34:24,n,{knock:12,poison:id==="veneno"?3:0});if(["vento","agua","areia","raizes","trovao","eco","sal"].includes(id))projectile(id,id==="trovao"?340:240,0,5,.32);return;}
switch(id){
case "vento":if(k==="q"){p.vy=-520;p.airJump=true;fx(42,8);}else if(k==="e"){p.vx=d*420;front(62,24,{knock:48});}else fx(130,64,{knock:68,stun:.6});break;
case "areia":if(k==="q"){p.burrow=.75;p.vx=d*310;fx(42,12);}else if(k==="e")front(105,30,{knock:32});else fx(145,65,{slow:3});break;
case "agua":if(k==="q"){p.vx=d*375;p.vy=-160;front(54,19);}else if(k==="e"){front(100,25);if(s.enemy&&!bosses.has(s.enemy.id)&&distance(p,s.enemy)<155)s.enemy.x=x+d*32;}else{projectile(id,285,0,65,1.6);fx(75,22,{knock:45});}break;
case "lama":if(k==="q"){p.vy=470;fx(80,32,{knock:40});}else if(k==="e"){p.shield=4;fx(30,0);}else fx(150,78,{slow:4});break;
case "raizes":if(k==="q"){tongue(true);front(88,15);}else if(k==="e")front(96,24,{stun:1.4});else fx(175,71,{stun:1.5});break;
case "trovao":if(k==="q"){p.vx=d*500;front(66,22);}else if(k==="e")front(130,32,{stun:.6});else fx(180,83,{stun:1});break;
case "veneno":if(k==="q")projectile(id,290,-20,21,1.1);else if(k==="e"){p.shield=2;fx(58,14,{poison:4});}else fx(158,38,{poison:9,slow:2});break;
case "eco":if(k==="q")front(105,28,{stun:.9});else if(k==="e"){fx(210,7);msg("Eco • "+room().doors.length+" conexões");}else fx(205,72,{stun:2});break;
case "sombra":if(k==="q"){p.stealth=4;fx(35,0);}else if(k==="e"){p.vx=d*450;front(67,30);}else{if(s.enemy?.hp>0&&distance(p,s.enemy)<200){p.x=clamp(s.enemy.x-d*35,24,616);damage(s.enemy,78);}fx(65,15);}break;
case "sal":if(k==="q")front(70,30,{knock:15});else if(k==="e"){p.shield=5;fx(30,0);}else fx(160,88,{stun:.7});break;
}}
function enemyStep(e){if(!e||e.hp<=0)return;for(const k of ["flash","stun","slow"])e[k]=Math.max(0,e[k]-dt);if(e.poison>0){e.poison-=dt;damage(e,5*dt);if(!e.hp)return;}const boss=bosses.has(e.id),phase=e.id==="varko"?(e.hp<e.max/3?3:e.hp<e.max*2/3?2:1):e.id==="rastro"&&e.hp<e.max*.5?2:1;if(phase!==e.phase){e.phase=phase;e.stage="recover";e.time=.65;msg("Fase "+phase+" • "+e.id);}if(e.stun>0&&!boss)return;
e.time-=dt;const dx=p.x-e.x,dy=p.y-e.y,d=Math.abs(dx),dir=Math.sign(dx)||1,fly=e.id==="garca",spider=e.id==="aranha",reach=e.id==="varko"?100+phase*20:e.id==="rastro"?85:46;
if(e.stage==="windup"){if(e.time<=0){e.stage="strike";e.time=boss?.31:.2;e.pattern++;e.hit=false;if(e.id==="varko"&&e.pattern%3===0)s.shots.push({kind:"elastic",x:e.x,y:e.y-35,vx:e.face*340,vy:0,n:15,life:1,hostile:true});}return;}
if(e.stage==="strike"){if(e.id!=="varko")e.x=clamp(e.x+e.face*e.speed*(boss?3.2:2.1)*dt,25,615);if(!e.hit&&Math.abs(p.x-e.x)<(e.id==="varko"?reach+50:e.size+24)&&Math.abs(dy)<85){hurt(e.damage);e.hit=true;}if(e.time<=0){e.stage="recover";e.time=boss?.6:.8;}return;}
if(e.stage==="recover"){if(e.time<=0)e.stage="patrol";return;}
const sensed=(p.stealth<=0||boss)&&d<(boss?640:spider?180:220);if(sensed&&d<reach&&Math.abs(dy)<(fly?105:75)){e.stage="windup";e.time=Math.max(.28,(boss?.66:.5)-.09*(phase-1));e.face=dir;return;}
const v=e.speed*(e.slow>0?.45:1)*(boss?1+.18*(phase-1):1);if(sensed){e.face=dir;e.x=clamp(e.x+dir*v*dt,24,616);if(fly)e.y+=clamp(p.y-36-e.y,-80*dt,80*dt);else if(spider)e.y+=clamp(p.y-e.y,-30*dt,30*dt);}else{if(e.x<340||e.x>570)e.face=e.x<340?1:-1;e.x=clamp(e.x+e.face*v*.38*dt,30,610);}if(e.id==="barata")e.y=FLOOR-3+Math.sin(s.clock*4)*3;}
function step(input={},pressed={}){s.clock+=dt;s.transform=Math.max(0,s.transform-dt);p.land=Math.max(0,p.land-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);if(s.mode!=="play"){if(pressed.enter&&s.mode==="dead"){s.hp=s.energy=100;s.ultimate=0;s.form="base";p.inv=.6;s.mode="play";enter(s.checkpoint);}return;}
for(const k of Object.keys(s.cd))s.cd[k]=Math.max(0,s.cd[k]-dt);for(const k of ["inv","roll","shield","stealth","burrow","buffer","coyote"])p[k]=Math.max(0,p[k]-dt);s.comboTime=Math.max(0,s.comboTime-dt);s.energy=Math.min(100,s.energy+dt*9);
if(s.fly&&!s.fly.stored&&!s.aim){s.fly.t+=dt;const i=world.forms.findIndex(f=>f.id===s.fly.id);const [nx,ny]=room().nest;s.fly.x=nx+Math.sin(s.fly.t*(1.2+i*.13))*18;s.fly.y=ny+Math.cos(s.fly.t*(2+i*.08))*10;}
if(pressed.k)tongue(input.up);if(pressed.j)normal();for(const k of ["q","e","r"])if(pressed[k])ability(k);
if(s.aim){const a=s.aim;a.t+=dt;if(a.t>=a.max){if(a.kind==="fly"&&s.fly===a.target){s.form=s.fly.id;s.transform=.52;s.forms.add(s.form);s.fly=null;msg(f().name);s.effects.push({kind:s.form,x:p.x,y:p.y-20,r:55,time:.55,max:.55});}if(a.kind==="anchor"){s.anchor={...a.target,len:clamp(Math.hypot(p.x-a.target.x,p.y-28-a.target.y),35,260)};p.ground=false;}s.aim=null;}}
if(s.attack){const a=s.attack;a.t+=dt;if(!a.done&&a.t>=a.active){a.done=true;perform(a);}if(a.t>=a.max)s.attack=null;}
const dir=(input.right?1:0)-(input.left?1:0);if(dir)p.face=dir;if(pressed.jump)p.buffer=.12;if(p.ground){p.coyote=.1;p.airJump=false;}
if(p.buffer>0&&(p.coyote>0||(s.form==="vento"&&!p.airJump)||s.anchor)){if(!p.ground&&p.coyote<=0)p.airJump=true;p.vy=-510*f().jump;p.ground=false;p.buffer=p.coyote=0;s.anchor=null;}
if(!input.jump&&p.vy<-190&&!s.anchor)p.vy+=1000*dt;if(pressed.roll&&p.roll<=0&&!s.anchor){p.roll=.25;p.vx=p.face*390;}
if(p.roll<=0&&p.burrow<=0){const target=dir*170*f().speed*(input.down?.4:1),acc=(s.form==="trovao"?2100:1500)*dt;p.vx+=clamp(target-p.vx,-acc,acc);}
const old=p.y,wasGround=p.ground;p.vy=Math.min(p.vy+900*(s.form==="vento"?.68:1)*dt,600);p.x+=p.vx*dt;p.y+=p.vy*dt;p.ground=false;
if(s.anchor){const a=s.anchor;if(input.up)a.len=Math.max(26,a.len-110*dt);const dx=p.x-a.x,dy=p.y-28-a.y,l=Math.hypot(dx,dy);if(l>a.len){const nx=dx/l,ny=dy/l;p.x=a.x+nx*a.len;p.y=a.y+ny*a.len+28;const v=p.vx*nx+p.vy*ny;if(v>0){p.vx-=v*nx;p.vy-=v*ny;}}}
const down=room().doors.find(d=>d.dir==="down"),hole=down&&allowed(down)&&Math.abs(p.x-320)<45,platforms=[...room().platforms,...room().climb];const floor=room().basins.some(([a,b])=>p.x>a&&p.x<b)?340:FLOOR;if(p.vy>=0&&!input.down)for(const [x,y,w] of platforms){if(old<=y&&p.y>=y&&p.x+10>x&&p.x-10<x+w){p.y=y;p.vy=0;p.ground=true;break;}}
if(!hole&&p.y>=floor){p.y=floor;p.vy=0;p.ground=true;}if(p.y>H+5){if(transition("down"))return;p.y=FLOOR;p.vy=0;}if(p.x<7||p.x>633){if(transition(p.x<7?"left":"right"))return;p.x=clamp(p.x,7,633);p.vx=0;}if(p.y<=105&&Math.abs(p.x-320)<75&&input.up){if(transition("up"))return;}p.y=Math.max(26,p.y);if(!wasGround&&p.ground)p.land=.15;
enemyStep(s.enemy);for(const a of s.shots){a.x+=a.vx*dt;a.y+=a.vy*dt;a.life-=dt;if(a.hostile){if(Math.hypot(a.x-p.x,a.y-(p.y-18))<22){hurt(a.n);a.life=0;}}else if(s.enemy?.hp>0&&Math.hypot(a.x-s.enemy.x,a.y-(s.enemy.y-s.enemy.size*.5))<s.enemy.size*.75){damage(s.enemy,a.n);if(a.kind==="veneno")s.enemy.poison=4;a.life=0;}}s.shots=s.shots.filter(a=>a.life>0&&a.x>-20&&a.x<W+20);for(const a of s.effects)a.time-=dt;s.effects=s.effects.filter(a=>a.time>0);
}
function restart(target="room"){
 const id=target==="checkpoint"||room().event==="ending"?s.checkpoint:s.room;
 s.mode="play";s.hp=100;s.energy=100;s.ultimate=0;s.form="base";s.cd={};s.comboTime=0;s.noticeTime=0;
 for(const k of ["coyote","buffer","inv","roll","shield","stealth","burrow","land"])p[k]=0;
 p.face=1;p.airJump=false;enter(id);p.ground=true;p.inv=.6;
 // Avoid spawning directly over a floor opening or depression.
 if(room().basins.some(([a,b])=>p.x>a&&p.x<b))p.y=340;
 msg(target==="checkpoint"?"Retornou ao último abrigo":"Sala reiniciada");return true;
}
enter(s.room);return {state:s,step,choose,transition,tongue,save,room,anchors,allowed,normal,ability,restart};
}
