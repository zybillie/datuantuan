const fs=require('fs')
const root='native-local/packageMain/pages/'
function update(path, edits){
 let source=fs.readFileSync(root+path,'utf8')
 if(source.includes('preview-menu'))return
 for(const [key,value] of edits){
  if(source.split(key).length!==2)throw Error(key)
  source=source.replace(key,()=>value)
 }
 fs.writeFileSync(root+path,source)
}
update('createGroup/createGroup.js',[
 ['openTypeList:i,','openTypeList:localTypes()||i,'],
 ['n=s||i;','n=localTypes()||s||i;'],
 ['showAuthTips:!0','showAuthTips:!localTypes()'],
 ['var e=require','function localTypes(){return require("../../../preview-menu").types(t)}\nvar e=require']
])
update('personCenter/personCenter.js',[
 ['onShow(){','onShow(){previewMenu.applyMenu(this,i);'],
 ['g3:(0,i._)(function(){','g3:(0,i._)(function(){if(previewMenu.applyMenu(this,i))return;'],
 ['M9:(0,i._)(function(){','M9:(0,i._)(function(){if(previewMenu.applyMenu(this,i,true))return;'],
 ['var h=(0,i.b$)','var previewMenu=require("../../../preview-menu");var h=(0,i.b$)']
])
