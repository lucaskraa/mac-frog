// Original generated art, cropped into native pixel sprites.
const FORM_IDS=["base","vento","areia","agua","lama","raizes","trovao","veneno","eco","sombra","sal"];
const FLY_IDS=FORM_IDS.slice(1);
const FORM_PNG=new URL("./assets/mac-natural-forms.png",import.meta.url).href;
const FLY_PNG=new URL("./assets/mac-natural-flies.png",import.meta.url).href;
const BASE_POSES_PNG=new URL("./assets/mac-natural-base.png",import.meta.url).href;
let textures=null;
const load=src=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error("Falha ao carregar sprite PNG"));img.src=src;});
export async function loadSpriteArt(){if(textures)return textures;const [forms,flies,base]=await Promise.all([load(FORM_PNG),load(FLY_PNG),load(BASE_POSES_PNG)]);if(forms.naturalWidth!==144||forms.naturalHeight!==108||flies.naturalWidth!==100||flies.naturalHeight!==40||base.naturalWidth!==144||base.naturalHeight!==144)throw Error("Dimensões inesperadas dos sprites");return textures={forms,flies,base};}
export const spritesReady=()=>!!textures;
const baseSequences={idle:[0,0,0,0],run:[1,2,1,2],jump:[4,5,5],fall:[6,6],punch:[0,10,10,0],punch2:[0,11,11,0],kick:[0,12,12,0],air:[5,12,6],q:[0,10,0],e:[0,12,0],r:[0,11,12,0],roll:[3,14,14,15,0],hurt:[0,13,13,0],tongue:[8,8,8,0],swing:[5,6,5],swallow:[8,0],transform:[4,0],land:[6,7,15,0]};
export function renderHeroFrame(ctx,id,state,k,frames=12){
if(!textures)return false;
const idx=FORM_IDS.indexOf(id);if(idx<0)return false;const phase=k/frames*Math.PI*2,progress=k/(frames-1),pulse=Math.sin(Math.PI*progress),wave=Math.sin(phase);
ctx.save();ctx.imageSmoothingEnabled=false;
if(id==="base"){
const seq=baseSequences[state]||baseSequences.idle,pose=seq[Math.min(seq.length-1,Math.floor(k/frames*seq.length))];
const bob=state==="idle"?Math.round(wave):0;
ctx.drawImage(textures.base,(pose%4)*36,Math.floor(pose/4)*36,36,36,0,bob,96,96);
}else{
const x=(idx%4)*36,y=Math.floor(idx/4)*36,run=state==="run",air=["jump","fall","air","swing"].includes(state),attack=["punch","punch2","kick","air","q","e","r"].includes(state),roll=state==="roll",heavy=["lama","areia","sal"].includes(id),slim=["vento","trovao","sombra"].includes(id);
let top=run?Math.round(-Math.abs(wave)*3):state==="land"?Math.round(pulse*5):state==="idle"?Math.round(wave):attack?Math.round(-pulse*2):0;
let lean=run?Math.round(wave*2+3):attack?Math.round(pulse*(heavy?4:7)):state==="hurt"?-Math.round(pulse*5):0;
const stretch=state==="transform"?Math.round(pulse*6):air?2:0;
const w=heavy?96:slim?91:94,ox=(96-w)/2;
if(roll){ctx.translate(48,70);ctx.rotate(progress*Math.PI*2);ctx.scale(.73,.73);ctx.drawImage(textures.forms,x,y,36,36,-w/2,-w/2,w,w);ctx.restore();return true;}
const baseY=0,split=22,upperH=Math.round(split*96/36),lowerH=96-upperH;
const stride=run?Math.round(wave*5):air?Math.round(pulse*3):state==="kick"||state==="air"?Math.round(pulse*7):0;
// Torso and lower body are animated independently. The native sprite is never recolored.
ctx.drawImage(textures.forms,x,y+split,36,36-split,ox+stride,baseY+upperH+Math.max(0,top),w,lowerH-Math.max(0,top));
ctx.drawImage(textures.forms,x,y,36,split,ox+lean-stretch/2,baseY+top-stretch,w+stretch,upperH-top+stretch+2);
if(attack&&pulse>.3){const colors={vento:"#c8f5db",areia:"#e6ba77",agua:"#73d7ed",lama:"#bd8d54",raizes:"#a8d66b",trovao:"#ffe87d",veneno:"#b2ea53",eco:"#f1b3d4",sombra:"#bc83e9",sal:"#e1edff"};ctx.globalAlpha=pulse*.7;ctx.fillStyle=colors[id];for(let i=0;i<5;i++){const dx=67+Math.round(pulse*10)+i*3,dy=44+Math.round(Math.sin(i*.7+progress*4)*10);ctx.fillRect(dx,dy,2+(i%2),1+(i%2));}ctx.globalAlpha=1;}
}
ctx.restore();return true;
}
export function renderFlySprite(ctx,fly,time){if(!textures)return false;const id=FLY_IDS.indexOf(fly.id);if(id<0)return false;const x=Math.round(fly.x),y=Math.round(fly.y),flap=Math.round(Math.sin(time*34)*3),sx=id%5*20,sy=Math.floor(id/5)*20;
ctx.save();ctx.imageSmoothingEnabled=false;ctx.drawImage(textures.flies,sx,sy,20,10,x-16,y-16-flap,32,16+flap);ctx.drawImage(textures.flies,sx,sy+10,20,10,x-16,y,32,16);ctx.restore();return true;}
export function makePortrait(id){const c=document.createElement("canvas");c.width=c.height=40;const cx=c.getContext("2d");cx.imageSmoothingEnabled=false;const i=FORM_IDS.indexOf(id);if(textures&&i===0)cx.drawImage(textures.base,0,0,36,36,0,0,40,40);else if(textures&&i>=0)cx.drawImage(textures.forms,i%4*36,Math.floor(i/4)*36,36,36,0,0,40,40);c.style.cssText="width:56px;height:56px;image-rendering:pixelated;flex:none";return c;}
