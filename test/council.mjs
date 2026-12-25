// Runs review.mjs against stand-in GitHub and Gemini servers. Nothing leaves the machine.
let failed = 0;
import http from 'node:http';import {spawnSync,spawn} from 'node:child_process';
let S={};const srv=http.createServer(async(q,r)=>{let b='';for await(const c of q)b+=c;const j=(o,s=200)=>{r.writeHead(s,{'content-type':'application/json'});r.end(typeof o==='string'?o:JSON.stringify(o))};const u=q.url;
 if(u.includes('generateContent')){S.sent=JSON.parse(b);S.calls=(S.calls||0)+1;if(S.fail503&&S.calls<3)return j({},503);if(S.gerr)return j({error:{message:'API key not valid'}},400);return j({candidates:[{finishReason:S.fin||'STOP',content:{parts:[{thought:true,text:'think'},{text:S.ans??'1. גבוהה src/a.ts:3 @octocat\nVERDICT: FINDINGS'}]}}],usageMetadata:{promptTokenCount:40000,candidatesTokenCount:2000,thoughtsTokenCount:8000}})}
 if(q.method==='POST'){S.posted=JSON.parse(b).body;return j({},201)}
 if(u.includes('/comments'))return j(Array(S.prev||0).fill({user:{type:'Bot'},body:'<!-- council-review -->x'}));
 if(u.includes('council.json')){const c=u.includes('ref=base')?(S.base??(S.headCfg||S.noCfg?undefined:'{"language":"he"}')):S.headCfg;return c?j(c):j({},404)}
 if(u.includes('/files'))return j(S.files);if(u.includes('/contents/'))return j(S.body||'const a=1');return j({title:'t',head:{sha:'abcdef1234'},base:{sha:'base'}})}).listen(4999);
