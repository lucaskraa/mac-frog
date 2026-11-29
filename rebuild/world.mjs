function worldData(){
const regions=[["Entrada do Manguezal","#5a9574"],["Restinga e Raízes Enterradas","#c09a67"],["Canais Submersos","#438d9d"],["Brejo Ancestral","#879653"],["Copas da Penumbra","#7273a8"],["Santuário das Raízes","#aa9476"]];
const forms=[
["base","MAC","", "#7e9b51","", "", "",[],1,1,1],
["vento","MAC dos Ventos","Brisa","#a7dfc8","Impulso Anfíbio","Ginga do Vendaval","Dança do Ciclone",["Queda lenta","Controle aéreo superior"],1.18,1.35,.85],
["areia","MAC das Dunas","Duna","#dcb47a","Escavação Anfíbia","Língua de Sílica","Tempestade das Dunas",["Sem lentidão na areia","Proteção contra projéteis"],.92,1,1.15],
["agua","MAC das Marés","Maré","#49b6ce","Propulsão Aquática","Língua da Correnteza","Maré Ascendente",["Fôlego prolongado","Nado veloz"],1.12,1.05,.96],
["lama","MAC do Lodo","Lodo","#926b49","Pancada do Brejo","Couraça de Argila","Afundamento",["Sem lentidão na lama","Resistência a empurrões"],.74,.9,1.5],
["raizes","MAC Ancestral","Broto","#83a36a","Língua Ancestral","Raiz Aprisionadora","Despertar do Manguezal",["Aderência vegetal","Energia nas fontes"],.94,1.1,1.1],
["trovao","MAC Elétrico","Faísca","#eacb55","Arrancada Relâmpago","Pulso Condutor","Roda do Trovão",["Aceleração superior","Resistência elétrica"],1.45,1,.72],
["veneno","MAC Tóxico","Toxina","#bd76c8","Projeção Tóxica","Defesa Parotoide","Névoa do Brejo",["Resistência tóxica","Defesa de contato"],.98,1,.96],
["eco","MAC Ressonante","Eco","#e09d8d","Coaxar de Impacto","Eco Localizador","Frequência Ancestral",["Detecta camuflagem","Resiste a atordoamento"],.9,1,1.1],
["sombra","MAC Noturno","Breu","#7773b0","Camuflagem Noturna","Salto Fantasma","Caçador da Penumbra",["Passos silenciosos","Dano de surpresa"],1.3,1.12,.7],
["sal","MAC Salino","Salina","#e4e6ce","Espinhos de Sal","Refração","Santuário Cristalino",["Resistência salina","Proteção de projéteis"],.82,.92,1.4]
].map(([id,name,fly,color,q,e,r,passives,speed,jump,defense])=>({id,name,fly,color,q,e,r,passives,speed,jump,defense}));
const specs=[
["Despertar",null,null,[[96,220,128],[336,176,112]]],["Abrigo da primeira raiz",null,"rest",[[112,190,160],[384,142,144]]],["Corrente de ar","vento",null,[[90,228,112],[250,155,110],[425,90,128]]],["Abismo das folhas",null,null,[[70,230,90],[265,134,105],[490,78,90]]],["Banco de dunas","areia",null,[[125,244,144],[330,190,192]]],["Bifurcação",null,null,[[80,200,128],[272,135,110],[470,212,110]]],
["Clareira arenosa",null,"teiu",[[120,222,96],[330,190,120]]],["Túnel de areia",null,"aranha",[[80,168,160],[400,222,144]]],["Coração de argila","lama",null,[[160,230,120],[355,150,120]]],["Piso frágil",null,"teiu",[[64,216,100],[280,180,100],[465,125,110]]],["Raiz viva","raizes",null,[[80,235,110],[240,155,100],[410,100,132]]],["Raízes do retorno",null,"rest",[[90,180,165],[380,210,176]]],
["Entrada alagada",null,"barata",[[80,235,140],[375,185,160]]],["Ponte de raízes",null,"aranha",[[65,215,100],[245,145,150],[480,82,96]]],["Fonte de Maré","agua",null,[[140,220,90],[355,160,175]]],["Túnel submerso",null,"barata",[[90,180,140],[350,225,160]]],["Poço das glândulas","veneno",null,[[64,240,100],[230,165,125],[440,104,120]]],["Refúgio das águas",null,"rest",[[110,190,140],[400,210,128]]],
["Entrada do brejo",null,"garca",[[90,230,120],[310,172,150]]],["Águas contaminadas",null,"barata",[[65,225,120],[285,150,110],[470,90,100]]],["Câmara do coaxar","eco",null,[[130,190,180],[400,235,128]]],["Raízes vibrantes",null,"aranha",[[65,240,100],[225,175,128],[430,105,144]]],["Arena de Rastro",null,"rastro",[[75,190,110],[445,190,110]]],["Ninho de Faísca","trovao",null,[[100,235,108],[275,155,100],[455,85,100]]],
["Escada da copa",null,"garca",[[85,240,100],[260,158,100],[440,80,100]]],["Condutor ancestral",null,"aranha",[[70,170,160],[390,210,144]]],["Ninho de Breu","sombra",null,[[120,235,100],[320,172,110],[485,94,80]]],["Membrana sombria",null,"garca",[[60,215,125],[275,150,128],[480,215,96]]],["Cristais costeiros","sal",null,[[90,235,100],[250,152,120],[450,90,110]]],["Copa do retorno",null,"rest",[[95,200,180],[365,132,150]]],
["Portão ancestral",null,"teiu",[[100,226,130],[375,170,150]]],["Lago salino",null,"barata",[[70,205,100],[260,140,120],[465,84,100]]],["Prova das raízes",null,"garca",[[60,230,90],[225,158,105],[420,84,150]]],["Último abrigo",null,"rest",[[100,205,140],[365,205,165]]],["Arena de Varko",null,"varko",[[75,205,130],[435,205,130]]],["Raiz libertada",null,"ending",[[125,220,150],[365,160,120]]]
];
const rooms=specs.map(([name,fly,event,platforms],i)=>{let y=Math.floor(i/6),n=i%6;return {id:"ABCDEF"[y]+String(n+1).padStart(2,"0"),x:y%2?5-n:n,y,region:y,name,fly,event,platforms,doors:[]};});
const gates={A04:"vento",B02:"areia",B04:"lama",C02:"raizes",C04:"agua",D02:"veneno",D04:"eco",E02:"trovao",E04:"sombra",F02:"sal",D06:"rastro",F06:"varko"};
function link(a,b,gate=null,shortcut=false){let dx=b.x-a.x,dy=b.y-a.y;if(Math.abs(dx)+Math.abs(dy)!==1)throw Error("Porta não adjacente");let d=dx>0?"right":dx<0?"left":dy>0?"down":"up",op={right:"left",left:"right",down:"up",up:"down"}[d];if(a.doors.some(p=>p.dir===d)||b.doors.some(p=>p.dir===op))throw Error("Porta duplicada");a.doors.push({to:b.id,dir:d,gate,shortcut});b.doors.push({to:a.id,dir:op,gate,shortcut});}
for(let i=1;i<rooms.length;i++)link(rooms[i-1],rooms[i],gates[rooms[i].id]||null);
for(const [a,b,g] of [["A02","B05","raizes"],["B03","C04","agua"],["B05","C02","raizes"],["C03","D04","eco"],["D02","E05","sal"],["E03","F04","sal"]])link(rooms.find(r=>r.id===a),rooms.find(r=>r.id===b),g,true);
// Ramificações reais nas bordas do mapa, com rotas alternativas e salas opcionais.
const extra=[
["A07",-1,0,0,"Píer das conchas",null,"rest",[[52,250,128],[235,188,112],[445,132,120]],"pier",[]],
["B07",-1,1,1,"Gruta da maré antiga",null,"aranha",[[70,255,110],[220,188,116],[410,126,130]],"cave",[[198,366]]],
["A08",2,-1,0,"Mirante das bromélias",null,null,[[58,252,100],[200,176,125],[374,115,105],[500,205,80]],"canopy",[]],
["A09",3,-1,0,"Ponte dos galhos",null,"garca",[[38,228,110],[255,148,126],[475,230,110]],"bridge",[[174,466]]],
["C07",6,2,2,"Poço das águas claras",null,"rest",[[64,236,120],[248,178,132],[467,106,120]],"lagoon",[[184,448]]],
["D07",6,3,3,"Ruína afundada",null,"barata",[[50,254,112],[218,192,142],[428,128,144]],"ruin",[[190,420]]]
].map(([id,x,y,region,name,fly,event,platforms,scene,basins])=>({id,x,y,region,name,fly,event,platforms,scene,basins,doors:[]}));
rooms.push(...extra);
for(const [a,b,g] of [["A01","A07",null],["A07","B07",null],["B07","B06","raizes"],["A03","A08","vento"],["A08","A09",null],["A09","A04","vento"],["C06","C07",null],["C07","D07",null],["D07","D01","veneno"]])link(rooms.find(r=>r.id===a),rooms.find(r=>r.id===b),g,true);
// Assinaturas visuais e depressões rasas correspondem à geometria efetivamente usada pelo motor.
const signatures={A01:"shore",A02:"shrine",A03:"nest",A04:"bridge",A05:"dunes",A06:"fork",B01:"dunes",B02:"cave",B03:"nest",B04:"ruin",B05:"nest",B06:"bridge",C01:"lagoon",C02:"bridge",C03:"nest",C04:"lagoon",C05:"nest",C06:"shrine",D01:"shore",D02:"lagoon",D03:"nest",D04:"ruin",D05:"arena",D06:"nest",E01:"canopy",E02:"ruin",E03:"nest",E04:"cave",E05:"nest",E06:"canopy",F01:"ruin",F02:"lagoon",F03:"bridge",F04:"shrine",F05:"arena",F06:"shrine"};
const depressions={A04:[[168,268],[400,478]],B01:[[230,360]],C01:[[190,300],[410,500]],C04:[[120,235],[410,510]],D02:[[185,290]],E04:[[180,270]],F02:[[150,280],[420,530]]};
const nestPositions={vento:[260,267],areia:[385,267],lama:[260,267],raizes:[420,267],agua:[260,267],veneno:[390,267],eco:[255,267],trovao:[415,267],sombra:[270,267],sal:[385,267]};
for(const r of rooms){r.scene??=signatures[r.id];r.basins??=depressions[r.id]||[];if(r.fly)r.nest=nestPositions[r.fly];r.climb=r.doors.some(d=>d.dir==="up")?[[266,245,108],[266,175,108],[266,105,108]]:[];}
return {regions,forms,rooms};
}
function validateWorld(data){
const {rooms,forms}=data,byId=new Map(rooms.map(r=>[r.id,r]));const discovered=new Set(["base"]),visited=new Set(["A01"]),bosses=new Set();
for(const r of rooms){for(const d of r.doors){const back=byId.get(d.to)?.doors.find(x=>x.to===r.id);if(!back||back.gate!==d.gate)throw Error("Porta sem retorno: "+r.id);}}
let changed=true;while(changed){changed=false;for(const id of [...visited]){const r=byId.get(id);if(r.fly&&!discovered.has(r.fly)){discovered.add(r.fly);changed=true;}if(["rastro","varko"].includes(r.event)&&!bosses.has(r.event)){bosses.add(r.event);changed=true;}for(const d of r.doors){if((!d.gate||discovered.has(d.gate)||bosses.has(d.gate))&&!visited.has(d.to)){visited.add(d.to);changed=true;}}}}
if(visited.size!==rooms.length||discovered.size!==11||!bosses.has("varko"))throw Error("Progressão bloqueada");if(new Set(rooms.map(r=>r.x+","+r.y)).size!==rooms.length)throw Error("Salas sobrepostas");if(forms.filter(f=>f.id!=="base").some(f=>!f.q||!f.e||!f.r||f.passives.length!==2))throw Error("Forma incompleta");
return {rooms:visited.size,forms:discovered.size,bosses:[...bosses],doors:rooms.reduce((a,r)=>a+r.doors.length,0)/2};
}
export const WORLD=worldData();
export {validateWorld};

export function nextObjective(world,state){
const byId=new Map(world.rooms.map(r=>[r.id,r])), queue=[{id:state.room,path:[]}], seen=new Set([state.room]);
const accessible=d=>!d.gate||state.forms.has(d.gate)||state.bosses.has(d.gate);
let boss=null;
while(queue.length){const here=queue.shift(),room=byId.get(here.id);if(room.fly&&!state.forms.has(room.fly))return {room:room.id,fly:room.fly,path:here.path};
if(!boss&&(room.event==="rastro"||room.event==="varko")&&!state.bosses.has(room.event))boss={room:room.id,boss:room.event,path:here.path};
for(const door of room.doors){if(seen.has(door.to)||!accessible(door))continue;seen.add(door.to);queue.push({id:door.to,path:[...here.path,{from:room.id,...door}]});}}
return boss;
}
