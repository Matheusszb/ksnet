import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { spawn } from 'node:child_process';
import { watch } from 'node:fs';

const root = process.cwd();
const port = Number(process.env.PORT || 4173);
const build = () => new Promise((resolve,reject)=>{
  const child = spawn(process.execPath,['scripts/build.mjs'],{cwd:root,stdio:'inherit'});
  child.on('exit',code=>code===0?resolve():reject(new Error(`Build falhou: ${code}`)));
});
await build();
let timer;
for (const folder of ['src','public']) watch(join(root,folder),{recursive:true},()=>{clearTimeout(timer);timer=setTimeout(()=>build().catch(console.error),250)});
const types = {'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.webp':'image/webp','.png':'image/png','.apk':'application/vnd.android.package-archive','.xml':'application/xml; charset=utf-8','.txt':'text/plain; charset=utf-8'};
http.createServer(async(req,res)=>{
  try {
    const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
    if (pathname.includes('..')) throw new Error('invalid');
    let target=join(root,'dist',pathname);
    if ((await stat(target).catch(()=>null))?.isDirectory()) target=join(target,'index.html');
    let data=await readFile(target).catch(()=>null);
    if (!data) { res.statusCode=404; target=join(root,'dist','404.html'); data=await readFile(target); }
    res.setHeader('Content-Type',types[extname(target)]||'application/octet-stream');
    res.setHeader('X-Content-Type-Options','nosniff');
    if(extname(target)==='.apk') res.setHeader('Content-Disposition','attachment; filename=ks-net-ilimitada.apk');
    res.end(data);
  } catch { res.statusCode=400; res.end('Requisição inválida'); }
}).listen(port,()=>console.log(`Site local: http://localhost:${port}`));
