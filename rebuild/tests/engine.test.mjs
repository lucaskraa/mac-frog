import {WORLD,validateWorld} from "../world.mjs";
import {createGame} from "../engine.mjs";
import {test} from "node:test";
function checks(WORLD,validateWorld,createGame){
const ok=(c,m)=>{if(!c)throw Error(m);},results=[];
const advance=(g,n,input={})=>{for(let i=0;i<n;i++)g.step(input);};
const capture=(g,id)=>{if(g.state.fly?.id!==id)ok(g.choose(id),"seleção "+id);const s=g.state,p=s.player;if(!s.fly.stored){p.x=s.fly.x-30;p.y=s.fly.y+30;}p.face=1;ok(g.tongue(),"língua "+id);advance(g,24);ok(s.form===id&&s.forms.has(id),"captura "+id);};
const v=validateWorld(WORLD);ok(v.rooms===36&&v.forms===11&&v.doors===41,"grafo");results.push("36 salas, 41 conexões bidirecionais, 11 formas alcançáveis");
let g=createGame(WORLD);advance(g,250,{right:true});ok(g.state.room==="A02","porta horizontal por física");ok(g.state.checkpoint==="A02","checkpoint");results.push("movimento real, porta horizontal e checkpoint");
g.transition("right");ok(g.state.room==="A03","A03");ok(!g.transition("right"),"passagem bloqueada");capture(g,"vento");ok(g.transition("right"),"passagem vento");ok(g.choose("base"),"forma base");ok(!g.ability("q")&&!g.ability("e")&&!g.ability("r"),"base sem poderes");ok(g.normal(),"ataque base");advance(g,30);ok(g.save().forms.includes("vento"),"save");let loaded=createGame(WORLD,g.save());ok(loaded.state.forms.has("vento")&&loaded.state.checkpoint==="A02","load");results.push("captura, trava elemental, ataque base e serialização");
g=createGame(WORLD,{version:1,checkpoint:"A06",forms:["base"],visited:[],bosses:[],gates:[]});g.state.player.x=320;advance(g,35);ok(g.state.room==="B01","queda para B01");ok(g.state.player.x>365,"entrada fora do buraco");g.state.player.x=320;g.state.player.y=50;g.step({up:true});ok(g.state.room==="A06","saída superior");results.push("transições verticais e retorno");
const all=WORLD.forms.map(f=>f.id);
let total=0;for(const id of all.slice(1)){g=createGame(WORLD,{version:1,checkpoint:"A01",forms:all,visited:[],bosses:[],gates:[]});capture(g,id);for(const slot of ["q","e","r"]){g.state.energy=100;g.state.ultimate=100;ok(g.ability(slot),id+" "+slot);advance(g,80);ok(!g.state.attack,id+" finalização "+slot);ok(Number.isFinite(g.state.player.x)&&Number.isFinite(g.state.player.y),id+" física");total++;}}
ok(total===30,"total");results.push("30 habilidades ativadas e concluídas em estados isolados");
for(const id of ["D05","F05"]){g=createGame(WORLD,{version:1,checkpoint:id,forms:all,visited:[],bosses:[],gates:[]});const e=g.state.enemy;ok(e&&e.phase===1,"boss");const gate=g.room().doors.find(x=>x.gate===e.id);ok(gate&&!g.allowed(gate),"gate boss");e.hp=e.max*.45;g.step();ok(e.phase===2,"fase 2");if(e.id==="varko"){e.hp=e.max*.2;g.step();ok(e.phase===3,"fase 3");}e.hp=5;g.state.player.x=e.x-20;g.state.player.y=e.y;g.state.player.face=1;g.state.player.ground=true;g.state.player.inv=3;g.normal();advance(g,25);ok(g.state.bosses.has(e.id)&&g.allowed(gate),"derrota e desbloqueio "+id);}
results.push("transições de fases e derrota dos dois chefes em cenários isolados");
return results;
}
test("Motor e progressão de MAC",()=>{for(const result of checks(WORLD,validateWorld,createGame))console.log("OK:",result);});
