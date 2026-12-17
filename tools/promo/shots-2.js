const cdp=require("./cdp"),W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const c=await cdp({tag:"shots3"});
  try{
  await c.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:3,mobile:true});
  await c.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-color-scheme",value:"light"}]});
  await c.goto("http://127.0.0.1:5301/app/index.html");
  await c.eval(`(()=>{const A=App,db=A.db();db.device.theme="light";db.device.sound=false;db.device.plus={owned:true,test:true};const p=A.createProfile({name:"Elif",targetNet:75});A.save();A.applyDevice();A.go({name:"home"});return 1})()`);
  await W(800);
  // Özgün deneme: ilk matematik sorusu
  const info=await c.eval(`(()=>{const m=ROTA.mocks[0];const q=m.ids.map(ROTA.questionById).find(q=>/mat-8-ustlu|mat-8-karekok/.test(q.topicId)&&q.stem.length<160);return {id:q.id,stem:q.stem}})()`);
  console.log(info);
  await c.eval(`App.act.mockStart({id:ROTA.mocks[0].id});1`); await W(600);
  await c.eval(`document.querySelector("[data-act=modalOk]").click();1`); await W(1000);
  // birkaç soru ilerleyip bir şık seç
  await c.eval(`(()=>{[...document.querySelectorAll("[data-act=exPick]")].find(b=>/Yaşlı adam/.test(b.textContent)).click();return 1})()`); await W(700);
  await c.shot("shots/exam.png");
  // video çözüm
  await c.eval(`App.go({name:"home"});1`); await W(400);
  await c.eval(`App.lesson.solve([${JSON.stringify(info.id)}],"Puhu Deneme 1");1`);
  for(let k=1;k<=0;k++){await W(3500);await c.shot("shots/solve"+k+".png");}
  }catch(e){console.error(e)}finally{c.close();}
})();
