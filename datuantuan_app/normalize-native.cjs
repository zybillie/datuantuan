const fs=require('fs')
const root='native-local/'
const app=require('./native-local/app.json')
app.componentFramework='exparser'
delete app.debugOptions
delete app.plugins
for(const f of fs.readdirSync(root,{recursive:true})){
 const p=root+f
 if(f.endsWith('.json')&&!fs.readFileSync(p,'utf8').trim())fs.writeFileSync(p,'{}')
}
fs.writeFileSync(root+'app.json',JSON.stringify(app,null,2))
const path=require('path')
for (const f of fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.js'))){
 const p=root+f
 const old=fs.readFileSync(p,'utf8')
 const js=old.replace(/require\("([^".][^"]*)"\)/g,(m,k)=>{
  if(fs.existsSync(path.join(path.dirname(p),k+'.js')))return 'require("./'+k+'")'
  const npm=root+'miniprogram_npm/'+k+'/index.js'
  if(fs.existsSync(npm))return 'require("./'+path.relative(path.dirname(p),npm).replaceAll('\\','/')+'")'
  return m
 })
 if(js!==old)fs.writeFileSync(p,js)
}
app.subPackages.forEach(p=>delete p.plugins)
fs.writeFileSync(root+'app.json',JSON.stringify(app,null,2))
