const socket=new (require('ws'))('ws://127.0.0.1:9421')
let seq=0,waiting=new Map()
socket.on('message',raw=>{const {id,error,result}=JSON.parse(raw);if(waiting.has(id)){waiting.get(id)(error||result);waiting.delete(id)}})
function send(method,params={}){return new Promise(resolve=>{let id='test'+(++seq);waiting.set(id,resolve);socket.send(JSON.stringify({id,method,params}))})}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
socket.on('open',async()=>{
 for(const idx of [2,4]){
 await send('App.callWxMethod',{method:idx===2?'reLaunch':'switchTab',args:[{url:'/'+require('./native-local/app.json').tabBar.list[idx].pagePath}]})
 await wait(2300)
 const {pageId,path}=await send('App.getCurrentPage')
 const {data}=await send('Page.getData',{pageId})
 const expected=idx===2?4:data?.userStatisticData?.centerMenuMod===1?22:8; const actual=idx===2?data?.openTypeList?.length:data?.menuList?.length;console.log(path,actual);if(actual!==expected||path!==require('./native-local/app.json').tabBar.list[idx].pagePath)process.exitCode=1
 const shot=await send('App.captureScreenshot')
 if(shot.data)require('fs').writeFileSync('preview-'+idx+'.png',Buffer.from(shot.data,'base64'))
 }
 socket.close()
})
setTimeout(()=>process.exit(1),20000).unref()
