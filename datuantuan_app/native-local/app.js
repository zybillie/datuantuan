(function(){
 // 大团团真实后端适配 + mock 兜底（devtools 与真机预览均可生效）
 var __MOCK__=require("./mock-data.js");
 var __ADAPTER_MOD__=require("./api-adapter.js");
 // 初始登录态占位：真实后端登录（wx.login -> /api/auth/wx-login 或 dev-login）成功后会自动刷新 userinfo 与 JWT
 try{ if(!wx.getStorageSync("userinfo")){ wx.setStorageSync("userinfo",{uid:2757115208,uin:"2757115208",user_id:2757115208,nickname:"鲜果邻里严选",avatar:"https://avatar3.pddpic.com/a/Q0FvcklZRExlNnVlRU9LWWxqQ2pWdkorZGcwQkZZcUMyZz09djA0-1774665508?imageMogr2/thumbnail/100x",access_token:"local-mock",expire_stoarge:Date.now()+86400000}); } }catch(e){}
 var __MOCK_MODE_KEY__="__mockCenterMenuMod";
 var __mockBody__=function(d){ if(typeof d==="string"){ try{ d=JSON.parse(d); }catch(e){ d=null; } } return d&&typeof d==="object"?d:{}; };
 var __mockReplay__=function(u,opts,data){
  try{
   var av=__MOCK__.__activity_variants__;
   if(av){ var bs=typeof opts.data==="string"?opts.data:JSON.stringify(opts.data||{});
    for(var ak in av){ if(bs.indexOf(ak)>=0 && av[ak][u]){ return JSON.parse(JSON.stringify(av[ak][u])); } } }
  }catch(e){}
  try{
   var b=__mockBody__(opts.data);
   // [goods-category-dynamic-replay] 真实后端不可达时的本地品类动态回放兜底
   var gc=__MOCK__.__goods_categories__;
   if(gc){
    if(u==="/api/ktt_group/group_query/category/query_goods_sub_category_by_parent_id"){
     var pid=String(b.parent_id!==undefined?b.parent_id:(b.parentId!==undefined?b.parentId:""));
     var subs=gc.subByParent&&gc.subByParent[pid];
     if(!subs&&gc.l1ById&&gc.l1ById[pid]){ var p0=gc.l1ById[pid]; subs=[Object.assign({},p0,{cat_id2:p0.cat_id,cat_name2:p0.cat_name,level:2,leaf:true})]; }
     return {success:true,error_code:1000000,result:{category_list:JSON.parse(JSON.stringify(subs||[]))}};
    }
    if(u==="/api/ktt_group/group_query/category/query_goods_category_search"){
     var kw=String(b.keyword||"").trim().toLowerCase();
     var hits=(gc.searchIndex||[]).filter(function(it){
      if(!kw) return true;
      var hay=[it.staple_name,it.cat_name,it.cat_name1,it.cat_name2,it.cat_name3,it.cat_name4].join(" ").toLowerCase();
      return hay.indexOf(kw)>=0;
     }).slice(0,20);
     return {success:true,error_code:1000000,result:{cat_info_v2_lists:JSON.parse(JSON.stringify(hits))}};
    }
    if(u==="/api/ktt_group/group_query/category/query_category_property_template"){
     var cid=String(b.cat_id!==undefined?b.cat_id:(b.catId!==undefined?b.catId:""));
     var pl=(gc.propByCatId&&gc.propByCatId[cid])||gc.defaultProps||[];
     return {success:true,error_code:1000000,result:{goods_property_list:JSON.parse(JSON.stringify(pl)),cat_property_template_type_list:[],sku_property_list:[]}};
    }
   }
   if(u==="/api/ktt_gateway/user/setting/common/modify"){
    var mv=b.center_menu_mod!==undefined?b.center_menu_mod:b.centerMenuMod;
    if(mv!==undefined&&mv!==null&&mv!==""){ wx.setStorageSync(__MOCK_MODE_KEY__,Number(mv)); }
    if(!data||typeof data!=="object"){ data={success:true,error_code:1000000,result:true}; }
    else if(!data.result){ data.result=true; }
    return data;
   }
   var mode=wx.getStorageSync(__MOCK_MODE_KEY__);
   if(mode===""||mode===undefined||mode===null){ return data; }
   mode=Number(mode);
   if(u==="/api/ktt_gateway/user/info/personal_center"&&data&&data.result&&typeof data.result==="object"){ data.result.center_menu_mod=mode; }
   if(u==="/api/ktt_gateway/personal_center/menu/query_menu_info/v2"&&mode!==1){
    var dt=b.display_type!==undefined?b.display_type:b.displayType;
    var captainOnly=data&&data.result&&(data.result.menu_list||[]).some(function(x){return x&&x.menu_id===1;});
    if(Number(dt)===2&&captainOnly){ data.result.menu_list=[]; data.result.welfare_menu_list=[]; }
   }
  }catch(e){}
  return data;
 };
 var __NATIVE_REQUEST__=wx.request;
 var __NATIVE_UPLOAD_FILE__=wx.uploadFile;
 var __API_ADAPTER__=__ADAPTER_MOD__.createApiAdapter({
  nativeRequest:__NATIVE_REQUEST__,
  nativeUploadFile:__NATIVE_UPLOAD_FILE__,
  mockData:__MOCK__,
  mockReplay:__mockReplay__
 });
 try{ wx.__dttApi=__API_ADAPTER__; }catch(e){}
 Object.defineProperty(wx,"request",{configurable:true,writable:true,value:function(opts){
  return __API_ADAPTER__.handleRequest(opts);
 }});
 // 图片上传拦截：wx.uploadFile -> 大团团真实后端 POST /api/upload/image（表单字段 file），非图片上传原样透传
 if(typeof __API_ADAPTER__.handleUploadFile==="function"&&typeof __NATIVE_UPLOAD_FILE__==="function"){
  try{ Object.defineProperty(wx,"uploadFile",{configurable:true,writable:true,value:function(opts){
   return __API_ADAPTER__.handleUploadFile(opts);
  }}); }catch(e){}
 }
 // 模拟支付：预支付接口返回带 __dttSimulatedPay 标记的参数时直接回调支付成功（真实微信支付参数仍走原生 wx.requestPayment）
 var __NATIVE_REQUEST_PAYMENT__=wx.requestPayment;
 if(typeof __NATIVE_REQUEST_PAYMENT__==="function"){
  try{ Object.defineProperty(wx,"requestPayment",{configurable:true,writable:true,value:function(opts){
   opts=opts||{};
   if(typeof __API_ADAPTER__.isSimulatedPayParams==="function"&&__API_ADAPTER__.isSimulatedPayParams(opts)){
    var okPay={errMsg:"requestPayment:ok"};
    setTimeout(function(){ if(opts.success)opts.success(okPay); if(opts.complete)opts.complete(okPay); },20);
    return;
   }
   return __NATIVE_REQUEST_PAYMENT__.call(wx,opts);
  }}); }catch(e){}
 }
 // 路由防呆拦截：
 // 1) 拦截跳转快团团外部 H5 (/pages/web/web -> mobile.yangkeduo.com)，避免拼多多线上服务端触发 wx839691cce7c102bb 公众号 OAuth 弹窗并锁死路由栈；
 //    其中数据中心「查看更多」(ktt_data_center) 导向已修复的原生统计页 /packageToB/pages/newIncomeStatistic/index；
 // 2) 拦截含 <live-player> 的直播分包 (/packageA/)，避免自有 AppID 无直播类目权限时子包加载挂死整个 wx.navigateTo 队列。
 var __wrapNav__=function(fnName){
  var __orig__=wx[fnName];
  if(typeof __orig__!=="function")return;
  Object.defineProperty(wx,fnName,{configurable:true,writable:true,value:function(opts){
   opts=opts||{};
   var url=String(opts.url||"");
   var decoded="";
   try{ decoded=decodeURIComponent(url); }catch(e){ decoded=url; }
   try{ decoded=decodeURIComponent(decoded); }catch(e){}
   if(/(^|\/)packageCenter\/pages\/dataCenter\/dataCenter(\?|$)/.test(url)){
    var dcOpts=Object.assign({},opts,{url:"/packageToB/pages/newIncomeStatistic/index"});
    return __orig__.call(wx,dcOpts);
   }
   if(/(^|\/)pages\/web\/web(\?|$)/.test(url)){
    if(/ktt_data_center|data_center|dataCenter/.test(decoded)){
     var nextOpts=Object.assign({},opts,{url:"/packageToB/pages/newIncomeStatistic/index"});
     return __orig__.call(wx,nextOpts);
    }
    try{ wx.showToast({title:"该入口原为外部H5，本地已拦截防OAuth报错",icon:"none",duration:2200}); }catch(e){}
    var ok={errMsg:fnName+":ok"};
    setTimeout(function(){ if(opts.success)opts.success(ok); if(opts.complete)opts.complete(ok); },20);
    return;
   }
   if(/(^|\/)packageA\//.test(url)){
    try{ wx.showToast({title:"直播工具需开通直播权限，本地已防呆拦截",icon:"none",duration:2200}); }catch(e){}
    var ok2={errMsg:fnName+":ok"};
    setTimeout(function(){ if(opts.success)opts.success(ok2); if(opts.complete)opts.complete(ok2); },20);
    return;
   }
   return __orig__.call(wx,opts);
  }});
 };
 __wrapNav__("navigateTo");
 __wrapNav__("redirectTo");
})();
require("./@babel/runtime/b");require("./@babel/runtime/v");require("./@babel/runtime/x");"use strict";var e=require("./@babel/runtime/o").default,a=require("./@babel/runtime/w"),r=require("./c");require("./n/bh/a");var t=e(require("./b/a")),n=["ktt_index","ktt_activity","ktt_orderCheckout"];class o extends r.au{constructor(){super(63522)}track(e){return(0,r.av)(e)}addPerformanceEntry(e){if(e.name!==r.aw.LAUNCH){var a=((0,r.ax)()||{}).pageProperties;if(!a)return;var{page_name:t}=a;if(!n.includes(t))return;if(!Object.values(r.aw).includes(e.name))return}super.addPerformanceEntry(e)}}var i,s=(i=null,function(){return i||(i=new o),i});function c(e){var{level:a=11}=e||{};if(a>10){var{effectNow:t,hasOverTotal:n}=(0,r.aA)("onMemoryWarning"+a,5,6e4,6e5);if(n)return;t&&((0,r.ay)(10)?(0,r.az)({name:"onMemoryWarning_"+a,errorCode:17726228,module:r.aD.ROUTE}):(0,r.aB)({name:"onMemoryWarning_"+a,msg:"onMemoryWarning_not_sampled_report",data:{level:a}}))}}"test"===r.aC.env&&(global.pageSet=new WeakSet,setInterval(()=>{var e=getCurrentPages().map(e=>JSON.stringify({id:e.__wxExparserNodeId__,route:e.route}));console.log("=============== Tracking Page ================="),console.log("pageList",e),console.log("pageSet",global.pageSet),console.log("================================")},4e3));var d=(0,r._)(function(){return(0,r.f)((0,r.aH)().catch(r.e),function(e){return(0,r.aE)(e=e||{})&&(e=(0,r.aF)(()=>wx.getStorageSync("30"),{}),(0,r.aG)(e)),e})}),u=(0,r._)(function(){return(0,r.o)(function(){if(wx.getStorageSync("18"))return(0,r.f)((0,r.aL)(r.aM.collectionActivityDraft),function(e){e&&wx.removeStorageSync("18")})},function(e){var a=e;(0,r.aB)({msg:"clearLegacyDraftStorage fail",data:{errMsg:(null==a?void 0:a.errMsg)||(null==a?void 0:a.message)||String(e)}})})}),l=["15","regionsStorage"];function p(){l.forEach(e=>{try{wx.removeStorageSync(e)}catch(t){var a=t;(0,r.aB)({msg:"clearLegacyRegionsStorage fail",data:{key:e,errMsg:(null==a?void 0:a.errMsg)||(null==a?void 0:a.message)||String(t),stack:null==a?void 0:a.stack}})}})}function g(e){var a=wx.requestIdleCallback;if("function"==typeof a)try{return void a.call(wx,e,{timeout:3e3})}catch(e){}setTimeout(e,0)}var v=wx.env.USER_DATA_PATH+"/demoData";function h(){try{wx.getFileSystemManager().rmdir({dirPath:v,recursive:!0,fail:r.e})}catch(e){}}(0,r.bx)(r.bz);var f=null,m=(()=>{var e;return function(){var{brand:a,model:t,language:n,system:o}=(0,r.b4)();e&&e(),e=(0,r.bt)(e=>{var{networkType:i}=e;(0,r.b)({url:"/api/ktt_rec/rec_feeds/set_user_env_info",$e:!0,data:{user_env_info:{manufacture:a,model:t,language:n,system:o,network:i}},noRequestLog:!0}).catch(r.e)}),(0,r.bu)()}})();r.aP.init(),(0,r.aQ)({store:r.aR,getServerTimeSync:r.am,$CMT_AMPLIFY_RATE:10,$appData:{},$ENV:"test"===r.aC.env?"hutaojie":"production",env:wx.getAccountInfoSync().miniProgram.envVersion||"release",$apiCategory:"default",$onLaunchOptions:{},$isBanAutoRedirect:!1,$isLoginRisk54002:!1,onLaunch(e){var a;r.aS.call(this),r.bv.initAttachLog(),"packageDemo/pages/activity/activity"===(null==e?void 0:e.path)&&(null===(a=null==e?void 0:e.query)||void 0===a?void 0:a.id)&&(0,r.aT)(e.query.id);var{scene:n,referrerInfo:o,apiCategory:i}=e||{};this.$onLaunchOptions=e,this.$referrerInfo=o,this.$apiCategory=i||"default";var s=(0,r.aU)();r.aV.setBasicParams({xcx_trace_id:s,referAppId:o&&(0,r.k)(o,"appid")||"unknow"}),function(){try{wx.onMemoryWarning(c)}catch(t){var{stack:e,message:a}=t||{};(0,r.ay)(10)&&(0,r.az)({name:"onMemoryWarning_catch",page:e||a,errorCode:17726228,module:r.aD.ROUTE})}}(),(()=>{if(wx.canIUse("getUpdateManager")){var e=wx.getUpdateManager();e&&(e.onCheckForUpdate(e=>{e.hasUpdate}),e.onUpdateReady((0,r._)(function(){(0,r.aB)({msg:"forceUpdate ready",data:{version:r.aI.version}});var a="";return(0,r.G)((0,r.o)(function(){return(0,r.f)((0,r.E)().getStore(),function(t){(function(e){void 0===e&&(e="");var a=r.aI.version,[t="",n=""]=e.split(",");if(!t&&!n)return!1;var o=/^\d+\.\d+\.\d+$/;return!(!o.test(t)||!o.test(n))&&(t?n?(0,r.aK)(a,t)>=0&&(0,r.aK)(a,n)<=0:(0,r.aK)(a,t)>=0:(0,r.aK)(a,n)<=0)})(a=(t=t||{}).luckyVersion)&&((0,r.aB)({name:"forceUpdate showModal",msg:"current version "+r.aI.version+", luckyVersion "+a}),wx.showModal({title:"更新提示",content:"新版本已经准备好，将为您重启应用",showCancel:!1,success:t=>{t.confirm&&((0,r.aB)({name:"forceUpdate apply",msg:"current version "+r.aI.version+", luckyVersion "+a}),e.applyUpdate())}}))})},function(e){(0,r.aJ)({name:"forceUpdate error",msg:"current version "+r.aI.version+", luckyVersion "+a,e:e})}))})),e.onUpdateFailed(()=>{(0,r.h)({title:"新版本下载失败",icon:"none"}),(0,r.aJ)({name:"forceUpdate fail",msg:"current version "+r.aI.version})}))}})(),this.$fingerSdk=(0,r.aW)(),this.$antiSdk=t.default.turtlemirror({serverTime:Date.now()}),(0,r.aX)().then(e=>{(0,r.aY)({serverTime:e}),this.updateAntiSkdServerTime(e)}),(0,r.aZ)().init(),r.J.listenOnce(14,()=>{(0,r.b)({url:"/api/ktt_gateway/message/inner_notice/trigger_history_pop",$e:!0,noRequestLog:!0}).catch(r.e)}),1154!==n&&((0,r.a_)({success:e=>{(0,r.bw)(e)},fail(){r.J.trigger("quietSignInComplete")}}),r.J.listen("bSignIn",e=>{var{hasMall:a,token:t,mallId:n,callback:o}=e;(0,r.aG)({token:t,hasMall:a,mallId:n}),d().catch(r.e),o&&o()}),(0,r.a$)().then(()=>{r.b0.init()}),(0,r.b1)(),(0,r.b2)({userNo:(0,r.ae)()})),this.addBasePerformanceLog(),this.addLazyImportLog(),this.getBaseInfo(),r.w.getStorage({key:"88"}).then(e=>{var{data:a}=e;this.$titanHttpLocalDisable=a}).catch(()=>{}),(0,r.b3)(),g(p),g(u),g(h)},updateAntiSkdServerTime(e){f&&clearTimeout(f),e||(e=(0,r.am)()||Date.now()),this.$antiSdk&&this.$antiSdk.updateServerTime(e),f=setTimeout(()=>{this.updateAntiSkdServerTime()},36e5)},getBaseInfo(){var e=(0,r.b4)();if(e){(0,r.b5)((0,r.b6)(e)),(0,r.b5)((0,r.b7)((0,r.b8)()));var a=e.platform&&"ios"===e.platform.toLowerCase(),t=e.platform&&"android"===e.platform.toLowerCase(),n=a||t,o=e.model&&-1!==e.model.toLowerCase().indexOf("ipad"),i=e.screenHeight>=812,s=a&&!o&&i?(0,r.ab)(34):0,c=(0,r.H)();Object.assign(this.$appData,{areaBottom:s,isIOS:a,isAndroid:t,isMobile:n,isIpad:o,headerInfo:c})}},addBasePerformanceLog(){if((0,r.K)({onceAppOnLaunch:!0,type:"app_launch"}),wx.canIUse("getPerformance")){var e=wx.getPerformance();if(!e.createObserver)return;var a=new s;this.perf=e.createObserver(e=>{var r=e.getEntries(),t=e.getEntriesByType("render"),n=e.getEntriesByType("navigation");(t.length||n.length)&&a.listenPerformanceEntryChange(e.getEntries()),this.reportBatch(r)});var t=(0,r.b9)("2.24.0");this.perf.observe({entryTypes:t?["render","navigation","script","loadPackage"]:["render","navigation","script"]})}},reportBatch(e){var t={},n={},o={},i={},s={},c={},d={},u={},l={},p={};e.forEach(e=>{var{name:a,duration:r,path:g,moduleName:v,navigationType:h,packageName:f,referrerPath:m}=e;if(r)switch(a){case"appLaunch":d.hasAppLaunch=!0,d.appLaunchPath=g,d.appLaunchNavigationType=h,u.appLaunchDuration=r;break;case"firstRender":o.hasFirstRender=!0,o.firstRenderPath=g,i.firstRenderDuration=r;break;case"route":s.hasRoute=!0,s.routePath=g,s.routeNavigationType=h,c.routeDuration=r,m&&(s.referrerPath=m),s.routeSwitchLevel=r>1e3?10:Math.floor(r/100);break;case"evaluateScript":t.hasEval=!0,"number"!=typeof n.evaluateDuration&&(n.evaluateDuration=0),t.moduleName&&v===t.moduleName?n.evaluateDuration+=r:t.moduleName||(t.moduleName=v,n.evaluateDuration+=r);break;case"downloadPackage":l.hasDownloadPackage=!0,l.downloadPackageName=f,p.downloadPackageDuration=r}});var g={type:"perf_batch_report",tags:a(a(a(a(a(a({},t),o),s),d),l),{},{env:this.env}),longFields:a(a(a(a(a({},n),i),c),u),p)};(t.hasEval||o.hasFirstRender||s.hasRoute||d.hasAppLaunch||l.hasDownloadPackage)&&(0,r.K)(g)},addLazyImportLog(){wx.canIUse("onLazyLoadError")&&(wx.offLazyLoadError(),wx.onLazyLoadError(e=>{if(!(Math.random()>.05)){var{type:a,subpackage:t}=e||{},n=(t||[]).join("__");(0,r.ba)({name:"onLazyLoadError-"+a,errorCode:19216238,error:e,staticUrl:n,pageUrl:(0,r.k)((0,r.ax)(),"$originUrl")||"",module:r.aD.LAZY_LOAD})}}))},onSign(e){void 0===e&&(e={});var{uid:a,uin:t}=e;!function(e){try{var{path:a,query:t}=e||{},n=(0,r.aN)(t||{});switch(a){case"packageMain/pages/index/index":case"pages/activity/activity":var{collection_activity_no:o}=n||{};o&&(0,r.aO)(n)}}catch(e){(0,r.aB)({msg:"launch preload error",data:e})}}(this.$onLaunchOptions),(0,r.bb)(e),r.aV.setBasicParams({uin:t,user_id:a}),(0,r.bc)({user_id:a}),(0,r.bd)({forceUpdate:!0}).then(()=>{(0,r.b2)({userNo:(0,r.ae)()})}).catch(r.e),(0,r.be)().catch(r.e),(0,r.bf)(),m(),(0,r.bg)().getConfig({forceUpdate:!0}).then(e=>{(0,r.bh)((0,r.k)(e,"pmmErrFilter"))})},onSignInComplete(){(0,r.bi)()},judgePrivateMessage(e){wx.authPrivateMessage&&"function"==typeof wx.authPrivateMessage&&wx.authPrivateMessage({shareTicket:e,success(a){(0,r.aB)({name:"app authPrivateMessage success",e:a,msg:e+" app authPrivateMessage success"})},fail(a){(0,r.aB)({name:"app authPrivateMessage fail",e:a,msg:e+" app authPrivateMessage fail"})}})},onShow(e){var a;null===(a=this.$fingerSdk)||void 0===a||a.appShow(),(0,r.bj)();var{path:t,scene:n,shareTicket:o="",referrerInfo:i,apiCategory:s}=e,c=(0,r.k)(i||{},"appId");if(this.$referrerInfo=i,this.$apiCategory=s||"default",r.aV.setBasicParams((0,r.r)({referAppId:c})),this.$isBanAutoRedirect=!1,1167!=+n&&1037!=+n||!c||"wx57849631bb367f52"===c||(0,r.bg)().getConfig().then(a=>{var t=(0,r.k)(a,"ban1167Appid.value")||[],n=t.find(e=>e.appid===c);t.find(e=>e.white_appid===c)||(n&&(null==n?void 0:n.no_log)||(0,r.aB)({msg:"app_onshow_ban_"+c,data:{options:e,ban1167Appid:t,referAppId:c,isBan:n?"baned":""}}),n&&(this.$isBanAutoRedirect=!0,(0,r.bk)({url:r.L.index,params:{show_ban_warning:1}})))}).catch(r.e),1043===n&&c&&-1===["wx5cbd018a2bc1c6e0","wx67252b464b11ae13"].indexOf(c)&&(0,r.bg)().getConfig().then(e=>{var a=(0,r.k)(e,"pass1043Appid.enable")||!1,t=(0,r.k)(e,"pass1043Appid.value")||[],n=(0,r.k)(e,"pass1043Appid.type")||0,o=-1===t.indexOf(c);a&&o&&(0,r.bk)(0===n?{url:r.L.index,params:{}}:{url:r.L.forbiddenVisit,params:{text:" "}})}).catch(r.e),o&&this.judgePrivateMessage(o),(0,r.bl)(e),"embedded"===this.$apiCategory&&(getCurrentPages()||[]).length<=1){var d="/"!==t.slice(0,1)?"/"+t:t;d!==r.L.captain&&d!==r.L.topicActivity&&(this.$blockPageOnLoad=!0,(0,r.bk)({url:r.L.forbiddenVisit}))}(0,r.bm)()},onHide(){var e;null===(e=this.$fingerSdk)||void 0===e||e.appHide(),(0,r.bn)(),(0,r.by)(),r.aR.dispatch((0,r.bo)(void 0)),r.aR.dispatch((0,r.bp)(void 0))},onError(e){(0,r.az)({errorCode:17726225,name:"app.onError",page:e,module:r.aD.JS_ERROR})},onUnhandledRejection(e){var{reason:a}=e||{};if(!(a instanceof r.bq)){var t=(0,r.aF)(()=>JSON.stringify({reason:a}),"unable_convert_json");(0,r.br)(a,t)||(0,r.bs)(a)||(0,r.az)({name:"onUnhandledRejection",error:a,page:t,errorCode:17726226,module:r.aD.GLOBAL_ERROR,data:{reason:t}})}},onPageNotFound(e){var a=(0,r.k)(e,"query")||{},t=(0,r.k)(e,"path")||"",n=(0,r.k)(e,"isEntryPage");(0,r.az)({data:{isEntryPage:n,path:t,query:a},name:"onPageNotFound",page:t,errorCode:17726227,module:r.aD.ROUTE}),"/"!==t.slice(0,1)&&(t="/"+t),Object.values(r.L).includes(t)?(0,r.bk)({url:t,params:a}):(0,r.bk)({url:r.L.index})},error:r.aJ});