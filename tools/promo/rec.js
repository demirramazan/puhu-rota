const cdp=require("./cdp"),W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const c=await cdp({tag:"rec"});
  try{
  await c.send("Emulation.setDeviceMetricsOverride",{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
  await c.goto("http://127.0.0.1:5301/promo.html?"+(process.argv[2]||"rec"));
  let d=""; for(let i=0;i<120&&!d;i++){await W(1000); d=await c.eval("window.DONE||''");}
  console.log("sonuç",d);
  }catch(e){console.error(e)}finally{c.close();}
})();
