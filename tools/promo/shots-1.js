const cdp=require("./cdp"),W=ms=>new Promise(r=>setTimeout(r,ms));
(async()=>{
  const c=await cdp({tag:"shots"});
  try{
  await c.send("Emulation.setDeviceMetricsOverride",{width:390,height:844,deviceScaleFactor:3,mobile:true});
  await c.send("Emulation.setEmulatedMedia",{features:[{name:"prefers-color-scheme",value:"light"},{name:"prefers-reduced-motion",value:"no-preference"}]});
  await c.goto("http://127.0.0.1:5301/app/index.html");
  await c.eval(`(()=>{const A=App; const db=A.db(); db.device.theme="light"; db.device.sound=false;
    const p=A.createProfile({name:"Elif",targetNet:75,dailyQuestions:20,avatar:{color:"gece",acc:"yok"}});
    const pr=p.progress, t=A.today(); pr.streakDays=12; pr.bestStreak=12; pr.xp=1340; pr.lastActiveDate=t; pr.answered=846; pr.correct=652;
    for(let i=0;i<28;i++){const d=A.addDays(t,-i); pr.history[d]={q:15+((i*7)%19),c:11+((i*5)%13),xp:40};}
    const ids=ROTA.topics.map(x=>x.id); ids.forEach((id,i)=>{pr.topicProgress[id]={correct:5+(i*7)%20,wrong:1+(i*3)%7,lastStudiedAt:new Date().toISOString()}; if(i%2==0)pr.readTopics[id]=t;});
    pr.exams=[52.33,58.67,61.0,66.33,71.67].map((n,i)=>({title:"LGS Denemesi",date:A.addDays(t,-(5-i)*6),net:n,kind:"full",full:true,perSubject:{}}));
    pr.badges=["ilk-adim"]; A.save(); A.applyDevice&&A.applyDevice(); A.go({name:"home"}); return 1;})()`);
  await W(1200); await c.shot("shots/home.png");
  const views=[["rota",{name:"rota"}],["subjects",{name:"subjects"}],["exams",{name:"exams"}],["plus",{name:"plus"}],["acts",{name:"acts"}]];
  for(const [n,v] of views){await c.eval(`App.go(${JSON.stringify(v)});1`);await W(900);await c.eval("scrollTo(0,0);1");await W(200);await c.shot("shots/"+n+".png");}
  // Puhu'ya Sor
  await c.eval(`App.go({name:"ask"});1`); await W(800);
  await c.eval(`App.act.askSugg({q:"Üslü ifadelerde çarpma nasıl yapılır?"});1`); await W(2500);
  await c.shot("shots/ask.png");
  // Puhu Anlatıyor (tahta)
  const tid=await c.eval(`(ROTA.topics.find(t=>t.id==="mat-8-ustlu-ifadeler")||ROTA.topics[0]).id`);
  await c.eval(`App.lesson.start(${JSON.stringify(tid)});1`);
  for(let k=1;k<=5;k++){await W(4000);await c.shot("shots/lesson"+k+".png");}
  await c.eval(`App.act.lvPlay&&0;App.go({name:"home"});1`); await W(500);
  // Deneme sorusu
  await c.eval(`App.act.examStart({k:"mini"});1`); await W(800);
  await c.eval(`(()=>{const b=document.querySelector(".confirm .btn:not(.ghost), [data-act=cfOk], .modal .btn");if(b)b.click();return 1})()`); await W(1200);
  await c.shot("shots/exam.png");
  console.log(await c.eval(`App.cur().name`));
  }catch(e){console.error(e)}finally{c.close();}
})();
