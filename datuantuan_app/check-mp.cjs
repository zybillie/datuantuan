const socket=new (require('ws'))('ws://127.0.0.1:9421')
const send=(method,params={})=>socket.send(JSON.stringify({id:method,method,params}))
socket.on('open',()=>send('App.getCurrentPage'))
socket.on('message',data=>{
 let {id,result,error}=JSON.parse(data)
 if(error)console.log(error)
 if(id==='App.getCurrentPage'&&result){console.log(result.path);send('Page.getData',{pageId:result.pageId});send('App.captureScreenshot')}
 if(id==='Page.getData'&&result) {let d=result.data||result; console.log(d.loadError,d.loginFail,d.listData?.length,d.tab,d.isLoading,d.hasMore)}
 if(id==='App.captureScreenshot'&&result) require('fs').writeFileSync('sim-check.png',Buffer.from(result.data,'base64'))
})
setTimeout(()=>process.exit(),2300)