const f=(filename,n=20,patch='+const a = 1')=>({filename,additions:n,deletions:0,status:'modified',patch});
async function t(name,st,env,ok){S=st;const p=spawn('node',[new URL('../review.mjs', import.meta.url).pathname],{env:{PATH:process.env.PATH,GEMINI_API_KEY:'k',GITHUB_TOKEN:'t',GITHUB_REPOSITORY:'o/r',PR_NUMBER:'5',GITHUB_API_URL:'http://127.0.0.1:4999',GEMINI_API_URL:'http://127.0.0.1:4999',RETRY_MS:'10',...env}});let o='';p.stdout.on('data',d=>o+=d);p.stderr.on('data',d=>o+=d);const c=await new Promise(r=>p.on('close',r));const g=ok(c,o,S);if(!g)failed++;console.log(g?'PASS':'FAIL',name,g?'':c+' '+o.slice(0,300))}
const sent=s=>JSON.stringify(s.sent||'');
await t('normal',{files:[f('src/a.ts')]},{},(c,o,s)=>c===0&&s.posted.includes('יש ממצאים')&&s.posted.includes('$0.27')&&!s.posted.includes('@octocat')&&!s.posted.includes('VERDICT')&&!s.posted.includes('think'));
await t('clean',{files:[f('src/a.ts')],ans:'אין בעיות.\nVERDICT: CLEAN'},{},(c,o,s)=>c===0&&s.posted.includes('לא נמצאו'));
await t('bank and env files stay',{files:[f('Sample/x.csv'),f('.env'),f('docker-compose.yml'),f('src/a.ts')]},{},(c,o,s)=>c===0&&!/Sample|\.env|docker/.test(sent(s))&&s.posted.includes('Sample/x.csv'));
await t('added secret blocks',{files:[f('src/a.ts',20,"+const password = 'abcdefgh12345'")]},{},(c,o,s)=>c===1&&!s.sent&&!o.includes('abcdefgh12345'));
await t('old secret in file held back',{files:[f('src/a.ts'),f('src/b.ts')],body:"const token='abcdefghijkl123'"},{},(c,o,s)=>c===1&&!s.sent);
await t('removed secret held back',{files:[f('src/a.ts',20,"-const password = 'abcdefgh12345'\n+const x=1"),f('src/b.ts')]},{},(c,o,s)=>c===0&&!sent(s).includes('abcdefgh12345')&&s.posted.includes('סוד'));
await t('small skipped',{files:[f('src/a.ts',3)]},{},(c,o,s)=>c===0&&!s.sent);
await t('small sql reviewed',{files:[f('supabase/a.sql',1)]},{},(c,o,s)=>c===0&&!!s.sent);
await t('cut answer fails',{files:[f('src/a.ts')],fin:'MAX_TOKENS'},{},(c,o,s)=>c===1&&!s.posted);
await t('no verdict fails',{files:[f('src/a.ts')],ans:'hi'},{},(c,o,s)=>c===1&&!s.posted);
await t('bad key fails clearly',{files:[f('src/a.ts')],gerr:1},{},(c,o)=>c===1&&o.includes('API key not valid'));
await t('missing key',{files:[]},{GEMINI_API_KEY:''},(c,o)=>c===1&&o.includes('missing'));
await t('retry when busy',{files:[f('src/a.ts')],fail503:1},{},(c,o,s)=>c===0&&s.calls===3);
await t('limit',{files:[f('src/a.ts')],prev:4},{},(c,o,s)=>c===1&&!s.sent);
await t('limit, by hand',{files:[f('src/a.ts')],prev:4},{GITHUB_EVENT_NAME:'workflow_dispatch'},(c,o,s)=>c===0&&!!s.posted);
await t('self test pass',{},{SELF_TEST:'true',PR_NUMBER:''},(c,o)=>c===0&&o.includes('PASSED'));
await t('self test miss',{ans:'VERDICT: CLEAN'},{SELF_TEST:'true',PR_NUMBER:''},(c)=>c===1);
await t('project rules',{files:[f('Sample/x.ts'),f('notes.ts'),f('a.dat'),f('src/a.ts')],base:'{"about":"budget app","focus":"rtl","neverSend":["Sample/","notes.ts","*.dat"]}'},{},(c,o,s)=>c===0&&!/Sample|notes|a\.dat/.test(sent(s))&&sent(s).includes('budget app')&&sent(s).includes('rtl'));
await t('approved rules win',{files:[f('Sample/x.ts'),f('src/a.ts')],base:'{"neverSend":["Sample/"]}',headCfg:'{}'},{},(c,o,s)=>c===0&&!sent(s).includes('Sample'));
await t('first pull request uses its own rules',{files:[f('Sample/x.ts'),f('src/a.ts')],headCfg:'{"neverSend":["Sample/"]}'},{},(c,o,s)=>c===0&&!sent(s).includes('Sample'));
await t('broken rules stop',{files:[f('src/a.ts')],base:'{x'},{},(c,o,s)=>c===1&&!s.sent);
await t('english comment',{files:[f('src/a.ts'),f('x.csv')],base:'{"language":"en"}'},{},(c,o,s)=>c===0&&s.posted.includes('findings to check')&&s.posted.includes('Not reviewed')&&s.posted.includes('about $0.27')&&!/[\u0590-\u05FF]/.test(s.posted.replace(s.ans||/^1\. .*$/m,''))&&sent(s).includes('simple English'));
await t('hebrew prompt',{files:[f('src/a.ts')]},{},(c,o,s)=>c===0&&sent(s).includes('simple Hebrew')&&s.posted.includes('כ-$0.27'));
await t('no config means english',{files:[f('src/a.ts')],noCfg:1},{},(c,o,s)=>c===0&&s.posted.includes('findings to check'));
await t('unknown language stops',{files:[f('src/a.ts')],base:'{"language":"constructor"}'},{},(c,o,s)=>c===1&&!s.sent&&o.includes('language'));
await t('bad neverSend stops',{files:[f('src/a.ts')],base:'{"neverSend":"x/"}'},{},(c,o,s)=>c===1&&!s.sent);
await t('english secret only stops',{files:[f('src/a.ts')],body:"const token='abcdefghijkl123'",base:'{"language":"en"}'},{},(c,o,s)=>c===1&&!s.sent);
await t('binary is not sent',{files:[f('src/a.bin'),f('src/b.bin')],body:'ab\0cd'},{},(c,o,s)=>c===0&&!s.sent);
await t('key files are not sent',{files:[f('.npmrc'),f('id_rsa'),f('prod.tfvars'),f('src/a.ts')]},{},(c,o,s)=>c===0&&!/npmrc|id_rsa|tfvars/.test(sent(s)));
await t('aws key blocks',{files:[f('src/a.ts',20,'+const a = "AKIA'+'ABCDEFGHIJKLMNOP"')]},{},(c,o,s)=>c===1&&!s.sent);
await t('other model shows no price',{files:[f('src/a.ts')]},{GEMINI_MODEL:'other'},(c,o,s)=>c===0&&!s.posted.includes('$'));
srv.close();
process.exit(failed ? 1 : 0);
