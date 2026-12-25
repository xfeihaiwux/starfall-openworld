// Starfall Archipelago — deterministic world model + self-check.
// Browser game: open index.html. Headless check: node main.ts
export const WORLD = { w: 3600, h: 2600 } as const;
export const BIOMES = ["Ember Coast","Verdant Vale","Mistwood","Frostmere","Sunspire Desert"] as const;
export const PLACES = [
  { n:"Port Lumen", x:420, y:2050 }, { n:"Verdant Village", x:1050, y:1500 },
  { n:"Mistwood Shrine", x:1750, y:900 }, { n:"Frostmere Keep", x:2850, y:520 },
  { n:"Sunspire Oasis", x:2750, y:1950 }, { n:"Starfall Crater", x:1800, y:1350 },
] as const;
export const BEACONS = [...PLACES.map(p=>({x:p.x+90,y:p.y-70})),
  {x:790,y:350},{x:3340,y:1130},{x:1590,y:2210}] as const;
export function rng(seed:number){ let s=seed>>>0; return ()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; }; }
export function generate(seed=20261225){
  const r=rng(seed);
  const trees=Array.from({length:650},()=>({x:r()*WORLD.w,y:r()*WORLD.h}));
  const shards=Array.from({length:60},()=>({x:120+r()*(WORLD.w-240),y:120+r()*(WORLD.h-240)}));
  const foes=Array.from({length:42},()=>({x:200+r()*3200,y:200+r()*2200,hp:3}));
  return {trees,shards,foes};
}
export function biomeAt(x:number,y:number):string{
  if(y<650)return BIOMES[3]; if(x>2400&&y>1500)return BIOMES[4];
  if(x<900&&y>1600)return BIOMES[0]; if(x>1300&&x<2400&&y<1400)return BIOMES[2];
  return BIOMES[1];
}
export function selfCheck(){
  const a=generate(), b=generate();
  const deterministic=JSON.stringify(a)===JSON.stringify(b);
  const inWorld=[...a.trees,...a.shards,...a.foes,...BEACONS].every(p=>p.x>=0&&p.x<=WORLD.w&&p.y>=0&&p.y<=WORLD.h);
  const biomes=new Set(PLACES.map(p=>biomeAt(p.x,p.y)));
  // Economy: 60 shards + 42 foe drops >= 9 beacons * 2 shards, with slack.
  const economy=a.shards.length+a.foes.length>=BEACONS.length*2;
  const ok=deterministic&&inWorld&&BEACONS.length===9&&PLACES.length===6&&biomes.size>=4&&economy;
  return {ok,deterministic,inWorld,places:PLACES.length,beacons:BEACONS.length,
    shards:a.shards.length,foes:a.foes.length,trees:a.trees.length,biomes:[...biomes],economy};
}
const r=selfCheck(); console.log("Starfall Archipelago self-check",r);
if(!r.ok) throw new Error("self-check failed");
