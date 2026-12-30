// Optional desktop shortcut. Published copies only need a browser.
import {spawn} from 'node:child_process';
import {serve} from './serve.mjs';

const {url}=await serve(Number(process.env.PORT || 4180)).catch(error=>{
  if (error.code==='EADDRINUSE') return serve();
  throw error;
});
console.log('Paper Pond is open at '+url+'\nKeep this window open while playing. Press Ctrl+C to stop.');
const command={win32:'explorer.exe',darwin:'open',linux:'xdg-open'}[process.platform];
if (command) {
  const child=spawn(command,[url],{detached:true,windowsHide:true,stdio:'ignore'});
  child.on('error',()=>console.log('Please open the link above in a browser.'));
  child.unref();
}
