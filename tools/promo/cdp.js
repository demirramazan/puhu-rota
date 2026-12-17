// Headless Chrome'u CDP ile sür
const {spawn}=require("child_process"),path=require("path"),fs=require("fs");
const CHROME="C:/Program Files/Google/Chrome/Application/chrome.exe";
module.exports=async function(opts={}){
  const ud=path.join(__dirname,"chrome-prof-"+(opts.tag||"a")); fs.rmSync(ud,{recursive:true,force:true});
  const port=9300+Math.floor(Math.random()*500);
  const ch=spawn(CHROME,["--headless=new","--remote-debugging-port="+port,"--user-data-dir="+ud,"--no-first-run","--autoplay-policy=no-user-gesture-required","--disable-background-timer-throttling","--disable-renderer-backgrounding","--disable-backgrounding-occluded-windows","--hide-scrollbars","--force-color-profile=srgb","--window-size=1920,1080","about:blank"],{stdio:"ignore"});
  let ws; for(let i=0;i<50;i++){try{const l=await (await fetch("http://127.0.0.1:"+port+"/json")).json();const pg=l.find(x=>x.type==="page");if(pg){ws=pg.webSocketDebuggerUrl;break;}}catch(e){} await new Promise(r=>setTimeout(r,200));}
  const sock=new WebSocket(ws); await new Promise(r=>sock.onopen=r);
  let id=0; const pend={}, ev=[];
  sock.onmessage=m=>{const d=JSON.parse(m.data); if(d.id&&pend[d.id]){d.error?pend[d.id].j(new Error(JSON.stringify(d.error))):pend[d.id].r(d.result);delete pend[d.id];} else if(d.method==="Runtime.consoleAPICalled"){console.log("[page]",d.params.args.map(a=>a.value).join(" "));} else if(d.method==="Runtime.exceptionThrown"){console.log("[page err]",d.params.exceptionDetails.exception&&d.params.exceptionDetails.exception.description);}};
  const send=(method,params={})=>new Promise((r,j)=>{const i=++id;pend[i]={r,j};sock.send(JSON.stringify({id:i,method,params}));});
  await send("Runtime.enable"); await send("Page.enable");
  const ev2=async(expr)=>{const r=await send("Runtime.evaluate",{expression:expr,awaitPromise:true,returnByValue:true});if(r.exceptionDetails)throw new Error(r.exceptionDetails.exception?r.exceptionDetails.exception.description:r.exceptionDetails.text);return r.result.value;};
  return {send,eval:ev2,close:()=>{try{ch.kill()}catch(e){}},
    goto:async(url)=>{await send("Page.navigate",{url});await new Promise(r=>setTimeout(r,1500));},
    shot:async(file,clip)=>{const r=await send("Page.captureScreenshot",{format:"png",captureBeyondViewport:false});fs.writeFileSync(file,Buffer.from(r.data,"base64"));}};
};
