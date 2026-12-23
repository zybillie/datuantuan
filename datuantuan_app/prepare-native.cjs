const fs=require('fs')
const dir='native-local'
fs.cpSync('miniprogram_source',dir,{recursive:true,filter:f=>!f.endsWith('.webview.js')&&!f.endsWith('.appservice.js')})
const config=require('./dist/build/mp-weixin/project.config.json')
config.projectname='datuantuan-local'
config.setting.es6=false
config.setting.enhance=false
fs.writeFileSync(dir+'/project.config.json',JSON.stringify(config,null,2))
fs.writeFileSync(dir+'/app.js',`if(wx.getSystemInfoSync().platform==='devtools'){
 Object.defineProperty(wx,'request',{configurable:true,writable:true,value(opts){
 const res={statusCode:200,header:{},data:{success:true,result:{list:[],hasMore:false}}}
 setTimeout(()=>{if(opts.success)opts.success(res);if(opts.complete)opts.complete(res)},50)
 return {abort(){},onHeadersReceived(){},offHeadersReceived(){}}
 }})
}
`+fs.readFileSync(dir+'/app.js'))
