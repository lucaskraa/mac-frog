import {chromium} from "playwright";
import assert from "node:assert/strict";
import {mkdir,writeFile} from "node:fs/promises";
const browser=await chromium.launch({headless:true});
const page=await browser.newPage({viewport:{width:1120,height:780}});
const errors=[];page.on("pageerror",e=>errors.push(e.message));
try{
await page.goto("http://127.0.0.1:8765/",{waitUntil:"networkidle"});
await page.getByRole("button",{name:"Novo jogo"}).click();
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A01"));
await page.screenshot({path:"rebuild-start.png"});
await page.keyboard.press("t");
await page.getByRole("button",{name:"Reiniciar sala atual",exact:true}).click();
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A01"));

await page.keyboard.down("d");
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A02"),{},{timeout:12000});
await page.keyboard.up("d");
await page.keyboard.press("m");
await page.getByRole("heading",{name:"Cartografia do mangue"}).waitFor();
assert.equal(await page.locator(".mapbox svg rect").count(),42);
await page.screenshot({path:"rebuild-map.png"});
await page.getByRole("button",{name:"Voltar ao jogo"}).click();
await page.keyboard.press("Tab");
await page.getByRole("heading",{name:"Formas",exact:true}).waitFor();
assert.equal(await page.locator("#forms button").count(),11);
assert.equal(await page.locator("#forms button:disabled").count(),10);
await page.getByRole("button",{name:"Voltar ao jogo"}).click();
await page.keyboard.down("d");
await page.waitForFunction(()=>document.querySelector("#room")?.textContent.includes("A03"),{},{timeout:12000});
await page.waitForTimeout(850);
await page.keyboard.up("d");
await page.screenshot({path:"rebuild-fly.png"});
await page.keyboard.press("k");
await page.waitForFunction(()=>document.querySelector("#form")?.textContent==="MAC dos Ventos",{},{timeout:5000});
await page.screenshot({path:"rebuild-transformation.png"});
// Exporta as texturas reais do mesmo código que o jogo renderiza, sem imagens externas.
await mkdir("rebuild-art-export",{recursive:true});
const manifest=await page.evaluate(async()=>{
 const {WORLD}=await import("/rebuild/world.mjs");
 const {makeArt,getAtlas}=await import("/rebuild/art.mjs");
 const {loadSpriteArt,spritesReady}=await import("/rebuild/sprite-render.mjs");await loadSpriteArt();if(!spritesReady())throw Error("Sprites originais não carregados");
 const art=makeArt();
 return {forms:art.forms,states:art.states,frames:art.frames,cell:{width:96,height:96},rooms:WORLD.rooms.map(r=>r.id)};
});
await writeFile("rebuild-art-export/manifest.json",JSON.stringify(manifest,null,2));
for(const id of manifest.forms){
 const png=await page.evaluate(async id=>{const {makeArt,getAtlas}=await import("/rebuild/art.mjs");return getAtlas(makeArt(),id).toDataURL("image/png").split(",")[1];},id);
 await writeFile("rebuild-art-export/mac-"+id+".png",Buffer.from(png,"base64"));
}
for(const id of manifest.rooms){
 const png=await page.evaluate(async id=>{const {WORLD}=await import("/rebuild/world.mjs");const {drawScenery}=await import("/rebuild/art.mjs");const c=document.createElement("canvas");c.width=640;c.height=360;drawScenery(c.getContext("2d"),WORLD.rooms.find(r=>r.id===id),0);return c.toDataURL("image/png").split(",")[1];},id);
 await writeFile("rebuild-art-export/room-"+id+".png",Buffer.from(png,"base64"));
}
assert.deepEqual(errors,[]);
console.log("OK: inicialização, movimento, HUD, mapa, menu de formas");
}finally{await browser.close();}
