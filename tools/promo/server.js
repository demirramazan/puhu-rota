// /app/* → puhu-rota/www, /* → bu klasör; POST /save?name=x → out/x
const http=require("http"),fs=require("fs"),path=require("path");
const APP=path.resolve(__dirname,"..","..","www"), ME=__dirname;
const T={".html":"text/html; charset=utf-8",".js":"text/javascript",".css":"text/css",".svg":"image/svg+xml",".png":"image/png",".jpg":"image/jpeg",".json":"application/json",".wav":"audio/wav"};
fs.mkdirSync(path.join(ME,"out"),{recursive:true});
http.createServer((q,s)=>{
  const u=new URL(q.url,"http://x");
  if(q.method==="POST"&&u.pathname==="/save"){const n=path.basename(u.searchParams.get("name"));const w=fs.createWriteStream(path.join(ME,"out",n));q.pipe(w);w.on("finish",()=>{s.end("ok");console.log("saved",n)});return;}
  let p=decodeURIComponent(u.pathname); if(p.endsWith("/"))p+="index.html";
  let f=p.startsWith("/app/")?path.join(APP,p.slice(5)):path.join(ME,p);
  fs.readFile(f,(e,d)=>{if(e){s.writeHead(404);return s.end();}s.writeHead(200,{"Content-Type":T[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});s.end(d);});
}).listen(5301,"127.0.0.1",()=>console.log("ok 5301"));
