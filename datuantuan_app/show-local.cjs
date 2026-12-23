const socket=new (require('ws'))('ws://127.0.0.1:9421')
let seq=0,waiting=new Map()
socket.on('message',raw=>{const {id,error,result}=JSON.parse(raw);if(waiting.has(id)){waiting.get(id)(error||result);waiting.delete(id)}})
function send(method,params={}){return new Promise(resolve=>{let id='test'+(++seq);waiting.set(id,resolve);socket.send(JSON.stringify({id,method,params}))})}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
socket.on('open',async()=>{
const fs=require('fs')
const routes=JSON.parse(fs.readFileSync('native-local/preview-pages.js','utf8').split('const routes=')[1].split('const groups')[0].replace(/(\w+):/g,'"$1":').replaceAll("'",'"'))
for(const key of ['detail','goods','pickup','shop','groups','home']){
await send('App.callWxMethod',{method:'reLaunch',args:[{url:'/'+routes[key]}]})
await wait(850)
let {pageId,path}=await send('App.getCurrentPage')
let {data}=await send('Page.getData',{pageId})
console.log(path,data?.key,data?.rows?.length)
let shot=await send('App.captureScreenshot')
if(shot.data)fs.writeFileSync('preview-'+key+'.png',Buffer.from(shot.data,'base64'))
}
socket.close()})
setTimeout(()=>process.exit(1),20000).unref()
