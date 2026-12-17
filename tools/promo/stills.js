const cdp=require("./cdp"),W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const c=await cdp({tag:"st"});
  try{
  await c.send("Emulation.setDeviceMetricsOverride",{width:1920,height:1080,deviceScaleFactor:1,mobile:false});
  for(const t of (process.argv[2]||"3.6,5.8,10.5,15.5,20.5,25.5,31.5").split(",")){
    await c.goto("http://127.0.0.1:5301/promo.html?still="+t);
    for(let i=0;i<40&&!(await c.eval("window.DONE||''"));i++) await W(150);
    const r=await c.send("Page.captureScreenshot",{format:"jpeg",quality:80});
    require("fs").writeFileSync("stills/s"+t+".jpg",Buffer.from(r.data,"base64"));
  }
  }catch(e){console.error(e)}finally{c.close();}
})();
