const fs=require('fs')
const file='native-local/packageMain/pages/index/index.js'
const mock=`
function localFeed(){
 return {localPreview:true,loadError:false,loginFail:false,isLoading:false,isInitDataFinished:true,showSkeletonImg:false,hasMore:false,useRecycleView:false,showAddMiniProgram:false,
 listData:['云南蓝莓 · 125g × 4 盒','陕西洛川苹果 · 5 斤装','鲜牛奶 · 250ml × 12 盒'].map((title,i)=>({
 activityNo:'demo'+i,title,subTitle:'今日开团，次日自提',ownerNickName:'社区团购 · 本地演示',ownerUserNo:'demo',ownerAvatar:'/image/self_selected.png',feedsType:1,
 goodsMinPrice:[2990,1990,3990][i],goodsMinPriceYuan:[29.9,19.9,39.9][i],fmtPrice:[29.9,19.9,39.9][i],participateCount:18+i,displayImageList:[],labelList:[],showLabelVo:{},followerList:[],showLabelIds:[],showUserLabelIds:[],showCommentsLabelIds:[]
 }))}
}
`
const orig=fs.readFileSync('miniprogram_source/packageMain/pages/index/index.js','utf8')
fs.writeFileSync(file,mock+orig.replace('onLoadNoLogin(){','onLoadNoLogin(){if(wx.getSystemInfoSync().platform==="devtools")return this.setData(localFeed());').replace('onShow(){','onShow(){if(wx.getSystemInfoSync().platform==="devtools")return this.setData(localFeed());').replaceAll('{loadError:!0}','localFeed()'))
