const socket=new (require('ws'))('ws://127.0.0.1:9421')
const tabs=require('./native-local/app.json').tabBar.list
const wait=ms=>new Promise(r=>setTimeout(r,ms))
let i=0
socket.on('message',raw=>{const {id,error,result}=JSON.parse(raw);if(error) console.log(error.message);if(result?.path)console.log(result.path);if(result?.data&&typeof result.data==='string') require('fs').writeFileSync('sim-'+id+'.png',Buffer.from(result.data,'base64'))})
socket.on('open',async()=>{
 for(i of [1,2,3,4,0]){
 const send=(method,params={})=>socket.send(JSON.stringify({id:String(i),method,params}))
 send('App.callWxMethod',{method:'switchTab',args:[{url:'/'+tabs[i].pagePath}]})
 await wait(1350)
 send('App.getCurrentPage')
 send('App.captureScreenshot')
 await wait(400)
 }
 socket.close()
})
setTimeout(()=>process.exit(),12000).unref()
