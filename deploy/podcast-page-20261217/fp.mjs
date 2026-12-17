import fs from 'node:fs';
const h=s=>{let x=5381;for(const c of s){x=((x<<5)+x+c.charCodeAt(0))|0}return (x>>>0).toString(16)};
for(const f of process.argv.slice(2)){const s=fs.readFileSync(f,'utf8');console.log(f,s.length,h(s))}
