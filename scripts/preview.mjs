import './build.mjs';
import {createServer} from 'node:http';
const {default:worker}=await import('../dist/server/index.js');
const portArg=process.argv.indexOf('--port');
const port=Number(portArg>=0?process.argv[portArg+1]:process.env.PORT||4173);
createServer(async (req,res)=>{
  try {
    const response=await worker.fetch(new Request(new URL(req.url,'http://localhost')));
    res.writeHead(response.status,Object.fromEntries(response.headers));
    res.end(Buffer.from(await response.arrayBuffer()));
  } catch {res.writeHead(500);res.end();}
}).listen(port,'0.0.0.0');
