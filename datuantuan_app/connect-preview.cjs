const fs=require('fs')
function edit(path,fn){let s=fs.readFileSync(path,'utf8');if(!s.includes('preview-pages'))fs.writeFileSync(path,fn(s))}
const routes=JSON.parse(fs.readFileSync('preview-pages.js','utf8').split('const routes=')[1].split('const groups')[0].replace(/(\w+):/g,'"$1":').replaceAll("'",'"'))
for(const [k,p] of Object.entries(routes)){
 const prefix='../'.repeat(p.split('/').length-1)+'preview-pages'
 edit(p+'.js',s=>'if(!require("'+prefix+'").register("'+k+'")){\n'+s+'\n}')
 edit(p+'.wxml',s=>'<import src="/preview-pages.wxml"/><template wx:if="{{demo}}" is="localView" data="{{key:key,top:top,title:title,owner:owner,product:product,points:points,selected:selected,tabs:tabs,tab:tab,rows:rows}}"/><block wx:else>\n'+s+'\n</block>')
 edit(p+'.wxss',s=>'@import "/preview-pages.wxss";\n'+s)
}
edit('packageMain/pages/personCenter/personCenter.js',s=>s.replace('MN(){','MN(){if(require("../../../preview-pages").go("home"))return;').replace('MU:(0,i._)(function(){','MU:(0,i._)(function(){if(require("../../../preview-pages").go("groups"))return;').replace('handleToMall(){','handleToMall(){if(require("../../../preview-pages").go("shop"))return;'))
