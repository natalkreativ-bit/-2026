const {spawn}=require('child_process'),fs=require('fs'),path=require('path'),{pathToFileURL}=require('url');
const exe='C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';
const proc=spawn(exe,['--headless','--disable-gpu','--remote-debugging-port=9337','--user-data-dir='+path.join(require('os').tmpdir(),'nko-test-edge'),'about:blank'],{stdio:'ignore'});
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{try{
 let pages;for(let i=0;i<40;i++){try{pages=await (await fetch('http://127.0.0.1:9337/json')).json();break}catch{await sleep(250)}}
 const ws=new WebSocket(pages.find(p=>p.type==='page').webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);
 let id=0;const pending=new Map();ws.onmessage=e=>{const m=JSON.parse(e.data);if(m.id){pending.get(m.id)?.(m);pending.delete(m.id)}};
 const send=(method,params={})=>new Promise(r=>{let n=++id;pending.set(n,r);ws.send(JSON.stringify({id:n,method,params}))});
 await send('Page.enable');await send('Emulation.setDeviceMetricsOverride',{width:1280,height:900,deviceScaleFactor:1,mobile:false});
 await send('Page.navigate',{url:pathToFileURL(path.join(__dirname,'index.html')).href});await sleep(1200);
 let shot=await send('Page.captureScreenshot');fs.writeFileSync(path.join(__dirname,'desktop.png'),Buffer.from(shot.result.data,'base64'));
 const evaljs=async expression=>(await send('Runtime.evaluate',{expression,returnByValue:true})).result.result.value;
 console.log('initial',await evaljs("document.getElementById('amount').textContent"));
 console.log('changed',await evaljs("document.getElementById('mode').value='2';document.getElementById('ops').value='3';document.querySelector('#calc input').checked=true;update();document.getElementById('amount').textContent+' / '+document.getElementById('notes').textContent"));
 console.log('filter',await evaljs("document.getElementById('category').value='staff';renderPrices();document.querySelectorAll('.price-row').length"));
 console.log('reset',await evaljs("document.getElementById('reset').click();document.getElementById('amount').textContent"));
 await send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:false});await sleep(500);
 shot=await send('Page.captureScreenshot');fs.writeFileSync(path.join(__dirname,'mobile.png'),Buffer.from(shot.result.data,'base64'));
 console.log('mobile widths',await evaljs('[document.documentElement.scrollWidth,innerWidth]'));ws.close();
}finally{proc.kill()}})().catch(e=>{console.error(e);proc.kill();process.exitCode=1});
