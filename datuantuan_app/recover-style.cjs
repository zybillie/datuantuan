const fs=require('fs'),json=require('json5')
let count=0
for(const f of ['app/app-wxss.js','_mainAsy_/mainAsy/page-frame.js','_pages_/pages/page-frame.js']){
 const src=fs.readFileSync('../_reverse/unpacked/'+f,'utf8')
 for(const match of src.matchAll(/setCssToHead\((\[(?:"(?:\\.|[^"\\])*"|\[[^\]]*\]|,|\s)*\]),(?:undefined|"(?:\\.|[^"\\])*"),\{path:"\.\/([\w./-]+\.wxss)"\}/g)){
  const file='native-local/'+match[2]
  if(file.includes('..')||!fs.existsSync(file))continue
  const css=json.parse(match[1].split('setCssToHead(').pop()).map(v=>typeof v==='string'?v:v[0]===0?v[1]+'rpx':'').join('').replace(/\bbody(?=\s*[{,])/g,'page').replace(/\bwx-(view|text|image|button)\b/g,'$1')
  fs.writeFileSync(file,css)
  count++
 }
}
console.log(count)
