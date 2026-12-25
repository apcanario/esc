import { serve, browser } from '/home/user/esc/test/front/app.mjs';
import { strokes } from '/home/user/esc/test/front/strokes.mjs';
import { PLANTS } from '/home/user/esc/test/front/plants.mjs';
const b=await browser(); const q=process.argv.slice(2).map(Number); const ps=PLANTS.filter(p=>p.tap);
for(const i of q){const p=ps[i],s=await serve('/home/user/esc',p.files);const only=i===0?['stroke: from','stroke: over']:undefined; const r=await strokes(b,s.url,only);console.log(p.name,'| wants',p.tap.join(','),'|',r.map(x=>x.name.slice(8)+'='+x.lost).join('; '));s.close();}
await b.close();
