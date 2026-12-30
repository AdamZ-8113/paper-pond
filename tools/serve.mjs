import http from 'node:http';
import {createReadStream} from 'node:fs';
import {stat} from 'node:fs/promises';
import {resolve,extname,sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root=fileURLToPath(new URL('../site',import.meta.url));
const types={
  '.html':'text/html; charset=utf-8', '.css':'text/css; charset=utf-8',
  '.js':'text/javascript; charset=utf-8', '.json':'application/json',
  '.svg':'image/svg+xml', '.mp3':'audio/mpeg', '.wav':'audio/wav'
};

// Serve just the distributable directory. A prefix lets browser tests
// reproduce a GitHub project site at /repository-name/ on localhost.
export async function serve(port=0,prefix='/') {
  const server=http.createServer(async (req,res)=>{
    const error=code=>res.writeHead(code).end();
    if (!['GET','HEAD'].includes(req.method)) return error(405);
    try {
      const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
      if (!pathname.startsWith(prefix)) return error(404);
      const name=pathname.slice(prefix.length) || 'index.html';
      if (!/^[\w./-]+$/.test(name)) return error(404);
      const file=resolve(root,name);
      if (!file.startsWith(root+sep) || !Object.hasOwn(types,extname(file))) return error(404);
      const info=await stat(file);
      if (!info.isFile()) return error(404);
      res.writeHead(200,{'Content-Type':types[extname(file)],'Content-Length':info.size,
        'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'});
      if (req.method==='HEAD') return res.end();
      createReadStream(file).on('error',()=>res.destroy()).pipe(res);
    } catch { error(404); }
  });
  await new Promise((accept,reject)=>server.once('error',reject).listen(port,'127.0.0.1',accept));
  return {url:'http://127.0.0.1:'+server.address().port+prefix,close:()=>server.close()};
}

if (process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const {url}=await serve(Number(process.env.PORT || 4173));
  console.log('Open '+url+' in a browser. Press Ctrl+C here to stop.');
}
