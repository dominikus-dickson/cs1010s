/* Firebase tiruan buat tes: login, token, dan satu koleksi progres. Aturannya niru firestore.rules, bukan pengganti ngetes aturan aslinya.
   node cek-otomatis/firebase-palsu.mjs 8796  = app + Firebase tiruan di satu alamat, buat dites pakai browser */
export function palsu(){const users={dominic:'sandi-tes-a',kawan1:'sandi-tes-b',asing:'sandi-tes-c'},docs={},F_PAGE={n:100},dead=new Set(),log=[];let n=0;
 const LIST=['dominic','kawan1'],bad=(s,m,st)=>[s,{error:{code:s,message:m,status:st}}];
 const tok=(u,k)=>({[k?'id_token':'idToken']:`id.${u}.${++n}`,[k?'refresh_token':'refreshToken']:'re.'+u,[k?'expires_in':'expiresIn']:'3600'});
 function handle(method,url,auth,body){const U=new URL(url),p=U.pathname;log.push(method+' '+p);
  if(p.endsWith(':signInWithPassword')){const b=JSON.parse(body),u=b.email.replace('@example.com','');if(dead.has(u))return bad(400,'USER_DISABLED');return users[u]&&users[u]==b.password?[200,tok(u)]:bad(400,'INVALID_LOGIN_CREDENTIALS')}
  if(p.endsWith('/token')){const u=String(new URLSearchParams(body).get('refresh_token')).slice(3);return dead.has(u)||!users[u]?bad(400,'USER_DISABLED'):[200,tok(u,1)]}
  const who=/^Bearer id\.(\w+)\./.exec(auth||'')?.[1],name=decodeURIComponent(p.split('/').at(-1)),mine=who==name&&LIST.includes(who);
  if(method=='GET'&&p.endsWith('/documents/progres')){if(who!='dominic')return bad(403,'Missing or insufficient permissions.','PERMISSION_DENIED');
   const K=Object.keys(docs).sort(),a=+U.searchParams.get('pageToken')||0,z=a+Math.min(F_PAGE.n,+U.searchParams.get('pageSize')||20);return[200,K.length?{documents:K.slice(a,z).map(u=>({name:'projects/x/databases/(default)/documents/progres/'+u,...docs[u]})),...(z<K.length?{nextPageToken:String(z)}:{})}:{}]}
  if(!p.includes('/documents/progres/'))return bad(404,'?','NOT_FOUND');
  if(method=='GET'){if(!mine&&who!='dominic')return bad(403,'Missing or insufficient permissions.','PERMISSION_DENIED');return docs[name]?[200,docs[name]]:bad(404,'no doc','NOT_FOUND')}
  if(method!='PATCH'||!mine)return bad(403,'Missing or insufficient permissions.','PERMISSION_DENIED');
  const want=U.searchParams.get('currentDocument.updateTime'),none=U.searchParams.get('currentDocument.exists')=='false';
  if(none&&docs[name])return bad(409,'exists','ALREADY_EXISTS');if(want&&docs[name]?.updateTime!==want)return bad(400,'stale','FAILED_PRECONDITION');
  docs[name]={fields:JSON.parse(body).fields,updateTime:new Date(1e12+ ++n).toISOString()};return[200,docs[name]]}
 return{users,docs,page:F_PAGE,dead,log,handle,data:u=>docs[u]&&JSON.parse(docs[u].fields.data.stringValue)}}
if(process.argv[1]?.endsWith('firebase-palsu.mjs')){const {createServer}=await import('node:http'),{readFile}=await import('node:fs/promises');const port=+process.argv[2]||8796,F=palsu(),app=new URL('../app/',import.meta.url);
 const T={html:'text/html; charset=utf-8',js:'text/javascript; charset=utf-8',css:'text/css; charset=utf-8',json:'application/json',png:'image/png',wasm:'application/wasm'};
 createServer(async(q,r)=>{const p=decodeURIComponent(q.url.split('?')[0]),out=(s,b,t)=>{r.writeHead(s,{'Content-Type':t,'Cache-Control':'no-store'});r.end(b)};let body='';for await(const c of q)body+=c;
  if(p.startsWith('/fb/')){const [s,b]=F.handle(q.method,'http://x'+q.url.slice(3),q.headers.authorization,body);return out(s,JSON.stringify(b),T.json)}
  if(p=='/tes/isi')return out(200,JSON.stringify({docs:Object.fromEntries(Object.keys(F.docs).map(u=>[u,F.data(u)])),log:F.log.slice(-30)}),T.json);
  if(p.startsWith('/api/'))return out(200,'null',T.json);
  try{let b=await readFile(new URL('.'+(p=='/'?'/index.html':p),app));if(p=='/config.js')b=String(b).replace(/auth:'[^']+'/,`auth:'http://localhost:${port}/fb'`).replace(/token:'[^']+'/,`token:'http://localhost:${port}/fb'`).replace(/db:'[^']+'/,`db:'http://localhost:${port}/fb'`);
   out(200,b,T[p=='/'?'html':p.split('.').at(-1)]||'application/octet-stream')}catch{out(404,'','text/plain')}}).listen(port,'127.0.0.1',()=>console.log('siap '+port))}
